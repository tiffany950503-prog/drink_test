(function () {
  const M = window.MENU;
  const $ = (s, el = document) => el.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");

  /* ================= Hero：辦桌圓桌 ================= */
  const drinks = M.signature;
  const N = drinks.length;
  const STEP = 360 / N;
  // 正前方：電腦版是桌子左邊（靠文字那側），手機版是桌子上方
  const mq = matchMedia("(max-width: 900px)");
  let FRONT = mq.matches ? 270 : 180;
  const table = $("#table");
  const cupsEl = $("#cups");
  let current = 0;
  let rot = FRONT;             // 桌子目前的角度（累加，不會倒轉一大圈）

  drinks.forEach((d, i) => {
    const b = document.createElement("button");
    b.className = "cup";
    b.style.setProperty("--a", i * STEP + "deg");
    b.setAttribute("aria-label", d.name);
    b.innerHTML = cupSVG({ ...d, ice: "少冰" });
    b.addEventListener("click", (e) => {
      if (dragMoved) return;
      if (i === current) showInside();
      else goTo(i);
    });
    cupsEl.appendChild(b);
  });
  const cupEls = [...cupsEl.children];

  const dashes = $("#h-dashes");
  drinks.forEach((d, i) => {
    const s = document.createElement("button");
    s.setAttribute("aria-label", d.name);
    s.addEventListener("click", () => goTo(i));
    dashes.appendChild(s);
  });
  $("#h-total").textContent = pad(N);

  function setRot(r) {
    rot = r;
    table.style.setProperty("--tr", r + "deg");
  }

  function render() {
    const d = drinks[current];
    $("#h-idx").textContent = pad(current + 1);
    $("#h-cat").textContent = d.cat;
    const name = $("#h-name");
    name.classList.remove("in");
    void name.offsetWidth;
    name.innerHTML = `<span>${d.name.slice(0, d.split)}</span><em>${d.name.slice(d.split)}</em>`;
    name.classList.add("in");
    $("#h-desc").textContent = d.desc;
    $("#h-price").textContent = d.price;
    $("#h-temp").textContent = d.hot ? "冰／熱" : "冰飲";
    cupEls.forEach((c, i) => c.classList.toggle("on", i === current));
    [...dashes.children].forEach((c, i) => c.classList.toggle("on", i === current));
    hidePop();
  }

  function goTo(i) {
    i = ((i % N) + N) % N;
    const target = FRONT - i * STEP;
    // 走最短的路
    let delta = ((target - rot) % 360 + 540) % 360 - 180;
    table.classList.remove("dragging");
    setRot(rot + delta);
    current = i;
    render();
  }

  $("#h-prev").addEventListener("click", () => goTo(current - 1));
  $("#h-next").addEventListener("click", () => goTo(current + 1));
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input,textarea")) return;
    const r = $(".hero").getBoundingClientRect();
    if (r.bottom < 0) return;
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  // 拖曳轉桌
  let dragging = false, dragMoved = false, startAng = 0, startRot = 0;
  const angOf = (e) => {
    const r = table.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
  };
  table.addEventListener("pointerdown", (e) => {
    dragging = true; dragMoved = false;
    startAng = angOf(e); startRot = rot;
    table.classList.add("dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    let d = angOf(e) - startAng;
    d = ((d + 540) % 360) - 180;
    if (Math.abs(d) > 2) dragMoved = true;
    if (dragMoved) setRot(startRot + d);
  });
  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    table.classList.remove("dragging");
    if (dragMoved) {
      const i = Math.round((FRONT - rot) / STEP);
      goTo(i);
      setTimeout(() => (dragMoved = false), 0);
    }
  });

  // 「看杯裡有什麼」：杯子放大、配料飛出來
  const pop = $("#pop");
  function showInside() {
    const d = drinks[current];
    const cup = cupEls[current];
    cup.classList.remove("zoom"); void cup.offsetWidth; cup.classList.add("zoom");
    const kinds = d.toppings.length ? d.toppings : ["leaf"];
    for (let k = 0; k < 10; k++) {
      const s = document.createElement("i");
      const kind = kinds[k % kinds.length];
      s.className = "sprite " + (k % 3 === 2 ? "ice" : kind);
      const a = (k / 10) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 110 + Math.random() * 60;
      s.style.setProperty("--dx", Math.cos(a) * dist + "px");
      s.style.setProperty("--dy", Math.sin(a) * dist + "px");
      s.style.setProperty("--r", (Math.random() * 300 - 150) + "deg");
      cup.appendChild(s);
      setTimeout(() => s.remove(), 1500);
    }
    $("#pop-name").textContent = d.name;
    $("#pop-list").innerHTML = d.inside.map((x) => `<li>${x}</li>`).join("") +
      d.toppings.map((t) => `<li class="t">${M.toppings[t].name}<small>${M.toppings[t].note}</small></li>`).join("");
    pop.hidden = false;
  }
  function hidePop() { pop.hidden = true; }
  $("#h-view").addEventListener("click", showInside);
  $("#pop-x").addEventListener("click", hidePop);

  setRot(FRONT);
  render();
  mq.addEventListener("change", () => {
    const old = FRONT;
    FRONT = mq.matches ? 270 : 180;
    setRot(rot + (FRONT - old));
  });

  // 一段時間沒動就自己轉
  let idle = 0;
  ["pointerdown", "keydown", "wheel", "touchstart"].forEach((ev) => window.addEventListener(ev, () => (idle = 0), { passive: true }));
  setInterval(() => {
    idle += 1;
    if (idle >= 6 && pop.hidden && window.scrollY < innerHeight * 0.5 && !document.hidden) {
      goTo(current + 1);
      idle = 3;
    }
  }, 1000);

  /* ================= LED 跑馬燈 ================= */
  const msgs = ["全台首創草仔粿・獨特台灣味粉粿", "新品・牡丹高山青", "呷飽未？來一杯", "來店、外送皆享買 10 送 1", "逮丸＝台灣・Tâi-oân", "鮮奶茶用 100% 台灣牧場鮮乳", "粉粿 Q 彈・黑糖香", "鮮奶系列可免費換燕麥奶", "好天氣，就是一沐日"];
  const line = msgs.map((m) => `<span>${m}</span><i>✦</i>`).join("");
  $("#led-track").innerHTML = line + line;

  /* ================= 自己調一杯 ================= */
  const st = { cat: 0, drink: M.categories[0].items[0], sugar: 2, ice: 1, tops: new Set() };
  const cart = [];
  let orderNo = 1;

  function chips(el, list, isOn, onPick, label = (x) => x, isOff = () => false) {
    el.innerHTML = "";
    list.forEach((x, i) => {
      const b = document.createElement("button");
      b.type = "button";
      const off = isOff(i, x);
      b.className = "chip" + (isOn(i, x) ? " on" : "") + (off ? " off" : "");
      b.disabled = off;
      b.innerHTML = label(x, i);
      b.addEventListener("click", () => { onPick(i, x); updateMix(); });
      el.appendChild(b);
    });
  }

  function mixDrink() {
    const d = st.drink;
    const extra = [...st.tops].filter((t) => !d.toppings.includes(t));
    const price = d.price + extra.reduce((s, t) => s + M.toppings[t].price, 0);
    return { d, extra, price, tops: [...d.toppings, ...extra] };
  }

  // 依品項限制調整甜度冰塊
  function applyRules() {
    const d = st.drink;
    const HOT = M.ice.indexOf("熱"), MICRO = M.ice.indexOf("微冰");
    if (d.fixedSugarIce) { st.sugar = -1; st.ice = -1; }
    else {
      const OK = [M.sugar.indexOf("正常甜"), M.sugar.indexOf("五分甜")];
      if (st.sugar < 0 || (d.sugarLimit && !OK.includes(st.sugar))) st.sugar = 2;
      if (d.fixedIce) st.ice = MICRO;
      else if (st.ice < 0 || (st.ice === HOT && !d.hot)) st.ice = 1;
    }
  }

  function updateMix() {
    applyRules();
    const d0 = st.drink;
    chips($("#mx-cat"), M.categories, (i) => i === st.cat,
      (i) => { st.cat = i; st.drink = M.categories[i].items[0]; st.tops.clear(); st.sugar = -1; st.ice = -1; applyRules(); },
      (c) => c.name);
    chips($("#mx-drink"), M.categories[st.cat].items, (i, d) => d === d0,
      (i, d) => { st.drink = d; st.tops.clear(); st.sugar = -1; st.ice = -1; },
      (d) => `${d.rec ? '<i class="rec">推</i>' : ""}${d.name}<small>$${d.price}</small>`);
    const lockSugar = d0.fixedSugarIce, lockIce = d0.fixedSugarIce || d0.fixedIce;
    chips($("#mx-sugar"), M.sugar, (i) => i === st.sugar, (i) => (st.sugar = i), (x) => x,
      (i, x) => lockSugar || (d0.sugarLimit && !["正常甜", "五分甜"].includes(x)));
    chips($("#mx-ice"), M.ice, (i) => i === st.ice, (i) => (st.ice = i), (x) => x,
      (i, x) => lockIce || (x === "熱" && !d0.hot));
    const rule = [
      d0.fixedSugarIce && "這杯固定糖冰量",
      d0.fixedIce && "這杯固定微冰",
      d0.tip,
      !d0.hot && !d0.fixedSugarIce && "這杯只有冰飲",
      d0.caffeine,
    ].filter(Boolean).join("・");
    $("#mx-rule").textContent = rule;
    $("#mx-rule").hidden = !rule;

    const topKeys = Object.keys(M.toppings);
    chips($("#mx-top"), topKeys, (i, k) => st.tops.has(k) || d0.toppings.includes(k),
      (i, k) => {
        if (d0.toppings.includes(k)) return;
        st.tops.has(k) ? st.tops.delete(k) : st.tops.add(k);
      },
      (k) => `${M.toppings[k].name}<small>${d0.toppings.includes(k) ? "已含" : "+$" + M.toppings[k].price}</small>`);

    const m = mixDrink();
    const sugarTxt = st.sugar < 0 ? "固定" : M.sugar[st.sugar];
    const iceTxt = st.ice < 0 ? "固定" : M.ice[st.ice];
    const cupHolder = $("#mx-cup");
    cupHolder.innerHTML = cupSVG({ ...m.d, id: m.d.id + st.sugar, toppings: m.tops, ice: st.ice < 0 ? "少冰" : iceTxt, tag: st.sugar < 0 ? "固定" : sugarTxt.replace("甜", "") });
    cupHolder.style.setProperty("--sat", st.sugar < 0 ? 1 : 1 - st.sugar * 0.06);
    cupHolder.classList.remove("bump"); void cupHolder.offsetWidth; cupHolder.classList.add("bump");

    $("#slip-body").innerHTML = `
      <div class="slip-line"><span>品項</span><b>${m.d.name}</b></div>
      <div class="slip-line"><span>甜度</span><b class="ring-mark">${sugarTxt}</b></div>
      <div class="slip-line"><span>冰塊</span><b class="ring-mark">${iceTxt}</b></div>
      <div class="slip-line"><span>加料</span><b>${m.extra.length ? m.extra.map((t) => M.toppings[t].name).join("、") : "—"}</b></div>
      <div class="slip-line"><span>這杯</span><b>$${m.price}</b></div>`;
    renderCart();
  }

  function renderCart() {
    const sum = cart.reduce((s, c) => s + c.price, 0);
    $("#slip-sum").textContent = sum || mixDrink().price;
    const free = Math.floor(cart.length / 10);
    $("#slip-promo").textContent = cart.length ? (free ? `已滿 ${free * 10} 杯，可享買 10 送 1（送 ${free} 杯）` : `再 ${10 - cart.length} 杯就能買 10 送 1`) : "來店、外送皆享買 10 送 1";
    $("#cart").innerHTML = cart.length
      ? `<p class="cart-k">這次的單（${cart.length} 杯）</p>` + cart.map((c, i) =>
        `<div class="cart-row"><span>${c.name}<small>${c.sugar}/${c.ice}${c.extra ? "・" + c.extra : ""}</small></span><b>$${c.price}</b><button data-i="${i}" aria-label="刪除">×</button></div>`).join("")
      : "";
  }
  $("#cart").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    cart.splice(+b.dataset.i, 1);
    renderCart();
  });

  $("#mx-add").addEventListener("click", () => {
    const m = mixDrink();
    cart.push({
      name: m.d.name, sugar: st.sugar < 0 ? "固定" : M.sugar[st.sugar], ice: st.ice < 0 ? "固定" : M.ice[st.ice],
      extra: m.extra.map((t) => M.toppings[t].name).join("、"), price: m.price,
    });
    orderNo += 1;
    $("#slip-no").textContent = String(orderNo).padStart(4, "0");
    const stamp = $("#slip-stamp");
    stamp.classList.remove("hit"); void stamp.offsetWidth; stamp.classList.add("hit");
    renderCart();
  });
  updateMix();

  /* ================= 價目板 ================= */
  const marks = (d) => [
    d.fixedSugarIce && '<em class="tagm">固定糖冰量</em>',
    d.fixedIce && '<em class="tagm">固定微冰</em>',
    d.tip && `<em class="tagm">${d.tip}</em>`,
    d.caffeine === "無咖啡因" && '<em class="tagm dk">無咖啡因</em>',
    d.caffeine && d.caffeine !== "無咖啡因" && '<em class="tagm dk">可客製無咖啡因</em>',
  ].filter(Boolean).join("");
  $("#board").innerHTML = M.categories.map((c) => `
    <div class="board-col">
      <h3><span>${c.name}</span><small>${c.en}</small></h3>
      <ul>${c.items.map((d) => `<li>
        <span class="bn">${d.rec ? '<i class="rec" title="店長推薦">推</i>' : ""}${d.name}${marks(d)}<small>${d.en}</small></span><i class="dots"></i>
        <span class="temp">${d.hot ? '<b class="t-hot">熱</b>' : ""}<b class="t-ice">冰</b></span><b class="bp">${d.price}</b></li>`).join("")}</ul>
    </div>`).join("") + `
    <div class="board-col">
      <h3><span>加料</span><small>TOPPINGS</small></h3>
      <ul>${Object.values(M.toppings).map((t) => `<li><span class="bn">${t.name}</span><i class="dots"></i><b class="bp">${t.price}</b></li>`).join("")}</ul>
    </div>`;
  $("#board-notes").innerHTML = M.notes.map((n) => `<li>${n}</li>`).join("") +
    '<li class="legend"><i class="rec">推</i>店長推薦　<b class="t-hot">熱</b>可做熱飲　<b class="t-ice">冰</b>可做冰飲</li>';

  /* ================= 柑仔店玻璃罐 ================= */
  $("#jars").innerHTML = Object.entries(M.toppings).map(([k, t]) => `
    <button class="jar" type="button">
      <span class="jar-lid"></span>
      <span class="jar-body">
        ${cupFill(k)}
        <span class="jar-label"><b>${t.name}</b><small>+$${t.price}</small></span>
      </span>
      <span class="jar-note">${t.note}</span>
    </button>`).join("");
  function cupFill(k) {
    // 罐子裡的配料，用 SVG 畫
    const r = (() => { let s = k.length * 99991; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
    let out = "";
    for (let i = 0; i < 26; i++) {
      const x = 14 + r() * 132, y = 70 + r() * 100;
      const kk = k === "double" ? (i % 2 ? "fenkuei" : "pearl") : k;
      if (kk === "aloe") out += `<rect x="${x}" y="${y}" width="17" height="17" rx="4" transform="rotate(${r() * 60 - 30} ${x + 8} ${y + 8})" fill="#f2fbec" fill-opacity=".85" stroke="#bfe0b2" stroke-width="1.5"/>`;
      if (kk === "xiancao") out += `<rect x="${x}" y="${y}" width="20" height="20" rx="4" transform="rotate(${r() * 60 - 30} ${x + 10} ${y + 10})" fill="#1d1a17"/><rect x="${x + 3}" y="${y + 3}" width="8" height="4" rx="2" fill="#fff" fill-opacity=".3" transform="rotate(${r() * 60 - 30} ${x + 10} ${y + 10})"/>`;
      if (kk === "fenkuei") out += `<rect x="${x}" y="${y}" width="18" height="18" rx="4" transform="rotate(${r() * 60 - 30} ${x + 9} ${y + 9})" fill="#7a3a14" fill-opacity=".8"/><rect x="${x + 3}" y="${y + 3}" width="7" height="5" rx="2" fill="#f6c98c" fill-opacity=".6" transform="rotate(${r() * 60 - 30} ${x + 9} ${y + 9})"/>`;
      if (kk === "caoguo") out += `<ellipse cx="${x}" cy="${y}" rx="15" ry="12" fill="#4f7d2f"/><ellipse cx="${x}" cy="${y}" rx="13" ry="10" fill="#6b9a3e"/><ellipse cx="${x - 5}" cy="${y - 4}" rx="4" ry="2.5" fill="#d8efb0" fill-opacity=".7"/>`;
      if (kk === "pearl") for (let j = 0; j < 3; j++) { const px = x + j * 7, py = y + (j % 2) * 6; out += `<circle cx="${px}" cy="${py}" r="6" fill="#9b4f16"/><circle cx="${px - 2}" cy="${py - 2}" r="2" fill="#ffd9a0" fill-opacity=".8"/>`; }
    }
    return `<svg class="jar-fill" viewBox="0 0 160 190" preserveAspectRatio="xMidYMax slice">${out}</svg>`;
  }
  document.querySelectorAll(".jar").forEach((j) => j.addEventListener("click", () => j.classList.toggle("open")));

  /* ================= 撕日曆 ================= */
  const stack = $("#cal-stack");
  const week = "日一二三四五六";
  let day = new Date();
  function pageHTML(date) {
    const seed = date.getFullYear() * 400 + date.getMonth() * 32 + date.getDate();
    const pick = (arr, o = 0) => arr[(seed * 7 + o * 13) % arr.length];
    const drink = pick(drinks, 3);
    const holiday = date.getDay() === 0 || date.getDay() === 6;
    return `<div class="page ${holiday ? "red" : ""}">
      <div class="page-top"><span>${date.getFullYear()} 年 ${date.getMonth() + 1} 月</span><span>星期${week[date.getDay()]}</span></div>
      <div class="page-day">${date.getDate()}</div>
      <div class="page-lunar">${holiday ? "放假日・一沐日" : "上班日・也要喝一杯"}</div>
      <div class="page-yi"><b>宜</b><span>${drink.name}、${pick(M.yi, 1)}</span></div>
      <div class="page-ji"><b>忌</b><span>${pick(M.ji, 2)}</span></div>
      <div class="page-cup">${cupSVG({ ...drink, ice: "少冰" })}</div>
    </div>`;
  }
  function addPage(date, under) {
    const w = document.createElement("div");
    w.innerHTML = pageHTML(date);
    const p = w.firstElementChild;
    under ? stack.prepend(p) : stack.appendChild(p);
    return p;
  }
  addPage(new Date(day.getTime() + 86400000), true);
  addPage(day);
  $("#cal-tear").addEventListener("click", tear);
  $("#cal").addEventListener("click", tear);
  let tearing = false;
  function tear() {
    if (tearing) return;
    tearing = true;
    const top = stack.lastElementChild;
    top.classList.add("torn");
    day = new Date(day.getTime() + 86400000);
    addPage(new Date(day.getTime() + 86400000), true);
    setTimeout(() => { top.remove(); tearing = false; }, 750);
  }

  /* ================= 導覽列：目前位置 ================= */
  const links = [...document.querySelectorAll(".nav-links a")];
  const secs = links.map((a) => $(a.getAttribute("href")));
  window.addEventListener("scroll", () => {
    const y = scrollY + innerHeight * 0.35;
    let k = 0;
    secs.forEach((s, i) => { if (s && s.offsetTop <= y) k = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === k));
    document.body.classList.toggle("scrolled", scrollY > 40);
  }, { passive: true });
})();
