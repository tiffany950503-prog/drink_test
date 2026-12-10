// 菜單資料：全站共用這一份。改價格、加品項只要改這裡。
// 依 2025「台灣情味」版菜單整理。單一杯型：熱 600cc／冰 660cc。
// 品項欄位：[名稱, 英文, 價格, 標記]
//   標記：熱 = 可做熱飲，推 = 店長推薦，
//         固糖冰 = 固定冰糖量，固微冰 = 固定微冰，
//         無咖 = 無咖啡因，微咖 = 含微量咖啡因可客製無咖啡因，一分 = 推薦一分糖，半糖 = 推薦半糖
(function () {
  const categories = [
    {
      name: "原味茶", en: "PURE TEA", items: [
        ["輕香烏龍綠", "Refreshing Oolong Tea", 40, "熱 推"],
        ["糯米香茶", "Glutinous Rice Green Tea", 40, "熱 推"],
        ["島韻紅茶", "House Special Black Tea", 40, "熱"],
        ["炭焙烏龍", "Roasted Oolong Tea", 35, "熱"],
        ["油切蕎麥茶", "Buckwheat Tea (Sugar Free)", 35, "熱 推 微咖"],
        ["手採高山青", "High Mountain Tea", 35, "熱"],
      ],
    },
    {
      name: "滋味茶", en: "FLAVORED TEA", items: [
        ["糯香檸檬茶", "Glutinous Rice Lemon Green Tea", 60, "熱 推"],
        ["粉粿桂花檸檬", "Osmanthus Lemon Juice with House Special Jelly", 65, "推"],
        ["粉粿黑糖檸檬", "Lemon Juice with House Special Jelly", 65, "固糖冰"],
        ["荔枝烏龍", "Lychee Oolong Tea", 55, "推"],
        ["檸檬高山青", "Lemon Mountain Tea (Fresh)", 60, "熱"],
        ["黃金柚烏龍", "Citron Oolong Tea", 65, "熱 固微冰"],
      ],
    },
    {
      name: "風味茶", en: "FRUIT TEA", items: [
        ["梅果紅茶", "Plum Black Tea", 60, "熱"],
        ["荔枝蘆薈", "Lychee Slush with Aloe", 60, "固糖冰"],
        ["鮮葡萄柚青茶", "Grape Fruit Mountain Tea (Fresh)", 65, ""],
        ["養樂多青茶", "Yakult Mountain Tea", 55, "半糖"],
        ["桂花蕎麥茶", "Osmanthus Buckwheat Tea", 55, "熱 無咖"],
      ],
    },
    {
      name: "冬瓜茶", en: "WINTER MELON", items: [
        ["冬瓜紅茶", "Winter Melon Black Tea", 45, ""],
        ["冬瓜青茶", "Winter Melon High Mountain Tea", 45, ""],
        ["冬瓜檸檬", "Winter Melon Lemon Juice", 50, ""],
        ["冬瓜仙草蜜", "Winter Melon with Herbal Jelly", 50, "固微冰"],
      ],
    },
    {
      name: "香醇奶茶", en: "MILK TEA", items: [
        ["糯香奶茶", "Glutinous Rice Green Milk Tea", 55, "熱"],
        ["粉粿黑糖奶茶", "Milk Tea with House Special Jelly", 65, "推 固糖冰"],
        ["黃金蕎麥奶茶", "Buckwheat Milk Tea", 50, "熱 無咖"],
        ["逮丸奶茶", "Tâi-oân Milk Tea", 70, "熱 推"],
        ["極黑芝麻奶茶", "Black Sesame Milk Tea", 65, "熱"],
        ["島韻紅奶茶", "House Special Milk Tea", 55, "熱"],
      ],
    },
    {
      name: "奶蓋茶", en: "MILK FOAM", items: [
        ["高讚塔烏龍綠", "Refreshing Oolong Tea with Milk Foam", 70, "推 一分"],
        ["奶蓋糯香茶", "Glutinous Rice Green Tea with Milk Foam", 70, "推"],
        ["奶蓋島韻紅", "House Special Black Tea with Milk Foam", 70, ""],
        ["奶蓋烏龍茶", "Roasted Oolong Tea with Milk Foam", 65, ""],
        ["奶蓋蕎麥茶", "Buckwheat Tea with Milk Foam", 65, "推 微咖"],
      ],
    },
    {
      name: "牧場鮮乳", en: "FRESH MILK", items: [
        ["糯香鮮奶茶", "Glutinous Rice Green Tea Latte", 75, "熱 推"],
        ["蕎麥鮮奶茶", "Buckwheat Tea Latte", 70, "熱 推 無咖"],
        ["烏龍鮮奶茶", "Roasted Oolong Tea Latte", 70, "熱"],
        ["島韻鮮奶茶", "House Special Black Tea Latte", 75, "熱"],
        ["極黑芝麻鮮奶茶", "Black Sesame Tea Latte", 80, "熱"],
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
    ["葡萄柚", "#f2a77e", "#d0694a"],
    ["養樂多", "#f2e2b0", "#d8be7a"],
    ["梅", "#94402f", "#5e2219"],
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
        caffeine: f.includes("無咖") ? "無咖啡因" : f.includes("微咖") ? "含微量咖啡因・可客製無咖啡因" : "",
        tip: f.includes("一分") ? "推薦一分甜" : f.includes("半糖") ? "推薦五分甜" : "",
        foam: name.startsWith("高讚塔") ? "basil" : name.startsWith("奶蓋") ? "milk" : "",
        toppings: builtIn(name),
      };
      drinks.push(d);
      return d;
    });
  });

  // 圓桌上的 8 杯（都是店長推薦）
  const signature = [
    {
      name: "高讚塔烏龍綠", split: 3, tag: "招牌",
      desc: "輕香烏龍綠，蓋上獨家九層塔奶蓋。九層塔的香氣配上綿密奶蓋，店家推薦一分甜。",
      inside: ["輕香烏龍綠", "獨家九層塔奶蓋", "推薦一分甜"],
    },
    {
      name: "逮丸奶茶", split: 2, tag: "台灣",
      desc: "「逮丸」就是台語的「台灣」（Tâi-oân）。奶茶裡放進 Q 軟草仔粿，一口茶、一口粿。",
      inside: ["奶茶", "草仔粿", "可做熱飲"],
    },
    {
      name: "粉粿黑糖奶茶", split: 2, tag: "人氣",
      desc: "大塊黑糖粉粿泡在奶茶裡，越喝越有黑糖香。固定冰糖量，照店家的黃金比例來。",
      inside: ["奶茶", "黑糖粉粿", "固定冰糖量"],
    },
    {
      name: "粉粿桂花檸檬", split: 2, tag: "花香",
      desc: "桂花香輕輕浮在檸檬上，粉粿沉在杯底，清爽又帶一點花香。",
      inside: ["檸檬", "桂花", "粉粿"],
    },
    {
      name: "糯香檸檬茶", split: 2, tag: "米香",
      desc: "糯米香茶加上檸檬，米香和酸甜意外地合，冷熱都好喝。",
      inside: ["糯米香茶", "檸檬", "可做熱飲"],
    },
    {
      name: "荔枝烏龍", split: 2, tag: "果香",
      desc: "烏龍茶的焙香加上荔枝果香，夏天在騎樓下最想喝的那一杯。",
      inside: ["烏龍茶", "荔枝", "冰飲"],
    },
    {
      name: "奶蓋蕎麥茶", split: 2, tag: "穀香",
      desc: "蕎麥茶的穀物香配上鹹甜奶蓋。含微量咖啡因，也可以客製成無咖啡因。",
      inside: ["蕎麥茶", "奶蓋", "可客製無咖啡因"],
    },
    {
      name: "糯香鮮奶茶", split: 2, tag: "鮮奶",
      desc: "糯米香茶加上 100% 台灣牧場鮮乳，無添加；鮮奶系列也能免費換成燕麥奶。",
      inside: ["糯米香茶", "台灣牧場鮮乳", "可換燕麥奶"],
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
      aloe: { name: "蘆薈", price: 10, note: "透明清爽的蘆薈丁・純素" },
      xiancao: { name: "嫩仙草", price: 10, note: "滑嫩仙草凍・有添加蜂蜜" },
    },

    sugar: ["正常甜", "七分甜", "五分甜", "三分甜", "一分甜", "無糖"],
    ice: ["正常冰", "少冰", "微冰", "去冰(小碎冰)", "完全去冰", "熱"],

    notes: [
      "單一杯型：熱 600cc／冰 660cc",
      "鮮奶茶使用 100% 台灣牧場鮮乳無添加；鮮奶系列可免費換成燕麥奶（純素）",
      "粉圓、粉粿、草仔粿、蘆薈皆純素；嫩仙草有添加蜂蜜",
      "輕香烏龍綠為原味茶及高讚塔奶蓋限定",
      "來店、外送皆享買 10 送 1（不得與其他優惠併用）",
      "無咖啡因飲品請諮詢店員",
    ],

    // 撕日曆：今日宜 / 忌
    yi: ["揪同事團購", "騎樓下躲雨", "巷口散步", "打電話給阿嬤", "早點下班", "曬棉被", "去菜市場", "吃完飯來一杯"],
    ji: ["熬夜", "生悶氣", "空腹喝冰", "已讀不回", "加班到太晚", "跟自己過不去"],
  };
})();
