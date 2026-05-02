import { useState } from "react";
import { useListSubscriptionPlans } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Pricing() {
  const { data: plans, isLoading } = useListSubscriptionPlans();
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const filtered = (plans ?? []).filter((p) => p.billingPeriod === billing || p.price === 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16 space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-black tracking-tight">
            Simple Pricing
          </h1>
          <p className="text-xl font-arabic text-muted-foreground font-bold" dir="rtl">أسعار بسيطة. تغيير حقيقي.</p>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We built Sahwa to be affordable for everyone in Egypt. No excuses — your awakening starts today.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          {(["monthly", "yearly"] as const).map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              data-testid={`tab-billing-${b}`}
              className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${
                billing === b
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {b === "monthly" ? "Monthly · شهري" : "Yearly · سنوي"}
              {b === "yearly" && <span className="ml-2 text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full">Save 32%</span>}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <Skeleton key={i} className="h-96 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filtered.map((plan) => (
              <div
                key={plan.id}
                data-testid={`card-plan-${plan.id}`}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                  plan.popular
                    ? "border-primary bg-primary/5 shadow-xl shadow-primary/10 scale-[1.02]"
                    : "border-border/60 bg-card hover:border-primary/30"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-black px-4 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="space-y-2 mb-6">
                  <h2 className="text-xl font-black">{plan.name}</h2>
                  <p className="font-arabic text-sm text-muted-foreground font-bold" dir="rtl">{plan.nameAr}</p>
                  <div className="flex items-end gap-1.5 pt-2">
                    <span className="text-4xl font-black">
                      {plan.price === 0 ? "Free" : plan.price.toLocaleString()}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-muted-foreground font-bold pb-1">
                        EGP / {plan.billingPeriod === "monthly" ? "mo" : "yr"}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex-1 space-y-3 mb-8">
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? "text-primary" : "text-green-500"}`} />
                      <div>
                        <p className="text-sm font-medium">{feat}</p>
                        <p className="font-arabic text-xs text-muted-foreground" dir="rtl">{plan.featuresAr[i]}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/signup">
                  <Button
                    className={`w-full rounded-full font-bold ${plan.popular ? "shadow-lg shadow-primary/25" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                    data-testid={`button-select-${plan.id}`}
                  >
                    {plan.price === 0 ? "Get Started Free" : "Start Awakening"}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-sm text-muted-foreground">
          All plans include a 7-day free trial. No credit card required for Free plan.
          <br />
          <span className="font-arabic" dir="rtl">جميع الخطط تشمل تجربة مجانية لمدة 7 أيام.</span>
        </p>
      </div>
    </div>
  );
}
