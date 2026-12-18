import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bell, BookOpen, CalendarDays, ChevronRight, Clock3, Crown, MapPin, MessageCircle, Navigation, ScanLine, Sparkles, Trophy, UserRound, X } from "lucide-react";
import { useState } from "react";

import { BrandMark, PlayingCard, SectionTitle, SuitRow } from "@/components/brand";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { activities, drinks, gamePackages, recentChampions, storeImages } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cover 德扑酒馆 · 今晚好牌开场" },
      { name: "description", content: "查看 Cover 门店实况、近期活动与精选酒单，一键预约 A/B 桌座位。" },
      { property: "og:title", content: "Cover 德扑酒馆 · 今晚好牌开场" },
      { property: "og:description", content: "一杯好酒，一桌好牌。立即预约今晚的座位。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [scanOpen, setScanOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);
  const featured = activities[0]!;

  return (
    <div className="pb-28">
      <section className="relative h-[510px] overflow-hidden bg-forest-deep text-primary-foreground">
        <img src={storeImages.hero} alt="Cover 德扑酒馆绿呢牌桌与复古酒吧实景" width={1152} height={1440} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="hero-vignette absolute inset-0" />
        <header className="relative z-10 flex items-center justify-between px-5 pt-5">
          <div className="flex items-center gap-3">
            <BrandMark className="h-12 w-12" />
            <div><p className="font-display text-lg font-semibold tracking-wide">Cover</p><p className="text-[9px] tracking-[0.25em] text-cream/65">德扑酒馆</p></div>
          </div>
          <button type="button" onClick={() => setNoticeOpen(true)} aria-label="查看门店公告" className="relative grid h-10 w-10 place-items-center rounded-full border border-cream/20 bg-forest-deep/20 backdrop-blur-md">
            <Bell className="h-[18px] w-[18px]" /><span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-gold" />
          </button>
        </header>
        <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-10">
          <div className="mb-4 flex items-center gap-3"><SuitRow /><span className="h-px w-8 bg-gold/50" /><span className="text-[9px] tracking-[0.28em] text-gold-light">POKER · WHISKY · NIGHT</span></div>
          <h1 className="font-display text-[40px] font-semibold leading-[1.28] tracking-[0.06em]">今晚，<br />好牌开场。</h1>
          <p className="mt-3 text-[13px] tracking-[0.12em] text-cream/70">一杯好酒，一桌好牌，一晚刚刚好的兴致。</p>
          <Link to="/booking" className="gold-gradient group mt-6 flex h-[54px] w-full items-center justify-between rounded-full px-6 text-forest-deep shadow-card transition-transform active:scale-[0.98]">
            <span className="flex items-center gap-2.5 text-[15px] font-bold tracking-[0.12em]"><CalendarDays className="h-5 w-5" />立即预约</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-forest-deep text-gold"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></span>
          </Link>
          <p className="mt-3 text-center text-[10px] tracking-wider text-cream/45">免费预约 · A/B 双桌 · 每桌至多 10 人</p>
        </div>
      </section>

      <section className="relative z-10 -mt-1 px-4">
        <div className="rounded-2xl border border-gold/20 bg-card p-4 shadow-card">
          <div className="grid grid-cols-[1fr_auto] items-center gap-3">
            <button type="button" onClick={() => setStoreOpen(true)} className="flex min-w-0 items-center gap-3 text-left">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Clock3 className="h-[18px] w-[18px]" /></span>
              <span className="min-w-0"><span className="block text-xs font-semibold">今日营业 · 18:00—次日 02:00</span><span className="mt-1 block truncate text-[11px] text-muted-foreground">南昌路 127 号 · 距你 1.2 km</span></span>
            </button>
            <a href="https://uri.amap.com/search?keyword=%E4%B8%8A%E6%B5%B7%E5%8D%97%E6%98%8C%E8%B7%AF127%E5%8F%B7" target="_blank" rel="noreferrer" aria-label="导航到 Cover 德扑酒馆" className="flex h-10 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium text-primary"><Navigation className="h-3.5 w-3.5" />导航</a>
          </div>
        </div>
        <button type="button" onClick={() => setNoticeOpen(true)} className="mt-3 flex w-full items-center gap-3 px-2 py-1 text-left">
          <span className="shrink-0 rounded-sm bg-burgundy px-2 py-1 text-[9px] font-bold tracking-widest text-primary-foreground">公告</span>
          <span className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground">周六冬夜冠军赛开放预约，冠军积分双倍</span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        </button>
      </section>

      <section className="px-5 pb-7 pt-6">
        <div className="grid grid-cols-4 gap-2">
          <QuickAction label="精选酒单" sub="BAR MENU" icon={BookOpen} onClick={() => setMenuOpen(true)} />
          <QuickAction label="扫码点单" sub="ORDER" icon={ScanLine} onClick={() => setScanOpen(true)} />
          <QuickAction label="活动中心" sub="EVENTS" icon={Sparkles} onClick={() => document.getElementById("activities")?.scrollIntoView({ behavior: "smooth" })} />
          <QuickAction label="会员中心" sub="MEMBER" icon={UserRound} href="/profile" />
        </div>
      </section>

      <section id="activities" className="scroll-mt-4 px-5 pb-8">
        <SectionTitle eyebrow="UPCOMING EVENTS" title="近期好局" action={<span className="text-[10px] text-muted-foreground">共 {activities.length} 场</span>} />
        <Link to="/activities/$activityId" params={{ activityId: featured.id }} className="group block overflow-hidden rounded-2xl bg-forest-deep text-primary-foreground shadow-card">
          <div className="relative h-[210px] overflow-hidden">
            <img src={storeImages.championship} alt="冬夜冠军赛牌桌、奖杯与威士忌" width={1472} height={1104} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
            <div className="absolute inset-0 bg-linear-to-t from-forest-deep via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 text-[10px] font-bold tracking-wider text-forest-deep">{featured.tag}</span>
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
              <div><p className="text-[9px] tracking-[0.2em] text-gold">{featured.eyebrow}</p><h3 className="mt-1 font-display text-[26px] font-semibold tracking-wide">{featured.title}</h3></div>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-forest-deep/40"><ArrowUpRight className="h-4 w-4 text-gold" /></span>
            </div>
          </div>
          <div className="flex items-center justify-between px-5 py-4 text-[11px]">
            <span className="text-cream/70">{featured.dateLabel} · {featured.time}</span>
            <span className="text-gold">余 {featured.remaining} 席 <ChevronRight className="ml-1 inline h-3 w-3" /></span>
          </div>
        </Link>
        {activities.slice(1).map((activity) => (
          <Link key={activity.id} to="/activities/$activityId" params={{ activityId: activity.id }} className="mt-3 flex items-center gap-4 rounded-xl border border-border bg-card p-3.5 shadow-card">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><span className="text-center font-number"><span className="block text-[9px] tracking-widest">DEC</span><span className="block text-xl font-bold leading-none">20</span></span></div>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{activity.title}</p><p className="mt-1 truncate text-[10px] text-muted-foreground">{activity.subtitle}</p><p className="mt-1.5 text-[10px] text-gold-dark">{activity.time} · 余 {activity.remaining} 席</p></div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </section>

      <section className="px-5 pb-8">
        <SectionTitle eyebrow="CHOOSE YOUR GAME" title="今晚怎么入局" />
        <div className="grid grid-cols-3 gap-2.5">
          {gamePackages.map((item) => (
            <Link to="/booking" key={item.id} className={cn("relative overflow-hidden rounded-xl border p-3.5 text-center transition-transform active:scale-[0.97]", item.accent ? "forest-gradient border-gold/40 text-primary-foreground" : "border-border bg-card")}>
              {item.accent ? <span className="absolute right-0 top-0 rounded-bl-lg bg-gold px-2 py-0.5 text-[8px] font-bold text-forest-deep">推荐</span> : null}
              <p className="text-[11px] font-medium opacity-75">{item.name}</p>
              <p className="mt-2 font-number"><span className="text-sm">¥</span><span className="text-[28px] font-bold">{item.price}</span></p>
              <p className={cn("mt-1 text-[11px] font-semibold", item.accent ? "text-gold" : "text-gold-dark")}>{item.points} 积分</p>
              <p className="mt-1 text-[9px] opacity-55">{item.note}</p>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-center text-[9px] leading-4 text-muted-foreground">到店选择入局方案 · 预约本身免费 · 牌局积分不等同冠军榜积分</p>
      </section>

      <section className="px-5 pb-8">
        <SectionTitle eyebrow="HALL OF FAME" title="封面人物" action={<Link to="/leaderboard" className="flex items-center text-[10px] text-gold-dark">完整榜单<ChevronRight className="h-3 w-3" /></Link>} />
        <Link to="/leaderboard" className="forest-gradient gold-ring relative block overflow-hidden rounded-2xl p-5 text-primary-foreground">
          <div className="absolute -right-4 -top-7 font-number text-[120px] font-bold leading-none text-cream/5">01</div>
          <div className="relative flex items-center gap-4">
            <div className="relative"><div className="grid h-16 w-16 place-items-center rounded-full border border-gold/50 bg-cream/10 font-display text-xl text-gold">北</div><Crown className="absolute -right-1 -top-3 h-6 w-6 fill-gold text-gold" /></div>
            <div className="min-w-0 flex-1"><p className="text-[9px] tracking-[0.2em] text-gold">DECEMBER · TOP PLAYER</p><p className="mt-1 font-display text-xl font-semibold">北岸_A7</p><p className="mt-1 text-[10px] text-cream/50">本月 4 次夺冠 · 12 场对局</p></div>
            <div className="text-right"><p className="font-number text-3xl font-bold text-gold">120</p><p className="text-[9px] tracking-widest text-cream/45">POINTS</p></div>
          </div>
        </Link>
      </section>

      <footer className="px-5 pb-5 text-center">
        <PlayingCard rank="A" suit="spade" className="mx-auto -rotate-6 opacity-90" />
        <p className="mt-4 font-display text-sm tracking-[0.2em] text-foreground">COVER · 德扑酒馆</p>
        <p className="mt-2 text-[9px] leading-4 tracking-wider text-muted-foreground">理性娱乐 · 适度饮酒 · 严禁赌博<br />18:00—02:00 · 上海南昌路 127 号（演示）</p>
      </footer>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="modal-panel max-h-[88vh] overflow-y-auto rounded-3xl border-gold/25 bg-background p-0">
          <div className="relative h-44"><img src={storeImages.cocktails} alt="Cover 精选鸡尾酒" width={1472} height={1104} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-linear-to-t from-forest-deep/90 to-transparent" /><div className="absolute bottom-5 left-6 text-primary-foreground"><p className="text-[9px] tracking-[0.25em] text-gold">COVER BAR SELECTION</p><h2 className="mt-1 font-display text-2xl">今晚，喝哪一手？</h2></div></div>
          <DialogHeader className="sr-only"><DialogTitle>Cover 精选酒单</DialogTitle><DialogDescription>到店扫码点单，以下价格为演示内容。</DialogDescription></DialogHeader>
          <div className="space-y-1 px-5 pb-6 pt-2">
            {drinks.map((drink, index) => (
              <div key={drink.id} className="flex items-center gap-4 border-b border-border/70 py-4 last:border-0">
                <span className="font-number text-xs text-gold-dark">0{index + 1}</span>
                <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{drink.name}</p><p className="mt-0.5 text-[8px] tracking-[0.15em] text-muted-foreground">{drink.english}</p><p className="mt-1.5 text-[10px] text-muted-foreground">{drink.description}</p><p className="mt-1 text-[9px] text-gold-dark">{drink.tone}</p></div>
                <p className="font-number text-lg font-semibold"><span className="text-xs">¥</span>{drink.price}</p>
              </div>
            ))}
            <button type="button" onClick={() => { setMenuOpen(false); setScanOpen(true); }} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"><ScanLine className="h-4 w-4" />到店扫码点单</button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={noticeOpen} onOpenChange={setNoticeOpen}>
        <DialogContent className="modal-panel rounded-3xl bg-background p-6">
          <DialogHeader><DialogTitle className="font-display text-xl">门店公告</DialogTitle><DialogDescription>COVER NOTICE · 2026.12.17</DialogDescription></DialogHeader>
          <div className="rounded-xl bg-secondary p-4 text-sm leading-7 text-secondary-foreground">本周六「冬夜冠军赛」已开放预约，A/B 两桌同时开场，冠军获得 20 点榜单积分。活动与普通订座共享桌位库存，请提前预约。</div>
          <p className="text-xs leading-6 text-muted-foreground">开场前 15 分钟到店签到。预约提交后由门店确认，免费预约，无需在线支付。</p>
          <button type="button" onClick={() => setNoticeOpen(false)} className="h-11 rounded-full bg-primary text-sm font-semibold text-primary-foreground">知道了</button>
        </DialogContent>
      </Dialog>

      <Dialog open={scanOpen} onOpenChange={setScanOpen}>
        <DialogContent className="modal-panel rounded-3xl bg-background p-6 text-center">
          <DialogHeader><DialogTitle className="font-display text-xl">到店扫码点单</DialogTitle><DialogDescription>扫描桌面二维码，酒单与桌号自动关联</DialogDescription></DialogHeader>
          <div className="mx-auto grid h-40 w-40 place-items-center rounded-2xl border-2 border-dashed border-gold/60 bg-secondary"><ScanLine className="h-16 w-16 text-primary" /></div>
          <p className="text-xs leading-6 text-muted-foreground">原型不调用相机。到店后使用微信「扫一扫」，即可完成桌边点单。</p>
          <button type="button" onClick={() => setScanOpen(false)} className="h-11 rounded-full bg-primary text-sm font-semibold text-primary-foreground">我知道了</button>
        </DialogContent>
      </Dialog>

      <Dialog open={storeOpen} onOpenChange={setStoreOpen}>
        <DialogContent className="modal-panel rounded-3xl bg-background p-6">
          <DialogHeader><DialogTitle className="font-display text-xl">Cover 德扑酒馆</DialogTitle><DialogDescription>一家只装得下两桌好兴致的小酒馆</DialogDescription></DialogHeader>
          <div className="space-y-3 text-sm"><p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 text-gold-dark" />上海市黄浦区南昌路 127 号（演示）</p><p className="flex gap-3"><Clock3 className="mt-0.5 h-4 w-4 text-gold-dark" />每日 18:00—次日 02:00</p><p className="flex gap-3"><MessageCircle className="mt-0.5 h-4 w-4 text-gold-dark" />021-5555 2026（演示）</p></div>
          <button type="button" onClick={() => setStoreOpen(false)} className="h-11 rounded-full bg-primary text-sm font-semibold text-primary-foreground">关闭</button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function QuickAction({ label, sub, icon: Icon, onClick, href }: { label: string; sub: string; icon: typeof BookOpen; onClick?: () => void; href?: string }) {
  const content = <><span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-gold-light"><Icon className="h-5 w-5" /></span><span className="mt-2 text-xs font-semibold">{label}</span><span className="mt-0.5 text-[7px] tracking-[0.12em] text-muted-foreground">{sub}</span></>;
  if (href) return <Link to={href} className="group flex flex-col items-center rounded-xl py-2">{content}</Link>;
  return <button type="button" onClick={onClick} className="group flex flex-col items-center rounded-xl py-2">{content}</button>;
}
