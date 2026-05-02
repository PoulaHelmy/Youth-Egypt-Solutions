import { useState } from "react";
import {
  useListChallenges,
  useListUserChallenges,
  useJoinChallenge,
  useUpdateChallengeProgress,
  getListUserChallengesQueryKey,
  getListChallengesQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Clock, Star, Zap, CheckCircle2, TrendingUp } from "lucide-react";
import { Link } from "wouter";

const DIFFICULTY_STYLE: Record<string, { label: string; color: string }> = {
  easy:   { label: "Easy",   color: "bg-green-500/10 text-green-600 border-green-500/20" },
  medium: { label: "Medium", color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20" },
  hard:   { label: "Hard",   color: "bg-red-500/10 text-red-600 border-red-500/20" },
};

export default function Challenges() {
  const queryClient = useQueryClient();
  const { data: challenges, isLoading: loadingChallenges } = useListChallenges();
  const { data: userChallenges, isLoading: loadingUserChallenges } = useListUserChallenges();
  const joinChallenge = useJoinChallenge();
  const updateProgress = useUpdateChallengeProgress();
  const [tab, setTab] = useState<"browse" | "active">("browse");

  const joinedIds = new Set((userChallenges ?? []).map((uc) => uc.challengeId));

  const handleJoin = (challengeId: number) => {
    joinChallenge.mutate(
      { data: { challengeId } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListUserChallengesQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListChallengesQueryKey() });
          setTab("active");
        },
      }
    );
  };

  const handleProgress = (id: number, current: number) => {
    updateProgress.mutate(
      { id, data: { progressDays: current + 1 } } as any,
      { onSuccess: () => queryClient.invalidateQueries({ queryKey: getListUserChallengesQueryKey() }) }
    );
  };

  const isLoading = loadingChallenges || loadingUserChallenges;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        <header>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black tracking-tight">
            Challenges <span className="text-primary font-arabic font-bold ml-2">التحديات</span>
          </h1>
          <p className="text-muted-foreground mt-1">Push your limits. Earn points. Prove it to yourself.</p>
        </header>

        <div className="flex gap-2">
          {(["browse", "active"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              data-testid={`tab-${t}`}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                tab === t
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {t === "browse" ? "Browse Challenges" : `My Active (${(userChallenges ?? []).filter(uc => !uc.completed).length})`}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-56 w-full rounded-xl" />)}
          </div>
        ) : tab === "browse" ? (
          <div className="grid md:grid-cols-2 gap-4">
            {(challenges ?? []).map((challenge) => {
              const diff = DIFFICULTY_STYLE[challenge.difficulty] ?? DIFFICULTY_STYLE.medium;
              const alreadyJoined = joinedIds.has(challenge.id);
              return (
                <Card
                  key={challenge.id}
                  data-testid={`card-challenge-${challenge.id}`}
                  className="border-border/60 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <CardTitle className="font-bold text-lg">{challenge.title}</CardTitle>
                        <p className="font-arabic text-sm text-muted-foreground mt-0.5" dir="rtl">{challenge.titleAr}</p>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${diff.color} shrink-0`}>
                        {diff.label}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed">{challenge.description}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span className="font-semibold">{challenge.durationDays} days</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-accent font-bold">
                        <Star className="w-4 h-4 fill-accent" />
                        {challenge.points} pts
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {challenge.participantsCount.toLocaleString()}
                      </div>
                    </div>
                    <Button
                      onClick={() => handleJoin(challenge.id)}
                      disabled={alreadyJoined || joinChallenge.isPending}
                      className="w-full rounded-full font-bold"
                      variant={alreadyJoined ? "outline" : "default"}
                      data-testid={`button-join-${challenge.id}`}
                    >
                      {alreadyJoined ? <><CheckCircle2 className="w-4 h-4 mr-2" /> Joined</> : "Join Challenge"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            {(userChallenges ?? []).filter(uc => !uc.completed).length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg font-semibold">No active challenges yet.</p>
                <button onClick={() => setTab("browse")} className="text-primary hover:underline text-sm mt-2 font-bold">
                  Browse challenges to get started
                </button>
              </div>
            ) : (
              (userChallenges ?? []).filter(uc => !uc.completed).map((uc) => {
                const pct = uc.challenge ? Math.round((uc.progressDays / uc.challenge.durationDays) * 100) : 0;
                return (
                  <Card key={uc.id} data-testid={`card-user-challenge-${uc.id}`} className="border-border/60">
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-lg">{uc.challenge?.title}</h3>
                          <p className="font-arabic text-sm text-muted-foreground" dir="rtl">{uc.challenge?.titleAr}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-2xl font-black text-primary">{uc.progressDays}</div>
                          <div className="text-xs text-muted-foreground font-semibold">/ {uc.challenge?.durationDays} days</div>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground font-semibold">
                          <span>{pct}% complete</span>
                          <span>{(uc.challenge?.durationDays ?? 0) - uc.progressDays} days left</span>
                        </div>
                      </div>
                      <Button
                        onClick={() => handleProgress(uc.id, uc.progressDays)}
                        disabled={updateProgress.isPending}
                        variant="outline"
                        className="rounded-full font-bold hover:border-primary/40"
                        data-testid={`button-progress-${uc.id}`}
                      >
                        <TrendingUp className="w-4 h-4 mr-2 text-primary" />
                        Log Today's Progress
                      </Button>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
