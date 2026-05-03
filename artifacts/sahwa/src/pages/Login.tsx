import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, Redirect } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import { ArrowRight, Zap, Loader2 } from "lucide-react";

const IS_DEV = import.meta.env.DEV;

export default function Login() {
  const { isAuthenticated, isLoading, refetch } = useAuth();
  const [devLoading, setDevLoading] = useState(false);
  const [redirectToDashboard, setRedirectToDashboard] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      setRedirectToDashboard(true);
    }
  }, [isAuthenticated, isLoading]);

  if (redirectToDashboard || (!isLoading && isAuthenticated)) {
    return <Redirect to="/dashboard" />;
  }

  function handleLogin() {
    window.location.href = "/api/login?returnTo=/dashboard";
  }

  async function handleDevLogin() {
    setDevLoading(true);
    try {
      await fetch("/api/dev-login", { credentials: "include", cache: "no-store" });
      await refetch();
      setRedirectToDashboard(true);
    } catch {
      setDevLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#FF3B30]/30 border-t-[#FF3B30] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-5 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(255,59,48,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-sm space-y-10">
        <Link href="/" className="flex items-center gap-2.5 group w-fit">
          <div className="flex flex-col w-2 overflow-hidden rounded-[2px] gap-[2px]">
            <div className="h-[4px] w-full bg-[#CE1126]" />
            <div className="h-[4px] w-full bg-white/70" />
            <div className="h-[4px] w-full border border-white/10" style={{ background: "#1a1a1a" }} />
          </div>
          <span className="font-black text-sm tracking-tight">
            SAHWA{" "}
            <span style={{ fontFamily: "var(--font-arabic)", color: "#FF3B30" }}>صحوة</span>
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div className="space-y-2">
            <h1 className="text-4xl font-black leading-tight tracking-tight">Welcome back.</h1>
            <p
              className="text-3xl font-black leading-tight"
              style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.3)" }}
              dir="rtl"
            >
              أهلاً بعودتك.
            </p>
            <p className="text-sm text-white/30 font-bold mt-3 leading-6">
              Every day you show up is a day you chose your life over the feed.
              <br />
              <span
                style={{ fontFamily: "var(--font-arabic)", fontSize: 13, color: "rgba(255,255,255,0.2)" }}
                dir="rtl"
              >
                كل يوم بتيجي فيه هو يوم اخترت فيه حياتك على الخوارزمية.
              </span>
            </p>
          </div>

          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleLogin}
              className="group w-full h-14 rounded-full bg-[#FF3B30] text-white font-black text-base shadow-[0_0_40px_rgba(255,59,48,0.35)] hover:shadow-[0_0_60px_rgba(255,59,48,0.55)] transition-all flex items-center justify-center gap-3"
            >
              Continue with Replit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            {IS_DEV && (
              <motion.button
                whileHover={{ scale: devLoading ? 1 : 1.02 }}
                whileTap={{ scale: devLoading ? 1 : 0.97 }}
                onClick={handleDevLogin}
                disabled={devLoading}
                className="group w-full h-11 rounded-full border border-[#FFD60A]/30 bg-[#FFD60A]/8 text-[#FFD60A] font-black text-sm hover:bg-[#FFD60A]/15 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {devLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Zap className="w-3.5 h-3.5" />
                )}
                {devLoading ? "Signing in…" : "Dev Login (skip auth)"}
              </motion.button>
            )}
          </div>

          <p className="text-[11px] text-white/15 font-bold text-center">
            Secure sign-in · لا كلمة مرور مطلوبة · No password needed
          </p>
        </motion.div>

        <div className="flex items-center justify-between text-[11px] font-bold text-white/20">
          <Link href="/" className="hover:text-white/40 transition-colors">← Back to home</Link>
          <Link href="/signup" className="hover:text-white/40 transition-colors">New here? Sign up →</Link>
        </div>
      </div>
    </div>
  );
}
