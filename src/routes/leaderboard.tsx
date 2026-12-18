import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronRight, Crown, Medal, ShieldCheck, Spade, Trophy } from "lucide-react";
import { z } from "zod";

import { PageHeader, SuitRow } from "@/components/brand";
import { rankLeaders } from "@/lib/booking-rules";
import { monthlyLeaders, overallLeaders, recentChampions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const leaderboardSearch = z.object({ tab: z.string().optional() });

export const Route = createFileRoute("/leaderboard")({
  validateSearch: leaderboardSearch,
  head: () => ({
    meta: [
      { title: "冠军榜 · Cover 德扑酒馆" },
      { name: "description", content: "查看 Cover 月榜、总榜与近期冠军，积分相同按夺冠次数排名。" },
      { property: "og:title", content: "Cover 冠军榜 · 每一手都算数" },
      { property: "og:description", content: "本月封面人物与近期冠军，一见分晓。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LeaderboardPage,
});

function LeaderboardPage() {
  const { tab } = Route.useSearch();
  const currentTab = tab === "all" ? "all" : "month";
  const ranked = rankLeaders(currentTab === "month" ? monthlyLeaders : overallLeaders);
  const first = ranked[0]!;
  const second = ranked[1]!;
  const third = ranked[2]!;

  return <div className="min-h-screen bg-background pb-28">
    <section className="forest-gradient overflow-hidden text-primary-foreground">
      <PageHeader title="冠军榜" subtitle="COVER HALL OF FAME" dark showBack={false} />
      <div className="relative px-5 pb-8 pt-3">
        <div className="absolute -right-7 top-0 font-number text-[140px] font-bold leading-none text-cream/5">A</div>
        <SuitRow />
        <h2 className="mt-3 font-display text-[30px] font-semibold tracking-[0.08em]">每一手，都算数。</h2>
        <p className="mt-2 text-[11px] tracking-wider text-cream/50">致每一个把最后一手牌打漂亮的人</p>
        <div className="mt-6 flex items-center justify-between"><div><p className="text-[9px] tracking-[0.2em] text-gold">{currentTab === "month" ? "DECEMBER 2026" : "ALL TIME"}</p><p className="mt-1 text-xs text-cream/65">{currentTab === "month" ? "2026 年 12 月月榜" : "Cover 开业以来总榜"}</p></div><Trophy className="h-9 w-9 text-gold" /></div>
      </div>
    </section>

    <div className="relative z-10 -mt-3 rounded-t-[22px] bg-background px-5 pt-5">
      <div className="grid grid-cols-2 rounded-full bg-muted p-1">
        <Link to="/leaderboard" search={{ tab: "month" }} className={cn("rounded-full py-2.5 text-center text-xs font-semibold transition-all", currentTab === "month" ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground")}>月榜</Link>
        <Link to="/leaderboard" search={{ tab: "all" }} className={cn("rounded-full py-2.5 text-center text-xs font-semibold transition-all", currentTab === "all" ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground")}>总榜</Link>
      </div>

      <section className="mt-6">
        <div className="grid grid-cols-[1fr_1.15fr_1fr] items-end gap-2">
          <Podium leader={second} place={2} />
          <Podium leader={first} place={1} />
          <Podium leader={third} place={3} />
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        <div className="grid grid-cols-[38px_1fr_auto] border-b border-border px-4 py-3 text-[9px] tracking-wider text-muted-foreground"><span>名次</span><span>玩家</span><span className="text-right">积分 / 夺冠</span></div>
        {ranked.slice(3).map((leader) => {
          const mine = leader.nickname === "Cover_7F2";
          return <div key={leader.id} className={cn("grid grid-cols-[38px_1fr_auto] items-center border-b border-border/70 px-4 py-4 last:border-0", mine && "bg-gold-light/35")}>
            <span className="font-number text-sm font-semibold text-muted-foreground">{String(leader.rank).padStart(2, "0")}</span>
            <div className="flex min-w-0 items-center gap-3"><span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary font-display text-xs", mine && "bg-primary text-gold")}>{leader.nickname.slice(0, 1)}</span><div className="min-w-0"><p className="truncate text-xs font-semibold">{leader.nickname}{mine ? <span className="ml-1.5 text-[8px] font-normal text-gold-dark">我</span> : null}</p><p className="mt-0.5 text-[9px] text-muted-foreground">{leader.games} 场对局{leader.anonymous ? " · 匿名代号" : ""}</p></div></div>
            <div className="text-right"><p className="font-number text-lg font-semibold text-gold-dark">{leader.points}</p><p className="text-[9px] text-muted-foreground">{leader.wins} 次冠军</p></div>
          </div>;
        })}
      </section>
      <p className="mt-3 text-center text-[9px] text-muted-foreground">积分降序 · 夺冠次数降序 · 完全相同则并列</p>

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between"><div><p className="text-[9px] tracking-[0.2em] text-gold-dark">RECENT WINNERS</p><h2 className="mt-1 font-display text-xl font-semibold">近期冠军</h2></div><Medal className="h-5 w-5 text-gold-dark" /></div>
        <div className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2">
          {recentChampions.map((champion) => <article key={champion.id} className="forest-gradient w-[210px] shrink-0 rounded-2xl border border-gold/20 p-4 text-primary-foreground">
            <div className="flex items-start justify-between"><span className="font-number text-2xl font-semibold text-gold">{champion.mark}</span><span className="rounded-full bg-cream/10 px-2 py-1 text-[8px] text-cream/60">{champion.date}</span></div>
            <p className="mt-4 font-display text-lg font-semibold">{champion.name}</p><p className="mt-1 text-[10px] text-cream/50">{champion.title}</p><p className="mt-4 text-[10px] text-gold">冠军积分 +{champion.points}</p>
          </article>)}
        </div>
      </section>

      <details className="group mt-6 rounded-2xl border border-border bg-card p-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold"><span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-dark" />积分与排名规则</span><ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" /></summary>
        <div className="mt-4 space-y-2 border-t border-border pt-4 text-[11px] leading-6 text-muted-foreground"><p>一场仅产生一位冠军，默认获得 10 点；特殊场次分值在开场前锁定。</p><p>仅实际到店并绑定微信账号的签到人员可录为冠军；重复发布不会重复加分。</p><p>月榜按场次开始时间归月；错录更正通过积分流水冲销，并保留操作记录。</p></div>
      </details>
      <Link to="/booking" className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground">下一场，轮到你了<ArrowUpRight className="h-4 w-4" /></Link>
    </div>
  </div>;
}

function Podium({ leader, place }: { leader: ReturnType<typeof rankLeaders>[number]; place: number }) {
  const first = place === 1;
  return <div className={cn("relative flex flex-col items-center rounded-t-2xl border border-b-0 border-gold/25 bg-card px-2 pb-4 text-center", first ? "min-h-[198px] pt-6" : "min-h-[166px] pt-5")}>
    {first ? <Crown className="absolute -top-4 h-8 w-8 fill-gold text-gold" /> : null}
    <div className={cn("grid place-items-center rounded-full border bg-secondary font-display font-semibold text-primary", first ? "h-16 w-16 border-gold text-xl gold-ring" : "h-12 w-12 border-border text-base")}>{leader.nickname.slice(0, 1)}</div>
    <p className="mt-2 max-w-full truncate text-[11px] font-semibold">{leader.nickname}</p>
    <p className={cn("mt-1 font-number font-bold text-gold-dark", first ? "text-3xl" : "text-2xl")}>{leader.points}</p><p className="text-[8px] tracking-widest text-muted-foreground">POINTS</p>
    <span className={cn("mt-2 grid h-5 min-w-5 place-items-center rounded-full px-1.5 font-number text-[10px] font-bold", first ? "bg-gold text-forest-deep" : "bg-secondary text-muted-foreground")}>{leader.rank}</span>
  </div>;
}
