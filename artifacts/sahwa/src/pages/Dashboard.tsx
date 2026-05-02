import { useGetDashboardSummary } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Target, Trophy, Activity, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: summary, isLoading, error } = useGetDashboardSummary();

  if (isLoading) {
    return (
      <div className="p-8 space-y-8 max-w-7xl mx-auto">
        <Skeleton className="h-12 w-64" />
        <div className="grid md:grid-cols-4 gap-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="p-8 max-w-7xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold text-destructive mb-2">Could not load dashboard</h2>
        <p className="text-muted-foreground">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight">
            Dashboard <span className="text-primary font-arabic font-bold ml-2">لوحة القيادة</span>
          </h1>
          <p className="text-lg text-muted-foreground mt-1">
            Stay awake. Keep pushing forward.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/habits" className="inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2 shadow-md">
            Log Habits
          </Link>
        </div>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50 shadow-sm hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Current Streak</CardTitle>
            <Flame className="w-5 h-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{summary.currentStreak} <span className="text-xl text-muted-foreground font-semibold">days</span></div>
          </CardContent>
        </Card>
        
        <Card className="border-border/50 shadow-sm hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Completed Today</CardTitle>
            <Target className="w-5 h-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{summary.completedToday} <span className="text-xl text-muted-foreground font-semibold">/ {summary.totalHabits}</span></div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Total Points</CardTitle>
            <Trophy className="w-5 h-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{summary.totalPoints}</div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Active Challenges</CardTitle>
            <Activity className="w-5 h-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-black">{summary.activeChallenges}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            Weekly Progress
          </h2>
          <Card className="border-border/50 shadow-sm h-72 flex items-center justify-center p-6">
            {/* Mock chart area */}
            <div className="w-full h-full flex items-end gap-2 px-4 pb-4 border-b border-border relative">
              <div className="absolute top-4 left-4 text-sm font-bold text-muted-foreground">Completion Rate: {summary.weeklyCompletionRate}%</div>
              {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                <div key={i} className="flex-1 bg-primary/20 hover:bg-primary/40 rounded-t-sm transition-colors relative group" style={{ height: `${h}%` }}>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {h}%
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center justify-between">
            Recent Activity
            <Link href="/habits" className="text-sm text-primary hover:underline flex items-center">View all <ArrowRight className="w-4 h-4 ml-1" /></Link>
          </h2>
          <Card className="border-border/50 shadow-sm overflow-hidden">
            <div className="divide-y divide-border/50">
              {summary.recentActivity.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">No recent activity.</div>
              ) : (
                summary.recentActivity.map((activity, i) => (
                  <div key={i} className="p-4 hover:bg-muted/50 transition-colors">
                    <p className="font-medium">{activity.description}</p>
                    <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">{new Date(activity.timestamp).toLocaleDateString()}</span>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
