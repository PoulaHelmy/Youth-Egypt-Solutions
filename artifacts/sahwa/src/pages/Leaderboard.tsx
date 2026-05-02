import { useGetLeaderboard } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Trophy, Star, Crown, Medal } from "lucide-react";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";

const RANK_CONFIG: Record<number, {
  bg: string; border: string; textColor: string; glow: string; icon: React.ReactNode; badge: string
}> = {
  1: {
    bg: "bg-gradient-to-r from-amber-500/20 to-yellow-500/10",
    border: "border-amber-400/40",
    textColor: "text-amber-400",
    glow: "0 0 40px rgba(251,191,36,0.2), 0 4px 16px rgba(251,191,36,0.1)",
    icon: <Crown className="w-5 h-5 text-amber-400" />,
    badge: "bg-gradient-to-r from-amber-400 to-yellow-400",
  },
  2: {
    bg: "bg-gradient-to-r from-slate-400/15 to-slate-500/8",
    border: "border-slate-400/30",
    textColor: "text-slate-300",
    glow: "0 0 30px rgba(148,163,184,0.1)",
    icon: <Medal className="w-5 h-5 text-slate-300" />,
    badge: "bg-gradient-to-r from-slate-400 to-slate-300",
  },
  3: {
    bg: "bg-gradient-to-r from-orange-600/15 to-amber-700/8",
    border: "border-orange-500/30",
    textColor: "text-orange-400",
    glow: "0 0 30px rgba(249,115,22,0.1)",
    icon: <Trophy className="w-5 h-5 text-orange-400" />,
    badge: "bg-gradient-to-r from-orange-500 to-amber-600",
  },
};

const COMMUNITY_STATS = [
  { value: "10,847+", label: "Members", ar: "عضو", emoji: "🇪🇬" },
  { value: "32,000+", label: "Challenges Done", ar: "تحدي", emoji: "⚡" },
  { value: "1.2M+",  label: "Habits Logged", ar: "عادة", emoji: "✅" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.45, ease: [0.22,1,0.36,1] } }),
};

export default function Leaderboard() {
  const { data: entries, isLoading } = useGetLeaderboard();

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">

        {/* Header */}
        <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-400/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-amber-400" />
            </div>
            Leaderboard <span className="font-arabic text-primary">المتصدرون</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1 ml-12">The awakened ones leading Egypt.</p>
        </motion.header>

        {/* Community stats */}
        <motion.div
          initial="hidden" animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
          className="grid grid-cols-3 gap-3"
        >
          {COMMUNITY_STATS.map((s, i) => (
            <motion.div key={s.label} variants={fadeUp} custom={i} whileHover={{ y: -2 }}
              className="glass rounded-2xl border border-white/5 p-3.5 text-center space-y-1 transition-all hover:border-white/10"
            >
              <div className="text-xl">{s.emoji}</div>
              <div className="text-xl font-black text-primary">{s.value}</div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{s.label}</div>
              <div className="font-arabic text-[10px] text-muted-foreground/40" dir="rtl">{s.ar}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* This week label */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="flex items-center gap-3"
        >
          <div className="h-px flex-1 bg-white/5" />
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-3">This Week</span>
          <div className="h-px flex-1 bg-white/5" />
        </motion.div>

        {/* Rankings */}
        {isLoading ? (
          <div className="space-y-3">
            {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-18 rounded-2xl bg-white/3" />)}
          </div>
        ) : (
          <motion.div
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="space-y-2"
          >
            {(entries ?? []).map((entry, i) => {
              const cfg = RANK_CONFIG[entry.rank];
              const isTop3 = !!cfg;
              return (
                <motion.div
                  key={entry.userId}
                  variants={fadeUp} custom={i}
                  whileHover={{ x: 2 }}
                  data-testid={`row-leaderboard-${entry.userId}`}
                  className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                    isTop3
                      ? `${cfg.bg} ${cfg.border}`
                      : "glass border-white/5 hover:border-white/10"
                  }`}
                  style={{ boxShadow: isTop3 ? cfg.glow : undefined }}
                >
                  {/* Rank badge */}
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-black ${
                    isTop3 ? `${cfg.badge} shadow-md` : "glass border border-white/8"
                  }`}>
                    {isTop3
                      ? <span className="text-white">{cfg.icon}</span>
                      : <span className="text-sm text-muted-foreground">{entry.rank}</span>
                    }
                  </div>

                  {/* Name + stats */}
                  <div className="flex-1 min-w-0">
                    <div className={`font-black text-sm truncate ${isTop3 ? cfg.textColor : "text-foreground"}`}>
                      {entry.displayName}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-1 font-bold text-orange-400">
                        <Flame className="w-3 h-3" /> {entry.currentStreak}d
                      </span>
                      <span className="font-semibold">{entry.completedChallenges} challenges</span>
                    </div>
                  </div>

                  {/* Points */}
                  <div className="text-right shrink-0">
                    <div className={`font-black text-lg flex items-center justify-end gap-1 ${isTop3 ? cfg.textColor : "text-foreground"}`}>
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span data-testid={`text-points-${entry.userId}`}>{entry.totalPoints.toLocaleString()}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">pts</div>
                  </div>
                </motion.div>
              );
            })}

            {(entries ?? []).length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
                <div className="text-4xl mb-3">🏆</div>
                <p className="font-bold text-muted-foreground">No rankings yet.</p>
                <p className="text-sm text-muted-foreground/50 mt-1 font-arabic" dir="rtl">ابدأ عاداتك وكن الأول</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
