import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import {
  LayoutDashboard, Target, Zap, BookOpen, Trophy, Timer, CreditCard, Menu, X, TrendingUp, LogOut, LogIn,
} from "lucide-react";

const NAV = [
  { href: "/dashboard",   icon: LayoutDashboard, en: "Dashboard",   ar: "لوحة القيادة",  color: "text-violet-400" },
  { href: "/timer",       icon: Timer,           en: "Focus Timer", ar: "مؤقت التركيز",  color: "text-blue-400" },
  { href: "/habits",      icon: Target,          en: "Habits",      ar: "عاداتي",        color: "text-orange-400" },
  { href: "/challenges",  icon: Zap,             en: "Challenges",  ar: "التحديات",      color: "text-yellow-400" },
  { href: "/articles",    icon: BookOpen,        en: "Articles",    ar: "المقالات",      color: "text-green-400" },
  { href: "/leaderboard", icon: Trophy,          en: "Leaderboard", ar: "المتصدرون",     color: "text-amber-400" },
  { href: "/pricing",     icon: CreditCard,      en: "Pricing",     ar: "الأسعار",       color: "text-pink-400" },
];

function NavItem({ href, icon: Icon, en, ar, color, onClick }: typeof NAV[0] & { onClick?: () => void }) {
  const [location] = useLocation();
  const active = location === href;

  return (
    <Link href={href} onClick={onClick}>
      <motion.div
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.97 }}
        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer group ${
          active ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-white/4"
        }`}
      >
        {active && (
          <motion.div
            layoutId="sidebar-active"
            className="absolute inset-0 bg-primary/10 rounded-xl border border-primary/20"
            transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          />
        )}
        <div className={`relative w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all ${
          active ? "bg-primary shadow-lg shadow-primary/30" : "bg-white/5 group-hover:bg-white/8"
        }`}>
          <Icon className={`w-3.5 h-3.5 ${active ? "text-white" : color}`} strokeWidth={active ? 2.5 : 2} />
        </div>
        <div className="relative flex-1 min-w-0">
          <div className="truncate leading-tight">{en}</div>
          <div className={`font-arabic text-[10px] leading-none mt-0.5 truncate ${active ? "text-primary/70" : "text-muted-foreground/40"}`} dir="rtl">
            {ar}
          </div>
        </div>
        {active && <div className="relative w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
      </motion.div>
    </Link>
  );
}

function UserFooter({ onClose }: { onClose?: () => void }) {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div className="px-3 py-4 border-t border-white/5">
        <div className="h-10 rounded-xl bg-white/5 animate-pulse" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="px-3 py-4 border-t border-white/5 space-y-2">
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={() => { onClose?.(); login(); }}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#FF3B30]/15 hover:bg-[#FF3B30]/20 border border-[#FF3B30]/20 transition-colors"
        >
          <LogIn className="w-3.5 h-3.5 text-[#FF3B30]" />
          <div className="text-left">
            <p className="text-xs font-black text-[#FF3B30]">Sign In / Sign Up</p>
            <p className="text-[10px] font-bold text-[#FF3B30]/50" dir="rtl">سجّل دخول أو حساب جديد</p>
          </div>
        </motion.button>
      </div>
    );
  }

  const displayName = user?.firstName
    ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ""}`
    : (user?.email?.split("@")[0] ?? "Sahwa User");

  const initials = displayName.split(" ").map((w) => w[0]?.toUpperCase()).slice(0, 2).join("");

  return (
    <div className="px-3 py-4 border-t border-white/5 space-y-2">
      {/* User row */}
      <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/4">
        {user?.profileImageUrl ? (
          <img src={user.profileImageUrl} alt={displayName} className="w-7 h-7 rounded-full object-cover border border-white/10" />
        ) : (
          <div className="w-7 h-7 rounded-full bg-[#FF3B30]/80 flex items-center justify-center text-white text-[10px] font-black shrink-0">
            {initials}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-black text-white truncate">{displayName}</p>
          {user?.email && <p className="text-[10px] font-bold text-white/30 truncate">{user.email}</p>}
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          onClick={() => { onClose?.(); logout(); }}
          className="p-1.5 rounded-lg hover:bg-white/8 text-white/25 hover:text-white/60 transition-colors shrink-0"
          title="Sign out"
        >
          <LogOut className="w-3 h-3" />
        </motion.button>
      </div>

      {/* Upgrade card */}
      <motion.div whileHover={{ scale: 1.02 }}
        className="rounded-xl bg-gradient-to-br from-primary/20 to-violet-900/20 border border-primary/20 p-3.5 space-y-2"
      >
        <div className="flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-black text-primary uppercase tracking-wider">Free Plan</span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">Unlock the full Sahwa experience</p>
        <Link href="/pricing" onClick={onClose}>
          <motion.button whileTap={{ scale: 0.97 }}
            className="w-full text-xs font-black bg-primary text-primary-foreground rounded-lg py-2 hover:bg-primary/90 transition-colors mt-1 shadow-md shadow-primary/20"
          >
            Upgrade · ترقية
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 flex items-center justify-between border-b border-white/5">
        <Link href="/" className="flex items-center gap-2.5 group" onClick={onClose}>
          <div className="flex flex-col w-2 overflow-hidden rounded-[2px] gap-[2px]">
            <div className="h-[3px] w-full bg-[#CE1126]" />
            <div className="h-[3px] w-full bg-white/70" />
            <div className="h-[3px] w-full border border-white/10" style={{ background: "#1a1a1a" }} />
          </div>
          <div className="leading-none">
            <span className="font-black text-sm block">Sahwa</span>
            <span className="font-arabic text-[10px] font-bold text-primary block">صحوة</span>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map((item) => (
          <NavItem key={item.href} {...item} onClick={onClose} />
        ))}
      </nav>

      <UserFooter onClose={onClose} />
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-58 shrink-0 flex-col fixed inset-y-0 left-0 z-40 border-r border-white/5"
        style={{ background: "rgba(10,10,18,0.95)", backdropFilter: "blur(20px)", width: "228px" }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -228 }} animate={{ x: 0 }} exit={{ x: -228 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/5"
              style={{ width: 228, background: "rgba(10,10,18,0.98)", backdropFilter: "blur(20px)" }}
            >
              <SidebarContent onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:pl-[228px] flex-1 flex flex-col">
          {/* Mobile topbar */}
          <header className="lg:hidden sticky top-0 z-30 flex items-center gap-3 px-4 h-14 border-b border-white/5"
            style={{ background: "rgba(10,10,18,0.95)", backdropFilter: "blur(20px)" }}
          >
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setMobileOpen(true)}
              className="p-2 rounded-xl hover:bg-white/5 transition-colors">
              <Menu className="w-5 h-5" />
            </motion.button>
            <div className="flex items-center gap-2">
              <div className="flex flex-col w-2 overflow-hidden rounded-[2px] gap-[1px]">
                <div className="h-[3px] w-full bg-[#CE1126]" />
                <div className="h-[3px] w-full bg-white/70" />
                <div className="h-[3px] w-full border border-white/10" style={{ background: "#1a1a1a" }} />
              </div>
              <span className="font-black text-sm">Sahwa <span className="font-arabic text-primary">صحوة</span></span>
            </div>
          </header>

          <main className="flex-1 min-w-0">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
