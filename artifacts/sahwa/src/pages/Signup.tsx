import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, Redirect } from "wouter";
import { useAuth } from "@workspace/replit-auth-web";
import { ArrowRight } from "lucide-react";

const PERKS = [
  { icon: "⏱", en: "Pomodoro Focus Timer",    ar: "مؤقت تركيز بومودورو" },
  { icon: "✅", en: "Daily Habit Tracking",    ar: "تتبع العادات اليومي" },
  { icon: "⚡", en: "30-Day Challenges",        ar: "تحديات ٣٠ يوم" },
  { icon: "📖", en: "Science-backed Articles", ar: "مقالات علمية" },
  { icon: "🏆", en: "Egypt Leaderboard",       ar: "متصدرون مصر" },
];

export default function Signup() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const [redirectToDashboard, setRedirectToDashboard] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      setRedirectToDashboard(true);
    }
  }, [isAuthenticated, isLoading]);

  if (redirectToDashboard || (!isLoading && isAuthenticated)) {
    return <Redirect to="/dashboard" />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#FF3B30]/30 border-t-[#FF3B30] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-5 py-10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,59,48,0.05) 0%, transparent 70%)" }} />

      <div className="relative w-full max-w-md space-y-10">
        <Link href="/" className="flex items-center gap-2.5 w-fit">
          <div className="flex flex-col w-2 overflow-hidden rounded-[2px] gap-[2px]">
            <div className="h-[4px] w-full bg-[#CE1126]" />
            <div className="h-[4px] w-full bg-white/70" />
            <div className="h-[4px] w-full border border-white/10" style={{ background: "#1a1a1a" }} />
          </div>
          <span className="font-black text-sm tracking-tight">
            SAHWA <span style={{ fontFamily: "var(--font-arabic)", color: "#FF3B30" }}>صحوة</span>
          </span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-black text-[#FF3B30] uppercase tracking-[0.3em] mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] animate-pulse" />
              Free forever · مجاناً للأبد
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight">Start your awakening.</h1>
            <p className="text-3xl font-black leading-tight" style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.3)" }} dir="rtl">
              ابدأ صحوتك النهارده.
            </p>
            <p className="text-sm text-white/30 font-bold mt-3 leading-6">
              Join 10,000+ Egyptians who chose their time back.<br />
              <span style={{ fontFamily: "var(--font-arabic)", fontSize: 13, color: "rgba(255,255,255,0.2)" }} dir="rtl">
                انضم لـ +١٠٠٠٠ مصري اختاروا وقتهم تاني.
              </span>
            </p>
          </div>

          <div className="space-y-2">
            {PERKS.map((p) => (
              <div key={p.en} className="flex items-center gap-3 text-sm">
                <span className="text-base w-6 text-center">{p.icon}</span>
                <span className="font-bold text-white/50">{p.en}</span>
                <span className="font-bold text-white/20 ml-auto" style={{ fontFamily: "var(--font-arabic)", fontSize: 12 }} dir="rtl">{p.ar}</span>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
            onClick={() => login("/dashboard")}
            className="group w-full h-14 rounded-full bg-[#FF3B30] text-white font-black text-base shadow-[0_0_40px_rgba(255,59,48,0.35)] hover:shadow-[0_0_60px_rgba(255,59,48,0.55)] transition-all flex items-center justify-center gap-3"
          >
            Create your free account
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <p className="text-[11px] text-white/15 font-bold text-center">
            No credit card · No password · Secure sign-in via Replit
          </p>
        </motion.div>

        <div className="flex items-center justify-between text-[11px] font-bold text-white/20">
          <Link href="/" className="hover:text-white/40 transition-colors">← Back to home</Link>
          <Link href="/login" className="hover:text-white/40 transition-colors">Already a member? Sign in →</Link>
        </div>
      </div>
    </div>
  );
}
