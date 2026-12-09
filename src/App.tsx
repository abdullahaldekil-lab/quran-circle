import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { useRole } from "@/hooks/useRole";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Suspense, lazy, useEffect } from "react";
import AppLayout from "@/components/AppLayout";

// Lightweight shell routes kept eager; all feature pages are code-split via React.lazy.
import Health from "./pages/Health";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import NotAuthorized from "./pages/NotAuthorized";

const GuardianAuth = lazy(() => import("./pages/GuardianAuth"));
const GuardianDashboard = lazy(() => import("./pages/GuardianDashboard"));
const GuardianChildProfile = lazy(() => import("./pages/GuardianChildProfile"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Students = lazy(() => import("./pages/Students"));
const Halaqat = lazy(() => import("./pages/Halaqat"));
const Recitation = lazy(() => import("./pages/Recitation"));
const Attendance = lazy(() => import("./pages/Attendance"));
const Instructions = lazy(() => import("./pages/Instructions"));
const StudentProfile = lazy(() => import("./pages/StudentProfile"));
const BulkImport = lazy(() => import("./pages/BulkImport"));
const Levels = lazy(() => import("./pages/Levels"));
const Rankings = lazy(() => import("./pages/Rankings"));
const Rewards = lazy(() => import("./pages/Rewards"));
const Trips = lazy(() => import("./pages/Trips"));
const Finance = lazy(() => import("./pages/Finance"));
const StrategicPlan = lazy(() => import("./pages/StrategicPlan"));
const KpiDashboard = lazy(() => import("./pages/KpiDashboard"));
const UserManagement = lazy(() => import("./pages/UserManagement"));
const ProfileSettings = lazy(() => import("./pages/ProfileSettings"));
const Documents = lazy(() => import("./pages/Documents"));
const Buses = lazy(() => import("./pages/Buses"));
const PreRegistration = lazy(() => import("./pages/PreRegistration"));
const Enroll = lazy(() => import("./pages/Enroll"));
const EnrollmentRequests = lazy(() => import("./pages/EnrollmentRequests"));
const Preparation = lazy(() => import("./pages/Preparation"));
const AcademicCalendar = lazy(() => import("./pages/AcademicCalendar"));
const DataArchive = lazy(() => import("./pages/DataArchive"));
const AttendanceAuditLog = lazy(() => import("./pages/AttendanceAuditLog"));
const Madarij = lazy(() => import("./pages/Madarij"));
const MadarijEnrollment = lazy(() => import("./pages/MadarijEnrollment"));
const PermissionsManagement = lazy(() => import("./pages/PermissionsManagement"));
const QuranNarration = lazy(() => import("./pages/QuranNarration"));
const ProgramQuiz = lazy(() => import("./pages/ProgramQuiz"));
const TalqeenHalaqat = lazy(() => import("./pages/TalqeenHalaqat"));
const TalqeenCurricula = lazy(() => import("./pages/TalqeenCurricula"));
const TalqeenPrograms = lazy(() => import("./pages/TalqeenPrograms"));
const TalqeenSupervisor = lazy(() => import("./pages/TalqeenSupervisor"));
const TeacherManagement = lazy(() => import("./pages/TeacherManagement"));
const NarrationSession = lazy(() => import("./pages/NarrationSession"));
const NarrationReports = lazy(() => import("./pages/NarrationReports"));
const StudentNarrationProgress = lazy(() => import("./pages/StudentNarrationProgress"));
const StaffAttendance = lazy(() => import("./pages/StaffAttendance"));
const StaffAttendanceLog = lazy(() => import("./pages/StaffAttendanceLog"));
const StaffShiftManagement = lazy(() => import("./pages/StaffShiftManagement"));
const StaffQrManagement = lazy(() => import("./pages/StaffQrManagement"));
const StaffQrCheckin = lazy(() => import("./pages/StaffQrCheckin"));
const NotificationTemplates = lazy(() => import("./pages/NotificationTemplates"));
const NotificationLog = lazy(() => import("./pages/NotificationLog"));
const NotificationPreferences = lazy(() => import("./pages/NotificationPreferences"));
const SendNotification = lazy(() => import("./pages/SendNotification"));
const BulkEmail = lazy(() => import("./pages/BulkEmail"));
const Excellence = lazy(() => import("./pages/Excellence"));
const ExcellenceSession = lazy(() => import("./pages/ExcellenceSession"));
const ExcellenceReports = lazy(() => import("./pages/ExcellenceReports"));
const ExcellenceTracks = lazy(() => import("./pages/ExcellenceTracks"));
const DistinguishedStudents = lazy(() => import("./pages/DistinguishedStudents"));
const ExcellenceTrackSettings = lazy(() => import("./pages/ExcellenceTrackSettings"));
const ExcellenceComparison = lazy(() => import("./pages/ExcellenceComparison"));
const InactiveStudents = lazy(() => import("./pages/InactiveStudents"));
const StudentQuiz = lazy(() => import("./pages/StudentQuiz"));
const QuizResults = lazy(() => import("./pages/QuizResults"));
const QuizComparison = lazy(() => import("./pages/QuizComparison"));
const NarrationTest = lazy(() => import("./pages/NarrationTest"));
const ReviewTest = lazy(() => import("./pages/ReviewTest"));
const NarrationStats = lazy(() => import("./pages/NarrationStats"));
const NarrationTestSettings = lazy(() => import("./pages/NarrationTestSettings"));
const StudentAttendanceReport = lazy(() => import("@/pages/StudentAttendanceReport"));
const StudentAnnualPlan = lazy(() => import("@/pages/StudentAnnualPlan"));
const MadarijReport = lazy(() => import("@/pages/MadarijReport"));
const ProgramsOverview = lazy(() => import("@/pages/ProgramsOverview"));
const WorkHub = lazy(() => import("@/pages/WorkHub"));
const EnrollmentForm = lazy(() => import("./pages/EnrollmentForm"));
const VerifyCertificate = lazy(() => import("./pages/VerifyCertificate"));
const GuardianMessages = lazy(() => import("./pages/guardian/GuardianMessages"));
const GuardianExcuses = lazy(() => import("./pages/guardian/GuardianExcuses"));
const GuardianSettings = lazy(() => import("./pages/guardian/GuardianSettings"));
const GuardianEvaluation = lazy(() => import("./pages/guardian/GuardianEvaluation"));
const GuardianMessagesAdmin = lazy(() => import("./pages/admin/GuardianMessagesAdmin"));
const GuardianWhatsapp = lazy(() => import("./pages/admin/GuardianWhatsapp"));
const GuardianWeeklyReport = lazy(() => import("./pages/GuardianWeeklyReport"));
const GuardiansManagement = lazy(() => import("./pages/GuardiansManagement"));
const BehaviorEvaluation = lazy(() => import("./pages/BehaviorEvaluation"));
const WeeklyAttendancePdf = lazy(() => import("./pages/WeeklyAttendancePdf"));
const HalaqaAttendanceRanking = lazy(() => import("./pages/HalaqaAttendanceRanking"));
const BusDailyLog = lazy(() => import("./pages/BusDailyLog"));
const GuardianExcusesAdmin = lazy(() => import("./pages/admin/GuardianExcusesAdmin"));
const TeacherEvaluationsReport = lazy(() => import("./pages/admin/TeacherEvaluationsReport"));
const GuardianApprovals = lazy(() => import("./pages/admin/GuardianApprovals"));
const GuardianLinkRequest = lazy(() => import("./pages/guardian/GuardianLinkRequest"));
const ExternalReviewer = lazy(() => import("./pages/ExternalReviewer"));
const StudentPortal = lazy(() => import("./pages/StudentPortal"));
const SummerPrograms = lazy(() => import("./pages/SummerPrograms"));
const ProgramMaterials = lazy(() => import("./pages/ProgramMaterials"));
const TarbawiPrograms = lazy(() => import("./pages/TarbawiPrograms"));
const TarbawiFollowUp = lazy(() => import("./pages/TarbawiFollowUp"));
const TarbawiExams = lazy(() => import("./pages/TarbawiExams"));
const TarbawiLeaderboard = lazy(() => import("./pages/TarbawiLeaderboard"));
const TarbawiReports = lazy(() => import("./pages/TarbawiReports"));
const TarbawiSurveys = lazy(() => import("./pages/TarbawiSurveys"));
const TarbawiCalendar = lazy(() => import("./pages/TarbawiCalendar"));
const TarbawiStudentHistory = lazy(() => import("./pages/TarbawiStudentHistory"));
const TarbawiPracticeQuiz = lazy(() => import("./pages/TarbawiPracticeQuiz"));
const NazemExport = lazy(() => import("./pages/NazemExport"));
const StudentTrack = lazy(() => import("./pages/StudentTrack"));
const AttendanceOverview = lazy(() => import("./pages/AttendanceOverview"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const HimmahDayPage = lazy(() => import("./pages/HimmahDay"));
const HimmahRegister = lazy(() => import("./pages/HimmahRegister"));
const HimmahDisplay = lazy(() => import("./pages/HimmahDisplay"));

const PageLoader = () => (
  <div className="min-h-[40vh] flex items-center justify-center">
    <p className="text-muted-foreground text-sm">جارٍ تحميل الصفحة...</p>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 30000,
    },
  },
});

const ProtectedRoute = ({ children, path }: { children: React.ReactNode; path?: string }) => {
  const { session, profile, loading } = useAuth();
  const { hasAccess } = useRole();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">جارٍ تحميل الجلسة...</p>
      </div>
    );
  }

  if (!session) return <Navigate to="/auth" replace />;
  if (!profile || profile.active === false) return <Navigate to="/not-authorized" replace />;
  if (path && !hasAccess(path)) return <Navigate to="/not-authorized" replace />;
  return <AppLayout>{children}</AppLayout>;
};

const AppRoutes = () => {
  // Log unhandled promise rejections without silencing browser/monitoring diagnostics
  useEffect(() => {
    const handler = (e: PromiseRejectionEvent) => {
      console.error("Unhandled rejection:", e.reason);
    };
    window.addEventListener("unhandledrejection", handler);
    return () => window.removeEventListener("unhandledrejection", handler);
  }, []);

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Safe boot - no auth, no DB */}
        <Route path="/health" element={<Health />} />

        {/* Public routes */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/guardian-auth" element={<GuardianAuth />} />
        <Route path="/guardian" element={<GuardianDashboard />} />
        <Route path="/guardian/child/:id" element={<GuardianChildProfile />} />
        <Route path="/guardian/messages" element={<GuardianMessages />} />
        <Route path="/guardian/excuses" element={<GuardianExcuses />} />
        <Route path="/guardian/evaluation" element={<GuardianEvaluation />} />
        <Route path="/guardian/settings" element={<GuardianSettings />} />
        <Route path="/guardian/link-request" element={<GuardianLinkRequest />} />
        <Route path="/enroll" element={<Enroll />} />
        <Route path="/verify-certificate" element={<VerifyCertificate />} />
        <Route path="/verify-certificate/:number" element={<VerifyCertificate />} />
        <Route path="/external-reviewer/:token" element={<ExternalReviewer />} />
        <Route path="/himmah-register/:dayId/:invite" element={<HimmahRegister />} />
        <Route path="/himmah-display/:dayId/:displayKey" element={<HimmahDisplay />} />
        <Route path="/student-portal" element={<StudentPortal />} />
        <Route path="/student-portal/:code" element={<StudentPortal />} />

        {/* Protected routes */}
        <Route path="/dashboard" element={<ProtectedRoute path="/dashboard"><Dashboard /></ProtectedRoute>} />
        <Route path="/admin-dashboard" element={<ProtectedRoute path="/admin-dashboard"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute path="/students"><Students /></ProtectedRoute>} />
        <Route path="/students/:id" element={<ProtectedRoute path="/students"><StudentProfile /></ProtectedRoute>} />
        <Route path="/inactive-students" element={<ProtectedRoute path="/students"><InactiveStudents /></ProtectedRoute>} />
        <Route path="/halaqat" element={<ProtectedRoute path="/halaqat"><Halaqat /></ProtectedRoute>} />
        <Route path="/teacher-management" element={<ProtectedRoute path="/teacher-management"><TeacherManagement /></ProtectedRoute>} />
        <Route path="/recitation" element={<ProtectedRoute path="/recitation"><Recitation /></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute path="/attendance"><Attendance /></ProtectedRoute>} />
        <Route path="/instructions" element={<ProtectedRoute path="/instructions"><Instructions /></ProtectedRoute>} />
        <Route path="/bulk-import" element={<ProtectedRoute path="/bulk-import"><BulkImport /></ProtectedRoute>} />
        <Route path="/levels" element={<ProtectedRoute path="/levels"><Levels /></ProtectedRoute>} />
        <Route path="/rankings" element={<ProtectedRoute path="/rankings"><Rankings /></ProtectedRoute>} />
        <Route path="/rewards" element={<ProtectedRoute path="/rewards"><Rewards /></ProtectedRoute>} />
        <Route path="/trips" element={<ProtectedRoute path="/trips"><Trips /></ProtectedRoute>} />
        <Route path="/bus-daily-log" element={<ProtectedRoute path="/bus-daily-log"><BusDailyLog /></ProtectedRoute>} />
        <Route path="/guardians-management" element={<ProtectedRoute path="/guardians-management"><GuardiansManagement /></ProtectedRoute>} />
        <Route path="/behavior-evaluation" element={<ProtectedRoute path="/behavior-evaluation"><BehaviorEvaluation /></ProtectedRoute>} />
        <Route path="/weekly-attendance-pdf" element={<ProtectedRoute path="/weekly-attendance-pdf"><WeeklyAttendancePdf /></ProtectedRoute>} />
        <Route path="/guardian-weekly-report" element={<ProtectedRoute path="/guardian-weekly-report"><GuardianWeeklyReport /></ProtectedRoute>} />
        <Route path="/halaqa-attendance-ranking" element={<ProtectedRoute path="/halaqa-attendance-ranking"><HalaqaAttendanceRanking /></ProtectedRoute>} />
        <Route path="/finance" element={<ProtectedRoute path="/finance"><Finance /></ProtectedRoute>} />
        <Route path="/strategic-plan" element={<ProtectedRoute path="/strategic-plan"><StrategicPlan /></ProtectedRoute>} />
        <Route path="/strategy" element={<ProtectedRoute path="/strategic-plan"><StrategicPlan /></ProtectedRoute>} />
        <Route path="/kpi-dashboard" element={<ProtectedRoute path="/kpi-dashboard"><KpiDashboard /></ProtectedRoute>} />
        <Route path="/user-management" element={<ProtectedRoute path="/user-management"><UserManagement /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute path="/profile"><ProfileSettings /></ProtectedRoute>} />
        <Route path="/documents" element={<ProtectedRoute path="/documents"><Documents /></ProtectedRoute>} />
        <Route path="/buses" element={<ProtectedRoute path="/buses"><Buses /></ProtectedRoute>} />
        <Route path="/pre-registration" element={<ProtectedRoute path="/pre-registration"><PreRegistration /></ProtectedRoute>} />
        <Route path="/enrollment-requests" element={<ProtectedRoute path="/enrollment-requests"><EnrollmentRequests /></ProtectedRoute>} />
        <Route path="/preparation" element={<ProtectedRoute path="/preparation"><Preparation /></ProtectedRoute>} />
        <Route path="/academic-calendar" element={<ProtectedRoute path="/academic-calendar"><AcademicCalendar /></ProtectedRoute>} />
        <Route path="/data-archive" element={<ProtectedRoute path="/data-archive"><DataArchive /></ProtectedRoute>} />
        <Route path="/attendance-audit" element={<ProtectedRoute path="/attendance-audit"><AttendanceAuditLog /></ProtectedRoute>} />
        <Route path="/madarij" element={<ProtectedRoute path="/madarij"><Madarij /></ProtectedRoute>} />
        <Route path="/madarij/:enrollmentId" element={<ProtectedRoute path="/madarij"><MadarijEnrollment /></ProtectedRoute>} />
        <Route path="/madarij-report" element={<ProtectedRoute path="/madarij-report"><MadarijReport /></ProtectedRoute>} />
        <Route path="/student-annual-plan/:studentId" element={<ProtectedRoute path="/madarij"><StudentAnnualPlan /></ProtectedRoute>} />
        <Route path="/permissions-management" element={<ProtectedRoute path="/permissions-management"><PermissionsManagement /></ProtectedRoute>} />
        <Route path="/talqeen-halaqat" element={<ProtectedRoute path="/halaqat"><TalqeenHalaqat /></ProtectedRoute>} />
        <Route path="/talqeen-curricula" element={<ProtectedRoute path="/halaqat"><TalqeenCurricula /></ProtectedRoute>} />
        <Route path="/talqeen-programs" element={<ProtectedRoute path="/talqeen-programs"><TalqeenPrograms /></ProtectedRoute>} />
        <Route path="/talqeen-supervisor" element={<ProtectedRoute path="/talqeen-supervisor"><TalqeenSupervisor /></ProtectedRoute>} />
        <Route path="/quran-narration" element={<ProtectedRoute path="/quran-narration"><QuranNarration /></ProtectedRoute>} />
        <Route path="/quran-narration/himmah" element={<ProtectedRoute path="/quran-narration"><HimmahDayPage /></ProtectedRoute>} />
        <Route path="/program-quiz" element={<ProtectedRoute path="/program-quiz"><ProgramQuiz /></ProtectedRoute>} />
        <Route path="/quran-narration/:sessionId" element={<ProtectedRoute path="/quran-narration"><NarrationSession /></ProtectedRoute>} />
        <Route path="/quran-narration/reports" element={<ProtectedRoute path="/quran-narration"><NarrationReports /></ProtectedRoute>} />
        <Route path="/students/:id/track" element={<ProtectedRoute path="/students"><StudentTrack /></ProtectedRoute>} />
        <Route path="/attendance-overview" element={<ProtectedRoute path="/attendance-overview"><AttendanceOverview /></ProtectedRoute>} />
        <Route path="/students/:id/narration-progress" element={<ProtectedRoute path="/students"><StudentNarrationProgress /></ProtectedRoute>} />
        <Route path="/narration-test" element={<ProtectedRoute path="/quran-narration"><NarrationTest /></ProtectedRoute>} />
        <Route path="/review-test" element={<ProtectedRoute path="/quran-narration"><ReviewTest /></ProtectedRoute>} />
        <Route path="/narration-stats" element={<ProtectedRoute path="/quran-narration"><NarrationStats /></ProtectedRoute>} />
        <Route path="/narration-test-settings" element={<ProtectedRoute path="/quran-narration"><NarrationTestSettings /></ProtectedRoute>} />
        <Route path="/student-quiz" element={<ProtectedRoute path="/recitation"><StudentQuiz /></ProtectedRoute>} />
        <Route path="/quiz-results" element={<ProtectedRoute path="/quiz-results"><QuizResults /></ProtectedRoute>} />
        <Route path="/quiz-comparison" element={<ProtectedRoute path="/quiz-comparison"><QuizComparison /></ProtectedRoute>} />

        <Route path="/excellence" element={<ProtectedRoute path="/excellence"><Excellence /></ProtectedRoute>} />
        <Route path="/excellence/:sessionId" element={<ProtectedRoute path="/excellence"><ExcellenceSession /></ProtectedRoute>} />
        <Route path="/excellence/reports" element={<ProtectedRoute path="/excellence"><ExcellenceReports /></ProtectedRoute>} />
        <Route path="/excellence/tracks" element={<ProtectedRoute path="/excellence"><ExcellenceTracks /></ProtectedRoute>} />
        <Route path="/excellence/distinguished" element={<ProtectedRoute path="/excellence"><DistinguishedStudents /></ProtectedRoute>} />
        <Route path="/excellence/track-settings" element={<ProtectedRoute path="/excellence"><ExcellenceTrackSettings /></ProtectedRoute>} />
        <Route path="/excellence-comparison" element={<ProtectedRoute path="/excellence-comparison"><ExcellenceComparison /></ProtectedRoute>} />

        <Route path="/student-attendance-report" element={<ProtectedRoute path="/student-attendance-report"><StudentAttendanceReport /></ProtectedRoute>} />
        <Route path="/staff-attendance" element={<ProtectedRoute path="/staff-attendance"><StaffAttendance /></ProtectedRoute>} />
        <Route path="/staff-attendance-log" element={<ProtectedRoute path="/staff-attendance-log"><StaffAttendanceLog /></ProtectedRoute>} />
        <Route path="/staff-shifts" element={<ProtectedRoute path="/staff-shifts"><StaffShiftManagement /></ProtectedRoute>} />
        <Route path="/staff-qr-management" element={<ProtectedRoute path="/staff-qr-management"><StaffQrManagement /></ProtectedRoute>} />
        <Route path="/staff-qr-checkin" element={<ProtectedRoute path="/staff-qr-checkin"><StaffQrCheckin /></ProtectedRoute>} />
        {/* المهام والطلبات في إطار واحد. المسارات القديمة تُبقى وتعيد التوجيه، فتظل
            الروابط المحفوظة وتنقّلات جرس الإشعارات تعمل بلا تعديل. */}
        <Route path="/work-hub" element={<ProtectedRoute path="/work-hub"><WorkHub /></ProtectedRoute>} />
        <Route path="/internal-requests" element={<ProtectedRoute path="/internal-requests"><Navigate to="/work-hub?tab=requests" replace /></ProtectedRoute>} />
        <Route path="/staff-tasks" element={<ProtectedRoute path="/staff-tasks"><Navigate to="/work-hub?tab=tasks" replace /></ProtectedRoute>} />
        <Route path="/staff-tasks-analytics" element={<ProtectedRoute path="/staff-tasks-analytics"><Navigate to="/work-hub?tab=analytics" replace /></ProtectedRoute>} />
        <Route path="/tasks-calendar" element={<ProtectedRoute path="/staff-tasks"><Navigate to="/work-hub?tab=calendar" replace /></ProtectedRoute>} />

        <Route path="/programs-overview" element={<ProtectedRoute path="/programs-overview"><ProgramsOverview /></ProtectedRoute>} />
        <Route path="/enrollment-form/:studentId" element={<ProtectedRoute path="/enrollment-form"><EnrollmentForm /></ProtectedRoute>} />

        <Route path="/notification-templates" element={<ProtectedRoute path="/notification-templates"><NotificationTemplates /></ProtectedRoute>} />
        <Route path="/notification-log" element={<ProtectedRoute path="/notification-log"><NotificationLog /></ProtectedRoute>} />
        <Route path="/notification-preferences" element={<ProtectedRoute path="/notification-preferences"><NotificationPreferences /></ProtectedRoute>} />
        <Route path="/send-notification" element={<ProtectedRoute path="/send-notification"><SendNotification /></ProtectedRoute>} />
        <Route path="/bulk-email" element={<ProtectedRoute path="/bulk-email"><BulkEmail /></ProtectedRoute>} />

        <Route path="/admin/guardian-messages" element={<ProtectedRoute path="/admin/guardian-messages"><GuardianMessagesAdmin /></ProtectedRoute>} />
        <Route path="/admin/guardian-whatsapp" element={<ProtectedRoute path="/admin/guardian-whatsapp"><GuardianWhatsapp /></ProtectedRoute>} />
        <Route path="/admin/guardian-excuses" element={<ProtectedRoute path="/admin/guardian-excuses"><GuardianExcusesAdmin /></ProtectedRoute>} />
        <Route path="/admin/teacher-evaluations" element={<ProtectedRoute path="/admin/teacher-evaluations"><TeacherEvaluationsReport /></ProtectedRoute>} />
        <Route path="/admin/guardian-approvals" element={<ProtectedRoute path="/admin/guardian-approvals"><GuardianApprovals /></ProtectedRoute>} />

        <Route path="/summer-programs" element={<ProtectedRoute path="/summer-programs"><SummerPrograms /></ProtectedRoute>} />
        <Route path="/program-materials" element={<ProtectedRoute path="/program-materials"><ProgramMaterials /></ProtectedRoute>} />
        <Route path="/tarbawi-programs" element={<ProtectedRoute path="/tarbawi-programs"><TarbawiPrograms /></ProtectedRoute>} />
        <Route path="/tarbawi-follow-up" element={<ProtectedRoute path="/tarbawi-follow-up"><TarbawiFollowUp /></ProtectedRoute>} />
        <Route path="/tarbawi-exams" element={<ProtectedRoute path="/tarbawi-exams"><TarbawiExams /></ProtectedRoute>} />
        <Route path="/tarbawi-leaderboard" element={<ProtectedRoute path="/tarbawi-leaderboard"><TarbawiLeaderboard /></ProtectedRoute>} />
        <Route path="/tarbawi-reports" element={<ProtectedRoute path="/tarbawi-reports"><TarbawiReports /></ProtectedRoute>} />
        <Route path="/tarbawi-surveys" element={<ProtectedRoute path="/tarbawi-surveys"><TarbawiSurveys /></ProtectedRoute>} />
        <Route path="/tarbawi-calendar" element={<ProtectedRoute path="/tarbawi-calendar"><TarbawiCalendar /></ProtectedRoute>} />
        <Route path="/tarbawi-practice-quiz" element={<ProtectedRoute path="/tarbawi-practice-quiz"><TarbawiPracticeQuiz /></ProtectedRoute>} />
        <Route path="/tarbawi-history" element={<ProtectedRoute path="/tarbawi-history"><TarbawiStudentHistory /></ProtectedRoute>} />
        <Route path="/nazem-export" element={<ProtectedRoute path="/nazem-export"><NazemExport /></ProtectedRoute>} />

        <Route path="/not-authorized" element={<NotAuthorized />} />
        <Route path="/" element={<Navigate to="/auth" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
