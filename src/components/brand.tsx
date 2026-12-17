import { ArrowLeft, Club, Diamond, Heart, MoreHorizontal, Spade } from "lucide-react";
import { useRouter } from "@tanstack/react-router";
import type { ReactNode } from "react";

import logoAsset from "@/assets/cover-logo.jpg.asset.json";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="Cover 德扑酒馆商标"
      className={cn("h-11 w-11 rounded-full object-cover ring-1 ring-gold/50", className)}
    />
  );
}

export function SuitRow({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-gold", className)} aria-hidden="true">
      <Spade className="h-3 w-3 fill-current" />
      <Heart className="h-3 w-3 fill-current" />
      <Club className="h-3 w-3 fill-current" />
      <Diamond className="h-3 w-3 fill-current" />
    </div>
  );
}

export function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div className="min-w-0">
        {eyebrow ? <p className="mb-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold-dark">{eyebrow}</p> : null}
        <h2 className="font-display text-[22px] font-semibold tracking-wide text-foreground">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function PageHeader({ title, subtitle, dark = false, showBack = true }: { title: string; subtitle?: string; dark?: boolean; showBack?: boolean }) {
  const router = useRouter();
  return (
    <header className={cn("relative z-20 flex h-[76px] items-center justify-between px-5", dark ? "text-primary-foreground" : "bg-background text-foreground")}>
      {showBack ? <button
        type="button"
        aria-label="返回上一页"
        onClick={() => router.history.back()}
        className={cn("grid h-10 w-10 place-items-center rounded-full border transition-transform active:scale-95", dark ? "border-cream/20 bg-cream/5" : "border-border bg-card")}
      >
        <ArrowLeft className="h-[18px] w-[18px]" />
      </button> : <BrandMark className="h-9 w-9" />}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <h1 className="whitespace-nowrap font-display text-lg font-semibold tracking-[0.12em]">{title}</h1>
        {subtitle ? <p className="mt-0.5 text-[9px] tracking-[0.2em] opacity-60">{subtitle}</p> : null}
      </div>
      <div className={cn("flex h-8 w-[70px] items-center justify-center gap-2 rounded-full border", dark ? "border-cream/20 bg-forest-deep/30" : "border-border bg-card")} aria-label="小程序更多选项">
        <MoreHorizontal className="h-4 w-4" />
        <span className="h-3 w-px bg-current opacity-20" />
        <span className="grid h-3.5 w-3.5 place-items-center rounded-full border border-current"><span className="h-1.5 w-1.5 rounded-full bg-current" /></span>
      </div>
    </header>
  );
}

export function PlayingCard({ rank, suit, className }: { rank: string; suit: "spade" | "heart"; className?: string }) {
  const Suit = suit === "spade" ? Spade : Heart;
  return (
    <div className={cn("flex h-[74px] w-[52px] flex-col items-center justify-center rounded-md border border-gold/35 bg-cream text-forest shadow-card", suit === "heart" && "text-burgundy", className)} aria-hidden="true">
      <span className="font-number text-xl font-bold leading-none">{rank}</span>
      <Suit className="mt-1 h-4 w-4 fill-current" />
    </div>
  );
}
