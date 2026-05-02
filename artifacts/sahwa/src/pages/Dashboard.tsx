import { useEffect, useRef, useState } from "react";
import { useGetDashboardSummary } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Target, Trophy, Activity, ArrowRight, Timer, Zap, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import AppLayout from "@/components/AppLayout";
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";

const WISDOM = [
  { ar: "من جد وجد، ومن زرع حصد", en: "Whoever strives will find, whoever plants will harvest" },
  { ar: "الوقت كالسيف — إن لم تقطعه قطعك", en: "Time is a sword — if you don't cut it, it cuts you" },
  { ar: "القراءة نور، والجهل ظلام دامس", en: "Reading is light, ignorance is deep darkness" },
  { ar: "الصبر مفتاح الفرج", en: "Patience is the key to relief" },
  { ar: "العقل زينة والأدب مكسبه", en: "The mind is an ornament, and manners are its gain" },
  { ar: "ابدأ ولو كانت البداية صعبة", en: "Start, even if the beginning is hard" },
  { ar: "التكرار يعلّم الشطار", en: "Repetition teaches the clever ones" },
];

const DAYS_AR = ["أح", "اث", "ثل", "أر", "خم", "جم", "سب"];
const CHART_DATA = [
  { day: "Sat", val: 40 }, { day: "Sun", val: 65 }, { day: "Mon", val: 35 },
  { day: "Tue", val: 80 }, { day: "Wed", val: 55 }, { day: "Thu", val: 90 },
  { day: "Fri", val: 70 },
];

function CountUp({ target, duration = 1600 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current || target === 0) { setCount(target); return; }
    started.current = true;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return <>{count}</>;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: [0.22,1,0.36,1] } }),
};

const STAT_CARDS = (summary: any) => [
  {
    label: "Current Streak",
    labelAr: "أيام متتالية",
    value: summary.currentStreak,
    unit: "days",
    icon: Flame,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/10",
    glowColor: "from-orange-500/20 to-transparent",
    accentColor: "text-orange-400",
  },
  {
    label: "Done Today",
    labelAr: "عادات اليوم",
    value: summary.completedToday,
    unit: `/ ${summary.totalHabits}`,
    icon: Target,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
    glowColor: "from-violet-500/20 to-transparent",
    accentColor: "text-violet-400",
  },
  {
    label: "Total Points",
    labelAr: "نقطة مكتسبة",
    value: summary.totalPoints,
    unit: "pts",
    icon: Trophy,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
    glowColor: "from-amber-500/20 to-transparent",
    accentColor: "text-amber-400",
  },
  {
    label: "Active Challenges",
    labelAr: "تحديات جارية",
    value: summary.activeChallenges,
    unit: "",
    icon: Activity,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/10",
    glowColor: "from-blue-500/20 to-transparent",
    accentColor: "text-blue-400",
  },
];

const COMMUNITY = [
  { value: "10,847", label: "Egyptians Awakened", ar: "مصري صحوا", emoji: "🇪🇬", color: "text-green-400" },
  { value: "248k+", label: "Hours Reclaimed", ar: "ساعة استُرجعت", emoji: "⏰", color: "text-blue-400" },
  { value: "32k+", label: "Challenges Done", ar: "تحدي تم", emoji: "🏆", color: "text-amber-400" },
  { value: "1.2M+", label: "Habits Logged", ar: "عادة سُجّلت", emoji: "✅", color: "text-violet-400" },
];

export default function Dashboard() {
  const { data: summary, isLoading, error } = useGetDashboardSummary();
  const wisdom = WISDOM[new Date().getDay() % WISDOM.length];

  return (
    <AppLayout>
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">

        {/* Wisdom banner */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
          className="relative overflow-hidden rounded-2xl glass border border-primary/15 px-5 py-4 flex flex-col md:flex-row md:items-center gap-3"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/8 to-transparent pointer-events-none" />
          <div className="relative shrink-0 w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-lg">🌙</div>
          <div className="relative flex-1 min-w-0">
            <p className="font-arabic text-base font-black text-primary leading-snug" dir="rtl">"{wisdom.ar}"</p>
            <p className="text-xs text-muted-foreground italic mt-0.5">"{wisdom.en}"</p>
          </div>
          <span className="relative shrink-0 text-[10px] font-black text-primary/50 uppercase tracking-widest hidden md:block">حكمة اليوم</span>
        </motion.div>

        {isLoading ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 rounded-2xl" />)}
            </div>
            <Skeleton className="h-64 rounded-2xl" />
          </div>
        ) : error || !summary ? (
          <div className="text-center py-20">
            <p className="text-xl font-bold text-destructive">Could not load dashboard</p>
            <p className="text-muted-foreground mt-1 text-sm">Please try again later.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <motion.header
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3"
            >
              <div>
                <h1 className="text-2xl md:text-3xl font-black tracking-tight">
                  Good day! <span className="text-primary font-arabic">أهلاً بيك</span> 👋
                </h1>
                <p className="text-muted-foreground text-sm mt-0.5">Stay awake. Every habit counts.</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Link href="/timer">
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full text-sm font-bold glass border border-white/8 hover:border-primary/30 transition-colors h-9 px-4"
                  >
                    <Timer className="w-3.5 h-3.5 text-primary" />
                    Focus Timer
                  </motion.button>
                </Link>
                <Link href="/habits">
                  <motion.button
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full text-sm font-black bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all h-9 px-5"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Log Habits
                  </motion.button>
                </Link>
              </div>
            </motion.header>

            {/* Stat cards */}
            <motion.div
              initial="hidden" animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {STAT_CARDS(summary).map((card, i) => (
                <motion.div
                  key={card.label}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="relative overflow-hidden glass rounded-2xl border border-white/5 hover:border-white/10 p-5 transition-all"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${card.glowColor} rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none`} />
                  <div className="relative flex items-start justify-between mb-3">
                    <div>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{card.label}</p>
                      <p className="font-arabic text-[10px] text-muted-foreground/50 mt-0.5" dir="rtl">{card.labelAr}</p>
                    </div>
                    <div className={`w-8 h-8 rounded-lg ${card.iconBg} flex items-center justify-center shrink-0`}>
                      <card.icon className={`w-4 h-4 ${card.iconColor}`} />
                    </div>
                  </div>
                  <div className="relative flex items-end gap-1.5">
                    <span className={`text-4xl font-black tabular-nums ${card.accentColor}`}>
                      <CountUp target={card.value} />
                    </span>
                    <span className="text-sm text-muted-foreground font-semibold mb-1">{card.unit}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Charts + Activity */}
            <div className="grid lg:grid-cols-3 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="lg:col-span-2 glass rounded-2xl border border-white/5 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-base">Weekly Progress</h2>
                    <p className="font-arabic text-xs text-muted-foreground" dir="rtl">تقدم الأسبوع</p>
                  </div>
                  <div className="text-sm font-black text-primary">{summary.weeklyCompletionRate}%</div>
                </div>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CHART_DATA} barSize={28}>
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "hsl(240 10% 45%)", fontSize: 11, fontWeight: 600 }} />
                      <Tooltip
                        cursor={{ fill: "rgba(139,92,246,0.06)", radius: 8 }}
                        contentStyle={{ background: "rgba(16,16,28,0.95)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: 12, fontSize: 12, fontWeight: 700 }}
                        labelStyle={{ color: "hsl(0 0% 97%)" }}
                        itemStyle={{ color: "hsl(258 90% 70%)" }}
                      />
                      <Bar dataKey="val" radius={[6,6,0,0]}>
                        {CHART_DATA.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={index === CHART_DATA.length - 1 ? "hsl(258 90% 65%)" : "rgba(139,92,246,0.25)"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="glass rounded-2xl border border-white/5 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-bold text-base">Recent Activity</h2>
                    <p className="font-arabic text-xs text-muted-foreground" dir="rtl">النشاط الأخير</p>
                  </div>
                  <Link href="/habits" className="text-xs text-primary hover:underline font-bold flex items-center gap-1">
                    All <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="space-y-1">
                  {summary.recentActivity.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground">
                      <p className="text-sm font-semibold">No activity yet.</p>
                      <p className="font-arabic text-xs mt-1" dir="rtl">ابدأ بتسجيل أول عادة</p>
                    </div>
                  ) : (
                    summary.recentActivity.map((a: any, i: number) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.05 }}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-white/3 transition-colors"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <div>
                          <p className="text-xs font-semibold leading-tight">{a.description}</p>
                          <span className="text-[10px] text-muted-foreground">
                            {new Date(a.timestamp).toLocaleDateString("ar-EG")}
                          </span>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </motion.div>
            </div>

            {/* Community counter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {COMMUNITY.map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="glass rounded-2xl border border-white/5 hover:border-white/10 p-4 text-center transition-all"
                >
                  <div className="text-2xl mb-1">{s.emoji}</div>
                  <div className={`text-xl font-black ${s.color}`}>{s.value}</div>
                  <div className="text-xs font-bold text-muted-foreground mt-0.5">{s.label}</div>
                  <div className="font-arabic text-[10px] text-muted-foreground/40" dir="rtl">{s.ar}</div>
                </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
