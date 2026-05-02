import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex flex-1 bg-primary/5 flex-col items-center justify-center p-12 border-r border-border/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[80px]" />
        <div className="relative text-center space-y-6 max-w-sm">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto shadow-xl shadow-primary/30">
            <div className="w-6 h-6 bg-white rounded-full" />
          </div>
          <h2 className="text-4xl font-black tracking-tight">
            Welcome back
          </h2>
          <p className="text-3xl font-arabic font-black text-primary" dir="rtl">
            أهلاً بعودتك
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Every day you show up is a day you choose your life over the algorithm.
          </p>
          <p className="font-arabic text-muted-foreground text-sm" dir="rtl">
            كل يوم تحضر فيه هو يوم تختار فيه حياتك على الخوارزمية.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center lg:text-left space-y-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <span className="font-bold tracking-tight">Sahwa <span className="font-arabic text-primary">صحوة</span></span>
            </Link>
            <h1 className="text-2xl font-black">Sign in to your account</h1>
            <p className="text-muted-foreground text-sm">Continue your awakening journey.</p>
          </div>

          <div className="space-y-4">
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
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-password"
                className="h-12"
              />
            </div>

            <Link href="/dashboard">
              <Button
                className="w-full h-12 rounded-full font-bold shadow-lg shadow-primary/20 mt-2"
                data-testid="button-login"
              >
                Sign In
              </Button>
            </Link>
          </div>

          <p className="text-center text-sm text-muted-foreground">
            No account?{" "}
            <Link href="/signup" className="text-primary font-bold hover:underline">
              Start for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
