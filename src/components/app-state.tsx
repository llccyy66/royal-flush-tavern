import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { availableTables, chooseTable, type InventoryBooking } from "@/lib/booking-rules";
import { bookingDays, gamePackages, type GamePackageId, type TableId } from "@/lib/mock-data";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking extends InventoryBooking {
  id: string;
  dateLabel: string;
  customerName: string;
  phone: string;
  packageId: GamePackageId;
  activityId?: string;
  activityTitle?: string;
  createdAt: string;
}

export interface BookingInput {
  dateId: string;
  time: string;
  partySize: number;
  customerName: string;
  phone: string;
  packageId: GamePackageId;
  activityId?: string;
  activityTitle?: string;
}

type CreateResult = { ok: true; booking: Booking } | { ok: false; message: string };

interface AppState {
  isAuthenticated: boolean;
  bookings: Booking[];
  login: () => void;
  logout: () => void;
  createBooking: (input: BookingInput) => CreateResult;
  cancelBooking: (id: string) => void;
  getRemaining: (dateId: string, time: string) => Record<TableId, number> | null;
}

const seedBooking: Booking = {
  id: "CV20261218001",
  dateId: "2026-12-18",
  dateLabel: "12月18日 周五",
  time: "18:30",
  partySize: 2,
  customerName: "陈先生",
  phone: "13800138000",
  packageId: "premium",
  table: "B",
  status: "confirmed",
  createdAt: "2026-12-15T12:00:00Z",
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const sequence = useRef(88);

  const login = useCallback(() => {
    setIsAuthenticated(true);
    setBookings((current) => (current.length === 0 ? [seedBooking] : current));
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setBookings([]);
    toast.success("已退出演示账号");
  }, []);

  const getRemaining = useCallback(
    (dateId: string, time: string) => {
      const day = bookingDays.find((item) => item.id === dateId);
      const slot = day?.slots.find((item) => item.time === time);
      return slot ? availableTables(slot.tables, dateId, time, bookings) : null;
    },
    [bookings],
  );

  const createBooking = useCallback(
    (input: BookingInput): CreateResult => {
      const day = bookingDays.find((item) => item.id === input.dateId);
      const slot = day?.slots.find((item) => item.time === input.time);
      if (!day || !slot) return { ok: false, message: "这个场次暂不可预约，请重新选择" };
      const remaining = availableTables(slot.tables, input.dateId, input.time, bookings);
      const table = chooseTable(remaining, input.partySize);
      if (!table) {
        return { ok: false, message: "同桌余位不足，整组不能拆桌，请更换人数或场次" };
      }
      sequence.current += 1;
      const selectedPackage = gamePackages.find((item) => item.id === input.packageId) ?? gamePackages[0];
      const booking: Booking = {
        ...input,
        id: `CV202612${String(sequence.current).padStart(4, "0")}`,
        dateLabel: day.fullLabel,
        table,
        status: "pending",
        createdAt: new Date().toISOString(),
        packageId: selectedPackage.id,
      };
      setBookings((current) => [booking, ...current]);
      return { ok: true, booking };
    },
    [bookings],
  );

  const cancelBooking = useCallback((id: string) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id && booking.status !== "cancelled"
          ? { ...booking, status: "cancelled" }
          : booking,
      ),
    );
    toast.success("预约已取消，占位名额已释放");
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, bookings, login, logout, createBooking, cancelBooking, getRemaining }),
    [isAuthenticated, bookings, login, logout, createBooking, cancelBooking, getRemaining],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used inside AppStateProvider");
  return context;
}
