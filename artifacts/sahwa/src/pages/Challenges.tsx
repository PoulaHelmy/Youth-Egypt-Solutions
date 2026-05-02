import { useState } from "react";
import {
  useListChallenges, useListUserChallenges, useJoinChallenge, useUpdateChallengeProgress,
  getListUserChallengesQueryKey, getListChallengesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Clock, Star, Zap, CheckCircle2, TrendingUp, Flame } from "lucide-react";
import AppLayout from "@/components/AppLayout";

const DIFF: Record<string, { label: string; color: string; glow: string }> = {
  easy:   { label: "Easy",   color: "bg-green-500/15 text-green-400 border-green-500/20",    glow: "rgba(34,197,94,0.15)" },
  medium: { label: "Medium", color: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20", glow: "rgba(234,179,8,0.15)" },
  hard:   { label: "Hard",   color: "bg-red-500/15 text-red-400 border-red-500/20",          glow: "rgba(239,68,68,0.15)" },
};

const CAT_ICONS: Record<string, string> = {
  focus: "⚡", health: "💪", social: "🤝", learning: "📚", mindfulness: "🧘", offline: "📵",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.45, ease: [0.22,1,0.36,1] } }),
};

export default function Challenges() {
  const qc = useQueryClient();
  const { data: challenges, isLoading: loadingC } = useListChallenges();
  const { data: userChallenges, isLoading: loadingUC } = useListUserChallenges();
  const joinChallenge = useJoinChallenge();
  const updateProgress = useUpdateChallengeProgress();
  const [tab, setTab] = useState<"browse" | "active">("browse");

  const joinedIds = new Set((userChallenges ?? []).map((uc) => uc.challengeId));
  const activeCount = (userChallenges ?? []).filter(uc => !uc.completed).length;
  const isLoading = loadingC || loadingUC;

  const handleJoin = (id: number) =>
    joinChallenge.mutate({ data: { challengeId: id } }, {
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: getListUserChallengesQueryKey() });
        qc.invalidateQueries({ queryKey: getListChallengesQueryKey() });
        setTab("active");
      },
    });

  const handleProgress = (id: number, current: number) =>
    updateProgress.mutate({ id, data: { progressDays: current + 1 } } as any, {
      onSuccess: () => qc.invalidateQueries({ queryKey: getListUserChallengesQueryKey() }),
    });

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">

        {/* Header */}
        <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-black tracking-tight">
            Challenges <span className="font-arabic text-primary">التحديات</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Push your limits. Earn your badge. Prove it to yourself.</p>
        </motion.header>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="flex gap-1.5 p-1.5 glass rounded-2xl border border-white/5 w-fit"
        >
          {(["browse", "active"] as const).map((t) => (
            <motion.button
              key={t} whileTap={{ scale: 0.96 }}
              onClick={() => setTab(t)}
              data-testid={`tab-${t}`}
              className={`relative px-5 py-2 rounded-xl text-sm font-black transition-colors ${
                tab === t ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === t && (
                <motion.div layoutId="challenge-tab"
                  className="absolute inset-0 rounded-xl bg-primary/15 border border-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.35 }} />
              )}
              <span className="relative flex items-center gap-2">
                {t === "browse" ? (
                  <><Zap className="w-3.5 h-3.5" /> Browse Challenges</>
                ) : (
                  <><Flame className="w-3.5 h-3.5 text-orange-400" /> My Active
                    {activeCount > 0 && (
                      <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-black flex items-center justify-center">
                        {activeCount}
                      </span>
                    )}
                  </>
                )}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[1,2,3,4].map(i => <Skeleton key={i} className="h-56 rounded-2xl bg-white/3" />)}
          </div>
        ) : tab === "browse" ? (
          <motion.div
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
            className="grid md:grid-cols-2 gap-4"
          >
            {(challenges ?? []).map((ch, i) => {
              const diff = DIFF[ch.difficulty] ?? DIFF.medium;
              const joined = joinedIds.has(ch.id);
              const icon = CAT_ICONS[ch.category] ?? "🎯";
              return (
                <motion.div
                  key={ch.id} variants={fadeUp} custom={i}
                  whileHover={{ y: -3 }}
                  data-testid={`card-challenge-${ch.id}`}
                  className="relative glass rounded-2xl border border-white/5 hover:border-white/10 p-5 flex flex-col gap-4 transition-all overflow-hidden"
                  style={{ boxShadow: `0 0 40px ${diff.glow}` }}
                >
                  {/* Category icon */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-xl glass border border-white/8 flex items-center justify-center text-xl shrink-0">
                        {icon}
                      </div>
                      <div>
                        <h3 className="font-black text-sm leading-snug">{ch.title}</h3>
                        <p className="font-arabic text-xs text-primary/70 font-bold mt-0.5" dir="rtl">{ch.titleAr}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border shrink-0 ${diff.color}`}>
                      {diff.label}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{ch.description}</p>

                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5 text-muted-foreground font-bold">
                      <Clock className="w-3.5 h-3.5" /> {ch.durationDays} days
                    </span>
                    <span className="flex items-center gap-1 text-amber-400 font-black">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {ch.points} pts
                    </span>
                    <span className="flex items-center gap-1.5 text-muted-foreground font-bold">
                      <Users className="w-3.5 h-3.5" /> {ch.participantsCount.toLocaleString()}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: joined ? 1 : 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={() => !joined && handleJoin(ch.id)}
                    disabled={joined || joinChallenge.isPending}
                    data-testid={`button-join-${ch.id}`}
                    className={`w-full h-10 rounded-full text-sm font-black transition-all ${
                      joined
                        ? "glass border border-primary/25 text-primary cursor-default"
                        : "bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40"
                    }`}
                  >
                    {joined ? <span className="flex items-center justify-center gap-2"><CheckCircle2 className="w-4 h-4" /> Joined</span> : "Join Challenge →"}
                  </motion.button>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <div className="space-y-4">
            {activeCount === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <div className="w-16 h-16 rounded-2xl glass border border-white/5 flex items-center justify-center mx-auto mb-4 text-2xl">⚡</div>
                <p className="font-bold text-muted-foreground">No active challenges yet.</p>
                <button onClick={() => setTab("browse")} className="text-primary text-sm font-bold hover:underline mt-2 block mx-auto">
                  Browse challenges to get started →
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial="hidden" animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                className="space-y-4"
              >
                {(userChallenges ?? []).filter(uc => !uc.completed).map((uc, i) => {
                  const pct = uc.challenge ? Math.round((uc.progressDays / uc.challenge.durationDays) * 100) : 0;
                  const icon = CAT_ICONS[uc.challenge?.category ?? ""] ?? "🎯";
                  return (
                    <motion.div
                      key={uc.id} variants={fadeUp} custom={i}
                      whileHover={{ y: -2 }}
                      data-testid={`card-user-challenge-${uc.id}`}
                      className="glass rounded-2xl border border-white/5 hover:border-primary/20 p-5 space-y-4 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl glass border border-white/8 flex items-center justify-center text-lg shrink-0">{icon}</div>
                          <div>
                            <h3 className="font-black text-sm">{uc.challenge?.title}</h3>
                            <p className="font-arabic text-xs text-primary/70 font-bold mt-0.5" dir="rtl">{uc.challenge?.titleAr}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-3xl font-black text-primary tabular-nums">{uc.progressDays}</div>
                          <div className="text-[10px] text-muted-foreground font-bold">/ {uc.challenge?.durationDays} days</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-violet-400"
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 0.8, ease: [0.22,1,0.36,1], delay: 0.2 }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-muted-foreground font-bold">
                          <span>{pct}% complete</span>
                          <span>{(uc.challenge?.durationDays ?? 0) - uc.progressDays} days left</span>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        onClick={() => handleProgress(uc.id, uc.progressDays)}
                        disabled={updateProgress.isPending}
                        data-testid={`button-progress-${uc.id}`}
                        className="inline-flex items-center gap-2 h-9 px-5 rounded-full glass border border-primary/25 text-primary text-xs font-black hover:bg-primary/10 transition-colors disabled:opacity-50"
                      >
                        <TrendingUp className="w-3.5 h-3.5" /> Log Today's Progress
                      </motion.button>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
