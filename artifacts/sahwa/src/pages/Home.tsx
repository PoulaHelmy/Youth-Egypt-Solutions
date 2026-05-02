import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Flame, BookOpen, Users, Timer, Trophy, Zap } from "lucide-react";

const STATS = [
  { value: "٨+ ساعات", en: "8+ hours", label: "Daily phone time for avg Egyptian", labelAr: "قضاء اليوم على الموبايل" },
  { value: "٧٨%", en: "78%", label: "of Egyptian students report poor focus", labelAr: "من الطلاب يشكون من ضعف التركيز" },
  { value: "٢٠٢٥", en: "2025", label: "Brain rot generation — unless you wake up", labelAr: "جيل البرين روت — ما لم تصحو" },
];

const FEATURES = [
  { icon: CheckCircle2, title: "Habit Tracker", titleAr: "تتبع العادات",    desc: "Build the daily rituals that rewire your brain away from the algorithm.", color: "text-primary" },
  { icon: Timer,        title: "Focus Timer",   titleAr: "مؤقت التركيز",    desc: "Pomodoro sessions with Egyptian proverbs to keep you locked in.",        color: "text-secondary" },
  { icon: Zap,          title: "Challenges",    titleAr: "التحديات",         desc: "Real 7–30 day challenges designed for Egyptian youth — exam, Ramadan, summer.", color: "text-accent" },
  { icon: BookOpen,     title: "Articles",      titleAr: "المقالات",         desc: "Science-backed Arabic content on dopamine, focus, and digital detox.",   color: "text-green-500" },
  { icon: Trophy,       title: "Leaderboard",   titleAr: "المتصدرون",        desc: "Compete with other Egyptians. See who's waking up the fastest.",         color: "text-blue-500" },
  { icon: Users,        title: "Community",     titleAr: "المجتمع",          desc: "Join thousands of Egyptians choosing their life over the algorithm.",    color: "text-purple-500" },
];

const PROBLEMS = [
  { emoji: "📱", label: "TikTok & Reels", labelAr: "تيك توك وريلز" },
  { emoji: "💬", label: "WhatsApp Groups", labelAr: "مجموعات واتساب" },
  { emoji: "📺", label: "YouTube Shorts", labelAr: "يوتيوب شورتس" },
  { emoji: "😵", label: "Zero Focus", labelAr: "تركيز صفر" },
  { emoji: "😴", label: "Wasted Time", labelAr: "وقت ضايع" },
  { emoji: "🧟", label: "Brain Rot", labelAr: "برين روت" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md shadow-primary/30">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight leading-none block">Sahwa</span>
              <span className="font-arabic text-xs font-bold text-primary leading-none block">صحوة</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#problem" className="hover:text-foreground transition-colors">المشكلة</Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-bold hover:text-primary transition-colors hidden sm:block">تسجيل الدخول</Link>
            <Link href="/signup">
              <Button className="rounded-full px-5 font-bold h-9 shadow-md shadow-primary/20">ابدأ مجاناً</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-secondary/10 rounded-full blur-[80px] -z-10 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm font-bold text-primary">
            <Flame className="w-3.5 h-3.5" />
            <span>+10,000 مصري صحوا — انضم إليهم</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[1.05] text-balance">
            <span className="text-foreground">Wake up.</span>
            <br />
            <span className="text-primary font-arabic" dir="rtl">حياتك أكبر من شاشة</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium text-balance leading-relaxed">
            منصة مصرية لمقاومة إدمان السوشيال ميديا وبناء عادات تغير حياتك.
            <br />
            <span className="text-base text-muted-foreground/70 mt-1 block">Break free from brain rot. Built for Egypt.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/signup">
              <Button size="lg" className="rounded-full h-14 px-10 text-lg font-black shadow-xl shadow-primary/25 hover:-translate-y-1 transition-transform">
                ابدأ صحوتك — مجاناً
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-bold bg-background/60 backdrop-blur-sm">
                جرّب الداشبورد
              </Button>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground">
            لا ائتمان مطلوب · Free plan available · أسعار بالجنيه المصري
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 bg-card border-y border-border/40">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12 space-y-3">
            <h2 className="text-4xl font-black">
              أنت مش لوحدك في المشكلة دي
            </h2>
            <p className="text-muted-foreground text-lg">The algorithm is designed to steal your life. Here's how it's working on Egyptian youth:</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
            {PROBLEMS.map((p) => (
              <div key={p.label} className="flex items-center gap-3 p-4 rounded-xl border border-border/60 bg-background hover:border-secondary/40 transition-all group">
                <span className="text-2xl">{p.emoji}</span>
                <div>
                  <div className="font-bold text-sm">{p.label}</div>
                  <div className="font-arabic text-xs text-muted-foreground" dir="rtl">{p.labelAr}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.value} className="space-y-2">
                <div className="text-5xl font-black text-secondary font-arabic">{s.value}</div>
                <p className="text-muted-foreground leading-relaxed text-sm">{s.label}</p>
                <p className="font-arabic text-sm text-primary font-bold" dir="rtl">{s.labelAr}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 space-y-3">
            <h2 className="text-4xl font-black">
              الحل الحقيقي في <span className="text-primary">صحوة</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Not just an app. A complete system to wake up and stay awake.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, titleAr, desc, color }) => (
              <div key={title} className="p-6 rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-muted group-hover:scale-110 transition-transform ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-black text-base">{title}</h3>
                <p className="font-arabic text-sm text-primary font-bold mb-2" dir="rtl">{titleAr}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-6 bg-primary/5 border-y border-primary/15">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="text-5xl font-arabic font-black text-primary" dir="rtl">استيقظ. ابدأ. غيّر.</div>
          <p className="text-xl text-muted-foreground">
            Thousands of Egyptians chose their life over the timeline. Join them. Free forever, or go Pro for 49 EGP/month.
          </p>
          <Link href="/signup">
            <Button size="lg" className="rounded-full h-14 px-10 text-lg font-black shadow-xl shadow-primary/25 hover:-translate-y-1 transition-transform mt-2">
              ابدأ صحوتك دلوقتي — مجاناً
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-white rounded-full" />
            </div>
            <span className="font-black text-base">Sahwa <span className="font-arabic text-primary">صحوة</span></span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Made in Egypt, for Egypt. Break free from brain rot.
            <br />
            <span className="font-arabic" dir="rtl">صُنع في مصر، لمصر. حارب البرين روت.</span>
          </p>
          <div className="flex gap-6 text-sm font-bold text-muted-foreground">
            <Link href="/pricing" className="hover:text-primary transition-colors">الأسعار</Link>
            <Link href="/articles" className="hover:text-primary transition-colors">المقالات</Link>
            <Link href="/login" className="hover:text-primary transition-colors">دخول</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
