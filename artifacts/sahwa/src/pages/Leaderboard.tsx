import { useGetLeaderboard } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Trophy, Star } from "lucide-react";
import { Link } from "wouter";

const RANK_STYLE: Record<number, { bg: string; text: string; icon?: string }> = {
  1: { bg: "bg-accent/10 border-accent/30", text: "text-accent" },
  2: { bg: "bg-muted border-border/60", text: "text-muted-foreground" },
  3: { bg: "bg-secondary/10 border-secondary/20", text: "text-secondary" },
};

export default function Leaderboard() {
  const { data: entries, isLoading } = useGetLeaderboard();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-6 py-12 space-y-8">
        <header>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black tracking-tight">
            Leaderboard <span className="text-primary font-arabic font-bold ml-2">المتصدرون</span>
          </h1>
          <p className="text-muted-foreground mt-1">The awakened ones leading the way.</p>
        </header>

        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { label: "Members", labelAr: "عضو", value: "10,000+" },
            { label: "Challenges Done", labelAr: "تحدي", value: "24,500+" },
            { label: "Days Tracked", labelAr: "يوم", value: "180,000+" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border/60 bg-card p-4">
              <div className="text-2xl font-black text-primary">{stat.value}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</div>
              <div className="font-arabic text-xs text-muted-foreground">{stat.labelAr}</div>
            </div>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => <Skeleton key={i} className="h-16 w-full rounded-xl" />)}
          </div>
        ) : (
          <div className="space-y-2">
            {(entries ?? []).map((entry) => {
              const style = RANK_STYLE[entry.rank] ?? { bg: "bg-card border-border/50", text: "text-muted-foreground" };
              return (
                <div
                  key={entry.userId}
                  data-testid={`row-leaderboard-${entry.userId}`}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:border-primary/20 ${style.bg}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-lg shrink-0 ${style.text}`}>
                    {entry.rank <= 3 ? <Trophy className="w-5 h-5" /> : entry.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold truncate">{entry.displayName}</div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-1 font-semibold">
                        <Flame className="w-3.5 h-3.5 text-secondary" />
                        {entry.currentStreak} day streak
                      </span>
                      <span>{entry.completedChallenges} challenges</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-black text-lg flex items-center gap-1">
                      <Star className="w-4 h-4 text-accent fill-accent" />
                      <span data-testid={`text-points-${entry.userId}`}>{entry.totalPoints.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-semibold">points</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
