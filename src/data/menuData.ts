export type MenuCategory = 'ramen' | 'sides' | 'toppings';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  noodleType?: string;
  isSignatureHome?: boolean;
  customizable?: boolean;
}

export interface CounterSeat {
  seatNumber: number;
  status: 'occupied' | 'available' | 'reserved';
  zone: 'main' | 'corner';
}

export interface OrderMemoItem {
  key: string;
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  firmness?: string;
  richness?: string;
  note?: string;
}

export const BRAND_EMBLEM_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAJtp1UMwne0euSA5LFTJD74lhzpHhAP10yhAWyaocqhJCOQjh7gb44XNRa7AsLYwu2HHPJEYVeixvag2VpOO5T-gBiU7ib2m-CzlIlJ2jgz7vHmnalvr2A9UfecW6NWnhzo-Uf6RddHoALerTWzw5siYpdo3zh69p6gvBWroGKRsl8TTRe-TCZ_UYadMXrhHt-uROh8Clphh1dDiipiG-qusKkidvBNuZKWktikuWzkesW6D51TA';

export const STORE_INFO = {
  brandShort: '全席拉麵',
  brandFull: '十二席拉麵',
  tagline: '台中巷弄裡只有 12 個座位的深夜拉麵店',
  liveNotice: '今晚 21:00 準時開門，現場候位請至巷口登記。',
  hours: '週一至週六 21:00 - 02:00（每週日公休）',
  address: '台中市西區精誠路 12 巷 12 號',
  mapsUrl: 'https://maps.google.com/?q=台中市西區精誠路12巷12號',
  chefQuote:
    '「深夜 21:00，暖黃燈火亮起。在這個僅有 12 個座位的吧台前，我們用一碗傾注全心的拉麵，溫柔承接你一日的疲憊。」',
  chefAttribution: '— 十二席主廚',
  menuSubtitle: '每日限量慢熬湯頭，售完為止 · 內用低消一碗拉麵',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'ramen-tonkotsu',
    category: 'ramen',
    name: '琥珀特濃豚骨拉麵',
    price: 320,
    noodleType: '細直麵',
    description: '12小時慢熬濃醇豚骨，炙燒叉燒、特製溏心蛋。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBG2Vp57-HnX6RSKGDIpp0-o9tS-UmqgVCnD098-pEh2XxPFTW38D1Vfdm_eX-lUwpwOuVv11tc_RGMh6Ob_FZGE7fYNNMFMfZsrNiHIQLwkzebQ47OP8U-BtyS5zmu7kTqKpWoc6dDvIvjgIuc2GfQ8VdGdMEwwfXcgzfLBbC62rVzuoJtIO9VDRRcqrFlPViEvbiw6r9VBeH6IKImit7ui4hEmBdxg0s0TItdrK_GJXUv72Z-iOEd',
    isSignatureHome: true,
    customizable: true,
  },
  {
    id: 'ramen-black-garlic',
    category: 'ramen',
    name: '黑蒜香油極濃拉麵',
    price: 360,
    noodleType: '中太麵',
    description: '手作黑蒜油交織濃厚豚骨，香氣層次深邃。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDBDhybOG66ESbF9uRf_VqljtRLUapuAI2PnAF1PaHtMSulGQ_8fB783ms9q60ObPLIKGkFHheO9tZgZfFW6myUA9BpflYDhIkFW66KdHVzYme8ITyE79b_wRHPgOAWDGUZmV_oWGqNo77MQP4UbiQv6qJe4SZ4XEA4k1vRdinxkC5erpxwXUjqe5ztAP61F7UfOeY4sP0YBuJEk8N6G-Vy6R4GJ_K4Szlj_hP6UlIkE5_6XtxSZNvbJOQ4-T0',
    isSignatureHome: true,
    customizable: true,
  },
  {
    id: 'ramen-spicy-miso',
    category: 'ramen',
    name: '山椒辛味噌拉麵',
    price: 350,
    noodleType: '捲麵',
    description: '特選青花椒與赤味噌，溫潤辛香暖胃。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDBic57bA2KMh_UPwRAd-hBwI2tyXhOBxzIRVAWgpVhSIvIQ5GA6KWHMZzU70N9258qAnowJeyh0eP2BaPKPHgeVhkwlEHZ9XzVFXj6jc66-xHMYgPcmfpfJ3Pn0u2AF9csiWWd-lhbUwXxjpfdxp5H-LHzn4ui2ZZMWrfwdKZo8ILq-f4tztLgJHNRp0y9KlWZGzVWXSFLMCoHbak-PxofF0l1kL-eXsZ74Y298G4SgK2L3dpyt9fbXhQ',
    isSignatureHome: true,
    customizable: true,
  },
  {
    id: 'ramen-yuzu-shio',
    category: 'ramen',
    name: '柚香清雞鹽味拉麵',
    price: 310,
    noodleType: '細直麵',
    description: '黃金雞清湯佐高知柚子皮，清爽解膩的深夜首選。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAaUBkc27agIkcSafZPDHNsy4b8YjUKUIN-W-sfHBTHlx-Zyo9RXqRbjEQ6nkr7V9_TnUEc6FrHk04OcnB_mn8k5OLSfa921iZb5ObUbbEIczc2yPkQifTFFZ7UQQEktY_V-Ua25tVxbWXOSslN0aRyCsOF6t_mYTAlwEGp5QGRQo_aF0yP0DkCz9ICqcGQUAbBFQeGJkflk3JmxD7bxxOwnYTjUtk3oku_Xm1iFaSuMyQrif89dWB6q6A',
    isSignatureHome: false,
    customizable: true,
  },
  {
    id: 'side-chashu-don',
    category: 'sides',
    name: '炙燒角切叉燒飯',
    price: 110,
    description: '炭香炙燒五花叉燒鋪滿越光米，拌入特製醬汁與蛋黃。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDHX2CuBH4nkM6nUHrq4LHW8VMdT8PBViCxBjqLH8ncFbqFqW0GGplChP0H6dEWu1U9fvIB2ldHdGM6gXtVTdMSJOrPhNRl5op0Aoj1ZqZkhTJ0k0HZrOqXLuydfLMO7pa4q1MMfBQPng8F_m4oZsaF-_ki2VoHlmR3cCnCVvp-j0R0BN59r9JYvh1XXI5bc5t6uJAneYvAOQM0KDt_Pqkzom-3vgkMIz0UVIQHN3SXUveVyzGxtrW6rAw',
    customizable: false,
  },
  {
    id: 'topping-ajitsuke-tamago',
    category: 'toppings',
    name: '特製溏心蛋',
    price: 40,
    description: '昆布柴魚醬油浸漬 48 小時',
    customizable: false,
  },
  {
    id: 'topping-chashu',
    category: 'toppings',
    name: '炙燒厚切叉燒（2片）',
    price: 90,
    description: '台灣黑毛豬五花 · 備長炭直火炙燒',
    customizable: false,
  },
  {
    id: 'drink-uji-sencha',
    category: 'toppings',
    name: '日本京都宇治煎茶',
    price: 70,
    description: '冷泡 / 熱飲 · 清香回甘',
    customizable: false,
  },
  {
    id: 'drink-orion-beer',
    category: 'toppings',
    name: '沖繩 Orion 生啤酒',
    price: 150,
    description: '冰鎮生啤 330ml',
    customizable: false,
  },
];

export const NOODLE_FIRMNESS_OPTIONS = ['極硬', '偏硬', '標準', '偏軟'] as const;
export const BROTH_RICHNESS_OPTIONS = ['濃厚', '標準', '清爽'] as const;

export const INITIAL_COUNTER_SEATS: CounterSeat[] = [
  { seatNumber: 1, status: 'occupied', zone: 'main' },
  { seatNumber: 2, status: 'occupied', zone: 'main' },
  { seatNumber: 3, status: 'occupied', zone: 'main' },
  { seatNumber: 4, status: 'occupied', zone: 'main' },
  { seatNumber: 5, status: 'occupied', zone: 'main' },
  { seatNumber: 6, status: 'occupied', zone: 'main' },
  { seatNumber: 7, status: 'occupied', zone: 'main' },
  { seatNumber: 8, status: 'occupied', zone: 'main' },
  { seatNumber: 9, status: 'occupied', zone: 'corner' },
  { seatNumber: 10, status: 'occupied', zone: 'corner' },
  { seatNumber: 11, status: 'available', zone: 'corner' },
  { seatNumber: 12, status: 'occupied', zone: 'corner' },
];
