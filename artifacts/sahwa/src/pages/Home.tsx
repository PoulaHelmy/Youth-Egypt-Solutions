import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Flame, BookOpen, Users, Timer, Trophy, Zap, ArrowRight } from "lucide-react";

const FEATURES = [
  { icon: Timer,        title: "Focus Timer",  titleAr: "مؤقت التركيز", desc: "Pomodoro sessions with Arabic proverbs. Lock in for 25 minutes at a time.",         color: "from-violet-500 to-purple-600",  glow: "rgba(139,92,246,0.4)" },
  { icon: CheckCircle2, title: "Habit Tracker", titleAr: "تتبع العادات", desc: "Build daily rituals that rewire your brain. Streaks that you'll feel proud of.",      color: "from-orange-500 to-red-500",     glow: "rgba(249,115,22,0.4)" },
  { icon: Zap,          title: "Challenges",   titleAr: "التحديات",     desc: "7–30 day challenges for Egyptian youth: exams, Ramadan, social media detox.",         color: "from-yellow-400 to-orange-500",  glow: "rgba(251,191,36,0.4)" },
  { icon: BookOpen,     title: "Articles",     titleAr: "المقالات",     desc: "Science-backed Arabic content on dopamine, brain rot, and digital freedom.",          color: "from-green-400 to-teal-500",     glow: "rgba(52,211,153,0.4)" },
  { icon: Trophy,       title: "Leaderboard",  titleAr: "المتصدرون",    desc: "Compete with Egyptians. Who's waking up the fastest this week?",                      color: "from-blue-400 to-indigo-500",    glow: "rgba(99,102,241,0.4)" },
  { icon: Users,        title: "Community",    titleAr: "المجتمع",      desc: "10,000+ Egyptians chose their life over the timeline. Join them.",                    color: "from-pink-400 to-rose-500",      glow: "rgba(244,114,182,0.4)" },
];

const STATS = [
  { value: 10847,  suffix: "+", label: "Egyptians Awakened",   labelAr: "مصري صحوا" },
  { value: 248000, suffix: "+", label: "Hours Reclaimed",      labelAr: "ساعة استُرجعت" },
  { value: 32000,  suffix: "+", label: "Challenges Completed", labelAr: "تحدي تم" },
];

const PROBLEMS = [
  { emoji: "📱", text: "TikTok & Reels", ar: "تيك توك وريلز" },
  { emoji: "💬", text: "WhatsApp Groups", ar: "مجموعات واتساب" },
  { emoji: "😵", text: "Zero Focus",   ar: "تركيز صفر" },
  { emoji: "😴", text: "Wasted Time",  ar: "وقت ضايع" },
  { emoji: "🧟", text: "Brain Rot",    ar: "برين روت" },
  { emoji: "📺", text: "YouTube Shorts", ar: "يوتيوب شورتس" },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Home() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── Nav ── */}
      <nav className="fixed top-0 inset-x-0 z-50 h-16 flex items-center px-6 glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-primary blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
            <div className="leading-none">
              <span className="font-black text-base block">Sahwa</span>
              <span className="font-arabic text-[11px] font-bold text-primary block">صحوة</span>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-foreground">
            <a href="#problem" className="hover:text-foreground transition-colors">المشكلة</a>
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors hidden sm:block">تسجيل الدخول</Link>
            <Link href="/signup">
              <Button className="rounded-full h-9 px-5 font-bold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
                ابدأ مجاناً
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 aurora pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/8 blur-[120px] animate-aurora pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-secondary/8 blur-[100px] animate-float pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-primary/6 blur-[80px] animate-float-delayed pointer-events-none" />

        <motion.div className="relative max-w-5xl mx-auto text-center space-y-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 text-sm font-bold text-primary border border-primary/20"
          >
            <Flame className="w-3.5 h-3.5" />
            +10,000 مصري صحوا — انضم إليهم
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight leading-[1.0]"
          >
            <motion.span variants={fadeUp} className="block text-foreground">Wake up.</motion.span>
            <motion.span variants={fadeUp} className="block text-gradient font-arabic mt-2" dir="rtl">
              حياتك أكبر من شاشة
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            منصة مصرية لمقاومة إدمان السوشيال ميديا وبناء عادات تغير حياتك.
            <span className="block text-base mt-1 text-muted-foreground/60">Break free from brain rot. Built for Egypt.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link href="/signup">
              <Button
                size="lg"
                className="group rounded-full h-14 px-10 text-lg font-black shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all duration-300 animate-pulse-glow"
              >
                ابدأ صحوتك — مجاناً
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-14 px-8 text-lg font-bold glass border-white/10 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
              >
                جرّب الداشبورد
              </Button>
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-sm text-muted-foreground/50"
          >
            لا ائتمان مطلوب · Free plan available · أسعار بالجنيه المصري
          </motion.p>

          {/* Floating preview cards */}
          <div className="relative mt-16 h-24 hidden md:block">
            {[
              { x: -280, delay: 0,   icon: "🔥", label: "12 day streak", ar: "سلسلة ١٢ يوم" },
              { x: 0,    delay: 0.2, icon: "⏱️", label: "Focus session", ar: "جلسة تركيز" },
              { x: 280,  delay: 0.4, icon: "🏆", label: "Challenge done", ar: "تحدي منجز" },
            ].map((card) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + card.delay, duration: 0.7, ease: [0.22,1,0.36,1] }}
                style={{ x: card.x }}
                className="absolute top-0 left-1/2 -translate-x-1/2 glass rounded-2xl px-5 py-3 flex items-center gap-3 border border-white/8 animate-float"
              >
                <span className="text-xl">{card.icon}</span>
                <div className="text-left">
                  <div className="text-sm font-bold">{card.label}</div>
                  <div className="font-arabic text-xs text-muted-foreground" dir="rtl">{card.ar}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground/40 font-medium uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-primary/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Problem Section ── */}
      <section id="problem" className="py-28 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="text-center mb-16 space-y-4"
          >
            <motion.div variants={fadeUp} className="inline-block glass rounded-full px-4 py-1.5 text-xs font-bold text-secondary uppercase tracking-widest border border-secondary/20">
              The Problem
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black leading-tight">
              أنت مش لوحدك في المشكلة دي
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-lg max-w-xl mx-auto">
              The algorithm is engineered to steal your life. Here's how it's working on Egyptian youth.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-16"
          >
            {PROBLEMS.map((p, i) => (
              <motion.div
                key={p.text}
                variants={fadeUp}
                custom={i}
                whileHover={{ scale: 1.03, y: -2 }}
                className="glass rounded-2xl p-4 flex items-center gap-3 border border-white/5 hover:border-primary/20 transition-colors cursor-default"
              >
                <span className="text-2xl">{p.emoji}</span>
                <div>
                  <div className="font-bold text-sm">{p.text}</div>
                  <div className="font-arabic text-xs text-muted-foreground" dir="rtl">{p.ar}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-8 text-center"
          >
            {STATS.map((s, i) => (
              <motion.div key={s.label} variants={fadeUp} custom={i} className="space-y-2">
                <div className="text-5xl md:text-6xl font-black text-gradient-fire">
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <p className="font-bold text-foreground">{s.label}</p>
                <p className="font-arabic text-sm text-primary" dir="rtl">{s.labelAr}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="text-center mb-16 space-y-4"
          >
            <motion.div variants={fadeUp} className="inline-block glass rounded-full px-4 py-1.5 text-xs font-bold text-primary uppercase tracking-widest border border-primary/20">
              The Solution
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black">
              الحل الحقيقي في <span className="text-gradient">صحوة</span>
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {FEATURES.map(({ icon: Icon, title, titleAr, desc, color, glow }, i) => (
              <motion.div
                key={title}
                variants={fadeUp}
                custom={i}
                whileHover={{ scale: 1.02, y: -4 }}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                className="relative glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all group overflow-hidden cursor-default"
                style={{ boxShadow: hovered === i ? `0 8px 40px ${glow}` : "none" }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-5 transition-opacity rounded-2xl`}
                />
                <div className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-black text-base">{title}</h3>
                <p className="font-arabic text-sm text-primary font-bold mb-2 mt-0.5" dir="rtl">{titleAr}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="relative max-w-3xl mx-auto text-center space-y-8">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-5xl md:text-6xl font-arabic font-black text-gradient" dir="rtl">
              استيقظ. ابدأ. غيّر.
            </motion.div>
            <motion.p variants={fadeUp} className="text-xl text-muted-foreground mt-6">
              Thousands of Egyptians chose their life over the timeline.
              <span className="block text-sm mt-1 text-muted-foreground/60">Free forever, or go Pro for 49 EGP/month.</span>
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Link href="/signup">
                <Button size="lg" className="group rounded-full h-14 px-10 text-lg font-black shadow-xl shadow-primary/30 hover:-translate-y-1 transition-all animate-pulse-glow">
                  ابدأ صحوتك دلوقتي
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-bold glass border-white/10 hover:border-primary/30 transition-all">
                  View Pricing <span className="font-arabic mr-1">الأسعار</span>
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-white rounded-full" />
            </div>
            <span className="font-black text-sm">Sahwa <span className="font-arabic text-primary">صحوة</span></span>
          </div>
          <p className="text-sm text-muted-foreground/50 text-center">
            Made in Egypt, for Egypt. Break free from brain rot.
          </p>
          <div className="flex gap-5 text-sm font-semibold text-muted-foreground/60">
            <Link href="/pricing" className="hover:text-primary transition-colors">الأسعار</Link>
            <Link href="/articles" className="hover:text-primary transition-colors">المقالات</Link>
            <Link href="/login" className="hover:text-primary transition-colors">دخول</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
