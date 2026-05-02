import { useGetDashboardSummary } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Flame, Target, Trophy, Activity, ArrowRight, Timer, Zap } from "lucide-react";
import { Link } from "wouter";
import AppLayout from "@/components/AppLayout";

const WISDOM = [
  { ar: "من جد وجد، ومن زرع حصد", en: "Whoever strives will find, whoever plants will harvest" },
  { ar: "الوقت كالسيف — إن لم تقطعه قطعك", en: "Time is a sword — if you don't cut it, it cuts you" },
  { ar: "القراءة نور، والجهل ظلام دامس", en: "Reading is light, ignorance is deep darkness" },
  { ar: "الصبر مفتاح الفرج", en: "Patience is the key to relief" },
  { ar: "العقل زينة والأدب مكسبه", en: "The mind is an ornament, and manners are its gain" },
  { ar: "ابدأ ولو كانت البداية صعبة", en: "Start, even if the beginning is hard" },
  { ar: "التكرار يعلّم الشطار", en: "Repetition teaches the clever ones" },
  { ar: "اللي بيزرع الخير بيحصد الخير", en: "He who sows good will always reap good" },
];

export default function Dashboard() {
  const { data: summary, isLoading, error } = useGetDashboardSummary();
  const wisdomIdx = new Date().getDay() % WISDOM.length;
  const wisdom = WISDOM[wisdomIdx];

  return (
    <AppLayout>
      <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
        {/* Wisdom of the Day */}
        <div className="rounded-2xl bg-primary/5 border border-primary/15 px-6 py-4 flex flex-col md:flex-row md:items-center gap-3">
          <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <span className="text-xl">🌙</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-arabic text-lg font-black text-primary leading-snug" dir="rtl">"{wisdom.ar}"</p>
            <p className="text-sm text-muted-foreground italic mt-0.5">"{wisdom.en}"</p>
          </div>
          <div className="shrink-0">
            <span className="text-xs font-bold text-primary/60 uppercase tracking-wider">حكمة اليوم</span>
          </div>
        </div>

        {isLoading ? (
          <div className="space-y-8">
            <Skeleton className="h-10 w-64" />
            <div className="grid md:grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
            </div>
            <Skeleton className="h-96 w-full rounded-xl" />
          </div>
        ) : error || !summary ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-destructive mb-2">Could not load dashboard</h2>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        ) : (
          <>
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black tracking-tight">
                  Good day! <span className="text-primary font-arabic font-bold mr-1">أهلاً بيك</span> 👋
                </h1>
                <p className="text-muted-foreground mt-1">Stay awake. Every habit counts.</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Link href="/timer">
                  <button className="inline-flex items-center gap-2 rounded-full text-sm font-bold border border-border/60 bg-card hover:border-primary/40 transition-all h-9 px-4">
                    <Timer className="w-3.5 h-3.5 text-primary" />
                    Focus Timer
                  </button>
                </Link>
                <Link href="/habits">
                  <button className="inline-flex items-center gap-2 rounded-full text-sm font-bold bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90 transition-all h-9 px-5">
                    <Zap className="w-3.5 h-3.5" />
                    Log Habits
                  </button>
                </Link>
              </div>
            </header>

            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-border/50 shadow-sm hover-elevate transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Current Streak</CardTitle>
                  <Flame className="w-4.5 h-4.5 text-secondary" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black">{summary.currentStreak}
                    <span className="text-lg text-muted-foreground font-semibold ml-1">days</span>
                  </div>
                  <p className="font-arabic text-xs text-muted-foreground mt-1" dir="rtl">أيام متتالية 🔥</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm hover-elevate transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Done Today</CardTitle>
                  <Target className="w-4.5 h-4.5 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black">{summary.completedToday}
                    <span className="text-lg text-muted-foreground font-semibold ml-1">/ {summary.totalHabits}</span>
                  </div>
                  <p className="font-arabic text-xs text-muted-foreground mt-1" dir="rtl">عادات اتخلصت النهارده</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm hover-elevate transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Points</CardTitle>
                  <Trophy className="w-4.5 h-4.5 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black">{summary.totalPoints}</div>
                  <p className="font-arabic text-xs text-muted-foreground mt-1" dir="rtl">نقطة مكتسبة ⭐</p>
                </CardContent>
              </Card>

              <Card className="border-border/50 shadow-sm hover-elevate transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Active Challenges</CardTitle>
                  <Activity className="w-4.5 h-4.5 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black">{summary.activeChallenges}</div>
                  <p className="font-arabic text-xs text-muted-foreground mt-1" dir="rtl">تحديات جارية</p>
                </CardContent>
              </Card>
            </div>

            {/* Community Counter */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: "10,847", label: "Egyptians Awakened", ar: "مصري صحوا", emoji: "🇪🇬" },
                { value: "248,000+", label: "Hours Reclaimed", ar: "ساعة استُرجعت", emoji: "⏰" },
                { value: "32,000+", label: "Challenges Completed", ar: "تحدي تم إتمامه", emoji: "🏆" },
                { value: "1.2M+", label: "Habits Logged", ar: "عادة تم تسجيلها", emoji: "✅" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border/50 bg-card p-3 text-center">
                  <div className="text-base">{s.emoji}</div>
                  <div className="text-xl font-black text-primary mt-0.5">{s.value}</div>
                  <div className="text-xs font-bold text-muted-foreground">{s.label}</div>
                  <div className="font-arabic text-[10px] text-muted-foreground/60" dir="rtl">{s.ar}</div>
                </div>
              ))}
            </div>

            {/* Charts + Activity */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <h2 className="text-xl font-bold">Weekly Progress <span className="font-arabic text-sm text-muted-foreground font-normal" dir="rtl">تقدم الأسبوع</span></h2>
                <Card className="border-border/50 shadow-sm h-56 flex items-end p-5 pb-3 relative overflow-hidden">
                  <div className="absolute top-4 left-5 text-sm font-bold text-muted-foreground">
                    Completion Rate: <span className="text-primary">{summary.weeklyCompletionRate}%</span>
                  </div>
                  <div className="w-full h-32 flex items-end gap-1.5">
                    {["س", "ح", "ن", "ث", "ر", "خ", "ج"].map((day, i) => {
                      const h = [40, 60, 30, 80, 50, 90, 70][i];
                      return (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full bg-primary/20 hover:bg-primary/50 rounded-t-md transition-colors cursor-default"
                            style={{ height: `${h}%` }}
                          />
                          <span className="font-arabic text-[10px] text-muted-foreground font-bold">{day}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold flex items-center justify-between">
                  Recent Activity
                  <Link href="/habits" className="text-xs text-primary hover:underline flex items-center font-bold">
                    View all <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                  </Link>
                </h2>
                <Card className="border-border/50 shadow-sm overflow-hidden">
                  <div className="divide-y divide-border/40">
                    {summary.recentActivity.length === 0 ? (
                      <div className="p-6 text-center text-muted-foreground text-sm">
                        <p className="font-semibold">No activity yet.</p>
                        <p className="font-arabic mt-1" dir="rtl">ابدأ بتسجيل أول عادة</p>
                      </div>
                    ) : (
                      summary.recentActivity.map((activity, i) => (
                        <div key={i} className="p-3.5 hover:bg-muted/40 transition-colors">
                          <p className="font-semibold text-sm">{activity.description}</p>
                          <span className="text-xs text-muted-foreground font-medium">
                            {new Date(activity.timestamp).toLocaleDateString("ar-EG")}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
