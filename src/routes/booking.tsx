import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Check, CheckCircle2, ChevronRight, CircleAlert, Clock3, MessageCircle, Minus, Plus, ShieldCheck, Spade, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { PageHeader, SuitRow } from "@/components/brand";
import { useAppState, type Booking } from "@/components/app-state";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { chooseTable } from "@/lib/booking-rules";
import { activities, bookingDays, gamePackages, type GamePackageId } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface BookingSearch { activity?: string }

export const Route = createFileRoute("/booking")({
  validateSearch: (search: Record<string, unknown>): BookingSearch => typeof search["activity"] === "string" ? { activity: search["activity"] } : {},
  head: () => ({
    meta: [
      { title: "预约到店 · Cover 德扑酒馆" },
      { name: "description", content: "选择日期、场次、人数与入局方案，实时查看 Cover A/B 桌余位并免费预约。" },
      { property: "og:title", content: "预约到店 · Cover 德扑酒馆" },
      { property: "og:description", content: "今晚的座位，提前为你留好。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookingPage,
});

function BookingPage() {
  const search = Route.useSearch();
  const activity = activities.find((item) => item.id === search.activity);
  const { isAuthenticated, login, createBooking, getRemaining } = useAppState();
  const [dateId, setDateId] = useState(activity?.dateId ?? "2026-12-17");
  const [time, setTime] = useState(activity?.time ?? "20:00");
  const [partySize, setPartySize] = useState(2);
  const [packageId, setPackageId] = useState<GamePackageId>("classic");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [success, setSuccess] = useState<Booking | null>(null);

  const selectedDay = bookingDays.find((day) => day.id === dateId) ?? bookingDays[0]!;
  const selectedSlot = selectedDay.slots.find((slot) => slot.time === time) ?? selectedDay.slots[0]!;
  const remaining = getRemaining(selectedDay.id, selectedSlot.time) ?? { A: 0, B: 0 };
  const tablePreview = chooseTable(remaining, partySize);
  const selectedPackage = gamePackages.find((item) => item.id === packageId) ?? gamePackages[0];
  const totalRemaining = remaining.A + remaining.B;

  const availabilityText = useMemo(() => {
    if (totalRemaining === 0) return "本场已约满";
    if (!tablePreview) return "整组无法同桌，请调整人数或场次";
    return `将优先安排 ${tablePreview} 桌 · 整组同桌`;
  }, [tablePreview, totalRemaining]);

  const validateAndContinue = () => {
    if (!tablePreview) { toast.error(availabilityText); return; }
    if (!customerName.trim()) { toast.error("请填写你的称呼"); return; }
    if (!/^1\d{10}$/.test(phone)) { toast.error("请输入 11 位中国大陆手机号"); return; }
    if (!isAuthenticated) { setAuthOpen(true); return; }
    setConfirmOpen(true);
  };

  const confirmBooking = () => {
    const result = createBooking({
      dateId: selectedDay.id,
      time: selectedSlot.time,
      partySize,
      customerName: customerName.trim(),
      phone,
      packageId,
      ...(activity ? { activityId: activity.id, activityTitle: activity.title } : {}),
    });
    if (!result.ok) { toast.error(result.message); setConfirmOpen(false); return; }
    setConfirmOpen(false);
    setSuccess(result.booking);
    toast.success("预约已提交，门店将尽快确认");
  };

  if (success) return <BookingSuccess booking={success} />;

  return (
    <div className="min-h-screen bg-background pb-32">
      <PageHeader title={activity ? "活动报名" : "预约到店"} subtitle="RESERVE YOUR TABLE" />
      {activity ? (
        <div className="mx-5 mb-5 flex items-center gap-3 rounded-xl border border-gold/30 bg-secondary p-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-gold"><Spade className="h-4 w-4 fill-current" /></span>
          <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{activity.title}</p><p className="mt-1 text-[10px] text-muted-foreground">{activity.dateLabel} {activity.time} · 冠军 +{activity.championPoints} 分</p></div>
          <span className="text-[9px] text-gold-dark">活动场次</span>
        </div>
      ) : null}

      <main className="px-5">
        <section>
          <SectionStep number="01" title="选择日期" note={activity ? "活动日期已锁定" : "未来 7 天"} />
          <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2">
            {bookingDays.map((day, index) => {
              const active = day.id === selectedDay.id;
              const disabled = Boolean(activity && day.id !== activity.dateId);
              return <button key={day.id} type="button" disabled={disabled} onClick={() => setDateId(day.id)} className={cn("flex h-[82px] w-[62px] shrink-0 flex-col items-center justify-center rounded-xl border transition-all", active ? "border-primary bg-primary text-primary-foreground shadow-card" : "border-border bg-card", disabled && "opacity-35")}>
                <span className={cn("text-[10px]", active ? "text-cream/65" : "text-muted-foreground")}>{index === 0 && !activity ? "今天" : day.week}</span>
                <span className="mt-1 font-number text-[22px] font-semibold">{day.day}</span>
                <span className={cn("mt-0.5 text-[9px]", active ? "text-gold" : "text-muted-foreground")}>{day.month}</span>
              </button>;
            })}
          </div>
        </section>

        <section className="mt-7">
          <SectionStep number="02" title="选择场次" note="普通订座与活动共享库存" />
          <div className="space-y-3">
            {selectedDay.slots.map((slot) => {
              const slotRemaining = getRemaining(selectedDay.id, slot.time) ?? { A: 0, B: 0 };
              const availableTable = chooseTable(slotRemaining, partySize);
              const active = slot.time === selectedSlot.time;
              const disabled = Boolean(activity && slot.time !== activity.time);
              const slotTotal = slotRemaining.A + slotRemaining.B;
              return <button key={slot.id} type="button" disabled={disabled} onClick={() => setTime(slot.time)} className={cn("w-full rounded-2xl border p-4 text-left transition-all", active ? "border-gold bg-secondary shadow-card" : "border-border bg-card", disabled && "opacity-35")}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4"><span className="font-number text-[26px] font-semibold tracking-tight">{slot.time}</span><span className="rounded-full bg-muted px-2.5 py-1 text-[9px] text-muted-foreground">{slot.note}</span></div>
                  <span className={cn("grid h-5 w-5 place-items-center rounded-full border", active ? "border-primary bg-primary text-primary-foreground" : "border-border")}>{active ? <Check className="h-3 w-3" /> : null}</span>
                </div>
                <div className="mt-3 flex items-center gap-3 text-[10px]">
                  <span className="text-muted-foreground">A 桌余 <b className="font-number text-foreground">{slotRemaining.A}</b></span><span className="h-3 w-px bg-border" /><span className="text-muted-foreground">B 桌余 <b className="font-number text-foreground">{slotRemaining.B}</b></span>
                  <span className={cn("ml-auto", availableTable ? "text-gold-dark" : "text-destructive")}>{slotTotal === 0 ? "已约满" : availableTable ? `共 ${slotTotal} 位` : "不可拆桌"}</span>
                </div>
              </button>;
            })}
          </div>
          <div className={cn("mt-3 flex items-start gap-2 rounded-lg px-3 py-2.5 text-[10px] leading-5", tablePreview ? "bg-secondary text-muted-foreground" : "bg-destructive/10 text-destructive")}>
            {tablePreview ? <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" /> : <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />}{availabilityText}；优先匹配能容纳全组且余位更少的桌。
          </div>
        </section>

        <section className="mt-7">
          <SectionStep number="03" title="到店人数" note="1—10 人 · 整组同桌" />
          <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center gap-3"><UsersRound className="h-5 w-5 text-gold-dark" /><div><p className="text-sm font-medium">本次到店</p><p className="mt-1 text-[10px] text-muted-foreground">超过 10 人请联系店员拆分安排</p></div></div>
            <div className="flex items-center gap-4"><button type="button" aria-label="减少人数" disabled={partySize <= 1} onClick={() => setPartySize((value) => Math.max(1, value - 1))} className="grid h-9 w-9 place-items-center rounded-full border border-border disabled:opacity-30"><Minus className="h-4 w-4" /></button><span className="w-7 text-center font-number text-2xl font-semibold">{partySize}</span><button type="button" aria-label="增加人数" disabled={partySize >= 10} onClick={() => setPartySize((value) => Math.min(10, value + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-30"><Plus className="h-4 w-4" /></button></div>
          </div>
        </section>

        <section className="mt-7">
          <SectionStep number="04" title="入局方案" note="到店确认 · 无需在线支付" />
          <div className="grid grid-cols-3 gap-2.5">
            {gamePackages.map((item) => {
              const active = item.id === packageId;
              return <button type="button" key={item.id} onClick={() => setPackageId(item.id)} className={cn("relative rounded-xl border p-3 text-center transition-all", active ? "border-gold bg-secondary shadow-card" : "border-border bg-card")}>
                {active ? <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-2.5 w-2.5" /></span> : null}
                <p className="text-[10px] text-muted-foreground">{item.name}</p><p className="mt-2 font-number text-xl font-bold"><span className="text-xs">¥</span>{item.price}</p><p className="mt-1 text-[11px] font-semibold text-gold-dark">{item.points} 积分</p><p className="mt-1 text-[8px] text-muted-foreground">{item.note}</p>
              </button>;
            })}
          </div>
        </section>

        <section className="mt-7">
          <SectionStep number="05" title="联系信息" note="用于门店核对预约" />
          <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
            <label className="block"><span className="mb-2 block text-xs font-medium">怎么称呼你</span><input value={customerName} onChange={(event) => setCustomerName(event.target.value)} maxLength={20} placeholder="例如：陈先生 / 小林" className="input-field" /></label>
            <label className="block"><span className="mb-2 block text-xs font-medium">手机号码</span><input value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 11))} inputMode="numeric" autoComplete="tel" placeholder="请输入 11 位手机号" className="input-field font-number tracking-wider" /></label>
          </div>
        </section>

        <div className="mt-5 flex items-start gap-2 text-[10px] leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" /><p>提交后进入「待门店确认」，占位 30 分钟或至场次开始（取早）。开场留座 15 分钟，请按时到店签到。</p></div>
      </main>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 border-t border-border bg-background/95 px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="min-w-[76px]"><p className="text-[9px] text-muted-foreground">预约费用</p><p className="mt-0.5 font-number text-lg font-semibold">¥0 <span className="font-sans text-[9px] font-normal text-muted-foreground">免费</span></p></div>
            <button type="button" onClick={validateAndContinue} className={cn("flex h-[50px] flex-1 items-center justify-center gap-2 rounded-full text-sm font-bold tracking-wider transition-transform active:scale-[0.98]", tablePreview ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{tablePreview ? "确认预约信息" : "当前组合不可预约"}<ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>

      <Drawer open={authOpen} onOpenChange={setAuthOpen}>
        <DrawerContent className="mx-auto max-w-[480px] rounded-t-[28px] bg-background px-6 pb-[max(24px,env(safe-area-inset-bottom))]">
          <DrawerHeader className="px-0 pb-2 pt-6 text-left"><div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground"><MessageCircle className="h-6 w-6" /></div><DrawerTitle className="font-display text-2xl">微信快捷登录</DrawerTitle><DrawerDescription className="mt-2 leading-6">登录后保存预约、签到码与个人成绩。此处为原型模拟，不会获取真实微信信息。</DrawerDescription></DrawerHeader>
          <div className="my-4 rounded-xl bg-secondary p-4 text-xs leading-6 text-muted-foreground">将使用演示会员「Cover_7F2」继续，浏览门店与活动无需登录。</div>
          <button type="button" onClick={() => { login(); setAuthOpen(false); setConfirmOpen(true); }} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"><MessageCircle className="h-4 w-4" />微信一键登录并继续</button>
        </DrawerContent>
      </Drawer>

      <Drawer open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DrawerContent className="mx-auto max-w-[480px] rounded-t-[28px] bg-background px-6 pb-[max(24px,env(safe-area-inset-bottom))]">
          <DrawerHeader className="px-0 pb-2 pt-6 text-left"><DrawerTitle className="font-display text-2xl">最后确认这一局</DrawerTitle><DrawerDescription>提交后将为你暂留座位，门店确认后生效。</DrawerDescription></DrawerHeader>
          <div className="my-4 rounded-2xl border border-gold/25 bg-secondary p-5">
            <div className="flex items-start justify-between border-b border-border pb-4"><div><p className="font-display text-lg font-semibold">{activity?.title ?? "普通到店预约"}</p><p className="mt-1 text-xs text-muted-foreground">{selectedDay.fullLabel} · {selectedSlot.time}</p></div><span className="rounded-full bg-primary px-3 py-1 text-[10px] text-primary-foreground">{tablePreview} 桌</span></div>
            <div className="grid grid-cols-2 gap-4 pt-4 text-xs"><div><p className="text-muted-foreground">到店人数</p><p className="mt-1 font-semibold">{partySize} 人 · 整组同桌</p></div><div><p className="text-muted-foreground">入局方案</p><p className="mt-1 font-semibold">¥{selectedPackage.price} / {selectedPackage.points}积分</p></div><div><p className="text-muted-foreground">联系人</p><p className="mt-1 font-semibold">{customerName}</p></div><div><p className="text-muted-foreground">手机号</p><p className="mt-1 font-number font-semibold">{phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2")}</p></div></div>
          </div>
          <p className="mb-4 text-center text-[10px] text-muted-foreground">预约免费，入局方案到店确认，不产生在线扣款</p>
          <button type="button" onClick={confirmBooking} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"><CalendarCheck className="h-4 w-4" />提交预约 · 等待门店确认</button>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

function SectionStep({ number, title, note }: { number: string; title: string; note: string }) {
  return <div className="mb-3.5 flex items-end justify-between"><div className="flex items-center gap-2.5"><span className="font-number text-[10px] font-semibold text-gold-dark">{number}</span><h2 className="font-display text-lg font-semibold">{title}</h2></div><span className="text-[9px] text-muted-foreground">{note}</span></div>;
}

function BookingSuccess({ booking }: { booking: Booking }) {
  return <div className="min-h-screen bg-background px-5 pb-10 pt-12 text-center">
    <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-gold/40 bg-secondary"><Check className="h-9 w-9 text-primary" /></div>
    <SuitRow className="mt-6 justify-center" />
    <h1 className="mt-3 font-display text-[28px] font-semibold">这一桌，先为你留好</h1>
    <p className="mt-2 text-xs text-muted-foreground">预约已提交 · 等待门店确认</p>
    <div className="mt-7 rounded-2xl border border-gold/30 bg-card p-5 text-left shadow-card">
      <div className="flex items-center justify-between border-b border-dashed border-border pb-4"><div><p className="text-[9px] tracking-widest text-muted-foreground">RESERVATION NO.</p><p className="mt-1 font-number text-sm font-semibold">{booking.id}</p></div><span className="rounded-full bg-gold-light px-3 py-1.5 text-[10px] font-semibold text-gold-dark">待门店确认</span></div>
      <div className="grid grid-cols-2 gap-y-5 py-5"><Info label="到店日期" value={booking.dateLabel} /><Info label="场次时间" value={booking.time} /><Info label="桌位 / 人数" value={`${booking.table} 桌 · ${booking.partySize} 人`} /><Info label="联系人" value={booking.customerName} /></div>
      <div className="flex items-center gap-2 rounded-lg bg-secondary p-3 text-[10px] leading-5 text-muted-foreground"><Clock3 className="h-4 w-4 shrink-0 text-gold-dark" />占位 30 分钟或至场次开始（取早），确认前可在「我的」取消。</div>
    </div>
    <Link to="/profile" className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">查看我的预约<ChevronRight className="ml-1 h-4 w-4" /></Link>
    <Link to="/" className="mt-3 flex h-11 items-center justify-center text-xs text-muted-foreground">返回首页</Link>
    <p className="mt-7 text-[10px] leading-5 text-muted-foreground">到店后向店员出示签到码<br />开场留座 15 分钟，请合理安排时间</p>
  </div>;
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><p className="text-[10px] text-muted-foreground">{label}</p><p className="mt-1.5 text-sm font-semibold">{value}</p></div>;
}
