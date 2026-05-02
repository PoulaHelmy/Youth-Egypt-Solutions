import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";

/* ─── data ─────────────────────────────────────────────── */
const HOURS_LOST = [
  { app: "TikTok & Reels",  ar: "تيك توك والريلز",  hours: 2.4, pct: 51, color: "#FF3B30" },
  { app: "YouTube Shorts",  ar: "يوتيوب شورتس",      hours: 1.2, pct: 26, color: "#FF9F0A" },
  { app: "WhatsApp Groups", ar: "مجموعات الواتساب",  hours: 1.1, pct: 23, color: "#FFD60A" },
];

const STAGES = [
  {
    n: "01",
    en: "Dopamine Hijack",
    ar: "خطف الدوبامين",
    enBody: "Every scroll releases a micro-hit of dopamine — the same chemical behind slot machines and cocaine. Meta and TikTok have 1,000 engineers whose only job is keeping you scrolling.",
    arBody: "كل سكرول بيطلق جرعة دوبامين — نفس الكيميكال في القمار والكوكايين. في ألف مهندس في ميتا وتيك توك شغلتهم الوحيدة إنك متبطلش.",
    stat: "2.3×",
    statSub: "More addictive than\ncigarettes",
    statSubAr: "أكتر إدماناً\nمن السجاير",
    color: "#FF3B30",
  },
  {
    n: "02",
    en: "Your Brain Shrinking",
    ar: "مخك بيتآكل",
    enBody: "In 2012 the average Egyptian student could focus for 12 minutes. Today: under 4. You literally cannot sit with a textbook for one lecture break. That's not laziness — that's neurological damage.",
    arBody: "سنة ٢٠١٢ الطالب المصري كان يقدر يركز ١٢ دقيقة. النهارده: أقل من ٤. مش قدرتش تقرأ صفحتين من غير ما تفتح الموبايل؟ مش كسل — ده ضرر عصبي.",
    stat: "–67%",
    statSub: "Drop in focus\nsince 2012",
    statSubAr: "انخفاض في\nالتركيز",
    color: "#FFD60A",
  },
  {
    n: "03",
    en: "The Years You Won't Get Back",
    ar: "السنين اللي مش هترجع",
    enBody: "4.7h/day × 365 = 71 days per year. By age 30, if you started at 15, you've given the algorithm 1,065 days of your life. That's nearly 3 full years. Inside a screen.",
    arBody: "٤.٧ ساعة في اليوم × ٣٦٥ = ٧١ يوم في السنة. لو بدأت وعندك ١٥ سنة وإنت عندك ٣٠، نِتت الخوارزمية ١٠٦٥ يوم من عمرك. يعني ٣ سنين كاملين جوا شاشة.",
    stat: "1,065",
    statSub: "Days lost to the\nalgorithm by 30",
    statSubAr: "يوم اتسرقوا\nمنك لحد سن ٣٠",
    color: "#FF9F0A",
  },
];

const TESTIMONIALS = [
  {
    name: "Omar H.",    city: "Cairo University",      ar: "عمر — جامعة القاهرة",
    quote: "I deleted TikTok in October. By December I had launched my first freelance project and raised my GPA.",
    quoteAr: "مسحت تيك توك في أكتوبر. في ديسمبر كنت بعمل أول فريلانس وحسّنت مجموعي.",
    streak: "94 days",
  },
  {
    name: "Sara K.",    city: "Alexandria",             ar: "سارة — الإسكندرية",
    quote: "I was spending 6 hours a day on Reels. The Focus Timer forced me to sit with my thoughts. Hardest and best thing I did.",
    quoteAr: "كنت باقضي ٦ ساعات على الريلز. مؤقت التركيز خلاني أجلس مع أفكاري. أصعب وأحسن حاجة عملتها.",
    streak: "61 days",
  },
  {
    name: "Youssef M.", city: "Mansoura",               ar: "يوسف — المنصورة",
    quote: "Exam season challenge: no social media until I hit my daily study target. Passed with distinction.",
    quoteAr: "تحدي الامتحانات: لا سوشيال ميديا غير بعد ما أخلص المذاكرة. اجتزت بتقدير امتياز.",
    streak: "30 days",
  },
];

const SOLUTION_STEPS = [
  {
    n: "١", en: "Get Honest",        ar: "اعرف نفسك",
    body: "Check your actual screen time. Write it down. Most people are shocked — 6, 7, 8 hours. That number is the wake-up call.",
    bodyAr: "بص على وقت الشاشة الحقيقي بتاعك. اكتبه. معظم الناس بتتصدم — ٦، ٧، ٨ ساعات. الرقم ده هو الصحوة.",
  },
  {
    n: "٢", en: "Replace, Don't Resist", ar: "استبدل، ما تقاومش",
    body: "Don't white-knuckle a ban. Replace scrolling with a 25-minute focus session, one offline habit, one real book.",
    bodyAr: "ما تحاولش تمنع نفسك بالإرادة. استبدل السكرول بجلسة تركيز ٢٥ دقيقة، عادة واحدة أوف لاين، كتاب حقيقي.",
  },
  {
    n: "٣", en: "Find Your People",   ar: "لاقي ناسك",
    body: "10,000+ Egyptians are doing the same challenge this week. Join them. Accountability multiplies willpower.",
    bodyAr: "أكتر من ١٠٠٠٠ مصري بيعملوا نفس التحدي الأسبوع ده. انضم ليهم. المحاسبة بتضاعف قوة الإرادة.",
  },
  {
    n: "٤", en: "Make It a Streak",   ar: "خليها سلسلة",
    body: "The same habit loop that got you addicted can set you free. Track your streak daily. Don't break the chain.",
    bodyAr: "نفس حلقة العادة اللي عملت منك مدمن تقدر تحررك. سجّل سلسلتك كل يوم. ما تكسرش الحلقة.",
  },
];

/* ─── helpers ──────────────────────────────────────────── */
function CountUp({ end, suffix = "", decimals = 0 }: { end: number; suffix?: string; decimals?: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      const v = (1 - Math.pow(1 - p, 3)) * end;
      setN(parseFloat(v.toFixed(decimals)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, decimals]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

const reveal = (delay = 0) => ({
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

/* ─── page ─────────────────────────────────────────────── */
export default function Home() {
  /* live counter */
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((x) => x + 1), 50);
    return () => clearInterval(id);
  }, []);
  const secs = (tick * 50) / 1000;
  const hoursLostNow = ((secs / 86400) * 4.7 * 10_000).toFixed(2);
  const counterColor = secs < 8 ? "#fff" : secs < 25 ? "#FFD60A" : "#FF3B30";

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen overflow-x-hidden" style={{ fontFamily: "var(--app-font-sans)" }}>

      {/* ════ NAV ════ */}
      <nav className="fixed inset-x-0 top-0 z-50 h-14 flex items-center justify-between px-5 md:px-10 border-b border-white/[0.06]"
        style={{ background: "rgba(10,10,10,0.93)", backdropFilter: "blur(14px)" }}>
        <Link href="/" className="flex items-center gap-2.5 group">
          {/* EG flag micro-stripe */}
          <div className="flex flex-col w-2 overflow-hidden rounded-[2px] gap-[2px]">
            <div className="h-[4px] w-full bg-[#CE1126]" />
            <div className="h-[4px] w-full bg-white/80" />
            <div className="h-[4px] w-full bg-[#1a1a1a] border border-white/10" />
          </div>
          <span className="font-black text-sm tracking-tight leading-none">
            SAHWA <span style={{ fontFamily: "var(--font-arabic)", color: "#FF3B30" }}>صحوة</span>
          </span>
        </Link>

        <div className="flex items-center gap-5">
          <a href="#problem" className="hidden md:block text-[11px] font-bold text-white/35 hover:text-white transition-colors">
            المشكلة <span className="text-white/20">/</span> Problem
          </a>
          <a href="#solution" className="hidden md:block text-[11px] font-bold text-white/35 hover:text-white transition-colors">
            الحل <span className="text-white/20">/</span> Solution
          </a>
          <Link href="/dashboard" className="hidden md:block text-[11px] font-bold text-white/35 hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link href="/signup">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.95 }}
              className="h-8 px-5 rounded-full bg-[#FF3B30] text-white text-[11px] font-black tracking-wide shadow-[0_0_18px_rgba(255,59,48,0.45)] hover:shadow-[0_0_28px_rgba(255,59,48,0.65)] transition-shadow">
              ابدأ مجاناً
            </motion.button>
          </Link>
        </div>
      </nav>

      {/* ════ HERO ════ */}
      <section className="relative min-h-screen flex items-center justify-center px-5 pt-14 overflow-hidden">
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage: "linear-gradient(white 1px,transparent 1px),linear-gradient(90deg,white 1px,transparent 1px)", backgroundSize: "64px 64px" }} />
        {/* Warm red ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(255,59,48,0.07) 0%, transparent 70%)" }} />

        <div className="relative max-w-5xl mx-auto w-full py-28 space-y-10">

          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] animate-pulse" />
            <span className="text-[10px] font-black text-[#FF3B30] uppercase tracking-[0.3em]">
              Wake-up call for Egyptian youth · نداء صحوة للشباب المصري
            </span>
          </motion.div>

          {/* Live counter */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }}>
            <p className="text-[11px] font-bold text-white/25 uppercase tracking-[0.25em] mb-3">
              Since you opened this page · من وإنت بتقرأ
            </p>
            <div className="flex items-end gap-4 flex-wrap">
              <span className="text-[clamp(4.5rem,14vw,9.5rem)] font-black leading-none tabular-nums tracking-tighter transition-colors duration-500"
                style={{ color: counterColor }}>
                {hoursLostNow}
              </span>
              <div className="pb-3 space-y-1">
                <p className="text-sm font-black text-white/40 uppercase tracking-wider leading-snug">
                  hours of Egyptian<br />youth time lost
                </p>
                <p className="font-black text-white/25 leading-snug" style={{ fontFamily: "var(--font-arabic)", fontSize: "14px" }} dir="rtl">
                  ساعة من وقت الشباب<br />المصري اتضيعت
                </p>
              </div>
            </div>
            <p className="mt-4 font-black text-white/50 leading-relaxed" style={{ fontFamily: "var(--font-arabic)", fontSize: "18px" }} dir="rtl">
              الرقم ده بيكبر. كل ثانية. طول ما إحنا بنسكرول — وإحنا بنتكلم.
            </p>
            <p className="mt-1 text-sm text-white/25 font-bold">
              The number keeps growing. Every second. While we scroll.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            className="flex flex-wrap items-center gap-3">
            <Link href="/signup">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-3 h-13 px-8 rounded-full bg-[#FF3B30] text-white font-black text-base shadow-[0_0_40px_rgba(255,59,48,0.35)] hover:shadow-[0_0_60px_rgba(255,59,48,0.55)] transition-all"
                style={{ height: 52 }}>
                ابدأ صحوتك — مجاناً
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <a href="#problem">
              <motion.button whileHover={{ scale: 1.01 }}
                className="inline-flex items-center gap-2 h-13 px-7 rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white/20 font-bold text-sm transition-all"
                style={{ height: 52 }}>
                <ArrowDown className="w-3.5 h-3.5" /> اعرف المشكلة / See the problem
              </motion.button>
            </a>
          </motion.div>

          {/* Social proof strip */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-bold text-white/25">
            <span>🇪🇬 +10,847 مصري صحوا</span>
            <span className="text-white/10">·</span>
            <span>248,000+ hours reclaimed</span>
            <span className="text-white/10">·</span>
            <span>Free · أسعار بالجنيه</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
          <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}>
            <ArrowDown className="w-4 h-4 text-white/15" />
          </motion.div>
        </motion.div>
      </section>

      {/* ════ STATS TICKER ════ */}
      <section className="border-y border-white/[0.07]" style={{ background: "#111" }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
          {[
            { n: 4.7,  suffix: "h",  dec: 1, enLabel: "daily screen time",          arLabel: "ساعة يومياً على الموبايل" },
            { n: 71,   suffix: "",   dec: 0, enLabel: "days wasted per year",        arLabel: "يوم من عمرك بيضيع كل سنة" },
            { n: 78,   suffix: "%",  dec: 0, enLabel: "can't focus for 10 minutes",  arLabel: "من الطلاب مش قادرين يركزوا ١٠ دقائق" },
          ].map((s, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal(i * 0.12)}
              className="px-8 py-9 space-y-1.5">
              <div className="text-5xl md:text-6xl font-black tabular-nums" style={{ color: "#FF3B30" }}>
                <CountUp end={s.n} suffix={s.suffix} decimals={s.dec} />
              </div>
              <p className="text-[11px] font-black text-white/25 uppercase tracking-widest">{s.enLabel}</p>
              <p className="font-bold text-white/40 text-sm" style={{ fontFamily: "var(--font-arabic)" }} dir="rtl">{s.arLabel}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ════ PROBLEM ════ */}
      <section id="problem" className="py-24 px-5">
        <div className="max-w-5xl mx-auto space-y-20">

          {/* Label + heading */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-5 h-px bg-[#FF3B30]" />
              <span className="text-[10px] font-black text-[#FF3B30] uppercase tracking-[0.3em]">
                The Problem · المشكلة
              </span>
            </div>
            <div className="space-y-3">
              <h2 className="text-5xl md:text-6xl font-black leading-[0.92] tracking-tight">
                The phone isn't just<br />
                <span style={{ color: "#FF3B30" }}>distracting you.</span>
              </h2>
              <p className="text-4xl md:text-5xl font-black leading-[0.92] tracking-tight"
                style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.25)" }} dir="rtl">
                هو بيعيد برمجة دماغك.
              </p>
            </div>
          </motion.div>

          {/* 3 stages */}
          {STAGES.map((s, i) => (
            <motion.div key={s.n}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={reveal(0.04)}
              className="grid md:grid-cols-5 gap-8 md:gap-12 border-t border-white/[0.07] pt-14">

              {/* Text — left 3 cols */}
              <div className="md:col-span-3 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-white/15 uppercase tracking-[0.25em]">{s.n}</span>
                  <div className="h-px flex-1 bg-white/[0.06]" />
                </div>
                {/* EN title */}
                <h3 className="text-3xl md:text-4xl font-black leading-tight tracking-tight" style={{ color: s.color }}>
                  {s.en}
                </h3>
                {/* AR title */}
                <p className="text-2xl font-black" style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.35)" }} dir="rtl">
                  {s.ar}
                </p>
                {/* EN body */}
                <p className="text-white/50 text-sm leading-7 max-w-md">{s.enBody}</p>
                {/* AR body */}
                <p className="text-sm leading-7 max-w-md" style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.28)" }} dir="rtl">
                  {s.arBody}
                </p>
              </div>

              {/* Big stat — right 2 cols */}
              <div className="md:col-span-2 flex flex-col justify-center">
                <div className="inline-block border border-white/[0.07] rounded-2xl p-6 space-y-3"
                  style={{ background: "#111" }}>
                  <div className="text-[clamp(3rem,8vw,5rem)] font-black leading-none tabular-nums" style={{ color: s.color }}>
                    {s.stat}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-white/25 uppercase tracking-widest leading-relaxed whitespace-pre-line">
                      {s.statSub}
                    </p>
                    <p className="text-[11px] font-bold mt-1 leading-relaxed whitespace-pre-line"
                      style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.2)" }} dir="rtl">
                      {s.statSubAr}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Time breakdown bar chart */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}
            className="border border-white/[0.07] rounded-2xl p-7 md:p-10 space-y-7" style={{ background: "#0f0f0f" }}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
              <div>
                <h3 className="text-xl font-black">Where does the 4.7 hours actually go?</h3>
                <p className="font-bold text-white/35 mt-1" style={{ fontFamily: "var(--font-arabic)", fontSize: 14 }} dir="rtl">
                  فين بتروح الـ ٤.٧ ساعة دول بالظبط؟
                </p>
              </div>
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest whitespace-nowrap">
                4.7h/day = 71 days/year = 5 yrs by 30
              </p>
            </div>
            <div className="space-y-5">
              {HOURS_LOST.map((item) => (
                <div key={item.app} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-black">
                    <span className="flex items-center gap-2">
                      {item.app}
                      <span className="font-bold text-white/25" style={{ fontFamily: "var(--font-arabic)", fontSize: 12 }}>
                        {item.ar}
                      </span>
                    </span>
                    <span style={{ color: item.color }}>{item.hours}h / day</span>
                  </div>
                  <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                      className="h-full rounded-full"
                      style={{ background: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════ REALITY CHECK ════ */}
      <section className="py-24 px-5 border-y" style={{ background: "#0d0000", borderColor: "rgba(255,59,48,0.15)" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}
          className="max-w-4xl mx-auto space-y-8">
          <p className="text-[10px] font-black text-[#FF3B30] uppercase tracking-[0.35em]">
            Reality check · لحظة صدق
          </p>
          {/* Egyptian-style direct confrontation */}
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-black leading-[0.88] tracking-tighter"
              style={{ fontFamily: "var(--font-arabic)" }} dir="rtl">
              <span style={{ color: "rgba(255,255,255,0.2)" }}>لو عندك </span>
              <span style={{ color: "#FFD60A" }}>٢٢ سنة</span>
              <span style={{ color: "rgba(255,255,255,0.2)" }}> النهارده،</span>
              <br />
              <span style={{ color: "rgba(255,255,255,0.2)" }}>هيكون عندك </span>
              <span style={{ color: "#FF3B30" }}>٢٧</span>
              <span style={{ color: "rgba(255,255,255,0.2)" }}> قبل ما تحس بيها.</span>
            </h2>
            <p className="text-2xl md:text-3xl font-black leading-tight text-white/20 tracking-tight">
              If you're 22 today, you'll be 27<br />before you notice.
            </p>
          </div>
          <div className="max-w-2xl space-y-2">
            <p className="font-bold text-white/45 leading-8" style={{ fontFamily: "var(--font-arabic)", fontSize: 17 }} dir="rtl">
              الـ ٥ سنين دول مش هيروحوا في سفر أو شغل أو حب أو أي حاجة محترمة.
              هيروحوا في ريلز، وشورتس، وجروبات واتساب، ومحتوى مش فاكره بعد ١٠ دقائق.
              ما فيش فيديو يستاهل يوم من عمرك.
            </p>
            <p className="text-sm text-white/25 font-bold leading-7">
              Those 5 years won't go to travel, career, or relationships.
              They'll go to content you won't even remember 10 minutes later.
              No video is worth a single day of your life.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ════ SOLUTION ════ */}
      <section id="solution" className="py-24 px-5">
        <div className="max-w-5xl mx-auto space-y-16">

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}>
            <div className="flex items-center gap-3 mb-8">
              <span className="w-5 h-px bg-white/20" />
              <span className="text-[10px] font-black text-white/25 uppercase tracking-[0.3em]">
                The Solution · الحل
              </span>
            </div>
            <div className="space-y-3">
              <h2 className="text-5xl md:text-6xl font-black leading-[0.92] tracking-tight">
                You can't out-willpower<br />
                <span className="text-white/30">a billion-dollar machine.</span>
              </h2>
              <p className="text-3xl md:text-4xl font-black leading-tight text-white/25"
                style={{ fontFamily: "var(--font-arabic)" }} dir="rtl">
                بس تقدر تبني نظام أقوى.
              </p>
            </div>
          </motion.div>

          {/* 4 steps grid */}
          <div className="grid md:grid-cols-2 gap-px" style={{ background: "rgba(255,255,255,0.05)" }}>
            {SOLUTION_STEPS.map((step, i) => (
              <motion.div key={step.n}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-30px" }} variants={reveal(i * 0.08)}
                className="p-8 md:p-10 space-y-4 group transition-colors cursor-default"
                style={{ background: "#0a0a0a" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#0f0f0f")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#0a0a0a")}
              >
                <div className="flex items-start justify-between">
                  <span className="text-7xl font-black tabular-nums" style={{ color: "rgba(255,255,255,0.04)", lineHeight: 1 }}>
                    {step.n}
                  </span>
                  <span className="text-3xl font-black" style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.85)", lineHeight: 1 }}>
                    {step.ar}
                  </span>
                </div>
                <h3 className="text-base font-black text-white/35 uppercase tracking-widest">{step.en}</h3>
                <p className="text-sm text-white/40 leading-7">{step.body}</p>
                <p className="text-sm leading-7 font-bold" style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.22)" }} dir="rtl">
                  {step.bodyAr}
                </p>
              </motion.div>
            ))}
          </div>

          {/* What's inside Sahwa */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}>
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-5">
              Inside Sahwa · جوه صحوة
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {[
                { icon: "⏱", en: "Pomodoro Timer",    ar: "مؤقت بومودورو",    href: "/timer" },
                { icon: "✅", en: "Habit Tracker",      ar: "تتبع العادات",     href: "/habits" },
                { icon: "⚡", en: "30-Day Challenges",  ar: "تحديات الأيام",    href: "/challenges" },
                { icon: "📖", en: "Science Articles",   ar: "مقالات علمية",     href: "/articles" },
                { icon: "🏆", en: "Egypt Leaderboard",  ar: "متصدرون مصر",      href: "/leaderboard" },
                { icon: "🔥", en: "Daily Streaks",      ar: "سلسلة الأيام",     href: "/dashboard" },
              ].map((f) => (
                <Link key={f.en} href={f.href}>
                  <motion.div whileHover={{ borderColor: "rgba(255,59,48,0.3)", background: "#130000" }}
                    className="border border-white/[0.06] rounded-xl p-4 space-y-2.5 cursor-pointer transition-colors"
                    style={{ background: "#0f0f0f" }}>
                    <span className="text-2xl block">{f.icon}</span>
                    <p className="text-sm font-black text-white/75">{f.en}</p>
                    <p className="text-xs font-bold text-white/25" style={{ fontFamily: "var(--font-arabic)" }} dir="rtl">
                      {f.ar}
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════ TESTIMONIALS ════ */}
      <section className="py-20 px-5 border-t border-white/[0.06]" style={{ background: "#0d0d0d" }}>
        <div className="max-w-5xl mx-auto space-y-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}>
            <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] mb-2">
              Real stories · قصص حقيقية
            </p>
            <h3 className="text-3xl font-black text-white/70">
              Egyptians who chose their life{" "}
              <span style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.35)" }}>
                مصريين اختاروا حياتهم
              </span>
            </h3>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal(i * 0.1)}
                whileHover={{ borderColor: "rgba(255,59,48,0.2)" }}
                className="border border-white/[0.07] rounded-2xl p-6 space-y-4 transition-colors"
                style={{ background: "#111" }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-black">{t.name}</p>
                    <p className="text-[10px] font-bold text-white/25 uppercase tracking-wider mt-0.5">{t.city}</p>
                  </div>
                  <span className="text-[10px] font-black px-2.5 py-1 rounded-full border border-[#FF3B30]/30 text-[#FF3B30]">
                    🔥 {t.streak}
                  </span>
                </div>
                <p className="text-sm text-white/50 leading-6 italic">"{t.quote}"</p>
                <p className="text-sm leading-6 font-bold" style={{ fontFamily: "var(--font-arabic)", color: "rgba(255,255,255,0.28)" }} dir="rtl">
                  "{t.quoteAr}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════ CTA ════ */}
      <section className="py-32 px-5 border-t border-white/[0.06]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal()}
          className="max-w-3xl mx-auto space-y-8">
          <div className="space-y-3">
            <h2 className="text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter"
              style={{ fontFamily: "var(--font-arabic)" }} dir="rtl">
              الصحوة<br />
              <span style={{ color: "#FF3B30" }}>ابدأها</span>{" "}
              <span style={{ color: "rgba(255,255,255,0.2)" }}>دلوقتي.</span>
            </h2>
            <p className="text-3xl md:text-4xl font-black text-white/20 tracking-tight">
              Wake up. Start now.
            </p>
          </div>
          <p className="text-sm text-white/25 font-bold">
            Free forever · أسعار بالجنيه المصري · No credit card · لا ائتمان مطلوب
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/signup">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-3 rounded-full bg-[#FF3B30] text-white font-black text-lg shadow-[0_0_60px_rgba(255,59,48,0.4)] hover:shadow-[0_0_80px_rgba(255,59,48,0.6)] transition-all"
                style={{ height: 60, paddingInline: 40 }}>
                ابدأ صحوتك — مجاناً
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link href="/dashboard">
              <motion.button whileHover={{ scale: 1.02 }}
                className="inline-flex items-center rounded-full border border-white/10 text-white/35 hover:text-white hover:border-white/20 font-bold text-sm transition-all"
                style={{ height: 60, paddingInline: 28 }}>
                جرّب الداشبورد أولاً / Try the dashboard
              </motion.button>
            </Link>
          </div>
          <p className="text-[10px] font-black text-white/12 uppercase tracking-[0.3em]">
            🇪🇬 +10,847 Egyptians already awake · مصري صحوا
          </p>
        </motion.div>
      </section>

      {/* ════ FOOTER ════ */}
      <footer className="py-8 px-5 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="flex flex-col w-2 overflow-hidden rounded-[2px] gap-[2px]">
            <div className="h-[3px] w-full bg-[#CE1126]" />
            <div className="h-[3px] w-full bg-white/60" />
            <div className="h-[3px] w-full bg-[#1a1a1a] border border-white/10" />
          </div>
          <span className="font-black text-xs tracking-tight">
            SAHWA <span style={{ fontFamily: "var(--font-arabic)", color: "#FF3B30" }}>صحوة</span>
          </span>
        </div>
        <p className="text-[10px] font-bold text-white/15 uppercase tracking-widest text-center">
          Made in Egypt, for Egypt · صُنعت في مصر، لمصر
        </p>
        <div className="flex gap-5 text-xs font-black text-white/20">
          {[
            { label: "Pricing · الأسعار", href: "/pricing" },
            { label: "Articles · مقالات",  href: "/articles" },
            { label: "Dashboard",           href: "/dashboard" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#FF3B30] transition-colors">{l.label}</Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
