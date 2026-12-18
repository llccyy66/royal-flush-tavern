import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Check, ChevronRight, CircleUserRound, Clock3, Crown, LogOut, MessageCircle, QrCode, ShieldCheck, Spade, Trophy, UserRound, X } from "lucide-react";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

import { PageHeader, SuitRow } from "@/components/brand";
import { useAppState, type Booking } from "@/components/app-state";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { gamePackages } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "我的 · Cover 德扑酒馆" },
      { name: "description", content: "查看 Cover 预约详情、取消预约、个人成绩与到店签到码。" },
      { property: "og:title", content: "我的 Cover 会员中心" },
      { property: "og:description", content: "管理你的预约，查看冠军积分与到店签到码。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { isAuthenticated, login, logout, bookings, cancelBooking } = useAppState();
  const [checkinBooking, setCheckinBooking] = useState<Booking | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const activeBookings = bookings.filter((booking) => booking.status !== "cancelled");
  const cancelledBookings = bookings.filter((booking) => booking.status === "cancelled");

  const mockLogin = () => { login(); toast.success("微信登录成功（原型模拟）"); };

  return <div className="min-h-screen bg-background pb-28">
    <section className="forest-gradient text-primary-foreground"><PageHeader title="我的" subtitle="COVER MEMBER" dark showBack={false} />
      <div className="px-5 pb-7 pt-3">
        {isAuthenticated ? <div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full border border-gold/50 bg-cream/10"><UserRound className="h-7 w-7 text-gold" /></div><div><div className="flex items-center gap-2"><h1 className="font-display text-xl font-semibold">Cover_7F2</h1><span className="rounded-full bg-gold/15 px-2 py-1 text-[8px] tracking-wider text-gold">GREEN MEMBER</span></div><p className="mt-1.5 text-[10px] text-cream/45">匿名代号已启用 · 微信演示账号</p></div></div> : <div className="flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full border border-gold/40 bg-cream/10"><CircleUserRound className="h-8 w-8 text-gold" /></div><div><h1 className="font-display text-xl font-semibold">你好，下一手见</h1><p className="mt-1.5 text-[10px] text-cream/50">登录后管理预约与个人成绩</p></div></div>}
      </div>
    </section>

    <main className="relative z-10 -mt-3 rounded-t-[22px] bg-background px-5 pt-5">
      {!isAuthenticated ? <LoggedOut onLogin={mockLogin} /> : <>
        <section className="forest-gradient gold-ring relative overflow-hidden rounded-2xl p-5 text-primary-foreground shadow-card">
          <div className="absolute -right-4 -top-8 font-number text-[100px] font-bold text-cream/5">C</div>
          <div className="relative flex items-start justify-between"><div><p className="text-[9px] tracking-[0.2em] text-gold">MY COVER SCORE</p><p className="mt-2 font-number text-[38px] font-bold leading-none">80 <span className="font-sans text-xs font-normal text-cream/50">分</span></p></div><Link to="/leaderboard" className="flex items-center gap-1 rounded-full border border-gold/30 px-3 py-2 text-[10px] text-gold">本月第 5<ChevronRight className="h-3 w-3" /></Link></div>
          <div className="relative mt-5 grid grid-cols-3 border-t border-cream/10 pt-4 text-center"><Stat value="2" label="本月夺冠" /><Stat value="8" label="本月对局" /><Stat value="8" label="总夺冠" /></div>
        </section>

        <section className="mt-7"><SectionTitle english="MY RESERVATIONS" title="我的预约" action={<span className="text-[10px] text-muted-foreground">{activeBookings.length} 场进行中</span>} />
          {activeBookings.length ? <div className="space-y-4">{activeBookings.map((booking) => <BookingCard key={booking.id} booking={booking} onCheckin={() => setCheckinBooking(booking)} onCancel={() => setCancelTarget(booking)} />)}</div> : <div className="rounded-2xl border border-dashed border-border bg-card px-5 py-8 text-center"><CalendarDays className="mx-auto h-7 w-7 text-gold-dark" /><p className="mt-3 text-sm font-semibold">今晚还没有安排</p><p className="mt-1 text-[11px] text-muted-foreground">选一场好局，提前把座位留好。</p><Link to="/booking" className="mt-4 inline-flex rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground">立即预约</Link></div>}
        </section>

        <section className="mt-7"><SectionTitle english="MY PERFORMANCE" title="个人成绩" /><div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-4 border-b border-border pb-4"><div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary"><Trophy className="h-5 w-5" /></div><div className="flex-1"><p className="text-xs font-semibold">深筹挑战赛 · 冠军</p><p className="mt-1 text-[10px] text-muted-foreground">2026.12.14 · 已复核发布</p></div><p className="font-number text-lg font-semibold text-gold-dark">+10</p></div>
          <div className="flex items-center gap-4 border-b border-border py-4"><div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary"><Crown className="h-5 w-5" /></div><div className="flex-1"><p className="text-xs font-semibold">周六冠军夜 · 冠军</p><p className="mt-1 text-[10px] text-muted-foreground">2026.12.05 · 已复核发布</p></div><p className="font-number text-lg font-semibold text-gold-dark">+20</p></div>
          <div className="flex items-center gap-4 pt-4"><div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary"><Spade className="h-5 w-5" /></div><div className="flex-1"><p className="text-xs font-semibold">周日夜巡局 · 参赛</p><p className="mt-1 text-[10px] text-muted-foreground">2026.11.29 · 已完成签到</p></div><p className="text-[10px] text-muted-foreground">完赛</p></div>
        </div></section>

        {cancelledBookings.length ? <section className="mt-7"><SectionTitle english="HISTORY" title="已取消" /><div className="space-y-2">{cancelledBookings.map((booking) => <div key={booking.id} className="flex items-center justify-between rounded-xl border border-border bg-muted/50 p-4 opacity-70"><div><p className="text-xs font-semibold">{booking.activityTitle ?? "普通到店预约"}</p><p className="mt-1 text-[10px] text-muted-foreground">{booking.dateLabel} {booking.time} · {booking.partySize} 人</p></div><span className="text-[10px]">已取消</span></div>)}</div></section> : null}

        <button type="button" onClick={logout} className="mx-auto mt-7 flex items-center gap-2 px-4 py-2 text-[11px] text-muted-foreground"><LogOut className="h-3.5 w-3.5" />退出演示账号</button>
      </>}
      <p className="mt-8 text-center text-[9px] leading-5 text-muted-foreground">COVER MEMBER · 理性娱乐 · 适度饮酒<br />所有会员与成绩数据均为本地原型演示</p>
    </main>

    <Dialog open={Boolean(checkinBooking)} onOpenChange={(open) => { if (!open) setCheckinBooking(null); }}>
      <DialogContent className="modal-panel rounded-3xl border-gold/25 bg-background p-6 text-center">
        <DialogHeader><DialogTitle className="font-display text-2xl">到店签到码</DialogTitle><DialogDescription>向店员出示，由店员核对预约并登记实际人数</DialogDescription></DialogHeader>
        {checkinBooking ? <><div className="mx-auto w-fit rounded-2xl border-8 border-secondary bg-card p-3"><QRCodeSVG value={`COVER-CHECKIN:${checkinBooking.id}`} size={184} level="M" fgColor="#173e35" bgColor="#fffdf8" /></div><p className="font-number text-lg font-semibold tracking-wider">{checkinBooking.id}</p><p className="text-xs text-muted-foreground">{checkinBooking.dateLabel} {checkinBooking.time} · {checkinBooking.table} 桌</p><div className="rounded-xl bg-secondary p-3 text-left text-[10px] leading-5 text-muted-foreground">本人签到后绑定微信账号；同行人可分批签到。开场留座 15 分钟，到期释放未到名额。</div></> : null}
        <button type="button" onClick={() => setCheckinBooking(null)} className="h-11 rounded-full bg-primary text-sm font-semibold text-primary-foreground">完成</button>
      </DialogContent>
    </Dialog>

    <Dialog open={Boolean(cancelTarget)} onOpenChange={(open) => { if (!open) setCancelTarget(null); }}>
      <DialogContent className="modal-panel rounded-3xl bg-background p-6">
        <DialogHeader><DialogTitle className="font-display text-xl">确定取消这场预约？</DialogTitle><DialogDescription>取消后，本次占位名额会立即释放，且不会重复扣减。</DialogDescription></DialogHeader>
        {cancelTarget ? <div className="rounded-xl bg-secondary p-4 text-xs leading-6">{cancelTarget.dateLabel} {cancelTarget.time}<br />{cancelTarget.table} 桌 · {cancelTarget.partySize} 人 · {cancelTarget.customerName}</div> : null}
        <div className="grid grid-cols-2 gap-3"><button type="button" onClick={() => setCancelTarget(null)} className="h-11 rounded-full border border-border text-sm font-semibold">保留预约</button><button type="button" onClick={() => { if (cancelTarget) cancelBooking(cancelTarget.id); setCancelTarget(null); }} className="h-11 rounded-full bg-destructive text-sm font-semibold text-destructive-foreground">确认取消</button></div>
      </DialogContent>
    </Dialog>
  </div>;
}

function LoggedOut({ onLogin }: { onLogin: () => void }) {
  return <><button type="button" onClick={onLogin} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"><MessageCircle className="h-5 w-5" />微信一键登录</button><p className="mt-3 text-center text-[9px] text-muted-foreground">原型模拟登录，不获取真实微信信息</p>
    <section className="mt-7"><SectionTitle english="MEMBER BENEFITS" title="你的 Cover 牌夹" /><div className="grid grid-cols-2 gap-3"><Benefit icon={CalendarDays} title="预约管理" text="查看详情与取消" /><Benefit icon={QrCode} title="签到码" text="到店快速核对" /><Benefit icon={Trophy} title="个人成绩" text="积分与夺冠记录" /><Benefit icon={Crown} title="匿名上榜" text="保护玩家隐私" /></div></section>
    <div className="mt-6 rounded-2xl border border-gold/25 bg-secondary p-5"><SuitRow /><p className="mt-3 font-display text-lg font-semibold">浏览自由，入座有你。</p><p className="mt-2 text-[11px] leading-6 text-muted-foreground">门店、酒单、活动与冠军榜均可免登录浏览。只有提交预约和使用个人功能时才需要登录。</p></div></>;
}

function BookingCard({ booking, onCheckin, onCancel }: { booking: Booking; onCheckin: () => void; onCancel: () => void }) {
  const selectedPackage = gamePackages.find((item) => item.id === booking.packageId) ?? gamePackages[0];
  const pending = booking.status === "pending";
  return <article className="overflow-hidden rounded-2xl border border-gold/25 bg-card shadow-card">
    <div className="flex items-center justify-between border-b border-dashed border-border px-4 py-3"><div className="flex items-center gap-2"><Spade className="h-3.5 w-3.5 fill-primary text-primary" /><p className="text-xs font-semibold">{booking.activityTitle ?? "普通到店预约"}</p></div><span className={cn("rounded-full px-2.5 py-1 text-[9px] font-semibold", pending ? "bg-gold-light text-gold-dark" : "bg-secondary text-primary")}>{pending ? "待门店确认" : "已确认"}</span></div>
    <div className="p-4"><div className="flex items-end justify-between"><div><p className="font-number text-[28px] font-semibold leading-none">{booking.time}</p><p className="mt-2 text-xs text-muted-foreground">{booking.dateLabel}</p></div><div className="text-right"><p className="font-display text-2xl font-semibold text-gold-dark">{booking.table} <span className="text-sm">桌</span></p><p className="mt-1 text-[10px] text-muted-foreground">{booking.partySize} 人 · 整组同桌</p></div></div>
    <details className="group mt-4 rounded-lg bg-muted/60 px-3 py-2"><summary className="flex cursor-pointer list-none items-center justify-between text-[10px] text-muted-foreground"><span>预约号 {booking.id}</span><ChevronRight className="h-3 w-3 transition-transform group-open:rotate-90" /></summary><div className="mt-3 border-t border-border pt-3 text-[10px] leading-6 text-muted-foreground">联系人：{booking.customerName}<br />手机号：{booking.phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2")}<br />入局方案：¥{selectedPackage.price} / {selectedPackage.points}积分（到店确认）</div></details>
    <div className="mt-4 grid grid-cols-[1fr_auto] gap-3"><button type="button" onClick={onCheckin} className="flex h-10 items-center justify-center gap-2 rounded-full bg-primary text-xs font-semibold text-primary-foreground"><QrCode className="h-4 w-4" />出示签到码</button><button type="button" onClick={onCancel} className="rounded-full border border-border px-4 text-xs text-muted-foreground">取消预约</button></div></div>
  </article>;
}

function SectionTitle({ english, title, action }: { english: string; title: string; action?: React.ReactNode }) {
  return <div className="mb-4 flex items-end justify-between"><div><p className="text-[9px] tracking-[0.2em] text-gold-dark">{english}</p><h2 className="mt-1 font-display text-xl font-semibold">{title}</h2></div>{action}</div>;
}
function Stat({ value, label }: { value: string; label: string }) { return <div><p className="font-number text-xl font-semibold text-gold">{value}</p><p className="mt-1 text-[9px] text-cream/45">{label}</p></div>; }
function Benefit({ icon: Icon, title, text }: { icon: typeof CalendarDays; title: string; text: string }) { return <div className="rounded-xl border border-border bg-card p-4"><Icon className="h-5 w-5 text-gold-dark" /><p className="mt-3 text-xs font-semibold">{title}</p><p className="mt-1 text-[10px] text-muted-foreground">{text}</p></div>; }
