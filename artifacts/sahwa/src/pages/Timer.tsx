import { useState, useEffect, useRef, useCallback } from "react";
import AppLayout from "@/components/AppLayout";
import { Play, Pause, RotateCcw, Coffee, Zap, Moon } from "lucide-react";

const MODES = [
  { key: "focus",      label: "Focus",       labelAr: "تركيز",      minutes: 25, color: "text-primary",   bg: "stroke-primary",  icon: Zap },
  { key: "short",      label: "Short Break", labelAr: "استراحة قصيرة", minutes: 5,  color: "text-green-500", bg: "stroke-green-500",icon: Coffee },
  { key: "long",       label: "Long Break",  labelAr: "استراحة طويلة", minutes: 15, color: "text-blue-400",  bg: "stroke-blue-400", icon: Moon },
] as const;

const QUOTES = [
  { ar: "من جد وجد، ومن زرع حصد", en: "Whoever strives will find, whoever plants will harvest" },
  { ar: "الوقت كالسيف — إن لم تقطعه قطعك", en: "Time is a sword — if you don't use it, it uses you" },
  { ar: "العقل السليم في الجسم السليم", en: "A healthy mind lives in a healthy body" },
  { ar: "القراءة نور، والجهل ظلام دامس", en: "Reading is light, ignorance is deep darkness" },
  { ar: "الصبر مفتاح الفرج", en: "Patience is the key to relief" },
  { ar: "اللي بيزرع الخير بيحصد الخير", en: "He who sows good will reap good" },
  { ar: "ما خاب من استشار", en: "He who seeks counsel will not fail" },
  { ar: "تعلّم ولو في الصين", en: "Seek knowledge, even in China" },
  { ar: "التكرار يعلّم الشطار", en: "Repetition teaches the smart" },
  { ar: "ابدأ ولو كانت البداية صعبة", en: "Start, even if the beginning is hard" },
  { ar: "الطريق لألف ميل يبدأ بخطوة", en: "A journey of a thousand miles begins with a single step" },
  { ar: "كن التغيير الذي تريد أن تراه", en: "Be the change you want to see" },
];

type ModeKey = typeof MODES[number]["key"];

const CIRCUMFERENCE = 2 * Math.PI * 54;

export default function Timer() {
  const [mode, setMode] = useState<ModeKey>("focus");
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(() => Math.floor(Math.random() * QUOTES.length));
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentMode = MODES.find((m) => m.key === mode)!;
  const totalSeconds = currentMode.minutes * 60;
  const progress = (totalSeconds - seconds) / totalSeconds;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  const reset = useCallback(() => {
    setRunning(false);
    setSeconds(currentMode.minutes * 60);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [currentMode.minutes]);

  useEffect(() => {
    reset();
  }, [mode]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            if (mode === "focus") setSessions((n) => n + 1);
            setQuoteIdx(Math.floor(Math.random() * QUOTES.length));
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, mode]);

  const focusSessions = Math.floor(sessions);
  const totalFocusMin = focusSessions * 25;

  return (
    <AppLayout>
      <div className="min-h-screen bg-background flex flex-col items-center justify-start py-10 px-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-1">
            <h1 className="text-3xl font-black tracking-tight">
              Focus Timer <span className="font-arabic text-primary font-bold">مؤقت التركيز</span>
            </h1>
            <p className="text-muted-foreground text-sm">Lock in. Every minute counts.</p>
          </div>

          <div className="flex gap-2 p-1 bg-muted rounded-2xl">
            {MODES.map(({ key, label, labelAr, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setMode(key)}
                data-testid={`tab-mode-${key}`}
                className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  mode === key ? "bg-background shadow-md text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={mode === key ? 2.5 : 2} />
                <span className="text-xs">{label}</span>
                <span className="font-arabic text-[10px] leading-none text-muted-foreground">{labelAr}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/50" />
                <circle
                  cx="60" cy="60" r="54"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className={currentMode.bg}
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: "stroke-dashoffset 0.8s ease" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className={`text-5xl font-black tabular-nums tracking-tighter ${currentMode.color}`}>
                  {mins}:{secs}
                </div>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  {currentMode.label}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={reset}
                data-testid="button-reset"
                className="w-11 h-11 rounded-full border border-border/60 bg-card flex items-center justify-center hover:border-border hover:shadow-sm transition-all text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="w-4.5 h-4.5" />
              </button>
              <button
                onClick={() => setRunning((r) => !r)}
                data-testid="button-start-pause"
                className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-white shadow-xl transition-all hover:scale-105 active:scale-95 ${
                  mode === "focus" ? "bg-primary shadow-primary/30" : mode === "short" ? "bg-green-500 shadow-green-500/30" : "bg-blue-400 shadow-blue-400/30"
                }`}
              >
                {running ? <Pause className="w-6 h-6" fill="white" /> : <Play className="w-6 h-6 ml-0.5" fill="white" />}
              </button>
              <div className="w-11 h-11 rounded-full border border-border/60 bg-card flex flex-col items-center justify-center">
                <span className="text-base font-black text-primary leading-none">{sessions}</span>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider leading-none mt-0.5">done</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Sessions Today", labelAr: "جلسات اليوم", value: focusSessions.toString() },
              { label: "Focus Minutes",  labelAr: "دقيقة تركيز",  value: `${totalFocusMin}m` },
              { label: "Current Mode",   labelAr: "الوضع الحالي", value: currentMode.label },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border/60 bg-card p-3">
                <div className={`text-xl font-black ${currentMode.color}`}>{s.value}</div>
                <div className="text-xs font-bold text-muted-foreground mt-0.5">{s.label}</div>
                <div className="font-arabic text-[10px] text-muted-foreground/60" dir="rtl">{s.labelAr}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-5 text-center space-y-2">
            <p className="font-arabic text-xl font-black text-primary leading-relaxed" dir="rtl">
              "{QUOTES[quoteIdx].ar}"
            </p>
            <p className="text-sm text-muted-foreground italic">{QUOTES[quoteIdx].en}</p>
            <button
              onClick={() => setQuoteIdx((i) => (i + 1) % QUOTES.length)}
              className="text-xs text-primary/60 hover:text-primary transition-colors font-semibold"
            >
              حكمة أخرى ↻
            </button>
          </div>

          <div className="rounded-2xl bg-primary/5 border border-primary/15 p-4">
            <h3 className="font-bold text-sm mb-2">How Pomodoro works <span className="font-arabic text-xs text-muted-foreground" dir="rtl">كيف تعمل التقنية؟</span></h3>
            <ol className="space-y-1.5 text-sm text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary font-bold">1.</span> Focus for 25 minutes with zero distractions</li>
              <li className="flex gap-2"><span className="text-primary font-bold">2.</span> Take a 5-minute break to reset</li>
              <li className="flex gap-2"><span className="text-primary font-bold">3.</span> After 4 sessions, take a 15-minute break</li>
              <li className="flex gap-2"><span className="text-primary font-bold">4.</span> Repeat until done. Your brain will thank you.</li>
            </ol>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
