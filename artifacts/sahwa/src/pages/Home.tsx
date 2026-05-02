import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="text-xl font-bold tracking-tight">Sahwa <span className="font-arabic font-bold text-primary ml-1">صحوة</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#movement" className="hover:text-foreground transition-colors">The Movement</Link>
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-bold hover:text-primary transition-colors">Log In</Link>
            <Link href="/signup">
              <Button className="rounded-full px-6 font-bold">Join Now</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[1.1] text-balance">
            Wake up.<br />
            <span className="text-primary font-arabic" dir="rtl">حياتك أكبر من شاشة</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium text-balance">
            Your life is worth more than endless scrolling. Join the movement to reclaim your focus, your time, and your mind.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link href="/signup">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg font-bold shadow-xl shadow-primary/25 hover:-translate-y-1 transition-transform">
                Start Your Awakening
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-bold bg-background/50 backdrop-blur-sm">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Problem */}
      <section className="py-24 bg-card border-y border-border/40">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="text-5xl font-black text-secondary">7.5h</div>
            <h3 className="text-xl font-bold">Daily Screen Time</h3>
            <p className="text-muted-foreground">The average time spent staring at a glowing rectangle instead of living.</p>
          </div>
          <div className="space-y-4">
            <div className="text-5xl font-black text-primary">0</div>
            <h3 className="text-xl font-bold">Memories Made</h3>
            <p className="text-muted-foreground">How many TikToks or Reels will you remember on your deathbed?</p>
          </div>
          <div className="space-y-4">
            <div className="text-5xl font-black text-accent">1</div>
            <h3 className="text-xl font-bold">Life to Live</h3>
            <p className="text-muted-foreground">You don't get a redo. It's time to wake up and take control.</p>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-12 text-center text-muted-foreground border-t border-border">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
            <div className="w-2 h-2 bg-foreground rounded-full" />
          </div>
          <span className="font-bold text-foreground tracking-tight">Sahwa <span className="font-arabic font-bold ml-1">صحوة</span></span>
        </div>
        <p className="text-sm">Break free from brain rot. Join the awakening.</p>
      </footer>
    </div>
  );
}
