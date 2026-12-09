import { useState, useEffect } from "react";
import StudentNameLink from "@/components/StudentNameLink";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useRole } from "@/hooks/useRole";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";
import { Plus, Bus, UserMinus, Trash2, UserPlus, Download, Phone, Pencil } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Buses = () => {
  const { isManager, isAdminStaff } = useRole();
  const canManage = isManager || isAdminStaff;
  const queryClient = useQueryClient();
  const [busDialogOpen, setBusDialogOpen] = useState(false);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [busForm, setBusForm] = useState({ bus_name: "", driver_name: "", driver_phone: "", capacity: 30 });
  const [removeTarget, setRemoveTarget] = useState<any | null>(null);
  const [editBus, setEditBus] = useState<{ id: string; bus_name: string; driver_name: string; driver_phone: string; capacity: number } | null>(null);

  // Fetch buses
  const { data: buses = [] } = useQuery({
    queryKey: ["buses"],
    queryFn: async () => {
      const { data, error } = await supabase.from("buses").select("*").eq("active", true).order("bus_name");
      if (error) throw error;
      return data;
    },
  });

  // Fetch assignments with student names
  const { data: assignments = [] } = useQuery({
    queryKey: ["bus_assignments"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("student_bus_assignments")
        .select("*, students(full_name, guardian_name, guardian_phone)")
        .eq("active", true);
      if (error) throw error;
      return data;
    },
  });

  // Fetch all active students for assignment
  const { data: allStudents = [] } = useQuery({
    queryKey: ["students_for_bus"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("students")
        .select("id, full_name, guardian_name, guardian_phone, status")
        .in("status", ["active", "inactive"])
        .order("full_name");
      if (error) throw error;
      return data;
    },
    enabled: canManage,
  });

  const assignedStudentIds = new Set(assignments.filter((a: any) => buses.some((b: any) => b.id === a.bus_id)).map((a: any) => a.student_id));
  const [studentSearch, setStudentSearch] = useState("");
  const normAr = (t: string) => (t || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
  const unassignedStudents = allStudents.filter((s: any) => !assignedStudentIds.has(s.id) && (!studentSearch.trim() || normAr(s.full_name).includes(normAr(studentSearch)) || (s.guardian_phone || "").includes(studentSearch.trim())));

  // Auto-fill guardian info when student is selected
  useEffect(() => {
    if (selectedStudentId) {
      const student = allStudents.find((s: any) => s.id === selectedStudentId);
      if (student) {
        setGuardianName(student.guardian_name || "");
        setGuardianPhone(student.guardian_phone || "");
      }
    } else {
      setGuardianName("");
      setGuardianPhone("");
    }
    setPhoneError("");
  }, [selectedStudentId, allStudents]);

  const getAssignmentsForBus = (busId: string) => assignments.filter((a: any) => a.bus_id === busId);

  const getCapacityStatus = (busId: string, capacity: number) => {
    const safeCap = Math.max(1, Number(capacity) || 1);
    const count = getAssignmentsForBus(busId).length;
    if (count > safeCap) return { label: "تجاوز السعة", color: "destructive" as const, percent: (count / safeCap) * 100 };
    if (count === safeCap) return { label: "مكتمل", color: "default" as const, percent: 100 };
    return { label: "ناقص", color: "secondary" as const, percent: (count / safeCap) * 100 };
  };

  const getDisplayPhone = (assignment: any) => {
    return assignment.guardian_phone_override || assignment.students?.guardian_phone || "—";
  };

  // Mutations
  const addBusMutation = useMutation({
    mutationFn: async () => {
      if (!Number.isInteger(busForm.capacity) || busForm.capacity < 1) {
        throw new Error("السعة يجب أن تكون رقماً صحيحاً أكبر من الصفر");
      }
      const { error } = await supabase.from("buses").insert(busForm);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      toast({ title: "تمت إضافة الباص" });
      setBusForm({ bus_name: "", driver_name: "", driver_phone: "", capacity: 30 });
      setBusDialogOpen(false);
    },
    onError: (e: any) => toast({ title: "خطأ", description: e.message, variant: "destructive" }),
  });

  const editBusMutation = useMutation({
    mutationFn: async () => {
      if (!editBus) return;
      const count = getAssignmentsForBus(editBus.id).length;
      if (editBus.capacity < count) throw new Error(`السعة لا يمكن أن تقل عن عدد الطلاب الحاليين (${count})`);
      const { data, error } = await supabase.from("buses").update({
        bus_name: editBus.bus_name.trim(), driver_name: editBus.driver_name || null,
        driver_phone: editBus.driver_phone || null, capacity: editBus.capacity,
      }).eq("id", editBus.id).select("id");
      if (error) throw error;
      if (!data?.length) throw new Error("لا تملك صلاحية تعديل الباص");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      toast({ title: "تم تعديل بيانات الباص" });
      setEditBus(null);
    },
    onError: (e: any) => toast({ title: "خطأ", description: e.message, variant: "destructive" }),
  });

  const deleteBusMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("buses").update({ active: false }).eq("id", id);
      if (error) throw error;
      const { error: e2 } = await supabase.from("student_bus_assignments").update({ active: false }).eq("bus_id", id).eq("active", true);
      if (e2) throw e2;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      queryClient.invalidateQueries({ queryKey: ["bus_assignments"] });
      toast({ title: "تم حذف الباص" });
    },
    onError: (e: any) => toast({ title: "تعذّر حذف الباص", description: e?.message, variant: "destructive" }),
  });

  const assignMutation = useMutation({
    mutationFn: async () => {
      if (!selectedBusId || !selectedStudentId) return;
      if (!guardianPhone.trim()) {
        throw new Error("يجب إدخال رقم ولي الأمر لإتمام تسجيل الطالب في الباص.");
      }
      const bus = buses.find((b: any) => b.id === selectedBusId);
      const currentCount = getAssignmentsForBus(selectedBusId).length;
      if (bus && currentCount >= bus.capacity) {
        throw new Error("السعة ممتلئة، لا يمكن إضافة طالب");
      }
      const { data: existing, error: existingErr } = await supabase.from("student_bus_assignments")
        .select("bus_id").eq("student_id", selectedStudentId).eq("active", true).limit(1);
      if (existingErr) throw existingErr;
      if (existing?.length && !buses.some((b: any) => b.id === existing[0].bus_id)) {
        // Leftover link to a removed bus: release it so the student can be assigned.
        const { error: relErr } = await supabase.from("student_bus_assignments").update({ active: false } as any)
          .eq("student_id", selectedStudentId).eq("bus_id", existing[0].bus_id).eq("active", true);
        if (relErr) throw relErr;
      } else if (existing?.length) {
        const other = buses.find((b: any) => b.id === existing[0].bus_id);
        throw new Error(`الطالب مسجل مسبقاً في ${other?.bus_name || "باص آخر"}، لا يمكن تسجيله مرتين`);
      }
      const student = allStudents.find((s: any) => s.id === selectedStudentId);
      const needsOverride = guardianPhone.trim() !== (student?.guardian_phone || "").trim();
      const { error } = await supabase.from("student_bus_assignments").insert({
        student_id: selectedStudentId,
        bus_id: selectedBusId,
        ...(needsOverride ? { guardian_phone_override: guardianPhone.trim() } : {}),
      } as any);
      if (error) {
        if ((error as any).code === "23505") throw new Error("الطالب مسجل مسبقاً في باص، لا يمكن تسجيله مرتين");
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bus_assignments"] });
      toast({ title: "تم تعيين الطالب" });
      setSelectedStudentId("");
      setGuardianName("");
      setGuardianPhone("");
      setAssignDialogOpen(false);
    },
    onError: (e: any) => {
      if (e.message.includes("ولي الأمر")) {
        setPhoneError(e.message);
      } else {
        toast({ title: "خطأ", description: e.message, variant: "destructive" });
      }
    },
  });

  const unassignMutation = useMutation({
    mutationFn: async (id: string) => {
      const { data, error } = await supabase.from("student_bus_assignments").update({ active: false }).eq("id", id).select("id");
      if (error) throw error;
      if (!data?.length) throw new Error("لا تملك صلاحية إزالة هذا الطالب من الباص");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bus_assignments"] });
      toast({ title: "تم حذف الطالب من الباص" });
    },
    onError: (e: any) => toast({ title: "تعذرت الإزالة", description: e.message, variant: "destructive" }),
  });

  // Dashboard stats
  const activeBusIds = new Set(buses.map((b: any) => b.id));
  const totalAssigned = assignments.filter((a: any) => activeBusIds.has(a.bus_id)).length;
  const totalStudents = allStudents.length;
  const unassignedCount = totalStudents - totalAssigned;

  const resetAssignDialog = () => {
    setSelectedStudentId("");
    setStudentSearch("");
    setGuardianName("");
    setGuardianPhone("");
    setPhoneError("");
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">إدارة الباصات</h1>
          <p className="text-muted-foreground">تتبع الباصات وتعيين الطلاب</p>
        </div>
        {canManage && (
          <Dialog open={busDialogOpen} onOpenChange={setBusDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 ml-2" />إضافة باص</Button>
            </DialogTrigger>
            <DialogContent dir="rtl">
              <DialogHeader><DialogTitle>إضافة باص جديد</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div><Label>اسم الباص</Label><Input value={busForm.bus_name} onChange={e => setBusForm(f => ({ ...f, bus_name: e.target.value }))} placeholder="مثال: باص 1" /></div>
                <div><Label>اسم السائق</Label><Input value={busForm.driver_name} onChange={e => setBusForm(f => ({ ...f, driver_name: e.target.value }))} /></div>
                <div><Label>هاتف السائق</Label><Input value={busForm.driver_phone} onChange={e => setBusForm(f => ({ ...f, driver_phone: e.target.value }))} /></div>
                <div><Label>السعة</Label><Input type="number" min={1} value={busForm.capacity} onChange={e => setBusForm(f => ({ ...f, capacity: Math.max(1, parseInt(e.target.value, 10) || 1) }))} /></div>
                <Button className="w-full" onClick={() => addBusMutation.mutate()} disabled={!busForm.bus_name || addBusMutation.isPending}>
                  {addBusMutation.isPending ? "جارٍ الإضافة..." : "إضافة"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Dashboard Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">عدد الباصات</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{buses.length}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">طلاب معيّنون</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{totalAssigned}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">بدون باص</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-destructive">{unassignedCount > 0 ? unassignedCount : 0}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">نسبة التعيين</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{totalStudents > 0 ? Math.round((totalAssigned / totalStudents) * 100) : 0}%</p></CardContent></Card>
      </div>

      {/* Buses list */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {buses.map((bus: any) => {
          const busAssignments = getAssignmentsForBus(bus.id);
          const status = getCapacityStatus(bus.id, bus.capacity);
          return (
            <Card key={bus.id}>
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-2">
                  <Bus className="w-5 h-5 text-primary" />
                  <CardTitle className="text-base">{bus.bus_name}</CardTitle>
                </div>
                <div className="flex gap-1">
                  {canManage && (
                    <>
                      <Button aria-label="إضافة" variant="ghost" size="icon" onClick={() => { setSelectedBusId(bus.id); resetAssignDialog(); setAssignDialogOpen(true); }}>
                        <UserPlus className="w-4 h-4" />
                      </Button>
                      <Button aria-label="تعديل" title="تعديل بيانات الباص" variant="ghost" size="icon" onClick={() => setEditBus({ id: bus.id, bus_name: bus.bus_name || "", driver_name: bus.driver_name || "", driver_phone: bus.driver_phone || "", capacity: bus.capacity || 30 })}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        aria-label="حذف"
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          if (window.confirm(`هل أنت متأكد من حذف «${bus.bus_name}» وإلغاء ارتباط طلابه؟`)) {
                            deleteBusMutation.mutate(bus.id);
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {bus.driver_name && <p className="text-sm text-muted-foreground">السائق: {bus.driver_name} {bus.driver_phone && `| ${bus.driver_phone}`}</p>}
                <div className="flex items-center gap-2">
                  <Badge variant={status.color}>{status.label}</Badge>
                  <span className="text-sm text-muted-foreground">{busAssignments.length}/{bus.capacity}</span>
                </div>
                <Progress value={Math.min(status.percent, 100)} className="h-2" />
                {/* Export PDF */}
                <Button variant="outline" size="sm" className="w-full" onClick={() => {
                  const doc = new jsPDF({ putOnlyUsedFonts: true });
                  doc.text(bus.bus_name, 14, 15);
                  if (bus.driver_name) doc.text(`Driver: ${bus.driver_name} | ${bus.driver_phone || ""}`, 14, 23);
                  const rows = busAssignments.map((a: any, i: number) => [
                    String(i + 1),
                    a.students?.full_name || "",
                    a.students?.guardian_name || "",
                    getDisplayPhone(a),
                  ]);
                  autoTable(doc, { startY: 30, head: [["#", "Student", "Guardian", "Phone"]], body: rows });
                  doc.save(`${bus.bus_name}.pdf`);
                }}>
                  <Download className="w-3 h-3 ml-1" />تصدير PDF
                </Button>

                {busAssignments.length > 0 && (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>الطالب</TableHead>
                        <TableHead>ولي الأمر</TableHead>
                        <TableHead>الهاتف</TableHead>
                        {canManage && <TableHead className="w-10"></TableHead>}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {busAssignments.map((a: any) => (
                        <TableRow key={a.id}>
                          <TableCell className="text-sm"><StudentNameLink studentId={a.student_id} studentName={a.students?.full_name || "—"} /></TableCell>
                          <TableCell className="text-sm text-muted-foreground">{a.students?.guardian_name || "—"}</TableCell>
                          <TableCell className="text-sm text-muted-foreground" dir="ltr">
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              {getDisplayPhone(a)}
                            </span>
                          </TableCell>
                          {canManage && (
                            <TableCell>
                              <Button aria-label="حذف من الباص" title="حذف من الباص" variant="ghost" size="icon" onClick={() => setRemoveTarget(a)}>
                                <UserMinus className="w-4 h-4 text-destructive" />
                              </Button>
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={!!editBus} onOpenChange={(o) => { if (!o) setEditBus(null); }}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>تعديل بيانات الباص</DialogTitle></DialogHeader>
          {editBus && (
            <div className="space-y-4">
              <div><Label>اسم الباص</Label><Input value={editBus.bus_name} onChange={e => setEditBus({ ...editBus, bus_name: e.target.value })} /></div>
              <div><Label>اسم السائق</Label><Input value={editBus.driver_name} onChange={e => setEditBus({ ...editBus, driver_name: e.target.value })} /></div>
              <div><Label>هاتف السائق</Label><Input value={editBus.driver_phone} onChange={e => setEditBus({ ...editBus, driver_phone: e.target.value })} /></div>
              <div><Label>السعة (عدد المقاعد)</Label><Input type="number" min={1} value={editBus.capacity} onChange={e => setEditBus({ ...editBus, capacity: parseInt(e.target.value) || 0 })} />
                <p className="text-xs text-muted-foreground mt-1">المسجلون حالياً: {getAssignmentsForBus(editBus.id).length}</p></div>
              <Button className="w-full" onClick={() => editBusMutation.mutate()} disabled={!editBus.bus_name.trim() || editBus.capacity < 1 || editBusMutation.isPending}>
                {editBusMutation.isPending ? "جارٍ الحفظ..." : "حفظ التعديلات"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Assign Student Dialog */}
      <Dialog open={assignDialogOpen} onOpenChange={(open) => { setAssignDialogOpen(open); if (!open) resetAssignDialog(); }}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>تعيين طالب للباص</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>الباص</Label>
              <Select value={selectedBusId || ""} onValueChange={setSelectedBusId}>
                <SelectTrigger><SelectValue placeholder="اختر الباص" /></SelectTrigger>
                <SelectContent>{buses.map((b: any) => <SelectItem key={b.id} value={b.id}>{b.bus_name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <Label>الطالب</Label>
              <Input value={studentSearch} onChange={(e) => setStudentSearch(e.target.value)} placeholder="ابحث باسم الطالب أو جوال ولي الأمر" className="mb-2" />
              <Select value={selectedStudentId} onValueChange={setSelectedStudentId}>
                <SelectTrigger><SelectValue placeholder={`اختر الطالب (${unassignedStudents.length})`} /></SelectTrigger>
                <SelectContent>{unassignedStudents.length === 0 ? <div className="p-2 text-sm text-muted-foreground">لا توجد نتائج</div> : unassignedStudents.map((s: any) => <SelectItem key={s.id} value={s.id}>{s.full_name}{s.status === "inactive" ? " (غير نشط)" : ""}</SelectItem>)}</SelectContent>
              </Select>
            </div>

            {selectedStudentId && (
              <>
                <div>
                  <Label>اسم ولي الأمر</Label>
                  <Input value={guardianName} readOnly className="bg-muted/50" />
                </div>
                <div>
                  <Label>رقم ولي الأمر <span className="text-destructive">*</span></Label>
                  <Input
                    value={guardianPhone}
                    onChange={(e) => { setGuardianPhone(e.target.value); setPhoneError(""); }}
                    placeholder="أدخل رقم ولي الأمر"
                    dir="ltr"
                    className={phoneError ? "border-destructive" : ""}
                  />
                  {phoneError && <p className="text-sm text-destructive mt-1">{phoneError}</p>}
                  {!guardianPhone && <p className="text-sm text-muted-foreground mt-1">يجب إدخال رقم ولي الأمر لإتمام تسجيل الطالب في الباص.</p>}
                </div>
              </>
            )}

            {selectedBusId && (() => {
              const bus = buses.find((b: any) => b.id === selectedBusId);
              const count = getAssignmentsForBus(selectedBusId).length;
              if (bus && count >= bus.capacity) return <p className="text-sm text-destructive font-medium">⚠️ السعة ممتلئة</p>;
              return null;
            })()}
            <Button
              className="w-full"
              onClick={() => assignMutation.mutate()}
              disabled={!selectedBusId || !selectedStudentId || !guardianPhone.trim() || assignMutation.isPending}
            >
              {assignMutation.isPending ? "جارٍ التعيين..." : "تعيين"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirm remove student from bus */}
      <AlertDialog open={!!removeTarget} onOpenChange={(open) => { if (!open) setRemoveTarget(null); }}>
        <AlertDialogContent dir="rtl">
          <AlertDialogHeader>
            <AlertDialogTitle>حذف الطالب من الباص</AlertDialogTitle>
            <AlertDialogDescription>
              سيتم حذف «{removeTarget?.students?.full_name || "الطالب"}» من هذا الباص. يمكنك إعادة تعيينه لاحقًا.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>إلغاء</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => { if (removeTarget) unassignMutation.mutate(removeTarget.id); setRemoveTarget(null); }}
            >
              حذف
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Buses;
