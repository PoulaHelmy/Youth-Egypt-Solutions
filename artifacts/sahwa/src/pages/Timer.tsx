import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { Play, Pause, RotateCcw, Coffee, Zap, Moon, ChevronRight } from "lucide-react";

const MODES = [
  { key: "focus", label: "Focus",        labelAr: "تركيز",          minutes: 25, primary: "hsl(258 90% 65%)", glow: "rgba(139,92,246,0.5)", bg: "rgba(139,92,246,0.08)", stroke: "#8b5cf6", icon: Zap },
  { key: "short", label: "Short Break",  labelAr: "استراحة قصيرة", minutes: 5,  primary: "hsl(142 70% 50%)", glow: "rgba(34,197,94,0.5)",  bg: "rgba(34,197,94,0.06)",  stroke: "#22c55e", icon: Coffee },
  { key: "long",  label: "Long Break",   labelAr: "استراحة طويلة", minutes: 15, primary: "hsl(220 80% 60%)", glow: "rgba(99,102,241,0.5)", bg: "rgba(99,102,241,0.06)", stroke: "#6366f1", icon: Moon },
] as const;

const QUOTES = [
  { ar: "من جد وجد، ومن زرع حصد", en: "Whoever strives will find, whoever plants will harvest" },
  { ar: "الوقت كالسيف — إن لم تقطعه قطعك", en: "Time is a sword — if you don't cut it, it cuts you" },
  { ar: "العقل السليم في الجسم السليم", en: "A healthy mind lives in a healthy body" },
  { ar: "القراءة نور، والجهل ظلام دامس", en: "Reading is light, ignorance is deep darkness" },
  { ar: "الصبر مفتاح الفرج", en: "Patience is the key to relief" },
  { ar: "من جد وجد", en: "Whoever strives will find" },
  { ar: "التكرار يعلّم الشطار", en: "Repetition teaches the clever ones" },
  { ar: "تعلّم ولو في الصين", en: "Seek knowledge, even if in China" },
  { ar: "ابدأ ولو كانت البداية صعبة", en: "Start, even if the beginning is hard" },
];

type ModeKey = typeof MODES[number]["key"];

const CIRCUMFERENCE = 2 * Math.PI * 52;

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

  useEffect(() => { reset(); }, [mode]);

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

  const quote = QUOTES[quoteIdx];

  return (
    <AppLayout>
      <div
        className="min-h-screen flex flex-col items-center justify-start py-10 px-6 transition-colors duration-700"
        style={{ background: `radial-gradient(ellipse 60% 50% at 50% 20%, ${currentMode.bg} 0%, transparent 70%)` }}
      >
        <div className="w-full max-w-md space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-1"
          >
            <h1 className="text-2xl font-black tracking-tight">
              Focus Timer <span className="font-arabic text-primary">مؤقت التركيز</span>
            </h1>
            <p className="text-muted-foreground text-sm">Lock in. Every minute counts.</p>
          </motion.div>

          {/* Mode tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-1.5 p-1.5 glass rounded-2xl border border-white/5"
          >
            {MODES.map(({ key, label, labelAr, icon: Icon }) => (
              <motion.button
                key={key}
                onClick={() => setMode(key)}
                whileTap={{ scale: 0.96 }}
                data-testid={`tab-mode-${key}`}
                className={`relative flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  mode === key ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode === key && (
                  <motion.div
                    layoutId="timer-tab"
                    className="absolute inset-0 rounded-xl border border-white/10"
                    style={{ background: currentMode.bg }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <Icon className="relative w-4 h-4" strokeWidth={mode === key ? 2.5 : 2} />
                <span className="relative">{label}</span>
                <span className="relative font-arabic text-[9px] leading-none text-muted-foreground">{labelAr}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Timer ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, type: "spring", bounce: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative w-52 h-52">
              {/* Glow */}
              <div
                className="absolute inset-6 rounded-full blur-2xl transition-all duration-700"
                style={{ background: running ? currentMode.glow : "transparent", opacity: running ? 0.4 : 0 }}
              />
              {/* Pulse ring when running */}
              {running && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-current opacity-20"
                  style={{ borderColor: currentMode.stroke }}
                  animate={{ scale: [1, 1.08, 1], opacity: [0.2, 0, 0.2] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                />
              )}
              <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                <motion.circle
                  cx="60" cy="60" r="52"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  stroke={currentMode.stroke}
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                  style={{ filter: `drop-shadow(0 0 8px ${currentMode.stroke})`, transition: "stroke-dashoffset 0.9s ease, stroke 0.4s ease" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${mins}:${secs}`}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    className="text-5xl font-black tabular-nums tracking-tighter"
                    style={{ color: currentMode.primary, textShadow: `0 0 30px ${currentMode.glow}` }}
                  >
                    {mins}:{secs}
                  </motion.div>
                </AnimatePresence>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">{currentMode.label}</div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              <motion.button
                onClick={reset}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                data-testid="button-reset"
                className="w-12 h-12 rounded-full glass border border-white/8 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-white/20 transition-all"
              >
                <RotateCcw className="w-4.5 h-4.5" />
              </motion.button>

              <motion.button
                onClick={() => setRunning((r) => !r)}
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.93 }}
                data-testid="button-start-pause"
                className="w-18 h-18 rounded-full flex items-center justify-center font-bold text-white shadow-2xl transition-all"
                style={{
                  width: 68, height: 68,
                  background: `linear-gradient(135deg, ${currentMode.primary}, ${currentMode.stroke})`,
                  boxShadow: running ? `0 0 30px ${currentMode.glow}, 0 8px 24px ${currentMode.glow}` : `0 8px 24px ${currentMode.glow}`,
                }}
              >
                {running
                  ? <Pause className="w-6 h-6" fill="white" />
                  : <Play className="w-6 h-6 ml-0.5" fill="white" />
                }
              </motion.button>

              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-12 h-12 rounded-full glass border border-white/8 flex flex-col items-center justify-center"
              >
                <span className="text-base font-black" style={{ color: currentMode.primary }}>{sessions}</span>
                <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider leading-none">done</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Session stats */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-3"
          >
            {[
              { label: "Sessions Today", labelAr: "جلسات اليوم", value: sessions.toString() },
              { label: "Focus Minutes",  labelAr: "دقائق تركيز",  value: `${sessions * 25}m` },
              { label: "Current Mode",   labelAr: "الوضع الحالي", value: currentMode.label },
            ].map((s) => (
              <div key={s.label} className="glass rounded-xl border border-white/5 p-3 text-center">
                <div className="text-lg font-black" style={{ color: currentMode.primary }}>{s.value}</div>
                <div className="text-[10px] font-bold text-muted-foreground mt-0.5">{s.label}</div>
                <div className="font-arabic text-[9px] text-muted-foreground/40" dir="rtl">{s.labelAr}</div>
              </div>
            ))}
          </motion.div>

          {/* Wisdom quote */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl border border-white/5 p-5 text-center space-y-2 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
            <AnimatePresence mode="wait">
              <motion.p
                key={quoteIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="relative font-arabic text-lg font-black text-primary leading-relaxed"
                dir="rtl"
              >
                "{quote.ar}"
              </motion.p>
            </AnimatePresence>
            <p className="relative text-xs text-muted-foreground italic">{quote.en}</p>
            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => setQuoteIdx((i) => (i + 1) % QUOTES.length)}
              className="relative inline-flex items-center gap-1 text-xs text-primary/50 hover:text-primary transition-colors font-bold mt-1"
            >
              حكمة أخرى <ChevronRight className="w-3 h-3 rotate-180" />
            </motion.button>
          </motion.div>

          {/* How-to */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-2xl border border-white/5 p-5 space-y-3"
          >
            <h3 className="font-black text-sm flex items-center gap-2">
              How Pomodoro works
              <span className="font-arabic text-xs font-bold text-muted-foreground" dir="rtl">تقنية بومودورو</span>
            </h3>
            <ol className="space-y-2">
              {[
                { n: "01", text: "Focus for 25 minutes — phone silent, tab closed." },
                { n: "02", text: "Take a 5-minute break to breathe and reset." },
                { n: "03", text: "After 4 sessions, earn a 15-minute long break." },
                { n: "04", text: "Repeat. Your brain adapts. Focus comes back." },
              ].map((step) => (
                <li key={step.n} className="flex items-start gap-3 text-sm">
                  <span className="font-black text-[10px] text-primary/50 mt-0.5 w-6 shrink-0">{step.n}</span>
                  <span className="text-muted-foreground">{step.text}</span>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
