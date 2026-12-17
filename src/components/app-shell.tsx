import { CalendarDays, Home, Spade, Trophy, UserRound } from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { BrandMark } from "./brand";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", label: "首页", icon: Home, match: "/" },
  { to: "/booking", label: "预约", icon: CalendarDays, match: "/booking" },
  { to: "/leaderboard", label: "冠军榜", icon: Trophy, match: "/leaderboard" },
  { to: "/profile", label: "我的", icon: UserRound, match: "/profile" },
] as const;

function BottomTabs() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const visible = tabs.some((tab) => tab.match === pathname);
  if (!visible) return null;
  return (
    <nav aria-label="主要导航" className="fixed bottom-0 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 border-t border-gold/15 bg-forest-deep/95 px-5 pb-[max(12px,env(safe-area-inset-bottom))] pt-2.5 shadow-nav backdrop-blur-xl">
      <div className="grid grid-cols-4">
        {tabs.map((tab) => {
          const active = pathname === tab.match;
          const Icon = tab.icon;
          return (
            <Link key={tab.to} to={tab.to} aria-current={active ? "page" : undefined} className="group flex flex-col items-center gap-1.5 py-1 text-[10px] font-medium text-cream/45 transition-colors">
              <span className={cn("relative grid h-7 w-11 place-items-center rounded-full transition-all", active && "bg-gold/15 text-gold")}>
                <Icon className={cn("h-[19px] w-[19px]", active && "stroke-[2.2]")} />
                {active ? <span className="absolute -bottom-1 h-0.5 w-3 rounded-full bg-gold" /> : null}
              </span>
              <span className={cn(active && "text-gold")}>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-forest-deep">
      <div className="pointer-events-none fixed inset-y-0 left-[max(32px,calc(50%-470px))] hidden w-[220px] flex-col justify-between py-12 xl:flex" aria-hidden="true">
        <div className="flex items-center gap-4">
          <BrandMark className="h-16 w-16" />
          <div><p className="font-display text-xl text-cream">Cover</p><p className="mt-1 text-[9px] tracking-[0.35em] text-gold">POKER TAVERN</p></div>
        </div>
        <div>
          <Spade className="mb-5 h-8 w-8 fill-gold/70 text-gold/70" />
          <p className="font-display text-3xl leading-relaxed text-cream/85">人生有底牌，<br />今晚有好局。</p>
          <p className="mt-5 max-w-[180px] text-xs leading-6 tracking-wider text-cream/35">A TABLE. A DRINK.<br />A GOOD HAND TONIGHT.</p>
        </div>
        <p className="text-[9px] tracking-[0.25em] text-cream/25">EST. 2026 · SINGLE CLUB</p>
      </div>
      <div className="pointer-events-none fixed right-[max(50px,calc(50%-450px))] top-1/2 hidden -translate-y-1/2 xl:block" aria-hidden="true">
        <div className="relative h-52 w-40 rotate-6 rounded-xl border border-gold/20 bg-cream/5 p-5 backdrop-blur-sm">
          <span className="font-number text-6xl text-gold/25">A</span><Spade className="mx-auto mt-6 h-12 w-12 fill-gold/15 text-gold/15" />
        </div>
      </div>
      <main className="app-shell relative mx-auto min-h-screen w-full max-w-[480px] overflow-hidden bg-background shadow-app">{children}</main>
      <BottomTabs />
    </div>
  );
}
