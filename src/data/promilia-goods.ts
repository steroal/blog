// 数据来源：星原档案室 promilia.wiki（国服公测基线 1.0.0.30 / 资源 3217420）
// 由本地抓取的 interface 数据整理，修改配方请同步更正此文件。

export type SubMat = {
  facility: string;
  children: { name: string; qty: number }[];
  source: string;
  note?: string;
};

export type Goods = {
  id: string;
  name: string;
  star: string;
  price: number;
  time: number;
  materials: { name: string; qty: number }[];
  sub: Record<string, SubMat>;
};

export const goods: Goods[] = [
  {
    id: '1200005',
    name: '旋转小马音乐盒',
    star: '5星',
    price: 1015,
    time: 80,
    materials: [
      { name: '硬木板', qty: 5 },
      { name: '空铁锭', qty: 5 },
    ],
    sub: {
      '硬木板': {
        facility: '锯木台',
        children: [{ name: '硬木', qty: 3 }],
        source: '',
        note: '硬木 = 软木 × 6',
      },
      '空铁锭': {
        facility: '熔炉',
        children: [{ name: '空铁矿', qty: 3 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200021',
    name: '彩窗装饰',
    star: '5星',
    price: 1015,
    time: 80,
    materials: [
      { name: '坚岩砖', qty: 5 },
      { name: '空铁锭', qty: 5 },
    ],
    sub: {
      '坚岩砖': {
        facility: '砖窑',
        children: [{ name: '坚岩', qty: 3 }],
        source: '',
        note: '坚岩 = 尘石 × 6',
      },
      '空铁锭': {
        facility: '熔炉',
        children: [{ name: '空铁矿', qty: 3 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200017',
    name: '浮音风铃',
    star: '2星',
    price: 116,
    time: 10,
    materials: [
      { name: '风铜锭', qty: 3 },
    ],
    sub: {
      '风铜锭': {
        facility: '熔炉',
        children: [{ name: '风铜矿', qty: 3 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200025',
    name: '轻羽冠',
    star: '3星',
    price: 208,
    time: 20,
    materials: [
      { name: '青铜锭', qty: 4 },
    ],
    sub: {
      '青铜锭': {
        facility: '熔炉',
        children: [{ name: '闪锡矿', qty: 2 }, { name: '风铜矿', qty: 1 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200015',
    name: '森镜木鼓',
    star: '3星',
    price: 200,
    time: 20,
    materials: [
      { name: '软木板', qty: 5 },
      { name: '粗糙皮革', qty: 5 },
    ],
    sub: {
      '软木板': {
        facility: '锯木台',
        children: [{ name: '软木', qty: 3 }],
        source: '',
        note: '',
      },
      '粗糙皮革': {
        facility: '制革台',
        children: [{ name: '破损的兽皮', qty: 3 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200019',
    name: '公正之仪摆件',
    star: '4星',
    price: 400,
    time: 40,
    materials: [
      { name: '镜铁锭', qty: 5 },
    ],
    sub: {
      '镜铁锭': {
        facility: '熔炉',
        children: [{ name: '镜铁矿', qty: 3 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200022',
    name: '雕花首饰盒',
    star: '3星',
    price: 200,
    time: 20,
    materials: [
      { name: '尘石砖', qty: 5 },
      { name: '软木板', qty: 5 },
    ],
    sub: {
      '尘石砖': {
        facility: '砖窑',
        children: [{ name: '尘石', qty: 3 }],
        source: '',
        note: '',
      },
      '软木板': {
        facility: '锯木台',
        children: [{ name: '软木', qty: 3 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200001',
    name: '苗鸡木雕',
    star: '2星',
    price: 88,
    time: 10,
    materials: [
      { name: '软木板', qty: 5 },
    ],
    sub: {
      '软木板': {
        facility: '锯木台',
        children: [{ name: '软木', qty: 3 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200002',
    name: '迷你狼神石俑',
    star: '2星',
    price: 88,
    time: 10,
    materials: [
      { name: '尘石砖', qty: 5 },
    ],
    sub: {
      '尘石砖': {
        facility: '砖窑',
        children: [{ name: '尘石', qty: 3 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200008',
    name: '铁艺花园雕塑',
    star: '5星',
    price: 630,
    time: 80,
    materials: [
      { name: '空铁锭', qty: 5 },
    ],
    sub: {
      '空铁锭': {
        facility: '熔炉',
        children: [{ name: '空铁矿', qty: 3 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200032',
    name: '锋喙契印',
    star: '4星',
    price: 280,
    time: 40,
    materials: [
      { name: '锋锐利喙', qty: 5 },
      { name: '镜铁锭', qty: 1 },
    ],
    sub: {
      '锋锐利喙': {
        facility: '',
        children: [],
        source: '羽形族奇波掉落 80~120/只·天',
        note: '',
      },
      '镜铁锭': {
        facility: '熔炉',
        children: [{ name: '镜铁矿', qty: 3 }, { name: '木炭', qty: 1 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200016',
    name: '古力炉',
    star: '4星',
    price: 275,
    time: 40,
    materials: [
      { name: '坚岩砖', qty: 5 },
    ],
    sub: {
      '坚岩砖': {
        facility: '砖窑',
        children: [{ name: '坚岩', qty: 3 }],
        source: '',
        note: '坚岩 = 尘石 × 6',
      },
    },
  },
  {
    id: '1200020',
    name: '木关节岩蹄玩具',
    star: '4星',
    price: 275,
    time: 40,
    materials: [
      { name: '硬木板', qty: 5 },
    ],
    sub: {
      '硬木板': {
        facility: '锯木台',
        children: [{ name: '硬木', qty: 3 }],
        source: '',
        note: '硬木 = 软木 × 6',
      },
    },
  },
  {
    id: '1200028',
    name: '新芽塔香',
    star: '4星',
    price: 260,
    time: 40,
    materials: [
      { name: '本质之砂', qty: 5 },
      { name: '软木', qty: 1 },
      { name: '坚岩砖', qty: 1 },
    ],
    sub: {
      '本质之砂': {
        facility: '',
        children: [],
        source: '元素族奇波掉落 80~120/只·天',
        note: '',
      },
      '软木': {
        facility: '',
        children: [],
        source: '家园-林果园采集；城镇商店-新芽山谷 35/天',
        note: '',
      },
      '坚岩砖': {
        facility: '砖窑',
        children: [{ name: '坚岩', qty: 3 }],
        source: '',
        note: '坚岩 = 尘石 × 6',
      },
    },
  },
  {
    id: '1200003',
    name: '皮制加多利摆件',
    star: '2星',
    price: 53,
    time: 10,
    materials: [
      { name: '粗糙皮革', qty: 3 },
    ],
    sub: {
      '粗糙皮革': {
        facility: '制革台',
        children: [{ name: '破损的兽皮', qty: 3 }],
        source: '',
        note: '',
      },
    },
  },
  {
    id: '1200026',
    name: '凝辉吊坠',
    star: '4星',
    price: 210,
    time: 40,
    materials: [
      { name: '凝形晶核', qty: 5 },
      { name: '风铜矿', qty: 1 },
    ],
    sub: {
      '凝形晶核': {
        facility: '',
        children: [],
        source: '精怪族奇波掉落 80~120/只·天',
        note: '',
      },
      '风铜矿': {
        facility: '',
        children: [],
        source: '家园-风铜矿场；城镇商店-新芽山谷 55/天',
        note: '',
      },
    },
  },
  {
    id: '1200031',
    name: '灵角摆饰',
    star: '4星',
    price: 200,
    time: 40,
    materials: [
      { name: '兽灵之角', qty: 5 },
    ],
    sub: {
      '兽灵之角': {
        facility: '',
        children: [],
        source: '兽形族奇波掉落 80~120/只·天',
        note: '',
      },
    },
  },
  {
    id: '1200007',
    name: '拼色皮革风景画',
    star: '4星',
    price: 165,
    time: 40,
    materials: [
      { name: '精鞣皮革', qty: 3 },
    ],
    sub: {
      '精鞣皮革': {
        facility: '制革台',
        children: [{ name: '完整的兽皮', qty: 3 }],
        source: '',
        note: '完整兽皮 = 破损兽皮 × 5 + 星质原液 × 1',
      },
    },
  },
  {
    id: '1200027',
    name: '密文环饰',
    star: '2星',
    price: 41,
    time: 10,
    materials: [
      { name: '密文轮盘', qty: 5 },
      { name: '软木', qty: 1 },
    ],
    sub: {
      '密文轮盘': {
        facility: '',
        children: [],
        source: '精怪族奇波掉落 80~120/只·天',
        note: '',
      },
      '软木': {
        facility: '',
        children: [],
        source: '家园-林果园采集；城镇商店-新芽山谷 35/天',
        note: '',
      },
    },
  },
  {
    id: '1200029',
    name: '凝质晶球',
    star: '2星',
    price: 38,
    time: 10,
    materials: [
      { name: '元素凝质', qty: 5 },
    ],
    sub: {
      '元素凝质': {
        facility: '',
        children: [],
        source: '元素族奇波掉落 80~120/只·天',
        note: '',
      },
    },
  },
  {
    id: '1200030',
    name: '软绒围巾',
    star: '2星',
    price: 38,
    time: 10,
    materials: [
      { name: '细密软绒', qty: 5 },
    ],
    sub: {
      '细密软绒': {
        facility: '',
        children: [],
        source: '兽形族奇波掉落 80~120/只·天',
        note: '',
      },
    },
  },
  {
    id: '1200033',
    name: '斑斓羽冠',
    star: '2星',
    price: 38,
    time: 10,
    materials: [
      { name: '斑斓飞羽', qty: 5 },
    ],
    sub: {
      '斑斓飞羽': {
        facility: '',
        children: [],
        source: '羽形族奇波掉落 80~120/只·天',
        note: '',
      },
    },
  },
];
