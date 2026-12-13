// 来源：promilia.wiki 料理配方（取普通档）+ 腾讯文档《家园总攻略》作物数据
// 三层：料理 → 食材（磨制 / 采购 / 采集） → 作物与产出点

export type Crop = { name: string; seed: number; min: number; per: number };

export const crops: Crop[] = [
  { name: '金麦', seed: 1, min: 15, per: 4 },
  { name: '丰盈玉米', seed: 2, min: 30, per: 4 },
  { name: '脆心红萝', seed: 3, min: 45, per: 4 },
  { name: '新月薯', seed: 4, min: 60, per: 4 },
  { name: '糖心包菜', seed: 6, min: 60, per: 4 },
  { name: '狼椒', seed: 6, min: 90, per: 4 },
  { name: '派派', seed: 6, min: 90, per: 4 },
  { name: '红茄', seed: 8, min: 120, per: 4 },
  { name: '水灵瓜', seed: 16, min: 240, per: 4 },
  { name: '金沙南瓜', seed: 16, min: 240, per: 4 },
];

export type Ing = { name: string; fac: string; src: string; q: number };

export const ings: Ing[] = [
  { name: '金麦面粉', fac: '磨坊', src: '金麦', q: 3 },
  { name: '玉米粉', fac: '磨坊', src: '丰盈玉米', q: 3 },
  { name: '新月薯泥', fac: '磨坊', src: '新月薯', q: 3 },
  { name: '狼椒粉', fac: '磨坊', src: '狼椒', q: 3 },
  { name: '派派粉', fac: '磨坊', src: '派派', q: 3 },
  { name: '红茄酱', fac: '磨坊', src: '红茄', q: 3 },
  { name: '盐', fac: '磨坊', src: '尘石', q: 3 },
  { name: '白糖', fac: '呱呱小铺', src: '呱呱小铺', q: 0 },
  { name: '新鲜的蛋', fac: '呱呱小铺', src: '呱呱小铺', q: 0 },
  { name: '醇厚的奶', fac: '呱呱小铺', src: '呱呱小铺', q: 0 },
  { name: '蜜汁', fac: '呱呱小铺', src: '呱呱小铺', q: 0 },
  { name: '新鲜的兽肉', fac: '投食点', src: '投食点', q: 0 },
  { name: '新鲜的禽肉', fac: '投食点', src: '投食点', q: 0 },
  { name: '红果', fac: '林果园', src: '林果园', q: 0 },
  { name: '汁石', fac: '林果园', src: '林果园', q: 0 },
  { name: '苦阳果', fac: '林果园', src: '林果园', q: 0 },
  { name: '金露花', fac: '林果园', src: '林果园', q: 0 },
  { name: '飞燕花', fac: '林果园', src: '林果园', q: 0 },
  { name: '岚灵花', fac: '林果园', src: '林果园', q: 0 },
  { name: '尘石', fac: '矿场', src: '矿场', q: 0 },
];

export type FDish = {
  name: string;
  star: string;
  price: number;
  mats: { n: string; q: number; k: "i" | "c" }[];
};

export const fdish: FDish[] = [
  { name: '丰获恩典', star: '4星', price: 666, mats: [{ n: '红茄酱', q: 2, k: 'i' }, { n: '糖心包菜', q: 4, k: 'c' }, { n: '金麦面粉', q: 4, k: 'i' }, { n: '新鲜的禽肉', q: 2, k: 'i' }] },
  { name: '友爱团子', star: '2星', price: 21, mats: [{ n: '金麦', q: 4, k: 'c' }, { n: '醇厚的奶', q: 1, k: 'i' }] },
  { name: '圆滚滚南瓜包', star: '3星', price: 368, mats: [{ n: '金沙南瓜', q: 2, k: 'c' }, { n: '玉米粉', q: 4, k: 'i' }, { n: '醇厚的奶', q: 1, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '夏露露风味烤串', star: '3星', price: 298, mats: [{ n: '狼椒粉', q: 2, k: 'i' }, { n: '蜜汁', q: 1, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '大块头炭烤肉', star: '2星', price: 60, mats: [{ n: '新月薯', q: 2, k: 'c' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '奶香薯泥', star: '3星', price: 365, mats: [{ n: '新月薯泥', q: 4, k: 'i' }, { n: '醇厚的奶', q: 2, k: 'i' }] },
  { name: '幸运甜糕', star: '3星', price: 313, mats: [{ n: '玉米粉', q: 6, k: 'i' }, { n: '糖心包菜', q: 2, k: 'c' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '新月炖肉', star: '3星', price: 385, mats: [{ n: '新月薯泥', q: 4, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '暖洋洋炖菜', star: '5星', price: 2240, mats: [{ n: '玉米粉', q: 2, k: 'i' }, { n: '红茄酱', q: 4, k: 'i' }, { n: '狼椒粉', q: 2, k: 'i' }, { n: '糖心包菜', q: 2, k: 'c' }] },
  { name: '汁汁炖肉', star: '3星', price: 308, mats: [{ n: '狼椒粉', q: 2, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }, { n: '飞燕花', q: 1, k: 'i' }] },
  { name: '派派酥', star: '3星', price: 318, mats: [{ n: '派派', q: 6, k: 'c' }, { n: '金麦面粉', q: 6, k: 'i' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '清爽沙拉', star: '2星', price: 113, mats: [{ n: '糖心包菜', q: 6, k: 'c' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '滋滋盐焗肉', star: '3星', price: 128, mats: [{ n: '盐', q: 1, k: 'i' }, { n: '新鲜的兽肉', q: 10, k: 'i' }] },
  { name: '火辣辣辣红果', star: '3星', price: 338, mats: [{ n: '狼椒', q: 2, k: 'c' }, { n: '狼椒粉', q: 2, k: 'i' }, { n: '红果', q: 2, k: 'i' }, { n: '蜜汁', q: 1, k: 'i' }] },
  { name: '狼牙月薯', star: '3星', price: 350, mats: [{ n: '狼椒粉', q: 2, k: 'i' }, { n: '新月薯', q: 4, k: 'c' }] },
  { name: '珍珠薯泥', star: '4星', price: 975, mats: [{ n: '玉米粉', q: 6, k: 'i' }, { n: '新月薯泥', q: 6, k: 'i' }, { n: '醇厚的奶', q: 1, k: 'i' }] },
  { name: '禽肉卷饼', star: '2星', price: 48, mats: [{ n: '丰盈玉米', q: 4, k: 'c' }, { n: '新鲜的禽肉', q: 1, k: 'i' }] },
  { name: '秋日田园派', star: '3星', price: 298, mats: [{ n: '金沙南瓜', q: 2, k: 'c' }, { n: '金麦面粉', q: 6, k: 'i' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '红烩肉排', star: '3星', price: 385, mats: [{ n: '红茄酱', q: 2, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '红茄汁', star: '4星', price: 759, mats: [{ n: '红茄酱', q: 2, k: 'i' }, { n: '狼椒粉', q: 2, k: 'i' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '红茄蜜', star: '2星', price: 76, mats: [{ n: '红茄', q: 2, k: 'c' }, { n: '蜜汁', q: 1, k: 'i' }] },
  { name: '红萝排骨汤', star: '2星', price: 81, mats: [{ n: '脆心红萝', q: 4, k: 'c' }, { n: '醇厚的奶', q: 1, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '茄红肉丸', star: '4星', price: 609, mats: [{ n: '红茄酱', q: 2, k: 'i' }, { n: '糖心包菜', q: 4, k: 'c' }, { n: '盐', q: 2, k: 'i' }, { n: '新鲜的兽肉', q: 5, k: 'i' }] },
  { name: '蛋烧满味', star: '3星', price: 303, mats: [{ n: '金麦面粉', q: 2, k: 'i' }, { n: '红茄', q: 6, k: 'c' }, { n: '新鲜的蛋', q: 2, k: 'i' }, { n: '飞燕花', q: 1, k: 'i' }] },
  { name: '谷仓满溢', star: '3星', price: 300, mats: [{ n: '金麦', q: 4, k: 'c' }, { n: '丰盈玉米', q: 4, k: 'c' }, { n: '新月薯', q: 4, k: 'c' }, { n: '金沙南瓜', q: 2, k: 'c' }] },
  { name: '跑得快', star: '3星', price: 298, mats: [{ n: '狼椒粉', q: 2, k: 'i' }, { n: '新鲜的禽肉', q: 2, k: 'i' }, { n: '蜜汁', q: 1, k: 'i' }] },
  { name: '金麦腿扒千层', star: '5星', price: 2095, mats: [{ n: '派派粉', q: 4, k: 'i' }, { n: '金麦面粉', q: 6, k: 'i' }, { n: '新月薯泥', q: 4, k: 'i' }, { n: '新鲜的兽肉', q: 1, k: 'i' }] },
  { name: '隔夜金麦', star: '3星', price: 160, mats: [{ n: '金麦', q: 4, k: 'c' }, { n: '派派粉', q: 1, k: 'i' }, { n: '醇厚的奶', q: 2, k: 'i' }] },
  { name: '风拂麦田', star: '3星', price: 375, mats: [{ n: '糖心包菜', q: 4, k: 'c' }, { n: '玉米粉', q: 6, k: 'i' }, { n: '新鲜的兽肉', q: 2, k: 'i' }] },
  { name: '卷卷蛋饼', star: '3星', price: 140, mats: [{ n: '金麦面粉', q: 6, k: 'i' }, { n: '盐', q: 1, k: 'i' }, { n: '新鲜的蛋', q: 1, k: 'i' }] },
  { name: '双色派派糖', star: '2星', price: 352, mats: [{ n: '金沙南瓜', q: 2, k: 'c' }, { n: '水灵瓜', q: 2, k: 'c' }, { n: '派派', q: 2, k: 'c' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '惊奇爆谷', star: '2星', price: 55, mats: [{ n: '丰盈玉米', q: 6, k: 'c' }] },
  { name: '星临者素肉丸', star: '2星', price: 83, mats: [{ n: '新月薯', q: 1, k: 'c' }, { n: '红茄', q: 1, k: 'c' }, { n: '狼椒', q: 1, k: 'c' }] },
  { name: '浓郁茄汁烩面', star: '4星', price: 612, mats: [{ n: '红茄酱', q: 2, k: 'i' }, { n: '金麦面粉', q: 6, k: 'i' }, { n: '飞燕花', q: 1, k: 'i' }, { n: '醇厚的奶', q: 1, k: 'i' }] },
  { name: '玉米煎饼', star: '2星', price: 83, mats: [{ n: '金麦', q: 6, k: 'c' }, { n: '丰盈玉米', q: 6, k: 'c' }] },
  { name: '金麦面包', star: '3星', price: 135, mats: [{ n: '金麦面粉', q: 6, k: 'i' }] },
  { name: '飞燕舒芙蕾', star: '2星', price: 30, mats: [{ n: '飞燕花', q: 2, k: 'i' }, { n: '新鲜的蛋', q: 2, k: 'i' }, { n: '醇厚的奶', q: 1, k: 'i' }] },
  { name: '三花露', star: '3星', price: 120, mats: [{ n: '金露花', q: 3, k: 'i' }, { n: '岚灵花', q: 3, k: 'i' }, { n: '飞燕花', q: 3, k: 'i' }, { n: '蜜汁', q: 3, k: 'i' }] },
  { name: '南瓜杰克蛋糕', star: '4星', price: 357, mats: [{ n: '金麦面粉', q: 2, k: 'i' }, { n: '玉米粉', q: 2, k: 'i' }, { n: '金沙南瓜', q: 2, k: 'c' }, { n: '新鲜的蛋', q: 1, k: 'i' }] },
  { name: '小份波波饼', star: '2星', price: 18, mats: [{ n: '金麦', q: 4, k: 'c' }] },
  { name: '浮浮云朵糖', star: '2星', price: 150, mats: [{ n: '水灵瓜', q: 2, k: 'c' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '璐璐卡爱心药膳(改)', star: '2星', price: 14, mats: [{ n: '苦阳果', q: 3, k: 'i' }, { n: '汁石', q: 3, k: 'i' }] },
  { name: '璐璐卡营养餐', star: '2星', price: 46, mats: [{ n: '脆心红萝', q: 2, k: 'c' }, { n: '新鲜的兽肉', q: 1, k: 'i' }, { n: '红果', q: 3, k: 'i' }] },
  { name: '甘味酱菜', star: '2星', price: 85, mats: [{ n: '脆心红萝', q: 6, k: 'c' }, { n: '白糖', q: 1, k: 'i' }] },
  { name: '蜜汁新月薯', star: '2星', price: 76, mats: [{ n: '新月薯', q: 4, k: 'c' }, { n: '蜜汁', q: 1, k: 'i' }] },
  { name: '金红蜜语', star: '2星', price: 37, mats: [{ n: '红果', q: 10, k: 'i' }, { n: '金露花', q: 1, k: 'i' }, { n: '蜜汁', q: 1, k: 'i' }] },
];
