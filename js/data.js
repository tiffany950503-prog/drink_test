// 菜單資料：全站共用這一份。改價格、加品項只要改這裡。
// 依最新版菜單整理。單一杯型：熱 600cc／冰 660cc。
// 品項欄位：[名稱, 英文, 價格, 標記]
//   標記：熱 = 可做熱飲，推 = 店長推薦，
//         固糖冰 = 固定糖量與冰量，固微冰 = 固定微冰，正半 = 甜度只能正常或半糖，
//         無咖 = 無咖啡因，微咖 = 含微量咖啡因可客製無咖啡因
(function () {
  const categories = [
    {
      name: "原味茶", en: "PURE TEA", items: [
        ["輕香烏龍綠", "Refreshing Oolong Tea", 45, "熱 推"],
        ["糯米香茶", "Glutinous Rice Green Tea", 45, "熱 推"],
        ["島韻紅茶", "House Special Black Tea", 40, "熱"],
        ["炭焙烏龍", "Roasted Oolong Tea", 40, "熱"],
        ["油切蕎麥茶", "Buckwheat Tea (Sugar Free)", 40, "熱 推 微咖"],
        ["手採高山青", "High Mountain Tea", 40, "熱"],
      ],
    },
    {
      name: "風味茶", en: "FLAVORED TEA", items: [
        ["牡丹高山青", "Peony High Mountain Tea", 60, "推"],
        ["牡丹蕎麥茶", "Peony Buckwheat Tea", 60, "熱 推 無咖 正半"],
        ["粉粿牡丹檸檬", "Peony Lemon Drink with Starch Jelly", 70, "推 正半"],
        ["酸梅湯烏龍綠", "Old-Fashion Taiwanese Sour Plum Tea", 65, "推 固糖冰"],
        ["輕檸烏龍綠", "Light Lemon Oolong Green Tea", 65, "推"],
        ["糯香檸檬茶", "Glutinous Rice Lemon Green Tea", 65, "熱 推"],
        ["粉粿桂花檸檬", "Osmanthus Lemon Drink with Starch Jelly", 70, "推 正半"],
        ["粉粿黑糖檸檬", "Brown Sugar Lemon Drink with Starch Jelly", 70, ""],
        ["荔枝烏龍", "Lychee Oolong Tea", 60, "推"],
        ["荔枝蘆薈", "Lychee Slush with Aloe", 65, "固糖冰"],
        ["檸檬紅茶", "Lemon Black Tea", 60, "熱"],
        ["檸檬高山青", "Lemon Mountain Tea (Fresh)", 60, "熱 推"],
        ["桂花蕎麥茶", "Buckwheat Tea with Osmanthus", 60, "熱 無咖 正半"],
      ],
    },
    {
      name: "香醇奶茶", en: "MILK TEA", items: [
        ["烏龍綠奶茶", "Oolong Green Milk Tea", 60, "熱 推"],
        ["糯香奶茶", "Glutinous Rice Green Milk Tea", 60, "熱"],
        ["粉粿黑糖奶茶", "Brown Sugar Milk Tea with Starch Jelly", 70, "推 正半"],
        ["黃金蕎麥奶茶", "Golden Buckwheat Milk Tea", 55, "熱 無咖"],
        ["逮丸奶茶", "Tâi-oân Milk Tea", 75, "熱 推"],
        ["極黑芝麻奶茶", "Black Sesame Milk Tea", 70, "熱"],
        ["島韻紅奶茶", "House Special Black Milk Tea", 55, "熱"],
        ["烏龍奶茶", "Oolong Milk Tea", 55, "熱 推"],
        ["高山青奶茶", "Mountain Milk Tea", 55, "熱"],
        ["嫩仙草奶茶", "Honey Grass Jelly Milk Tea", 65, "推"],
      ],
    },
    {
      name: "牧場鮮乳", en: "FRESH MILK", items: [
        ["烏龍綠鮮奶茶", "Refreshing Oolong Tea Latte", 80, "熱 推"],
        ["糯香鮮奶茶", "Glutinous Rice Green Tea Latte", 80, "熱 推"],
        ["蕎麥鮮奶茶", "Buckwheat Tea Latte", 75, "熱 推 無咖"],
        ["烏龍鮮奶茶", "Roasted Oolong Tea Latte", 75, "熱"],
        ["島韻紅鮮奶茶", "House Special Black Tea Latte", 75, "熱"],
        ["極黑芝麻鮮奶茶", "Black Sesame Latte", 85, "熱"],
        ["粉粿黑糖鮮奶茶", "Brown Sugar Red Latte with Starch Jelly", 85, "推 正半"],
        ["高山青鮮奶茶", "Mountain Tea Latte", 75, "熱"],
      ],
    },
    {
      name: "奶蓋茶", en: "MILK FOAM", items: [
        ["奶蓋烏龍綠", "Oolong Green Tea with Milk Foam", 75, "推"],
        ["奶蓋糯香茶", "Glutinous Rice Green Tea with Milk Foam", 75, "推"],
        ["奶蓋島韻紅", "House Special Black Tea with Milk Foam", 70, ""],
        ["奶蓋烏龍茶", "Roast Oolong Tea with Milk Foam", 70, ""],
        ["奶蓋蕎麥茶", "Buckwheat Tea with Milk Foam", 70, "推 微咖"],
        ["奶蓋高山青", "Mountain Tea with Milk Foam", 70, "推"],
      ],
    },
    {
      name: "冬瓜茶", en: "WINTER MELON", items: [
        ["冬瓜紅茶", "Winter Melon Black Tea", 50, ""],
        ["冬瓜青茶", "Winter Melon High Mountain Tea", 50, ""],
        ["冬瓜檸檬", "Winter Melon Lemon Juice", 55, "無咖"],
        ["冬瓜仙草蜜", "White Gourd Drink with Honey Grass Jelly", 55, "固微冰"],
        ["冬瓜蕎麥茶", "Winter Melon Buckwheat Tea", 50, "無咖"],
        ["冬瓜烏龍茶", "Winter Melon Roast Oolong", 50, ""],
      ],
    },
  ];

  // 飲料顏色：依名稱關鍵字判斷（由上往下比對，先中先贏）
  const palette = [
    ["芝麻", "#6d625a", "#463c36"],
    ["鮮奶", "#ecdcc2", "#c9a77e"],
    ["蕎麥奶", "#d8b07a", "#a97a45"],
    ["奶茶", "#c9976a", "#9b6a42"],
    ["冬瓜檸檬", "#d39a4a", "#a8682a"],
    ["冬瓜", "#a8683a", "#74401c"],
    ["仙草奶", "#a98468", "#6b4f3c"],
    ["酸梅", "#8a3a2a", "#5e2219"],
    ["牡丹", "#efc9b4", "#cf9a7e"],
    ["荔枝蘆薈", "#f2e6cc", "#d6be8e"],
    ["荔枝", "#e6bd7c", "#b07a3c"],
    ["柚", "#f0c25a", "#c9922e"],
    ["檸檬", "#ecd060", "#c2952e"],
    ["紅", "#b5652e", "#7a3a14"],
    ["烏龍綠", "#dcc46a", "#b39a3c"],
    ["烏龍", "#d5a35a", "#a06a2c"],
    ["糯", "#e3cf86", "#bfa45a"],
    ["蕎麥", "#c98a45", "#8f5523"],
    ["青", "#e2cf72", "#b9a040"],
  ];
  const colorOf = (n) => (palette.find(([k]) => n.includes(k)) || ["", "#d5a35a", "#a06a2c"]);

  // 品項本身就含的配料（畫在杯子裡）
  const builtIn = (n) => [
    n.includes("粉粿") && "fenkuei",
    n.includes("逮丸") && "caoguo",
    n.includes("仙草") && "xiancao",
    n.includes("蘆薈") && "aloe",
  ].filter(Boolean);

  const drinks = [];
  categories.forEach((c) => {
    c.items = c.items.map(([name, en, price, flags]) => {
      const f = flags.split(" ");
      const [, color, dark] = colorOf(name);
      const d = {
        id: name, name, en, price, cat: c.name, color, dark,
        hot: f.includes("熱"),
        rec: f.includes("推"),
        fixedSugarIce: f.includes("固糖冰"),
        fixedIce: f.includes("固微冰"),
        sugarLimit: f.includes("正半"),
        caffeine: f.includes("無咖") ? "無咖啡因" : f.includes("微咖") ? "含微量咖啡因・可客製無咖啡因" : "",
        tip: f.includes("正半") ? "甜度限正常或半糖" : "",
        foam: name.startsWith("奶蓋") ? "milk" : "",
        toppings: builtIn(name),
      };
      drinks.push(d);
      return d;
    });
  });

  // 圓桌上的 8 杯（都是店長推薦）
  const signature = [
    {
      name: "逮丸奶茶", split: 2, tag: "台灣",
      desc: "「逮丸」就是台語的「台灣」（Tâi-oân）。奶茶裡放進全台首創的草仔粿，一口茶、一口粿。",
      inside: ["奶茶", "草仔粿", "可做熱飲"],
    },
    {
      name: "粉粿牡丹檸檬", split: 2, tag: "新品",
      desc: "牡丹花香配上檸檬的酸，杯底是 Q 彈粉粿。甜度可選正常或半糖。",
      inside: ["牡丹", "檸檬", "粉粿"],
    },
    {
      name: "牡丹高山青", split: 2, tag: "花香",
      desc: "高山青茶的清爽，加上牡丹花的香氣，是菜單上新登場的花香茶。",
      inside: ["高山青茶", "牡丹", "冰飲"],
    },
    {
      name: "酸梅湯烏龍綠", split: 3, tag: "古早",
      desc: "古早味酸梅湯遇上烏龍綠茶，酸甜解渴。固定糖量與冰量，照店家的比例來。",
      inside: ["酸梅湯", "烏龍綠茶", "固定糖冰"],
    },
    {
      name: "粉粿黑糖奶茶", split: 2, tag: "人氣",
      desc: "大塊黑糖粉粿泡在奶茶裡，越喝越有黑糖香。甜度可選正常或半糖。",
      inside: ["奶茶", "黑糖粉粿", "正常或半糖"],
    },
    {
      name: "奶蓋烏龍綠", split: 2, tag: "奶蓋",
      desc: "輕香烏龍綠茶，蓋上一層綿密奶蓋，先喝奶蓋再喝茶，兩種口感。",
      inside: ["烏龍綠茶", "奶蓋", "冰飲"],
    },
    {
      name: "烏龍綠鮮奶茶", split: 3, tag: "鮮奶",
      desc: "烏龍綠茶加上 100% 台灣牧場鮮乳，無添加；鮮奶系列也能免費換成燕麥奶。",
      inside: ["烏龍綠茶", "台灣牧場鮮乳", "可換燕麥奶"],
    },
    {
      name: "嫩仙草奶茶", split: 3, tag: "仙草",
      desc: "奶茶裡放進滑嫩仙草，像夏天巷口的仙草冰變成一杯喝的。嫩仙草有添加蜂蜜。",
      inside: ["奶茶", "嫩仙草", "含蜂蜜"],
    },
  ].map((s) => ({ ...drinks.find((d) => d.name === s.name), ...s }));

  window.MENU = {
    categories,
    drinks,
    signature,

    toppings: {
      caoguo: { name: "草仔粿", price: 15, note: "艾草香的綠色小丸，軟 Q 帶勁・純素" },
      fenkuei: { name: "招牌粉粿", price: 15, note: "黑糖香、透亮 Q 彈・純素・含微量咖啡因" },
      pearl: { name: "琥珀粉圓", price: 10, note: "琥珀色小粉圓，嚼感剛好・純素" },
      double: { name: "雙粉", price: 15, note: "粉粿＋粉圓一次加・純素・含微量咖啡因" },
      aloe: { name: "蘆薈", price: 15, note: "透明清爽的蘆薈丁・純素" },
      xiancao: { name: "嫩仙草", price: 10, note: "滑嫩仙草凍・有添加蜂蜜" },
    },

    sugar: ["正常甜", "七分甜", "五分甜", "三分甜", "一分甜", "無糖"],
    ice: ["正常冰", "少冰", "微冰", "去冰(小碎冰)", "完全去冰", "熱"],

    notes: [
      "單一杯型：熱 600cc／冰 660cc",
      "鮮奶茶使用 100% 台灣牧場鮮乳無添加；鮮奶系列可免費換成燕麥奶（純素）",
      "粉圓、粉粿、草仔粿、蘆薈皆純素；嫩仙草有添加蜂蜜",
      "來店、外送皆享買 10 送 1（不得與其他優惠併用）",
      "無咖啡因飲品請諮詢店員",
    ],

    // 撕日曆：今日宜 / 忌
    yi: ["揪同事團購", "騎樓下躲雨", "巷口散步", "打電話給阿嬤", "早點下班", "曬棉被", "去菜市場", "吃完飯來一杯"],
    ji: ["熬夜", "生悶氣", "空腹喝冰", "已讀不回", "加班到太晚", "跟自己過不去"],
  };
})();
