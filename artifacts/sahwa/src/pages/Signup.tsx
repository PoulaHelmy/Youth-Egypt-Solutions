import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-background flex">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-8">
          <div className="space-y-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <span className="font-bold tracking-tight">Sahwa <span className="font-arabic text-primary">صحوة</span></span>
            </Link>
            <h1 className="text-2xl font-black">Start your awakening</h1>
            <p className="font-arabic text-lg font-bold text-primary" dir="rtl">ابدأ صحوتك اليوم</p>
            <p className="text-muted-foreground text-sm">Join thousands breaking free from brain rot.</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
              <Input
                type="text"
                placeholder="Ahmed Mohamed"
                value={name}
                onChange={(e) => setName(e.target.value)}
                data-testid="input-name"
                className="h-12"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</label>
              <Input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="input-email"
                className="h-12"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Password</label>
              <Input
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-password"
                className="h-12"
              />
            </div>

            <Link href="/dashboard">
              <Button
                className="w-full h-12 rounded-full font-bold shadow-lg shadow-primary/20 mt-2"
                data-testid="button-signup"
              >
                Create Account — It's Free
              </Button>
            </Link>
          </div>

          <p className="text-center text-xs text-muted-foreground leading-relaxed">
            By signing up you agree to our Terms. No spam, ever.
            <br />
            <span className="font-arabic" dir="rtl">بالتسجيل توافق على الشروط. لا رسائل مزعجة.</span>
          </p>

          <p className="text-center text-sm text-muted-foreground">
            Already a member?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-primary/5 flex-col items-center justify-center p-12 border-l border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-primary/10 via-transparent to-secondary/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[80px]" />
        <div className="relative text-center space-y-8 max-w-sm">
          <div className="space-y-4">
            {[
              { stat: "10,000+", label: "Members Awakened", labelAr: "عضو صحا" },
              { stat: "180,000+", label: "Days Tracked", labelAr: "يوم تم تتبعه" },
              { stat: "49 EGP", label: "Per Month", labelAr: "في الشهر" },
            ].map((s) => (
              <div key={s.stat} className="flex items-center justify-between gap-4 p-4 rounded-xl bg-background/70 border border-border/40 backdrop-blur-sm">
                <div className="text-2xl font-black text-primary">{s.stat}</div>
                <div className="text-right">
                  <p className="text-sm font-bold">{s.label}</p>
                  <p className="font-arabic text-xs text-muted-foreground" dir="rtl">{s.labelAr}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground italic">
            "Sahwa changed how I think about every hour of my day."
          </p>
        </div>
      </div>
    </div>
  );
}
