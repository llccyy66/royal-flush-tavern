import type { Leader, TableId } from "./mock-data";

export const TABLE_CAPACITY = 10;

export interface InventoryBooking {
  dateId: string;
  time: string;
  table: TableId;
  partySize: number;
  status: "pending" | "confirmed" | "cancelled";
}

export function availableTables(
  base: Record<TableId, number>,
  dateId: string,
  time: string,
  bookings: InventoryBooking[],
): Record<TableId, number> {
  const occupied: Record<TableId, number> = { A: 0, B: 0 };
  for (const booking of bookings) {
    if (booking.dateId === dateId && booking.time === time && booking.status !== "cancelled") {
      occupied[booking.table] += booking.partySize;
    }
  }
  return {
    A: Math.max(0, base.A - occupied.A),
    B: Math.max(0, base.B - occupied.B),
  };
}

/** Keep the whole party together and choose the tightest table that still fits. */
export function chooseTable(tables: Record<TableId, number>, partySize: number): TableId | null {
  if (!Number.isInteger(partySize) || partySize < 1 || partySize > TABLE_CAPACITY) return null;
  const candidates = (["A", "B"] as const)
    .filter((table) => tables[table] >= partySize)
    .sort((left, right) => tables[left] - tables[right] || left.localeCompare(right));
  return candidates[0] ?? null;
}

/** The hold ends after 30 minutes or when the session starts, whichever comes first. */
export function holdDurationMinutes(now: Date, sessionStart: Date): number {
  const untilStart = Math.max(0, Math.ceil((sessionStart.getTime() - now.getTime()) / 60_000));
  return Math.min(30, untilStart);
}

export type RankedLeader = Leader & { rank: number };

export function rankLeaders(leaders: Leader[]): RankedLeader[] {
  const sorted = [...leaders].sort((a, b) => b.points - a.points || b.wins - a.wins);
  let previous: Leader | undefined;
  let previousRank = 0;
  return sorted.map((leader, index) => {
    const tied = previous?.points === leader.points && previous.wins === leader.wins;
    const rank = tied ? previousRank : index + 1;
    previous = leader;
    previousRank = rank;
    return { ...leader, rank };
  });
}
