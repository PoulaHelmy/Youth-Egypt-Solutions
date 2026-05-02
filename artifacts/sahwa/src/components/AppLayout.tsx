import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Target,
  Zap,
  BookOpen,
  Trophy,
  Timer,
  CreditCard,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const NAV = [
  { href: "/dashboard", icon: LayoutDashboard, en: "Dashboard",    ar: "لوحة القيادة" },
  { href: "/timer",     icon: Timer,           en: "Focus Timer",   ar: "مؤقت التركيز" },
  { href: "/habits",    icon: Target,          en: "Habits",        ar: "عاداتي" },
  { href: "/challenges",icon: Zap,             en: "Challenges",    ar: "التحديات" },
  { href: "/articles",  icon: BookOpen,        en: "Articles",      ar: "المقالات" },
  { href: "/leaderboard",icon: Trophy,         en: "Leaderboard",   ar: "المتصدرون" },
  { href: "/pricing",   icon: CreditCard,      en: "Pricing",       ar: "الأسعار" },
];

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const [location] = useLocation();
  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-6 flex items-center justify-between border-b border-sidebar-border/60">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={onClose}>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-md shadow-primary/30 group-hover:shadow-primary/50 transition-shadow">
            <div className="w-3 h-3 bg-white rounded-full" />
          </div>
          <div>
            <span className="font-black text-base tracking-tight block leading-none">Sahwa</span>
            <span className="font-arabic text-xs font-bold text-primary leading-none">صحوة</span>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-sidebar-accent text-sidebar-foreground/60">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({ href, icon: Icon, en, ar }) => {
          const active = location === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all group ${
                active
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <Icon className={`w-4.5 h-4.5 shrink-0 ${active ? "text-primary-foreground" : "group-hover:text-primary transition-colors"}`} strokeWidth={active ? 2.5 : 2} />
              <div className="flex-1 min-w-0">
                <div className="truncate">{en}</div>
                <div className={`font-arabic text-xs leading-none mt-0.5 ${active ? "text-primary-foreground/80" : "text-sidebar-foreground/40"}`} dir="rtl">{ar}</div>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-sidebar-border/60">
        <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 space-y-1.5">
          <p className="text-xs font-black text-primary uppercase tracking-wider">Free Plan</p>
          <p className="text-xs text-sidebar-foreground/60 leading-relaxed">Unlock the full Sahwa experience</p>
          <Link href="/pricing" onClick={onClose}>
            <button className="w-full mt-1 text-xs font-bold bg-primary text-primary-foreground rounded-lg py-1.5 hover:bg-primary/90 transition-colors">
              Upgrade · ترقية
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      <aside className="hidden lg:flex w-60 shrink-0 flex-col fixed inset-y-0 left-0 bg-sidebar border-r border-sidebar-border/60 z-40">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-60 bg-sidebar border-r border-sidebar-border/60 flex flex-col h-full">
            <SidebarContent onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-60 flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 h-14 bg-background/90 backdrop-blur border-b border-border/50">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
            <span className="font-black text-sm tracking-tight">Sahwa <span className="font-arabic text-primary">صحوة</span></span>
          </div>
        </header>

        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
