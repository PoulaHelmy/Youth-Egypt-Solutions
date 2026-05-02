import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";

/* ─── data ─────────────────────────────────────────────────── */
const HOURS_LOST = [
  { app: "TikTok / Reels", ar: "تيك توك / ريلز",  hours: "2.4", color: "#FF3B30" },
  { app: "WhatsApp",        ar: "واتساب",            hours: "1.1", color: "#FFD60A" },
  { app: "YouTube Shorts",  ar: "يوتيوب شورتس",      hours: "1.2", color: "#FF9F0A" },
];

const BRAIN_STAGES = [
  {
    num: "01",
    title: "Dopamine Hijack",
    titleAr: "اختطاف الدوبامين",
    body: "Every scroll fires a tiny hit of dopamine — the same chemical behind gambling and drug addiction. The algorithm optimises for your weakest moments.",
    bodyAr: "كل سكرول بيطلق جرعة دوبامين — نفس الكيميكال في القمار والمخدرات. الخوارزمية بتستغل أضعف لحظاتك.",
    stat: "2.3×",
    statLabel: "more addictive than cigarettes",
    color: "#FF3B30",
  },
  {
    num: "02",
    title: "Shrinking Attention",
    titleAr: "تآكل التركيز",
    body: "The average focus span of an Egyptian university student dropped from 12 minutes in 2012 to under 4 minutes today. You can't read a page without reaching for your phone.",
    bodyAr: "متوسط تركيز الطالب المصري انخفض من ١٢ دقيقة سنة ٢٠١٢ لأقل من ٤ دقائق النهارده. مش قادر تقرأ صفحة من غير ما تمسك موبايلك.",
    stat: "4 min",
    statLabel: "average focus span now",
    color: "#FFD60A",
  },
  {
    num: "03",
    title: "The Real Cost",
    titleAr: "التكلفة الحقيقية",
    body: "4.7 hours per day × 365 = 71 days of your life gone every year. That's 71 days you didn't study, didn't build, didn't create. Just consumed.",
    bodyAr: "٤.٧ ساعة في اليوم × ٣٦٥ = ٧١ يوم من عمرك بيضيع كل سنة. ٧١ يوم ما ذاكرتش فيها ولا بنيت ولا خلقت. بس استهلكت.",
    stat: "71",
    statLabel: "days wasted per year",
    color: "#FF9F0A",
  },
];

const SOLUTION_STEPS = [
  { n: "1", title: "اعرف",       en: "Become Aware",       body: "Track your screen time honestly for one week. Most people are shocked. Awareness is the first shock that breaks the spell." },
  { n: "2", title: "ابنِ",       en: "Build Systems",      body: "Replace scrolling with small, daily habits. 25-minute focus sessions. No phone in the bedroom. One offline hobby. Start tiny." },
  { n: "3", title: "تحدَّ",      en: "Challenge Yourself", body: "Join a 7-day or 30-day challenge with thousands of Egyptians doing the same thing. Accountability changes everything." },
  { n: "4", title: "استمر",      en: "Stay Consistent",    body: "Track your streaks. Read the science. Compete on the leaderboard. The habit loop that made you addicted can also free you." },
];

/* ─── helpers ─────────────────────────────────────────────── */
function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1600, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 3)) * end));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

const up = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

/* ─── page ────────────────────────────────────────────────── */
export default function Home() {
  const [ticker, setTicker] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTicker((x) => x + 1), 50);
    return () => clearInterval(t);
  }, []);
  const seconds = (ticker * 50) / 1000;
  const hoursLost = ((seconds / 86400) * 4.7 * 1000).toFixed(3);

  return (
    <div className="bg-[#090909] text-white min-h-screen font-sans overflow-x-hidden">

      {/* ══ NAV ══ */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 h-14 border-b border-white/6"
        style={{ background: "rgba(9,9,9,0.92)", backdropFilter: "blur(12px)" }}>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF3B30] shadow-[0_0_8px_#FF3B30]" />
          <span className="font-black text-sm tracking-tight">SAHWA <span className="font-arabic text-[#FF3B30]">صحوة</span></span>
        </Link>
        <div className="flex items-center gap-6">
          <a href="#problem" className="hidden md:block text-xs font-bold text-white/40 hover:text-white transition-colors uppercase tracking-wider">المشكلة</a>
          <a href="#solution" className="hidden md:block text-xs font-bold text-white/40 hover:text-white transition-colors uppercase tracking-wider">الحل</a>
          <Link href="/signup">
            <motion.button
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
              className="h-8 px-5 rounded-full bg-[#FF3B30] text-white text-xs font-black shadow-[0_0_20px_rgba(255,59,48,0.4)] hover:shadow-[0_0_30px_rgba(255,59,48,0.6)] transition-shadow"
            >
              ابدأ مجاناً
            </motion.button>
          </Link>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-14 relative">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative max-w-6xl mx-auto w-full text-center space-y-8 py-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border border-[#FF3B30]/40 rounded-full px-4 py-1.5 text-xs font-black text-[#FF3B30] uppercase tracking-widest">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] animate-pulse" />
            Wake-up call for Egyptian youth
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.7 }}
            className="space-y-2">
            <h1 className="text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] tracking-tighter">
              <span className="block text-white/20 text-[0.55em] font-bold uppercase tracking-[0.3em] mb-4">since you opened this page</span>
              <motion.span
                key={Math.floor(seconds)}
                className="block tabular-nums"
                style={{ color: seconds < 10 ? "white" : seconds < 30 ? "#FFD60A" : "#FF3B30" }}
              >
                {hoursLost}
              </motion.span>
              <span className="block text-[0.35em] font-black text-white/30 uppercase tracking-[0.15em] mt-2">
                hours of Egyptian youth time — lost to the feed
              </span>
            </h1>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="font-arabic text-xl md:text-2xl font-black text-white/60 max-w-2xl mx-auto leading-relaxed" dir="rtl">
            الرقم ده بيكبر. كل ثانية. طول ما إحنا بنسكرول.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 h-14 px-8 rounded-full bg-[#FF3B30] text-white font-black text-base shadow-[0_0_40px_rgba(255,59,48,0.35)] hover:shadow-[0_0_60px_rgba(255,59,48,0.5)] transition-all">
                ابدأ صحوتك — مجاناً
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <a href="#problem">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 h-14 px-8 rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/25 font-bold text-sm transition-all">
                <ArrowDown className="w-4 h-4" /> اعرف المشكلة
              </motion.button>
            </a>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
            className="text-white/20 text-xs font-bold uppercase tracking-widest flex flex-col items-center gap-2">
            <span>Scroll</span>
            <ArrowDown className="w-3 h-3" />
          </motion.div>
        </motion.div>
      </section>

      {/* ══ RAW STATS BAR ══ */}
      <section className="border-y border-white/8 py-10 px-6 overflow-hidden" style={{ background: "#0f0f0f" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/8">
            {[
              { n: 4.7,   suffix: "h",  label: "per day",          ar: "ساعة يومياً على الموبايل" },
              { n: 71,    suffix: "",   label: "days per year",     ar: "يوم من عمرك بيضيع كل سنة" },
              { n: 78,    suffix: "%",  label: "can't focus 10min", ar: "من الطلاب مش قادرين يركزوا ١٠ دقائق" },
            ].map((s, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={up(i * 0.1)}
                className="bg-[#0f0f0f] px-8 py-8 space-y-2">
                <div className="text-5xl font-black tabular-nums text-[#FF3B30]">
                  <CountUp end={s.n} suffix={s.suffix} />
                </div>
                <p className="text-xs font-black text-white/30 uppercase tracking-widest">{s.label}</p>
                <p className="font-arabic text-sm text-white/50 font-bold" dir="rtl">{s.ar}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROBLEM DEEP DIVE ══ */}
      <section id="problem" className="py-28 px-6">
        <div className="max-w-6xl mx-auto space-y-24">

          {/* Section label */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={up()}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-6 h-px bg-[#FF3B30]" />
              <span className="text-[10px] font-black text-[#FF3B30] uppercase tracking-[0.3em]">The Problem · المشكلة</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight max-w-3xl">
              The phone isn't just distracting you.<br />
              <span style={{ color: "#FF3B30" }}>It's rewiring you.</span>
            </h2>
            <p className="font-arabic text-2xl font-black text-white/50 mt-6 max-w-xl" dir="rtl">
              الموبايل مش بس بيشتت انتباهك. هو بيعيد برمجة دماغك.
            </p>
          </motion.div>

          {/* How it works — 3 stages */}
          <div className="space-y-0">
            {BRAIN_STAGES.map((stage, i) => (
              <motion.div key={stage.num}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
                variants={up(0.05)}
                className="grid md:grid-cols-2 gap-0 border-t border-white/6 py-16 md:py-20"
              >
                <div className="space-y-5 pr-0 md:pr-16">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/20">{stage.num}</span>
                    <div className="h-px flex-1 bg-white/6" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-black leading-none tracking-tight" style={{ color: stage.color }}>
                    {stage.title}
                  </h3>
                  <p className="font-arabic text-xl font-bold text-white/40" dir="rtl">{stage.titleAr}</p>
                  <p className="text-white/60 text-sm leading-7 max-w-sm">{stage.body}</p>
                  <p className="font-arabic text-sm text-white/30 leading-7 max-w-sm" dir="rtl">{stage.bodyAr}</p>
                </div>
                <div className="flex items-center justify-start md:justify-end mt-10 md:mt-0">
                  <div className="space-y-2">
                    <div className="text-[clamp(4rem,12vw,7rem)] font-black leading-none tabular-nums" style={{ color: stage.color }}>
                      {stage.stat}
                    </div>
                    <p className="text-xs font-black text-white/30 uppercase tracking-widest max-w-[14ch]">{stage.statLabel}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Time breakdown visual */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={up()}
            className="border border-white/8 rounded-2xl p-8 md:p-12 space-y-8" style={{ background: "#0f0f0f" }}>
            <div>
              <h3 className="text-2xl font-black">Where your 4.7 hours go</h3>
              <p className="font-arabic text-base text-white/40 font-bold mt-1" dir="rtl">فين بتروح الـ ٤.٧ ساعة دول؟</p>
            </div>
            <div className="space-y-4">
              {HOURS_LOST.map((item) => (
                <div key={item.app} className="space-y-2">
                  <div className="flex justify-between text-sm font-black">
                    <span>{item.app} <span className="font-arabic text-white/30 font-bold">{item.ar}</span></span>
                    <span style={{ color: item.color }}>{item.hours}h</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(parseFloat(item.hours) / 4.7) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/20 font-bold uppercase tracking-wider">
              Total: 4.7h/day = 71 days/year = 5 years lost by age 30
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══ CONFRONTATIONAL BREAK ══ */}
      <section className="py-24 px-6 border-y border-[#FF3B30]/20" style={{ background: "#0d0000" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={up()}
          className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-[10px] font-black text-[#FF3B30] uppercase tracking-[0.35em]">The reality check · الصدمة</p>
          <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight" dir="rtl">
            <span className="text-white/20">لو عندك </span>
            <span className="text-[#FFD60A]">٢٢ سنة</span>
            <span className="text-white/20"> النهارده،</span>
            <br />
            <span className="text-white/20">هتكون عندك </span>
            <span className="text-[#FF3B30]">٢٧</span>
            <span className="text-white/20"> قبل ما تحس بيها</span>
          </h2>
          <p className="font-arabic text-xl text-white/40 font-bold max-w-2xl mx-auto" dir="rtl">
            الـ ٥ سنين دول مش هيروحوا في سفر أو شغل أو حب. هيروحوا في سكرول.
            ما فيش ريلز يستاهل يوم من عمرك.
          </p>
        </motion.div>
      </section>

      {/* ══ SOLUTION ══ */}
      <section id="solution" className="py-28 px-6">
        <div className="max-w-6xl mx-auto space-y-20">

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={up()}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-6 h-px bg-white/20" />
              <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em]">The Solution · الحل</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black leading-[0.95] tracking-tight max-w-3xl">
              You can't fight the algorithm alone.<br />
              <span className="text-white/40">But you can build systems.</span>
            </h2>
            <p className="font-arabic text-xl text-white/40 font-bold mt-6 max-w-xl" dir="rtl">
              مش هتقدر تحارب الخوارزمية لوحدك. بس تقدر تبني أنظمة أقوى منها.
            </p>
          </motion.div>

          {/* 4-step solution */}
          <div className="grid md:grid-cols-2 gap-px bg-white/6">
            {SOLUTION_STEPS.map((step, i) => (
              <motion.div key={step.n}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}
                variants={up(i * 0.08)}
                className="bg-[#090909] p-8 md:p-10 space-y-4 group hover:bg-[#0f0f0f] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <span className="text-6xl font-black text-white/6 group-hover:text-white/10 transition-colors tabular-nums">{step.n}</span>
                  <span className="font-arabic text-3xl font-black text-white group-hover:text-[#FFD60A] transition-colors">{step.title}</span>
                </div>
                <h3 className="text-base font-black text-white/40 uppercase tracking-wider">{step.en}</h3>
                <p className="text-sm text-white/40 leading-7">{step.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Feature grid — minimal */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={up()}
            className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              { icon: "⏱", label: "Focus Timer",  ar: "مؤقت بومودورو",   href: "/timer" },
              { icon: "✅", label: "Habit Tracker", ar: "تتبع العادات",    href: "/habits" },
              { icon: "⚡", label: "30-Day Challenges", ar: "تحديات ٣٠ يوم", href: "/challenges" },
              { icon: "📖", label: "Science Articles",  ar: "مقالات علمية",  href: "/articles" },
              { icon: "🏆", label: "Leaderboard",   ar: "المتصدرون",       href: "/leaderboard" },
              { icon: "🔥", label: "Streak System", ar: "سلسلة الأيام",   href: "/dashboard" },
            ].map((f) => (
              <Link key={f.label} href={f.href}>
                <motion.div whileHover={{ scale: 1.02, borderColor: "rgba(255,59,48,0.3)" }}
                  className="border border-white/6 rounded-xl p-4 space-y-2 cursor-pointer hover:bg-[#130000] transition-colors">
                  <span className="text-2xl">{f.icon}</span>
                  <p className="font-black text-sm">{f.label}</p>
                  <p className="font-arabic text-xs text-white/30 font-bold" dir="rtl">{f.ar}</p>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ FINAL CTA ══ */}
      <section className="py-32 px-6 border-t border-white/6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={up()}
          className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-6xl md:text-8xl font-black leading-[0.88] tracking-tighter" dir="rtl">
            الصحوة<br />
            <span style={{ color: "#FF3B30" }}>ابدأها</span><br />
            <span className="text-white/25">دلوقتي.</span>
          </h2>
          <p className="text-white/30 text-sm max-w-md mx-auto font-bold">
            Free forever · أسعار بالجنيه المصري · No credit card needed
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="group h-16 px-12 rounded-full bg-[#FF3B30] text-white font-black text-lg shadow-[0_0_60px_rgba(255,59,48,0.4)] hover:shadow-[0_0_80px_rgba(255,59,48,0.6)] transition-all flex items-center gap-3">
                ابدأ صحوتك — مجاناً
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link href="/dashboard">
              <motion.button whileHover={{ scale: 1.02 }}
                className="h-16 px-8 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/20 font-bold text-sm transition-all">
                جرّب الداشبورد أولاً
              </motion.button>
            </Link>
          </div>
          <p className="text-[10px] text-white/15 font-black uppercase tracking-[0.3em]">
            +10,000 Egyptian youth already awake · ١٠٠٠٠+ مصري صحوا
          </p>
        </motion.div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="py-8 px-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF3B30]" />
          <span className="font-black text-xs">SAHWA <span className="font-arabic text-[#FF3B30]">صحوة</span></span>
        </div>
        <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest text-center">
          Made in Egypt, for Egypt. Break free.
        </p>
        <div className="flex gap-5 text-xs font-black text-white/20">
          <Link href="/pricing" className="hover:text-[#FF3B30] transition-colors">Pricing</Link>
          <Link href="/articles" className="hover:text-[#FF3B30] transition-colors">Articles</Link>
          <Link href="/login" className="hover:text-[#FF3B30] transition-colors">Login</Link>
        </div>
      </footer>
    </div>
  );
}
