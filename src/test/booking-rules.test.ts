import { describe, expect, it } from "vitest";

import { availableTables, chooseTable, holdDurationMinutes, rankLeaders } from "@/lib/booking-rules";
import type { Leader } from "@/lib/mock-data";

describe("桌位分配", () => {
  it("整组同桌并优先选择能容纳全组且余位更少的桌", () => {
    expect(chooseTable({ A: 6, B: 8 }, 4)).toBe("A");
  });

  it("两桌各剩 1 位时拒绝 2 人组，不拆桌", () => {
    expect(chooseTable({ A: 1, B: 1 }, 2)).toBeNull();
  });

  it("仅接受 1 到 10 人的整数组别", () => {
    expect(chooseTable({ A: 10, B: 10 }, 0)).toBeNull();
    expect(chooseTable({ A: 10, B: 10 }, 11)).toBeNull();
    expect(chooseTable({ A: 10, B: 10 }, 10)).toBe("A");
  });

  it("活跃预约占用余位，取消后恢复一次", () => {
    const booking = { dateId: "2026-12-17", time: "20:00", table: "A" as const, partySize: 1, status: "pending" as const };
    expect(availableTables({ A: 4, B: 6 }, booking.dateId, booking.time, [booking])).toEqual({ A: 3, B: 6 });
    expect(availableTables({ A: 4, B: 6 }, booking.dateId, booking.time, [{ ...booking, status: "cancelled" }])).toEqual({ A: 4, B: 6 });
  });
});

describe("占位时间", () => {
  it("距开场超过 30 分钟时占位 30 分钟", () => {
    expect(holdDurationMinutes(new Date("2026-12-17T10:00:00Z"), new Date("2026-12-17T12:00:00Z"))).toBe(30);
  });

  it("距开场不足 30 分钟时以开场为截止", () => {
    expect(holdDurationMinutes(new Date("2026-12-17T10:00:00Z"), new Date("2026-12-17T10:20:00Z"))).toBe(20);
  });
});

describe("冠军排名", () => {
  it("积分优先、夺冠次数其次，完全相同时并列", () => {
    const leaders: Leader[] = [
      { id: "1", nickname: "甲", points: 100, wins: 1, games: 5 },
      { id: "2", nickname: "乙", points: 100, wins: 2, games: 5 },
      { id: "3", nickname: "丙", points: 100, wins: 2, games: 6 },
      { id: "4", nickname: "丁", points: 90, wins: 5, games: 9 },
    ];
    expect(rankLeaders(leaders).map(({ nickname, rank }) => ({ nickname, rank }))).toEqual([
      { nickname: "乙", rank: 1 }, { nickname: "丙", rank: 1 }, { nickname: "甲", rank: 3 }, { nickname: "丁", rank: 4 },
    ]);
  });
});
