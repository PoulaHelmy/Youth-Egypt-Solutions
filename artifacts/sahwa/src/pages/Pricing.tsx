import { useState } from "react";
import { useListSubscriptionPlans } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Zap, Crown, Star } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";

const PLAN_ICONS: Record<string, React.ReactNode> = {
  free:    <div className="text-xl">🌱</div>,
  pro:     <Crown className="w-5 h-5 text-primary" />,
  premium: <Star className="w-5 h-5 text-amber-400" />,
};

const PLAN_COLORS: Record<string, { glow: string; border: string; accent: string; badge: string }> = {
  free:    { glow: "transparent", border: "border-white/8", accent: "text-muted-foreground", badge: "" },
  pro:     { glow: "rgba(139,92,246,0.2)", border: "border-primary/35", accent: "text-primary", badge: "bg-primary text-primary-foreground" },
  premium: { glow: "rgba(251,191,36,0.15)", border: "border-amber-400/30", accent: "text-amber-400", badge: "bg-gradient-to-r from-amber-400 to-yellow-400 text-black" },
};

const FAQ = [
  { q: "Is there a free trial?", qa: "هل في تجربة مجانية؟", a: "All paid plans include a 7-day free trial. No credit card required for the Free plan." },
  { q: "Can I cancel anytime?", qa: "أقدر ألغي في أي وقت؟", a: "Yes, cancel anytime. No lock-in, no hidden fees. Your data stays accessible." },
  { q: "Why Egyptian Pounds?", qa: "ليه بالجنيه المصري؟", a: "Sahwa is built for Egypt. We priced it for Egyptian incomes — no excuses to not start." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.22,1,0.36,1] } }),
};

export default function Pricing() {
  const { data: plans, isLoading } = useListSubscriptionPlans();
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const filtered = (plans ?? []).filter((p) => p.billingPeriod === billing || p.price === 0);
  const planKey = (name: string) => name.toLowerCase().split(" ")[0];

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">

        {/* Header */}
        <motion.div
          initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="text-center space-y-4"
        >
          <motion.div variants={fadeUp} className="inline-block glass rounded-full px-4 py-1.5 text-xs font-black text-primary uppercase tracking-widest border border-primary/20">
            أسعار بالجنيه المصري
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-black tracking-tight">
            Simple Pricing.<br />
            <span className="text-gradient">Real Change.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="font-arabic text-lg text-muted-foreground font-bold" dir="rtl">
            أسعار بسيطة. تغيير حقيقي.
          </motion.p>
          <motion.p variants={fadeUp} className="text-muted-foreground text-sm max-w-xl mx-auto">
            We built Sahwa to be affordable for everyone in Egypt. No excuses — your awakening starts today.
          </motion.p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="flex items-center justify-center"
        >
          <div className="flex gap-1.5 p-1.5 glass rounded-2xl border border-white/5">
            {(["monthly", "yearly"] as const).map((b) => (
              <motion.button
                key={b} whileTap={{ scale: 0.96 }}
                onClick={() => setBilling(b)}
                data-testid={`tab-billing-${b}`}
                className={`relative px-6 py-2 rounded-xl text-sm font-black transition-colors ${
                  billing === b ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {billing === b && (
                  <motion.div layoutId="billing-tab"
                    className="absolute inset-0 rounded-xl bg-primary/15 border border-primary/20"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.35 }} />
                )}
                <span className="relative flex items-center gap-2">
                  {b === "monthly" ? "Monthly · شهري" : (
                    <>
                      Yearly · سنوي
                      <span className="text-[10px] bg-secondary text-secondary-foreground font-black px-2 py-0.5 rounded-full">
                        Save 32%
                      </span>
                    </>
                  )}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Plan cards */}
        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1,2,3].map(i => <Skeleton key={i} className="h-96 rounded-2xl bg-white/3" />)}
          </div>
        ) : (
          <motion.div
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="grid md:grid-cols-3 gap-6"
          >
            {filtered.map((plan, i) => {
              const key = planKey(plan.name);
              const colors = PLAN_COLORS[key] ?? PLAN_COLORS.free;
              const icon = PLAN_ICONS[key] ?? <Zap className="w-5 h-5" />;

              return (
                <motion.div
                  key={plan.id}
                  variants={fadeUp} custom={i}
                  whileHover={{ y: plan.popular ? -4 : -2 }}
                  data-testid={`card-plan-${plan.id}`}
                  className={`relative flex flex-col rounded-2xl border p-6 transition-all overflow-hidden ${
                    plan.popular
                      ? `${colors.border} scale-[1.02]`
                      : colors.border
                  } glass`}
                  style={{ boxShadow: plan.popular ? `0 0 60px ${colors.glow}, 0 8px 32px ${colors.glow}` : `0 0 30px ${colors.glow}` }}
                >
                  {/* Background glow */}
                  {plan.popular && (
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/8 to-transparent pointer-events-none" />
                  )}

                  {plan.popular && (
                    <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 ${colors.badge} text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg`}>
                      Most Popular
                    </div>
                  )}

                  {/* Plan info */}
                  <div className="relative space-y-3 mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-xl glass border ${colors.border} flex items-center justify-center`}>
                        {icon}
                      </div>
                      <div>
                        <h2 className="text-base font-black">{plan.name}</h2>
                        <p className="font-arabic text-xs text-muted-foreground font-bold" dir="rtl">{plan.nameAr}</p>
                      </div>
                    </div>
                    <div className="flex items-end gap-1.5 pt-1">
                      <span className={`text-5xl font-black tabular-nums ${colors.accent}`}>
                        {plan.price === 0 ? "Free" : plan.price.toLocaleString()}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-muted-foreground font-bold pb-1.5 text-sm">
                          EGP / {plan.billingPeriod === "monthly" ? "month" : "year"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="relative flex-1 space-y-2.5 mb-7">
                    {plan.features.map((feat, fi) => (
                      <motion.div
                        key={fi}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + fi * 0.05 }}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? colors.accent : "text-green-400"}`} />
                        <div>
                          <p className="text-xs font-semibold leading-snug">{feat}</p>
                          <p className="font-arabic text-[10px] text-muted-foreground" dir="rtl">{plan.featuresAr[fi]}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link href="/signup" className="relative">
                    <motion.button
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      data-testid={`button-select-${plan.id}`}
                      className={`w-full h-11 rounded-full text-sm font-black transition-all ${
                        plan.popular
                          ? `bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-primary/50`
                          : "glass border border-white/10 text-foreground hover:border-white/20"
                      }`}
                    >
                      {plan.price === 0 ? "Get Started Free" : "Start Awakening →"}
                    </motion.button>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-white/5" />
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">FAQ</span>
            <div className="h-px flex-1 bg-white/5" />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {FAQ.map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="glass rounded-2xl border border-white/5 p-4 space-y-2 hover:border-white/10 transition-all"
              >
                <div>
                  <p className="font-black text-sm">{f.q}</p>
                  <p className="font-arabic text-[10px] text-primary/60 font-bold" dir="rtl">{f.qa}</p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <p className="text-center text-xs text-muted-foreground/40">
          All plans include a 7-day free trial · No credit card required for Free plan
          <br />
          <span className="font-arabic" dir="rtl">جميع الخطط تشمل تجربة مجانية لمدة 7 أيام</span>
        </p>
      </div>
    </AppLayout>
  );
}
