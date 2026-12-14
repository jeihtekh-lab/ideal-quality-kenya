/* ===== SHOP DETAILS - EDIT THESE ===== */
const SHOP = {
  name: "Ideal Quality Kenya",
  whatsapp: "254701652060",     // format: 2547XXXXXXXX (no + or spaces)
  email: "idealqualitycomm@gmail.com",
  currency: "KES",

  // M-Pesa. Fill in ONE or BOTH. Leave a number as "" to hide it.
  till: "",                      // Buy Goods Till number
  paybill: "",                  // Paybill business number
  account: "",                  // Account name for Paybill (e.g. "Your name")
  payName: "Ideal Quality Kenya" // Name that shows on the customer's M-Pesa screen
};
const SITE_URL = "https://idealqualitykenya-626.netlify.app";   // your real web address, no slash at the end
let focusP = null;                           // the phone the customer tapped Enquire on
const linkFor = (p) => `${SITE_URL}/p/${slug(p)}.html`;
function previewLink() {
  const k = Object.keys(cart)[0];
  const p = focusP || (k && find(k.split(":")[0]));
  return p ? linkFor(p) : "";
}

// Photo file types the site looks for in the images folder.
// Phones with NO photo go to the price list at the bottom.
// If you pasted the drawn pictures from images.zip and want those treated as
// "no photo", delete "png" from this list and save your real photos as .jpg
const PHOTO_EXTS = ["jpg", "jpeg", "webp", "png"];
/* ===================================== */
// The phones live in products.js

const CAT_ORDER = ["Smartphones", "Tablets", "Laptops", "Accessories", "Feature phones", "Landlines & MiFi"];

let cart = {};                 // key "productId:variantNumber" -> quantity
let activeCat = "Smartphones"; // smartphones come first
let activeBrand = "All";
let photosReady = false;
const photo = {};              // product id -> photo path, or null if none
const picked = {};             // chosen storage on each card: productId -> variant number
const warned = {};             // cards where the customer must still choose storage

try { cart = JSON.parse(localStorage.getItem("iq-cart2")) || {}; } catch (e) { cart = {}; }
const save = () => { try { localStorage.setItem("iq-cart2", JSON.stringify(cart)); } catch (e) {} };

const $ = (id) => document.getElementById(id);
const money = (n) => SHOP.currency + " " + n.toLocaleString("en-KE");
const find = (id) => PRODUCTS.find((p) => p.id === Number(id));
const slug = (p) => (p.brand + " " + p.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const label = (p, v) => `${p.brand} ${p.name}` + (v.specs ? ` (${v.specs})` : "");
const lowest = (p) => Math.min(...p.variants.map((x) => x.price));

/* ---------- Find which phones have a photo ---------- */
function probe(p) {
  return new Promise((resolve) => {
    const s = slug(p);
    let i = 0;
    const next = () => {
      if (i >= PHOTO_EXTS.length) return resolve(null);
      const path = `images/${s}.${PHOTO_EXTS[i++]}`;
      const img = new Image();
      img.onload = () => resolve(path);
      img.onerror = next;
      img.src = path;
    };
    next();
  });
}
async function loadPhotos() {
  await Promise.all(PRODUCTS.map(async (p) => { photo[p.id] = await probe(p); }));
  photosReady = true;
  render();
  renderSlides();   // slides can now use category photos
}

/* ---------- M-Pesa payment box ---------- */
function payHtml() {
  const lines = [];
  if (SHOP.till) lines.push(["Buy Goods Till number", SHOP.till]);
  if (SHOP.paybill) lines.push(["Paybill business number", SHOP.paybill]);
  if (!lines.length) return "";
  let html = `<h3>Pay with M-Pesa</h3><p class="sub">Lipa na M-Pesa. The name shown will be ${SHOP.payName}.</p>`;
  lines.forEach(([t, n]) => {
    html += `<div class="payline"><div><small>${t}</small><strong>${n}</strong></div><button class="btn" data-copy="${n}">Copy</button></div>`;
  });
  if (SHOP.paybill && SHOP.account) {
    html += `<div class="payline"><div><small>Account number</small><strong style="font-size:1.1rem;letter-spacing:0">${SHOP.account}</strong></div><button class="btn" data-copy="${SHOP.account}">Copy</button></div>`;
  }
  return html;
}

/* ---------- Tabs and filters ---------- */
function categories() {
  const have = [...new Set(PRODUCTS.map((p) => p.cat))];
  return [...CAT_ORDER.filter((c) => have.includes(c)), ...have.filter((c) => !CAT_ORDER.includes(c))];
}
function renderCats() {
  const cats = [...categories(), "All"];
  $("chips").innerHTML = cats
    .map((c) => `<button class="chip ${c === activeCat ? "active" : ""}" data-cat="${c}">${c === "All" ? "All products" : c}</button>`)
    .join("");
      syncPrice(true);
}
function renderBrands() {
  const inCat = PRODUCTS.filter((p) => activeCat === "All" || p.cat === activeCat);
  const brands = [...new Set(inCat.map((p) => p.brand))].sort();
  if (activeBrand !== "All" && !brands.includes(activeBrand)) activeBrand = "All";
  $("brandSel").innerHTML = ["All brands", ...brands].map((b) => `<option>${b}</option>`).join("");
    $("brandSel").value = activeBrand === "All" ? "All brands" : activeBrand;
  $("brandList").innerHTML = ["All brands", ...brands].map((b) => {
    const n = b === "All brands" ? inCat.length : inCat.filter((p) => p.brand === b).length;
    const on = b === "All brands" ? activeBrand === "All" : b === activeBrand;
    return `<button class="bitem ${on ? "on" : ""}" data-brand="${b}"><span>${b}</span><em>${n}</em></button>`;
  }).join("");
}

/* ---------- Products ---------- */
function priceMatches(p) {
  return p.variants
    .map((variant, index) => ({ variant, index }))
    .filter(({ variant }) => variant.price >= priceMin && variant.price <= priceMax);
}

function filtered() {
  const q = $("search").value.trim().toLowerCase();
  const sort = $("sortSel").value;
  const list = PRODUCTS.filter((p) => {
    return (
      (activeCat === "All" || p.cat === activeCat) &&
      (activeBrand === "All" || p.brand === activeBrand) &&
      priceMatches(p).length > 0 &&
      (p.brand + " " + p.name + " " + p.variants.map((v) => v.specs).join(" ")).toLowerCase().includes(q)
    );
  });
  const order = (p) => { const i = CAT_ORDER.indexOf(p.cat); return i < 0 ? 99 : i; };
  list.sort((a, b) => {
    const minA = Math.min(...priceMatches(a).map(({ variant }) => variant.price));
    const minB = Math.min(...priceMatches(b).map(({ variant }) => variant.price));
    if (sort === "low") return minA - minB;
    if (sort === "high") return minB - minA;
    return order(a) - order(b) || a.id - b.id;     // smartphones first
  });
  return list;
}

function render() {
  const list = filtered();
  const withPhoto = photosReady ? list.filter((p) => photo[p.id]) : [];
  const noPhoto = photosReady ? list.filter((p) => !photo[p.id]) : [];

  $("shopTitle").textContent = activeCat === "All" ? "All products" : activeCat;
  $("shopCount").textContent = photosReady ? `${list.length} ${list.length === 1 ? "product" : "products"}` : "Loading phones…";

  $("grid").innerHTML = withPhoto.map(cardHtml).join("");
  const empty = $("empty");
  if (!photosReady) { empty.hidden = false; empty.textContent = "Loading phones…"; }
  else if (!list.length) { empty.hidden = false; empty.textContent = "No products match. Try another search, brand or budget."; }
  else if (!withPhoto.length) { empty.hidden = false; empty.textContent = "Photos for this selection are coming soon. See the price list below."; }
  else empty.hidden = true;

  // Phones without a photo: compact price list, one row per storage option
  const rows = [];
  let rowCount = 0;
  noPhoto.forEach((p) => p.variants.forEach((v, i) => {
    if (v.price < priceMin || v.price > priceMax) return;
    rowCount++;
    rows.push(`<div class="lrow">
      <div class="ln"><b>${p.brand} ${p.name}</b><small>${v.specs || p.cat}</small></div>
      <span class="lp">${money(v.price)}</span>
      <button class="btn" data-ladd="${p.id}:${i}">Add</button>
    </div>`);
  }));
  $("listRows").innerHTML = rows.join("");
  $("listWrap").hidden = !rowCount;
  $("listCount").textContent = `(${rowCount} ${rowCount === 1 ? "option" : "options"})`;
  
  // cards fade in one after another when the filter changes
  const g = $("grid");
  [...g.children].forEach((c, i) => c.style.setProperty("--i", Math.min(i, 14)));
  if (animateNext && g.children.length) {
    g.classList.remove("reveal"); void g.offsetWidth; g.classList.add("reveal"); animateNext = false;
  }
}

function cardHtml(p) {
  const matches = priceMatches(p);
  const selected = matches.find(({ index }) => index === picked[p.id]);
  const chosen = selected || (matches.length === 1 ? matches[0] : null);
  const multi = matches.length > 1;

  let middle;
  if (multi) {
    middle = `<span class="vlabel ${warned[p.id] ? "warn" : ""}">${warned[p.id] ? "Please choose a storage:" : "Choose storage:"}</span>
      <div class="pills">${matches
        .map(({ variant, index }) => `<button class="pill ${picked[p.id] === index ? "on" : ""}" data-pick="${p.id}:${index}">${variant.specs}</button>`)
        .join("")}</div>`;
  } else {
    middle = `<span class="specs">${matches[0].variant.specs || p.cat}</span>`;
  }
  const matchingLowest = Math.min(...matches.map(({ variant }) => variant.price));
  const price = multi && !selected ? `<small>From</small> ${money(matchingLowest)}` : money((chosen || matches[0]).variant.price);

  return `<article class="card">
    <div class="pic"><img src="${photo[p.id]}" alt="${p.brand} ${p.name}" loading="lazy"></div>
    <div class="body">
      <span class="brand">${p.brand}</span>
      <h3>${p.name}</h3>
      ${middle}
      <span class="price">${price}</span>
      <div class="row">
        <button class="btn primary" data-add="${p.id}">Add to cart</button>
        <button class="btn" data-enq="${p.id}">Enquire</button>
      </div>
    </div>
  </article>`;
}

/* ---------- Cart ---------- */
function renderCart() {
  const keys = Object.keys(cart).filter((k) => {
    const [id, vi] = k.split(":");
    const p = find(id);
    if (p && p.variants[vi]) return true;
    delete cart[k]; return false;        // product no longer exists
  });
  let total = 0, count = 0;
  $("items").innerHTML = keys.length
    ? keys.map((k) => {
        const [id, vi] = k.split(":");
        const p = find(id), v = p.variants[vi], q = cart[k];
        total += v.price * q; count += q;
        return `<div class="item">
          <span class="n">${p.brand} ${p.name}<br><small>${v.specs ? v.specs + " • " : ""}${money(v.price)}</small></span>
          <span class="qty"><button data-dec="${k}">−</button>${q}<button data-inc="${k}">+</button></span>
        </div>`;
      }).join("")
    : "<p class='muted'>Your cart is empty.</p>";
  $("total").textContent = money(total);
  const badge = $("count");
  if (Number(badge.textContent) < count) { badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump"); }
  badge.textContent = count;
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg || "Added to cart";
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 1400);
}
const changeQty = (k, d) => { cart[k] = (cart[k] || 0) + d; if (cart[k] <= 0) delete cart[k]; save(); renderCart(); };
const addKey = (k) => { cart[k] = (cart[k] || 0) + 1; save(); renderCart(); };
const openCart = () => $("overlay").classList.add("open");
const closeCart = () => { focusP = null; $("overlay").classList.remove("open"); };

// Returns the cart key for a card, or null if storage still has to be chosen
function keyFor(p) {
  const matches = priceMatches(p);
  if (matches.length === 1) return p.id + ":" + matches[0].index;
  if (matches.some(({ index }) => index === picked[p.id])) return p.id + ":" + picked[p.id];
  warned[p.id] = true; render(); return null;
}

/* ---------- Enquiry ---------- */
function buildMessage() {
  const name = $("name").value.trim(), phone = $("phone").value.trim(), note = $("msg").value.trim();
  if (!name || !phone) { $("err").textContent = "Please enter your name and phone number."; return null; }
  if (!Object.keys(cart).length && !note && !focusP) { $("err").textContent = "Add a phone or write a message first."; return null; }
  $("err").textContent = "";

  let total = 0;
  const lines = Object.keys(cart).map((k) => {
    const [id, vi] = k.split(":");
    const p = find(id), v = p.variants[vi], q = cart[k];
    total += v.price * q;
    return `- ${q} x ${label(p, v)} = ${money(v.price * q)}`;
  });
  if (focusP && !Object.keys(cart).some((k) => k.startsWith(focusP.id + ":"))) {
    const matches = priceMatches(focusP);
    const vi = matches.some(({ index }) => index === picked[focusP.id])
      ? picked[focusP.id]
      : matches.length === 1 ? matches[0].index : undefined;
    if (vi === undefined) lines.push(`- Enquiry: ${focusP.brand} ${focusP.name}`);
    else {
      const v = focusP.variants[vi];
      lines.push(`- Enquiry: ${label(focusP, v)} = ${money(v.price)}`);
    }
  }
  let text = `Hello ${SHOP.name}, I would like to enquire.\n\n`;
  const pl = previewLink();
  if (pl) text += pl + "\n\n";
  if (lines.length) text += lines.join("\n") + `\nTotal: ${money(total)}\n\n`;
  if (note) text += `Message: ${note}\n\n`;
  return text + `Name: ${name}\nPhone: ${phone}`;
}

/* ---------- Clicks ---------- */
document.addEventListener("click", (e) => {
  if (e.target.id === "overlay") return closeCart();
  const el = e.target.closest("[data-pick],[data-add],[data-enq],[data-inc],[data-dec],[data-cat],[data-ladd],[data-copy],[data-slide],[data-goto],[data-step]");
  if (!el) return;
  const d = el.dataset;

  if (d.pick) {
    const [id, vi] = d.pick.split(":");
    picked[id] = Number(vi); delete warned[id]; render();
  } else if (d.add) {
    const k = keyFor(find(d.add));
    if (k) { addKey(k); toast(); }
  } else if (d.ladd) {
    addKey(d.ladd); toast();
  } else if (d.enq) {
    const p = find(d.enq);
    focusP = p;
    if (priceMatches(p).length > 1 && !priceMatches(p).some(({ index }) => index === picked[p.id])) {
      $("msg").value = `Is the ${p.brand} ${p.name} available? Which storages do you have?`;
    }
    openCart();
  } else if (d.inc) changeQty(d.inc, 1);
  else if (d.dec) changeQty(d.dec, -1);
  else if (d.cat) {
    activeCat = d.cat; renderCats(); renderBrands(); render();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  } else if (d.slide) {
    slideAction(Number(d.slide));
  } else if (d.goto) {
    go(Number(d.goto)); play();
  } else if (d.step) {
    go(cur + Number(d.step)); play();
  } else if (d.copy) {
    if (navigator.clipboard) navigator.clipboard.writeText(d.copy).then(() => toast("Copied")).catch(() => toast(d.copy));
    else toast(d.copy);
  }
});
$("openCart").onclick = openCart;
$("closeCart").onclick = closeCart;
$("search").addEventListener("input", render);
$("budgetSel").addEventListener("change", render);
$("sortSel").addEventListener("change", render);
$("brandSel").addEventListener("change", (e) => {
  activeBrand = e.target.value === "All brands" ? "All" : e.target.value;
  render();
});
$("sendWa").onclick = () => {
  const m = buildMessage();
  if (m) window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(m)}`, "_blank");
};
$("sendMail").onclick = () => {
  const m = buildMessage();
  if (m) location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent("Enquiry from " + $("name").value.trim())}&body=${encodeURIComponent(m)}`;
};

/* ---------- Banner slider ---------- */
let cur = 0, timer = null;

function slideVisual(s) {
  const alt = s.cat && PRODUCTS.find((p) => p.cat === s.cat && photo[p.id]);
  const src = s.image || (alt && photo[alt.id]);
  return src
    ? `<img src="${src}" alt="" data-scat="${s.cat || ""}" data-emoji="${s.emoji || ""}" onerror="slideImgFail(this)">`
    : `<span class="semo">${s.emoji || ""}</span>`;
}
function slideImgFail(img) {
  const p = PRODUCTS.find((x) => x.cat === img.dataset.scat && photo[x.id]);
  if (p && img.getAttribute("src") !== photo[p.id]) img.src = photo[p.id];
  else img.outerHTML = `<span class="semo">${img.dataset.emoji}</span>`;
}
function renderSlides() {
  $("slides").innerHTML = SLIDES.map((s, i) => `<div class="slide ${i === cur ? "active" : ""}" style="--from:${s.from};--to:${s.to}" aria-hidden="${i !== cur}">
      <div class="st"><span class="tag">${s.tag}</span><h2>${s.title}</h2><p>${s.text}</p>
        <button class="btn white" data-slide="${i}">${s.btn}</button></div>
      <div class="sv"><div class="card3">${slideVisual(s)}</div></div>
    </div>`).join("");
  $("dots").innerHTML = SLIDES.map((s, i) => `<button class="dot ${i === cur ? "on" : ""}" data-goto="${i}" aria-label="Show slide ${i + 1}"></button>`).join("");
}
function go(i) {
  cur = (i + SLIDES.length) % SLIDES.length;
  document.querySelectorAll(".slide").forEach((el, n) => { el.classList.toggle("active", n === cur); el.setAttribute("aria-hidden", n !== cur); });
  document.querySelectorAll(".dot").forEach((el, n) => el.classList.toggle("on", n === cur));
}
function stop() { clearInterval(timer); }
function play() {
  stop();
  if (SLIDES.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  timer = setInterval(() => go(cur + 1), SLIDE_SECONDS * 1000);
}
function slideAction(i) {
  const s = SLIDES[i];
  if (s.cat) {
    if (PRODUCTS.some((p) => p.cat === s.cat)) {
      activeCat = s.cat; renderCats(); renderBrands(); render();
      $("shop").scrollIntoView({ behavior: "smooth" });
    } else {   // nothing listed yet: let the customer ask on WhatsApp
      const m = `Hello ${SHOP.name}, do you have ${s.cat.toLowerCase()} in stock?`;
      window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(m)}`, "_blank");
    }
  } else if (s.link) {
    const t = document.querySelector(s.link);
    if (t) t.scrollIntoView({ behavior: "smooth" });
  }
}
{
  const w = $("slWrap");
  let x0 = null;
  w.addEventListener("mouseenter", stop);
  w.addEventListener("mouseleave", play);
  w.addEventListener("focusin", stop);
  w.addEventListener("focusout", play);
  w.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
  w.addEventListener("touchend", (e) => {
    if (x0 !== null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); }
    x0 = null; play();
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));
}

/* ---------- Light / dark mode ---------- */
const themeTick = $("themeTick");
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  themeTick.checked = t === "light";
  $("themeLabel").textContent = t === "light" ? "Light" : "Dark";
  try { localStorage.setItem("iq-theme", t); } catch (e) {}
}
themeTick.addEventListener("change", () => setTheme(themeTick.checked ? "light" : "dark"));
setTheme(document.documentElement.dataset.theme || "dark");
/* ---------- Sidebar: price + brand filters ---------- */
let priceMin = 0, priceMax = Infinity;
let animateNext = true;
const PRICE_CHIPS = [
  ["Under 5,000", 0, 5000],
  ["5,000 to 15,000", 5000, 15000],
  ["15,000 to 30,000", 15000, 30000],
  ["30,000 to 60,000", 30000, 60000],
  ["Above 60,000", 60000, Infinity]
];
function catTop() {
  const list = PRODUCTS.filter((p) => activeCat === "All" || p.cat === activeCat);
  const top = Math.max(0, ...list.flatMap((p) => p.variants.map((v) => v.price)));
  return Math.max(500, Math.ceil(top / 500) * 500);
}
function syncPrice(reset) {
  const top = catTop(), r = $("priceRange");
  if (reset) { priceMin = 0; priceMax = Infinity; animateNext = true; }
  r.max = top;
  r.step = top > 20000 ? 500 : 100;
  r.value = priceMax === Infinity ? top : Math.min(priceMax, top);
  $("pMinOut").textContent = money(priceMin);
  $("pMaxOut").textContent = priceMax === Infinity ? "No limit" : money(priceMax);
  $("priceChips").innerHTML = PRICE_CHIPS.filter(([, a]) => a < top)
    .map(([t, a, b]) => `<button class="pchip ${priceMin === a && priceMax === b ? "on" : ""}" data-prange="${a},${b}">${t}</button>`)
    .join("");
}
$("priceRange").addEventListener("input", (e) => {
  const v = Number(e.target.value);
  priceMax = v >= Number(e.target.max) ? Infinity : v;
  $("pMinOut").textContent = money(priceMin);
  $("pMaxOut").textContent = priceMax === Infinity ? "No limit" : money(priceMax);
  $("priceChips").querySelectorAll(".pchip").forEach((c) => c.classList.remove("on"));
  render();
});
$("sidebar").addEventListener("click", (e) => {
  const c = e.target.closest("[data-prange],[data-brand]");
  if (!c) return;
  animateNext = true;
  if (c.dataset.prange) {
    const [a, b] = c.dataset.prange.split(",").map(Number);
    const same = priceMin === a && priceMax === b;
    priceMin = same ? 0 : a; priceMax = same ? Infinity : b;
    syncPrice(false);
  } else {
    activeBrand = c.dataset.brand === "All brands" ? "All" : c.dataset.brand;
    renderBrands();
  }
  render();
});
$("sbReset").addEventListener("click", () => {
  activeBrand = "All"; syncPrice(true); renderBrands(); render();
});
// Phone: the Filters button opens the panel from the bottom
const sbOpen = (on) => document.body.classList.toggle("filters-open", on);
$("openFilters").addEventListener("click", () => sbOpen(true));
$("sbClose").addEventListener("click", () => sbOpen(false));
$("sbBackdrop").addEventListener("click", () => sbOpen(false));
/* ---------- Start ---------- */
const pay = payHtml();
["payBox", "drawerPay"].forEach((id) => {
  const el = $(id);
  if (!el) return;
  el.innerHTML = pay;
  if (!pay) el.hidden = true;
});
$("waFloat").href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent("Hello " + SHOP.name + ", I need help choosing a phone.")}`;
$("footContact").textContent = "WhatsApp: +" + SHOP.whatsapp + " • " + SHOP.email;
const q0 = new URLSearchParams(location.search).get("q");
if (q0) { $("search").value = q0; activeCat = "All"; }
renderCats();
renderBrands();
renderCart();
render();          // shows "Loading phones…" until photos are checked
renderSlides();
play();
Promise.resolve(loadPhotos()).then(() => {
  if (q0) $("shop").scrollIntoView({ behavior: "smooth" });
});
/* ---------- Events photo viewer ---------- */
(() => {
  const lb = document.createElement("div");
  lb.id = "lightbox";
  lb.innerHTML = '<button aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(lb);
  document.addEventListener("click", (e) => {
    const im = e.target.closest(".ev-grid img");
    if (im) { lb.querySelector("img").src = im.src; lb.classList.add("open"); return; }
    if (e.target.closest("#lightbox")) lb.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });
})();
/* Whatsapp button hides while scrolling down, returns when scrolling up */
(() => {
  const w = document.getElementById("waFloat"); if (!w) return;
  let Y = window.scrollY;
  window.addEventListener("scroll", () => {
    const n = window.scrollY;
    w.classList.toggle("away", n > Y && n > 300);
    Y = n;
  }, { passive: true });
})();