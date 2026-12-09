import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, CheckCircle2, Send } from "lucide-react";
import { toast } from "sonner";
import { useRole } from "@/hooks/useRole";
import { fetchMyHalaqat, currentSchoolWeek } from "@/lib/myHalaqat";
import { openWhatsapp, normalizeWhatsappNumber } from "@/lib/whatsapp";
import { reportRange, riyadhToday } from "@/lib/guardianReports";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Row = { id: string; full_name: string; guardian_name: string | null; guardian_phone: string | null; absent: number; excused: number; late: number; present: number; recCount: number; recAvg: number | null; behavior: number };

const GuardianWeeklyReport = () => {
  const { isTeacher } = useRole();
  const [halaqat, setHalaqat] = useState<{ id: string; name: string }[]>([]);
  const [halaqaId, setHalaqaId] = useState("");
  const week = currentSchoolWeek();
  const [mode, setMode] = useState<"daily" | "weekly">("daily");
  const [date, setDate] = useState(riyadhToday());
  const [from, setFrom] = useState(week.from);
  const [to, setTo] = useState(week.to);
  const range = reportRange(mode, date, from, to);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(false);
  const sentKey = `wa-opened:${halaqaId}:${mode}:${range.from}:${range.to}`;
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [onlyAbsent, setOnlyAbsent] = useState(false);

  useEffect(() => { try { setSent(JSON.parse(localStorage.getItem(sentKey) || "{}")); } catch { setSent({}); } }, [sentKey]);
  const markSent = (id: string) => setSent((s) => {
    const n = { ...s, [id]: true };
    try { localStorage.setItem(sentKey, JSON.stringify(n)); } catch { /* ignore storage quota */ }
    return n;
  });

  useEffect(() => { fetchMyHalaqat(isTeacher).then((l) => { setHalaqat(l); if (l[0]) setHalaqaId((p) => p || l[0].id); }); }, [isTeacher]);

  useEffect(() => {
    if (!halaqaId) return;
    if (range.from > range.to) {
      toast.error("تاريخ البداية يجب ألا يتجاوز تاريخ النهاية");
      setRows([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    (async () => {
      const { data: sts, error: stErr } = await supabase.from("students").select("id, full_name, guardian_name, guardian_phone").eq("halaqa_id", halaqaId).eq("status", "active").order("full_name");
      if (cancelled) return;
      if (stErr) { toast.error("تعذر تحميل قائمة الطلاب"); setLoading(false); return; }
      const ids = (sts || []).map((s) => s.id);
      const [attRes, recRes, behRes] = await Promise.all([
        ids.length ? supabase.from("attendance").select("student_id, status").in("student_id", ids).gte("attendance_date", range.from).lte("attendance_date", range.to) : Promise.resolve({ data: [] as any[], error: null }),
        ids.length ? supabase.from("recitation_records").select("student_id, total_score").in("student_id", ids).gte("record_date", range.from).lte("record_date", range.to) : Promise.resolve({ data: [] as any[], error: null }),
        ids.length ? supabase.from("student_behavior").select("student_id, points").in("student_id", ids).gte("eval_date", range.from).lte("eval_date", range.to) : Promise.resolve({ data: [] as any[], error: null }),
      ]);
      if (cancelled) return;
      if (attRes.error || recRes.error || behRes.error) {
        toast.error("تعذر تحميل بعض بيانات التقرير");
      }
      const att = attRes.data || [];
      const rec = recRes.data || [];
      const beh = behRes.data || [];
      setRows((sts || []).map((s) => {
        const a = att.filter((x: any) => x.student_id === s.id);
        const r = rec.filter((x: any) => x.student_id === s.id && x.total_score != null);
        return {
          ...s,
          absent: a.filter((x: any) => x.status === "absent").length,
          excused: a.filter((x: any) => x.status === "excused").length,
          late: a.filter((x: any) => x.status === "late" || x.status === "late_excused").length,
          present: a.filter((x: any) => x.status === "present").length,
          recCount: r.length,
          recAvg: r.length ? Math.round(r.reduce((t: number, x: any) => t + Number(x.total_score), 0) / r.length) : null,
          behavior: beh.filter((x: any) => x.student_id === s.id).reduce((t: number, x: any) => t + x.points, 0),
        };
      }));
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [halaqaId, range.from, range.to]);

  const halaqaName = halaqat.find((h) => h.id === halaqaId)?.name || "";
  const buildMsg = (r: Row) =>
    `السلام عليكم ${r.guardian_name || "ولي الأمر"}\nالتقرير ${mode === "daily" ? "اليومي" : "الأسبوعي"} للطالب: ${r.full_name} — ${halaqaName}\n${mode === "daily" ? `التاريخ: ${date}` : `الفترة: ${from} إلى ${to}`}\n\n` +
    `الحضور: ${r.present} يوم\nالغياب: ${r.absent} يوم${r.excused > 0 ? `\nالاستئذان: ${r.excused} يوم` : ""}\nالتأخر: ${r.late} مرة\n` +
    `التسميع: ${r.recCount} مرة${r.recAvg != null ? ` — متوسط الدرجة ${r.recAvg}` : ""}\n` +
    `نقاط السلوك: ${r.behavior > 0 ? "+" : ""}${r.behavior}\n\n` +
    (r.absent > 0 ? "نأمل متابعة انتظام الطالب في الحضور.\n" : "شكرًا لمتابعتكم، نسأل الله له التوفيق.\n");

  const shown = useMemo(() => rows.filter((r) => !onlyAbsent || r.absent > 0), [rows, onlyAbsent]);
  const absentQueue = useMemo(() => rows.filter((r) => r.absent > 0 && !sent[r.id] && normalizeWhatsappNumber(r.guardian_phone)), [rows, sent]);
  const sendOne = (r: Row) => { if (openWhatsapp(r.guardian_phone, buildMsg(r))) markSent(r.id); else toast.error("رقم ولي الأمر غير صالح"); };
  const sendNextAbsent = () => {
    const next = absentQueue[0];
    if (!next) return toast.info("فُتحت رسائل جميع الغائبين");
    sendOne(next);
    toast.success(`فُتحت رسالة ${next.full_name} — متبقٍ ${absentQueue.length - 1}`);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">إشعارات أولياء الأمور</h1>
      </div>
      <Tabs value={mode} onValueChange={(v) => setMode(v === "daily" ? "daily" : "weekly")}><TabsList><TabsTrigger value="daily">يومي</TabsTrigger><TabsTrigger value="weekly">أسبوعي</TabsTrigger></TabsList></Tabs>
      <Card><CardContent className="pt-6 grid gap-4 md:grid-cols-4">
        <div><Label>الحلقة</Label>
          {isTeacher && halaqat.length <= 1 ? <p className="py-2 font-semibold">{halaqaName || "لا توجد حلقة مسندة"}</p> : <Select value={halaqaId} onValueChange={setHalaqaId}><SelectTrigger><SelectValue placeholder="اختر الحلقة" /></SelectTrigger>
            <SelectContent>{halaqat.map((h) => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}</SelectContent></Select>}</div>
        {mode === "daily" ? <div><Label>التاريخ</Label><Input aria-label="تاريخ الإشعارات" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div> : <><div><Label>من</Label><Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div><Label>إلى</Label><Input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></div></>}
        <div className="flex items-end"><Button variant={onlyAbsent ? "default" : "outline"} className="w-full" onClick={() => setOnlyAbsent((v) => !v)}>{onlyAbsent ? "عرض الجميع" : "الغائبون فقط"}</Button></div>
      </CardContent></Card>

      {rows.some((r) => r.absent > 0) && (
        <Card><CardContent className="pt-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">إرسال رسائل الغائبين</p>
            <p className="text-sm text-muted-foreground">رسائل لم تُفتح: {absentQueue.length}</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={sendNextAbsent} disabled={!absentQueue.length || loading}><Send className="w-4 h-4 ml-2" />{absentQueue.length ? "فتح رسالة الغائب التالي" : "فُتحت جميع الرسائل"}</Button>
            <Button variant="outline" onClick={() => { try { localStorage.removeItem(sentKey); } catch { /* ignore */ } setSent({}); }}>إعادة التعيين</Button>
          </div>
        </CardContent></Card>
      )}

      {loading ? <p className="text-muted-foreground">جارٍ التحميل...</p> : shown.length === 0 ? <p className="text-muted-foreground">لا يوجد طلاب.</p> : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((r) => {
            const valid = !!normalizeWhatsappNumber(r.guardian_phone);
            return (
              <Card key={r.id}>
                <CardHeader className="pb-2 flex flex-row items-center justify-between">
                  <CardTitle className="text-base">{r.full_name}</CardTitle>
                  <div className="flex gap-1">
                    {r.absent > 0 && <Badge variant="destructive">غياب {r.absent}</Badge>}
                    {sent[r.id] && <Badge variant="secondary"><CheckCircle2 className="w-3 h-3 ml-1" />فُتحت المحادثة</Badge>}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <pre className="whitespace-pre-wrap text-sm bg-muted rounded-md p-3 font-sans">{buildMsg(r)}</pre>
                  <Button className="w-full" disabled={!valid || loading} onClick={() => sendOne(r)}>
                    <MessageCircle className="w-4 h-4 ml-2" />{valid ? "فتح واتساب" : "لا يوجد رقم صالح لولي الأمر"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GuardianWeeklyReport;
