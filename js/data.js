// 菜單資料：全站共用這一份。改價格、加品項只要改這裡。
// 價格整理自 2026 年網路公開資料（大杯），實際以門市公告為準。
window.MENU = {
  // 配料（顯示在杯中的樣子）
  toppings: {
    fenkuei: { name: "招牌粉粿", price: 15, note: "黑糖香、透亮 Q 彈的方塊" },
    caoguo: { name: "草仔粿", price: 15, note: "艾草香的綠色小丸，軟 Q 帶勁" },
    pearl: { name: "琥珀粉圓", price: 10, note: "琥珀色小粉圓，嚼感剛好" },
  },

  // 圓桌上的 8 杯招牌
  signature: [
    {
      id: "daiwan", name: "逮丸奶茶", split: 2, cat: "草仔粿系列", price: 75,
      desc: "整顆草仔粿沉在香濃奶茶裡，一口茶、一口粿，是最有台灣味的組合。",
      color: "#c9976a", dark: "#9b6a42", toppings: ["caoguo"], tag: "招牌",
      inside: ["奶茶", "草仔粿", "艾草香"],
    },
    {
      id: "fk-bs-milk", name: "粉粿黑糖奶茶", split: 2, cat: "粉粿系列", price: 70,
      desc: "大塊黑糖粉粿泡在奶茶裡，越喝越有黑糖香，粉粿 Q 到會彈。",
      color: "#b98058", dark: "#7f4b2a", toppings: ["fenkuei"], tag: "人氣",
      inside: ["奶茶", "黑糖粉粿", "黑糖香"],
    },
    {
      id: "fk-bs-lemon", name: "粉粿黑糖檸檬", split: 2, cat: "粉粿系列", price: 70,
      desc: "現擠檸檬的酸配上黑糖粉粿的甜，夏天在騎樓下最想喝的那一杯。",
      color: "#e9c650", dark: "#b8862a", toppings: ["fenkuei"], tag: "消暑",
      inside: ["檸檬", "黑糖粉粿", "冰塊"],
    },
    {
      id: "fk-osm-lemon", name: "粉粿桂花檸檬", split: 2, cat: "粉粿系列", price: 70,
      desc: "桂花香輕輕浮在檸檬上，粉粿在杯底，清爽又帶一點花香。",
      color: "#f0d374", dark: "#c99b2e", toppings: ["fenkuei"], tag: "花香",
      inside: ["檸檬", "桂花", "粉粿"],
    },
    {
      id: "lychee-oolong", name: "荔枝烏龍", split: 2, cat: "滋味茶", price: 55,
      desc: "烏龍茶的焙香加上荔枝果香，熟客口耳相傳的隱藏版。",
      color: "#e6bd7c", dark: "#b07a3c", toppings: [], tag: "隱藏版",
      inside: ["烏龍茶", "荔枝", "冰塊"],
    },
    {
      id: "buckwheat-milk", name: "黃金蕎麥奶茶", split: 2, cat: "香醇奶茶", price: 55,
      desc: "蕎麥茶的穀物香和牛奶很合，順口不膩，一喝就停不下來。",
      color: "#d8b07a", dark: "#a97a45", toppings: [], tag: "穀香",
      inside: ["蕎麥茶", "奶", "穀物香"],
    },
    {
      id: "buckwheat-fk", name: "油切蕎麥茶＋粉粿", split: 4, cat: "滋味茶", price: 55,
      desc: "清爽的蕎麥茶加一份粉粿，很多人的日常固定點法。",
      color: "#c98a45", dark: "#8f5523", toppings: ["fenkuei"], tag: "日常",
      inside: ["蕎麥茶", "粉粿", "無咖啡因"],
    },
    {
      id: "fk-bs-fresh", name: "粉粿黑糖鮮奶", split: 2, cat: "自然鮮奶", price: 85,
      desc: "鮮奶加黑糖粉粿，像小時候巷口的黑糖剉冰變成一杯喝的。",
      color: "#e8cfae", dark: "#a8774e", toppings: ["fenkuei"], tag: "鮮奶",
      inside: ["鮮奶", "黑糖粉粿", "黑糖漿"],
    },
  ],

  // 完整菜單（價目板）
  categories: [
    {
      name: "粉粿系列", en: "FEN-KUEI",
      items: [
        ["粉粿黑糖奶茶", 70], ["粉粿黑糖檸檬", 70], ["粉粿桂花檸檬", 70],
        ["粉粿黑糖鮮奶", 85], ["油切蕎麥茶＋粉粿", 55],
      ],
    },
    {
      name: "草仔粿系列", en: "CAO-A-KUE",
      items: [["逮丸奶茶", 75]],
    },
    {
      name: "滋味茶", en: "TEA",
      items: [["荔枝烏龍", 55], ["油切蕎麥茶", 40]],
    },
    {
      name: "香醇奶茶", en: "MILK TEA",
      items: [["黃金蕎麥奶茶", 55]],
    },
    {
      name: "加料", en: "TOPPINGS",
      items: [["招牌粉粿", 15], ["草仔粿", 15], ["琥珀粉圓", 10]],
    },
  ],

  sugar: ["正常糖", "少糖", "半糖", "微糖", "無糖"],
  ice: ["正常冰", "少冰", "微冰", "去冰", "溫"],

  // 撕日曆：今日宜 / 忌
  yi: ["揪同事團購", "騎樓下躲雨", "巷口散步", "打電話給阿嬤", "早點下班", "曬棉被", "去菜市場", "吃完飯來一杯"],
  ji: ["熬夜", "生悶氣", "空腹喝冰", "已讀不回", "加班到太晚", "跟自己過不去"],
};
