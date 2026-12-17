import heroImage from "@/assets/cover-tavern-interior.jpg.asset.json";
import championshipImage from "@/assets/cover-championship-table.jpg.asset.json";
import cocktailImage from "@/assets/cover-cocktail-selection.jpg.asset.json";

export type TableId = "A" | "B";

export interface Slot {
  id: string;
  time: string;
  note?: string;
  tables: Record<TableId, number>;
}

export interface BookingDay {
  id: string;
  week: string;
  day: string;
  month: string;
  fullLabel: string;
  slots: Slot[];
}

const makeSlots = (
  dateId: string,
  values: [number, number, number, number, number, number],
): Slot[] => [
  { id: `${dateId}-1830`, time: "18:30", note: "轻松入局", tables: { A: values[0], B: values[1] } },
  { id: `${dateId}-2000`, time: "20:00", note: "黄金场次", tables: { A: values[2], B: values[3] } },
  { id: `${dateId}-2130`, time: "21:30", note: "夜场", tables: { A: values[4], B: values[5] } },
];

export const bookingDays: BookingDay[] = [
  { id: "2026-12-17", week: "周四", day: "17", month: "12月", fullLabel: "12月17日 周四", slots: makeSlots("2026-12-17", [6, 8, 1, 1, 0, 5]) },
  { id: "2026-12-18", week: "周五", day: "18", month: "12月", fullLabel: "12月18日 周五", slots: makeSlots("2026-12-18", [4, 8, 7, 5, 3, 6]) },
  { id: "2026-12-19", week: "周六", day: "19", month: "12月", fullLabel: "12月19日 周六", slots: makeSlots("2026-12-19", [3, 4, 8, 10, 2, 4]) },
  { id: "2026-12-20", week: "周日", day: "20", month: "12月", fullLabel: "12月20日 周日", slots: makeSlots("2026-12-20", [7, 9, 5, 5, 6, 4]) },
  { id: "2026-12-21", week: "周一", day: "21", month: "12月", fullLabel: "12月21日 周一", slots: makeSlots("2026-12-21", [10, 10, 8, 8, 6, 9]) },
  { id: "2026-12-22", week: "周二", day: "22", month: "12月", fullLabel: "12月22日 周二", slots: makeSlots("2026-12-22", [9, 10, 7, 9, 5, 7]) },
  { id: "2026-12-23", week: "周三", day: "23", month: "12月", fullLabel: "12月23日 周三", slots: makeSlots("2026-12-23", [8, 8, 6, 7, 4, 6]) },
];

export interface Activity {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  dateId: string;
  dateLabel: string;
  time: string;
  capacity: number;
  remaining: number;
  championPoints: number;
  tag: string;
  description: string;
  highlights: string[];
}

export const activities: Activity[] = [
  {
    id: "winter-championship",
    eyebrow: "COVER MONTHLY CHAMPIONSHIP",
    title: "冬夜冠军赛",
    subtitle: "一手定胜负，把名字留在本月冠军墙",
    dateId: "2026-12-19",
    dateLabel: "12月19日 周六",
    time: "20:00",
    capacity: 20,
    remaining: 18,
    championPoints: 20,
    tag: "双倍冠军积分",
    description: "Cover 每月一度的主场赛事。两桌同时开场，稳定计分、节奏明快；无论你是第一次坐下，还是熟悉每一张公共牌，都能在绿呢桌前找到自己的打法。",
    highlights: ["A/B 两桌同时开赛", "冠军获得 20 点榜单积分", "开场前 15 分钟到店签到"],
  },
  {
    id: "sunday-night-tour",
    eyebrow: "SUNDAY NIGHT TOUR",
    title: "周日夜巡局",
    subtitle: "小桌深筹，给周末一手漂亮的收尾",
    dateId: "2026-12-20",
    dateLabel: "12月20日 周日",
    time: "21:30",
    capacity: 10,
    remaining: 6,
    championPoints: 10,
    tag: "本周新秀友好",
    description: "单桌十人的轻松夜巡局，适合第一次参加主题牌局的玩家。店员会在开场前讲解流程与计分方式，冠军积分计入当月榜单。",
    highlights: ["单桌 10 人精品局", "新手规则讲解", "冠军获得 10 点榜单积分"],
  },
];

export const gamePackages = [
  { id: "classic", price: 68, points: "2万", name: "经典入局", note: "轻松体验", accent: false },
  { id: "premium", price: 138, points: "6万", name: "进阶牌局", note: "更多操作空间", accent: true },
  { id: "championship", price: 258, points: "15万", name: "深筹模式", note: "沉浸长局", accent: false },
] as const;

export type GamePackageId = (typeof gamePackages)[number]["id"];

export const drinks = [
  { id: "cover-old-fashioned", name: "覆盖·古典", english: "COVER OLD FASHIONED", price: 78, description: "黑麦威士忌 · 橙皮 · 苦精", tone: "醇厚 / 微甜" },
  { id: "river-sour", name: "河牌威士忌酸", english: "RIVER SOUR", price: 68, description: "波本威士忌 · 柠檬 · 绵密泡沫", tone: "清爽 / 酸甜" },
  { id: "heart-highball", name: "红心高球", english: "HEART HIGHBALL", price: 62, description: "莓果金酒 · 苏打 · 樱桃", tone: "轻盈 / 果香" },
  { id: "felt-tonic", name: "绿呢金汤力", english: "GREEN FELT G&T", price: 58, description: "杜松子酒 · 黄瓜 · 汤力水", tone: "清冽 / 草本" },
  { id: "river-zero", name: "河牌无醇特调", english: "RIVER ZERO", price: 42, description: "冷萃茶 · 柚子 · 接骨木花", tone: "无醇 / 清香" },
] as const;

export interface Leader {
  id: string;
  nickname: string;
  points: number;
  wins: number;
  games: number;
  anonymous?: boolean;
}

export const monthlyLeaders: Leader[] = [
  { id: "m1", nickname: "北岸_A7", points: 120, wins: 4, games: 12, anonymous: true },
  { id: "m2", nickname: "River 玩家", points: 110, wins: 3, games: 10 },
  { id: "m3", nickname: "方片先生", points: 110, wins: 2, games: 11 },
  { id: "m4", nickname: "All in 小满", points: 90, wins: 2, games: 9 },
  { id: "me", nickname: "Cover_7F2", points: 80, wins: 2, games: 8, anonymous: true },
  { id: "m6", nickname: "黑桃不加班", points: 80, wins: 1, games: 7 },
  { id: "m7", nickname: "钮扣位", points: 60, wins: 1, games: 6 },
  { id: "m8", nickname: "晚风_K9", points: 50, wins: 1, games: 8, anonymous: true },
];

export const overallLeaders: Leader[] = [
  { id: "a1", nickname: "River 玩家", points: 460, wins: 14, games: 42 },
  { id: "a2", nickname: "北岸_A7", points: 430, wins: 13, games: 39, anonymous: true },
  { id: "a3", nickname: "方片先生", points: 390, wins: 10, games: 44 },
  { id: "a4", nickname: "Cover_7F2", points: 330, wins: 8, games: 31, anonymous: true },
  { id: "a5", nickname: "All in 小满", points: 310, wins: 7, games: 29 },
  { id: "a6", nickname: "黑桃不加班", points: 290, wins: 7, games: 30 },
  { id: "a7", nickname: "晚风_K9", points: 260, wins: 6, games: 32, anonymous: true },
  { id: "a8", nickname: "钮扣位", points: 220, wins: 5, games: 26 },
];

export const recentChampions = [
  { id: "c1", name: "北岸_A7", date: "12.14", title: "深筹挑战赛", points: 10, mark: "A♠" },
  { id: "c2", name: "River 玩家", date: "12.12", title: "周六冠军夜", points: 20, mark: "K♥" },
  { id: "c3", name: "方片先生", date: "12.07", title: "周日夜巡局", points: 10, mark: "Q♦" },
];

export const storeImages = {
  hero: heroImage.url,
  championship: championshipImage.url,
  cocktails: cocktailImage.url,
};
