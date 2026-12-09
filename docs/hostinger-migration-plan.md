# خطة نقل واستضافة نظام مجمع حلق جامع حويلان (Hostinger KVM VPS)

تاريخ الإعداد: 9 ديسمبر 2026
المرجع البرمجي: فرع `fix/security-integrity-performance-audit` (الالتزام `741f397`) في مستودع `abdullahaldekil-lab/quran-circle`.

---

## 1. الوضع الحالي للنظام (قبل النقل)

- **الرابط الحي الحالي:** `https://quran-circle.enter.com.sa`
- **مشروع Supabase الحالي (Lovable Cloud):**
  - Project ID: `ijzivmrodhxtjnjxsgvo`
  - API URL: `https://ijzivmrodhxtjnjxsgvo.supabase.co`
- **المكدس التقني:** React 18 + TypeScript + Vite + Tailwind/shadcn + Capacitor (Android/iOS) + Supabase (PostgreSQL + Auth + Storage + Realtime + 13 Deno Edge Functions).
- **ملاحظة المفتاح المفحوص سابقًا (`sb_publishable_...`):** تم التحقق منه أمام `https://ijzivmrodhxtjnjxsgvo.supabase.co/auth/v1/settings` وأعاد `401` (يتبع لمشروع Supabase مختلف)، بينما المفتاح الحالي في `.env` أعاد `200`.

### ملخص الإصلاحات التي أُنجزت ومُثبّتة على الفرع `fix/security-integrity-performance-audit`
- إغلاق ثغرة Stored XSS في طباعة استمارات التسجيل (`EnrollmentCombinedPrint.tsx`، `EnrollmentPrintTemplate.tsx`).
- تحويل `useRole` و`usePermissions` و`ProtectedRoute` إلى الإغلاق الافتراضي (Fail-Closed)، إزالة التسجيل المفتوح للعاملين في `Auth.tsx`، وتقييد صفحات أولياء الأمور بالحسابات المعتمدة والروابط النشطة.
- تحصين وظائف الخادم (`manage-users`, `send-bulk-email`, `send-notification`, `staff-qr-checkin`, `generate-quiz`, `generate-program-quiz`, `check-absence-warnings`, `task-reminders`, `himmah-send-code`, `_shared/cron-auth.ts`).
- إضافة ترحيل أمان قاعدة البيانات `drizzle/migrations/0042_security_hardening.sql` (حذف دوال يوم الهمة القديمة v1، إصلاح `guardian_trip_ids` IDOR، قصر `can_purge_students` على المدير النشط، تحصين `himmah_attendance_bulk` و`notify_guardian_edit`، قيد `amount > 0`).
- إصلاحات المنطق وسلامة البيانات: التسميع اليومي (`Recitation.tsx`)، التحضير (`Attendance.tsx`)، مدارج (`MadarijEnrollment.tsx`, `Madarij.tsx`, `AnnualPlanDialog.tsx`)، يوم الهمة (`HimmahDay.tsx`, `TimedRecitation.tsx`)، المالية (`Finance.tsx`)، الباصات (`Buses.tsx`)، الأرشفة (`DataArchive.tsx`)، وتوحيد توقيت الرياض.
- تقسيم الحزم على مستوى المسارات (`React.lazy` + `manualChunks`): انخفاض الحزمة الابتدائية الرئيسية من **4.84 MB** إلى **345 kB** (~93%).
- **حالة الاختبارات والبناء:** `typecheck` ناجح (0 أخطاء)، `lint` ناجح (0 أخطاء)، Vitest ناجح (**388 اختبارًا في 34 ملفًا**)، `vite build` ناجح.

---

## 2. مواصفات الاستضافة المطلوبة على Hostinger

> **تنبيه مهم:** لا تشترِ الاستضافة المشتركة (Web Hosting / Business Hosting) لأنها لا تشغّل Docker ولا Supabase Self-Hosted ولا وظائف Deno. المطلوب هو **KVM VPS**.

| الباقة | المواصفات | الملاءمة | التوصية |
| --- | --- | --- | --- |
| **KVM 2** | 2 vCPU · **8 GB RAM** · 100 GB NVMe · 8 TB | الحد الأدنى العملي (~500–800 طالب و50–80 متزامنًا) | اقتصادي كبداية |
| **KVM 4** | 4 vCPU · **16 GB RAM** · 200 GB NVMe · 16 TB | مريح جدًا لـ 1,000–3,000+ طالب، ذروة يوم الهمة، الصوتيات، المستندات، والنسخ الاحتياطي | **الموصى به للإنتاج** |

### إعدادات الشراء الموصى بها
- **نظام التشغيل:** `Ubuntu 24.04 LTS` (أو قالب `Ubuntu 24.04 with Docker`).
- **مركز البيانات:** **Germany (Frankfurt)** أو **France** (الأقرب للسعودية ~70–90ms).
- **النسخ الاحتياطي:** تفعيل Backups في Hostinger + نسخ احتياطي يومي لقاعدة البيانات خارج السيرفر (Cloudflare R2 أو Backblaze B2).
- **الدومين:** شراء نطاق خاص باسم **حويلان** (مثلاً `huwaylan.sa` أو `huwaylan.org.sa` أو `huwaylan.com`) ويفضّل ربطه عبر Cloudflare المجاني للحماية والسرعة.

> **خيار بديل هجين (أقل صيانة):** واجهة React على Cloudflare Pages أو KVM 1 + مشروع **Supabase Cloud Pro ($25/شهر)** خاص بكم مباشرة لتفادي إدارة تحديثات Supabase وDocker يدويًا.

---

## 3. سجلات DNS المطلوبة للدومين الجديد

| النوع | الاسم | القيمة | الغرض |
| --- | --- | --- | --- |
| `A` | `@` | `<VPS_IP>` | الواجهة الرئيسية `https://<domain>` |
| `A` | `www` | `<VPS_IP>` | إعادة توجيه إلى `https://<domain>` |
| `A` | `api` | `<VPS_IP>` | خادم Supabase (`https://api.<domain>`) |
| `MX` / `TXT` | حسب Resend | SPF + DKIM + DMARC | إرسال البريد الجماعي من `admin@<domain>` |

> **أمان:** لا تكشف Supabase Studio على DNS عام؛ افتحه عبر SSH Tunnel فقط عند الحاجة:
> `ssh -L 3000:127.0.0.1:3000 deploy@<VPS_IP>`

---

## 4. تجهيز السيرفر وتأمينه (Ubuntu 24.04)

```bash
ssh root@<VPS_IP>

apt update && apt upgrade -y
timedatectl set-timezone Asia/Riyadh

adduser deploy
usermod -aG sudo deploy

apt install -y ufw fail2ban git curl unzip
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

curl -fsSL https://get.docker.com | sh
usermod -aG docker deploy
```

> لا تفتح منفذ `5432` (PostgreSQL) أو `8000` (Kong) للعامة في `ufw`.

---

## 5. تنصيب Supabase Self-Hosted

```bash
su - deploy
mkdir -p ~/huwaylan && cd ~/huwaylan
git clone --depth 1 https://github.com/supabase/supabase
mkdir -p supabase-project
cp -rf supabase/docker/* supabase-project/
cp supabase/docker/.env.example supabase-project/.env
```

### توليد الأسرار المطلوبة
```bash
openssl rand -hex 32    # POSTGRES_PASSWORD
openssl rand -base64 48 # JWT_SECRET (أطول من 32 حرفًا)
openssl rand -hex 32    # CRON_SECRET
```

### القيم الأساسية في `~/huwaylan/supabase-project/.env`
- `POSTGRES_PASSWORD=<قيمة قوية>`
- `JWT_SECRET=<قيمة قوية>`
- `ANON_KEY` و `SERVICE_ROLE_KEY`: يُولّدان من نفس `JWT_SECRET`.
- `SITE_URL=https://<domain>`
- `ADDITIONAL_REDIRECT_URLS=https://<domain>/**`
- `API_EXTERNAL_URL=https://api.<domain>`
- `SUPABASE_PUBLIC_URL=https://api.<domain>`
- SMTP عبر Resend: `SMTP_HOST=smtp.resend.com`، `SMTP_PORT=465`، `SMTP_USER=resend`، `SMTP_PASS=<RESEND_API_KEY>`، `SMTP_ADMIN_EMAIL=admin@<domain>`.
- متغيرات حاوية `functions` في `docker-compose.yml`:
  - `CRON_SECRET`
  - `RESEND_API_KEY`
  - `GEMINI_API_KEY` *(بديل `LOVABLE_API_KEY`)*
  - `WHATSAPP_API_URL` و `WHATSAPP_API_TOKEN` *(اختياري عند توفر بوابة واتساب)*
- ربط مجلد `supabase/functions` داخل حاوية `functions` على `/home/deno/functions`.
- تقييد منفذ Kong على `127.0.0.1:8000:8000`.

```bash
cd ~/huwaylan/supabase-project
docker compose pull
docker compose up -d
```

---

## 6. تصدير واستيراد كامل البيانات والملفات من المشروع القديم (`ijzivmrodhxtjnjxsgvo`)

> **شرط أساسي:** توفر صلاحية Owner/Admin للمشروع القديم للحصول على `OLD_DB_URI` و`OLD_SERVICE_ROLE_KEY`.

### أ) سحب البيانات من المشروع القديم
```bash
pg_dump "<OLD_DB_URI>" --schema=public --no-owner --no-privileges -f backup_public.sql

pg_dump "<OLD_DB_URI>" --data-only \
  --table=auth.users \
  --table=auth.identities \
  --disable-triggers -f backup_auth_data.sql

pg_dump "<OLD_DB_URI>" --data-only \
  --table=storage.buckets \
  --table=storage.objects \
  --disable-triggers -f backup_storage_meta.sql
```

### ب) الاستيراد في السيرفر الجديد وتطبيق الترحيل الأمني `0042`
```bash
docker exec -i supabase-db psql -U postgres -d postgres < backup_public.sql
docker exec -i supabase-db psql -U postgres -d postgres < backup_auth_data.sql
docker exec -i supabase-db psql -U postgres -d postgres < backup_storage_meta.sql
docker exec -i supabase-db psql -U postgres -d postgres < ~/huwaylan/app/drizzle/migrations/0042_security_hardening.sql
```

### ج) نقل ملفات Storage وتحديث الروابط داخل قاعدة البيانات
1. تنزيل جميع ملفات الـ Buckets (`documents`, `avatars`, إلخ) من المشروع القديم ورفعها بنفس المسارات إلى السيرفر الجديد.
2. تحديث الروابط المخزّنة في الجداول:
```sql
UPDATE public.documents
SET file_url = replace(file_url, 'https://ijzivmrodhxtjnjxsgvo.supabase.co', 'https://api.<domain>'),
    external_url = replace(external_url, 'https://ijzivmrodhxtjnjxsgvo.supabase.co', 'https://api.<domain>')
WHERE file_url LIKE '%ijzivmrodhxtjnjxsgvo.supabase.co%'
   OR external_url LIKE '%ijzivmrodhxtjnjxsgvo.supabase.co%';

UPDATE public.profiles
SET avatar_url = replace(avatar_url, 'https://ijzivmrodhxtjnjxsgvo.supabase.co', 'https://api.<domain>')
WHERE avatar_url LIKE '%ijzivmrodhxtjnjxsgvo.supabase.co%';
```

---

## 7. الملفات التي يلزم تحديثها في الكود عند الانتقال للدومين الجديد

1. **فك الارتباط بـ Lovable AI Gateway (`LOVABLE_API_KEY` → `GEMINI_API_KEY`):**
   - `supabase/functions/generate-quiz/index.ts`
   - `supabase/functions/generate-program-quiz/index.ts`
2. **استبدال الدومين `quran-circle.enter.com.sa` بدومين حويلان الجديد:**
   - `index.html` (روابط canonical وog:url وJSON-LD واستضافة `og:image` محليًا بدل رابط `storage.googleapis.com/gpt-engineer-file-uploads/...`)
   - `src/pages/Auth.tsx`
   - `src/pages/Enroll.tsx`
   - `src/pages/VerifyCertificate.tsx`
   - `supabase/functions/send-bulk-email/index.ts` (تحديث `from` إلى `admin@<domain>`)
   - `public/sitemap.xml` و `public/robots.txt`
3. **إعداد `.env.production` قبل البناء:**
   ```env
   VITE_SUPABASE_URL="https://api.<domain>"
   VITE_SUPABASE_PUBLISHABLE_KEY="<NEW_ANON_KEY>"
   ```
   ثم البناء: `npm ci && npm run build`.

---

## 8. خادم الويب وSSL التلقائي (`/etc/caddy/Caddyfile`)

```caddy
<domain> {
    root * /home/deploy/huwaylan/app/dist
    encode gzip zstd
    try_files {path} /index.html
    file_server

    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
        X-Content-Type-Options "nosniff"
        Referrer-Policy "no-referrer"
        X-Frame-Options "SAMEORIGIN"
    }
}

www.<domain> {
    redir https://<domain>{uri} permanent
}

api.<domain> {
    reverse_proxy 127.0.0.1:8000
}
```

---

## 9. المهام المجدولة (Cron) والنسخ الاحتياطي اليومي (`crontab -e`)

```cron
# مراقبة حضور الموظفين كل 5 دقائق (الأحد–الخميس)
*/5 12-22 * * 0-4 curl -sS -X POST -H "x-cron-secret: <CRON_SECRET>" https://api.<domain>/functions/v1/staff-attendance-monitor > /dev/null

# مراقبة حضور الطلاب كل 5 دقائق (الأحد–الخميس)
*/5 12-22 * * 0-4 curl -sS -X POST -H "x-cron-secret: <CRON_SECRET>" https://api.<domain>/functions/v1/student-attendance-monitor > /dev/null

# تذكيرات المهام كل ساعة
0 * * * * curl -sS -X POST -H "x-cron-secret: <CRON_SECRET>" https://api.<domain>/functions/v1/task-reminders > /dev/null

# فحص إنذارات الغياب يومياً 9 مساءً (الأحد–الخميس)
0 21 * * 0-4 curl -sS -X POST -H "x-cron-secret: <CRON_SECRET>" https://api.<domain>/functions/v1/check-absence-warnings > /dev/null

# أوسمة التميز الشهرية أول كل شهر 2 صباحاً
0 2 1 * * curl -sS -X POST -H "x-cron-secret: <CRON_SECRET>" https://api.<domain>/functions/v1/award-monthly-badges > /dev/null

# نسخ احتياطي يومي لقاعدة البيانات 3 فجراً (الاحتفاظ بآخر 14 يوماً)
0 3 * * * mkdir -p /home/deploy/backups && docker exec supabase-db pg_dump -U postgres -Fc postgres > /home/deploy/backups/db-$(date +\%F).dump && find /home/deploy/backups -name "db-*.dump" -mtime +14 -delete
```

---

## 10. قائمة التحقق قبل إطلاق النطاق الجديد

- [ ] تسجيل الدخول بحساب مدير ومعلم وولي أمر بنفس كلمات المرور القديمة.
- [ ] فتح المستندات والصور الشخصية من الرابط الجديد `api.<domain>`.
- [ ] التحقق من توقيت العصر والتحضير في الرياض (`Asia/Riyadh`).
- [ ] اختبار يوم الهمة وتصدير PDF وExcel.
- [ ] اختبار توليد اختبار ذكي عبر `GEMINI_API_KEY`.
- [ ] اختبار إرسال بريد جماعي عبر Resend من `admin@<domain>`.
- [ ] التحقق من عمل النسخ الاحتياطي التلقائي وسجلات `docker compose logs`.
