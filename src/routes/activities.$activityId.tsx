import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, Clock3, Crown, MapPin, ShieldCheck, Spade, Trophy, UsersRound } from "lucide-react";

import { PageHeader, SuitRow } from "@/components/brand";
import { activities, storeImages } from "@/lib/mock-data";

export const Route = createFileRoute("/activities/$activityId")({
  head: () => ({
    meta: [
      { title: "活动详情 · Cover 德扑酒馆" },
      { name: "description", content: "查看 Cover 主题牌局的时间、名额、签到流程与冠军积分，复用桌位预约。" },
      { property: "og:title", content: "主题活动 · Cover 德扑酒馆" },
      { property: "og:description", content: "一手的运气，一整晚的兴致。预约你的下一场主题牌局。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivityPage,
});

function ActivityPage() {
  const { activityId } = Route.useParams();
  const activity = activities.find((item) => item.id === activityId);
  if (!activity) {
    return <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center"><Spade className="h-10 w-10 text-gold" /><h1 className="mt-5 font-display text-2xl">这场活动尚未开局</h1><p className="mt-2 text-sm text-muted-foreground">返回首页看看近期其他好局。</p><Link to="/" className="mt-6 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">返回首页</Link></div>;
  }
  const seatsPercent = Math.max(0, Math.min(100, (activity.remaining / activity.capacity) * 100));

  return <div className="min-h-screen bg-background pb-32">
    <section className="relative h-[330px] bg-forest-deep">
      <img src={storeImages.championship} alt={`${activity.title}主题牌桌`} fetchPriority="high" width={1472} height={1104} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-forest-deep/15 to-forest-deep/35" />
      <div className="absolute inset-x-0 top-0"><PageHeader title="活动详情" subtitle="COVER EVENTS" dark /></div>
      <div className="absolute bottom-8 left-6 right-6 text-primary-foreground"><p className="text-[9px] tracking-[0.24em] text-gold">{activity.eyebrow}</p><h1 className="mt-2 font-display text-[34px] font-semibold tracking-[0.08em]">{activity.title}</h1><p className="mt-2 text-xs leading-5 text-cream/65">{activity.subtitle}</p></div>
    </section>

    <main className="relative z-10 -mt-4 rounded-t-[24px] bg-background px-5 pt-6">
      <div className="flex items-center gap-2"><span className="rounded-full bg-gold-light px-3 py-1.5 text-[10px] font-semibold text-gold-dark">{activity.tag}</span><span className="rounded-full bg-secondary px-3 py-1.5 text-[10px] text-muted-foreground">免费预约</span></div>
      <section className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-card p-4"><CalendarDays className="h-4 w-4 text-gold-dark" /><p className="mt-3 text-[10px] text-muted-foreground">活动日期</p><p className="mt-1 text-sm font-semibold">{activity.dateLabel}</p></div>
        <div className="rounded-xl border border-border bg-card p-4"><Clock3 className="h-4 w-4 text-gold-dark" /><p className="mt-3 text-[10px] text-muted-foreground">开场时间</p><p className="mt-1 font-number text-lg font-semibold">{activity.time}</p></div>
      </section>

      <section className="mt-4 rounded-2xl forest-gradient gold-ring p-5 text-primary-foreground">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2"><UsersRound className="h-4 w-4 text-gold" /><span className="text-xs text-cream/70">活动名额</span></div><p className="font-number text-sm"><span className="text-2xl font-bold text-gold">{activity.remaining}</span><span className="text-cream/45"> / {activity.capacity} 席</span></p></div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-cream/10"><div className="h-full rounded-full bg-gold" style={{ width: `${seatsPercent}%` }} /></div>
        <p className="mt-3 text-[10px] leading-5 text-cream/50">与普通订座共享 A/B 桌位库存，实际余位以提交时为准。</p>
      </section>

      <section className="mt-7"><SectionLabel english="ABOUT THE GAME" title="关于这场局" /><p className="text-[13px] leading-7 text-muted-foreground">{activity.description}</p><div className="mt-4 space-y-3">{activity.highlights.map((item) => <div key={item} className="flex items-center gap-3 text-xs"><span className="grid h-5 w-5 place-items-center rounded-full bg-secondary text-primary"><Check className="h-3 w-3" /></span>{item}</div>)}</div></section>

      <section className="mt-7"><SectionLabel english="ON THE NIGHT" title="当晚流程" /><div className="rounded-2xl border border-border bg-card p-5">
        <Timeline time="开场前 15 分钟" title="到店签到" text="向店员出示本人签到码，核对预约号或手机号。" />
        <Timeline time="准点" title="入座开场" text="店员登记实际人数，开场后留座 15 分钟。" />
        <Timeline time="本场结束" title="冠军产生" text="一场一位冠军，经门店复核后计入榜单。" last />
      </div></section>

      <section className="mt-5 rounded-2xl bg-secondary p-5"><div className="flex items-start gap-3"><Trophy className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" /><div><p className="text-sm font-semibold">本场冠军 +{activity.championPoints} 点</p><p className="mt-2 text-[11px] leading-6 text-muted-foreground">只有实际到店并绑定微信账号的签到人员可录为冠军。月榜按场次开始时间归月，积分相同则比较夺冠次数。</p></div></div></section>
      <div className="mt-5 flex items-start gap-2 text-[10px] leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />理性娱乐，严禁赌博。预约免费，无支付、无候补；同行人可代订，本人需出示签到码。</div>
    </main>

    <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 border-t border-border bg-background/95 px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
      <Link to="/booking" search={{ activity: activity.id }} className="gold-gradient flex h-[52px] items-center justify-center gap-2 rounded-full text-sm font-bold tracking-wider text-forest-deep">立即报名 · 选择人数<ArrowRight className="h-4 w-4" /></Link>
    </div>
  </div>;
}

function SectionLabel({ english, title }: { english: string; title: string }) {
  return <div className="mb-3"><p className="text-[9px] tracking-[0.2em] text-gold-dark">{english}</p><h2 className="mt-1 font-display text-xl font-semibold">{title}</h2></div>;
}

function Timeline({ time, title, text, last = false }: { time: string; title: string; text: string; last?: boolean }) {
  return <div className="relative flex gap-4 pb-6 last:pb-0">{!last ? <span className="absolute left-[5px] top-4 h-full w-px bg-border" /> : null}<span className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-[3px] border-gold bg-card" /><div><p className="text-[9px] tracking-wider text-gold-dark">{time}</p><p className="mt-1 text-sm font-semibold">{title}</p><p className="mt-1 text-[11px] leading-5 text-muted-foreground">{text}</p></div></div>;
}
