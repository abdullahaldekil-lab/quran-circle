import { supabase } from "@/integrations/supabase/client";
import { Navigate } from "react-router-dom";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import huwaylanLogo from "@/assets/huwaylan-logo.jpeg";

const Auth = () => {
  const { session, profile, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Single check: if already authenticated as active staff, redirect ONCE
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">جارٍ التحقق...</p>
      </div>
    );
  }
  if (session && profile && profile.active !== false) return <Navigate to="/dashboard" replace />;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError("");
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast.success("تم تسجيل الدخول بنجاح");
    } catch (error: any) {
      setAuthError(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Helmet>
        <title>تسجيل الدخول — مجمع حويلان لتحفيظ القرآن</title>
        <meta name="description" content="تسجيل دخول العاملين والمعلمين في منصة مجمع حويلان لإدارة حلقات تحفيظ القرآن الكريم." />
        <link rel="canonical" href="https://quran-circle.enter.com.sa/auth" />
        <meta property="og:title" content="تسجيل الدخول — مجمع حويلان" />
        <meta property="og:description" content="بوابة دخول العاملين في مجمع حويلان لتحفيظ القرآن الكريم." />
        <meta property="og:url" content="https://quran-circle.enter.com.sa/auth" />
      </Helmet>
      <main className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <img src={huwaylanLogo} alt="شعار مجمع حويلان لتحفيظ القرآن الكريم" width={80} height={80} fetchPriority="high" decoding="async" className="w-20 h-20 object-contain mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-foreground">مجمع حويلان لتحفيظ القرآن الكريم</h1>
          <p className="text-muted-foreground mt-2">منصة إدارة الحلقات والطلاب وأولياء الأمور</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">تسجيل دخول العاملين</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  required
                  dir="ltr"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">كلمة المرور</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  dir="ltr"
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "جارٍ التحميل..." : "دخول"}
              </Button>
            </form>
            {authError && (
              <div className="mt-3 p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center">
                {authError}
              </div>
            )}
            <div className="mt-4 text-center space-y-2">
              <p className="text-xs text-muted-foreground">
                حسابات العاملين تُنشأ عبر إدارة المجمع
              </p>
              <a
                href="/guardian-auth"
                className="text-xs text-primary hover:underline block w-full"
              >
                دخول كولي أمر
              </a>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Auth;
