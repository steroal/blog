// 数据来源：星原档案室 promilia.wiki + 腾讯文档《家园总攻略》心得数值
// 固定按「星识 60 级、心得全满、每类采集建筑各 1 座、地图增效设施全解锁、奇波 2 只（评分 80）」估算。
// 采集日产 = 86400 ÷ 单件掉落间隔 × 设施加成；加成为加算：复兴丰产 I+II 10%、伐木技法 10%、采矿 I+II 15%、饲料 I 5%。
// 另有心得直接给固定产量：伐木 I 软木 +240/天、伐木 II 硬木 +240/天、野果鉴别 红果+汁石 +240/天。
// star 为道具稀有度星级（星原档案室 items 目录的「稀有度」），决定商店/工坊列表的排序。

export type Raw = {
  name: string;
  star: number;
  src: string;
  day: number;
  note?: string;
};

export const raws: Raw[] = [
  { name: '软木', star: 1, src: '林果园 108 秒/个 · 心得 ×1.2 + 240/天', day: 1235 },
  { name: '硬木', star: 3, src: '伐木工具改良 II 固定产出', day: 240 },
  { name: '尘石', star: 1, src: '风铜矿场 + 闪锡矿场 · 心得 ×1.25', day: 1235 },
  { name: '坚岩', star: 3, src: '镜铁矿场 + 空铁矿场 · 心得 ×1.25', day: 1510 },
  { name: '风铜矿', star: 1, src: '风铜矿场 180 秒/个 · 心得 ×1.25', day: 655 },
  { name: '闪锡矿', star: 2, src: '闪锡矿场 72 秒/个 · 心得 ×1.25', day: 1500 },
  { name: '镜铁矿', star: 3, src: '镜铁矿场 180 秒/个 · 心得 ×1.25', day: 620 },
  { name: '空铁矿', star: 4, src: '空铁矿场 468 秒/个 · 心得 ×1.25', day: 230 },
  { name: '破损的兽皮', star: 1, src: '投食点 468 秒/个 · 心得 ×1.15', day: 212 },
  { name: '星质原液', star: 1, src: '普生类奇波掉落', day: 240 },
  { name: '密文轮盘', star: 1, src: '精怪族奇波掉落', day: 240 },
  { name: '凝形晶核', star: 3, src: '精怪族奇波掉落', day: 240 },
  { name: '元素凝质', star: 1, src: '元素族奇波掉落', day: 240 },
  { name: '本质之砂', star: 3, src: '元素族奇波掉落', day: 240 },
  { name: '细密软绒', star: 1, src: '兽形族奇波掉落', day: 240 },
  { name: '兽灵之角', star: 3, src: '兽形族奇波掉落', day: 240 },
  { name: '斑斓飞羽', star: 1, src: '羽形族奇波掉落', day: 240 },
  { name: '锋锐利喙', star: 3, src: '羽形族奇波掉落', day: 240 },
];

export type Semi = {
  name: string;
  star: number;
  facility: string;
  time: number;
  cost: Record<string, number>;
};

export const semis: Semi[] = [
  { name: '软木板', star: 1, facility: '锯木台', time: 3, cost: { 软木: 3 } },
  { name: '硬木板', star: 3, facility: '锯木台', time: 12, cost: { 硬木: 3 } },
  { name: '尘石砖', star: 1, facility: '砖窑', time: 3, cost: { 尘石: 3 } },
  { name: '坚岩砖', star: 3, facility: '砖窑', time: 12, cost: { 坚岩: 3 } },
  { name: '风铜锭', star: 1, facility: '熔炉', time: 3, cost: { 风铜矿: 3, 软木: 3 } },
  { name: '镜铁锭', star: 3, facility: '熔炉', time: 12, cost: { 镜铁矿: 3, 软木: 3 } },
  { name: '空铁锭', star: 4, facility: '熔炉', time: 24, cost: { 空铁矿: 3, 软木: 3 } },
  { name: '青铜锭', star: 2, facility: '熔炉', time: 6, cost: { 闪锡矿: 2, 风铜矿: 1, 软木: 3 } },
  { name: '粗糙皮革', star: 1, facility: '制革台', time: 3, cost: { 破损的兽皮: 3 } },
  { name: '精鞣皮革', star: 3, facility: '制革台', time: 12, cost: { 破损的兽皮: 15, 星质原液: 3 } },
  { name: '木炭', star: 1, facility: '熔炉', time: 0, cost: { 软木: 3 } },
];
