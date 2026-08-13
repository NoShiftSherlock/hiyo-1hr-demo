/* hiyo × Vesper Commerce — 1-hour delivery mockup interactions */

// ---------- Product catalog (homepage grid) ----------
const PRODUCTS = [
  { line:"blackberry lemon",        name:"blackberry lemon",        img:"assets/can-blackberrylemon.jpg",        cal:30, abv:"0%", status:"in gopuff",   price:"$44.99", rating:"4.8 · 2,417", color:"#C2246E" },
  { line:"strawberry guava",        name:"strawberry guava",        img:"assets/can-strawberryguava.jpg",        cal:30, abv:"0%", status:"in gopuff",   price:"$44.99", rating:"4.8 · 2,106", color:"#E8547C" },
  { line:"peach mango",             name:"peach mango",             img:"assets/can-peachmango.jpg",             cal:30, abv:"0%", status:"in dashmart",  price:"$44.99", rating:"4.7 · 1,884", color:"#F2A03D" },
  { line:"watermelon lime",         name:"watermelon lime",         img:"assets/can-watermelonlime.jpg",         cal:30, abv:"0%", status:"",            price:"$44.99", rating:"4.7 · 1,502", color:"#E4574F" },
  { line:"pineapple coconut",       name:"pineapple coconut",       img:"assets/can-pineapplecoconut.jpg",       cal:30, abv:"0%", status:"",            price:"$44.99", rating:"4.6 · 1,133", color:"#F5C542" },
  { line:"passion fruit tangerine", name:"passion fruit tangerine", img:"assets/can-passionfruittangerine.jpg",  cal:30, abv:"0%", status:"new",         price:"$44.99", rating:"4.7 · 908",   color:"#F07B3F" },
  { line:"tropical pack",           name:"tropical pack",           img:"assets/pack-tropical.jpg",              cal:30, abv:"0%", status:"bundle",      price:"$44.99", rating:"4.9 · 1,240", color:"#7B2D6B" },
  { line:"the float flight",        name:"the float flight",        img:"assets/pack-floatflight.png",           cal:30, abv:"0%", status:"try it",      price:"$19.99", rating:"4.8 · 664",   color:"#46223F" },
];

function cardHTML(p) {
  const statusTag = p.status ? `<span class="tag status">${p.status}</span>` : "";
  return `
  <a class="card" href="product.html">
    <div class="thumb">
      <div class="badges">
        <span class="tag line"><span class="dot" style="background:${p.color}"></span> ${p.line}</span>
        ${statusTag}
        <span class="tag onehr">⚡ 1-hr</span>
      </div>
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
    </div>
    <div class="body">
      <div class="line-label">12 pack · 12 fl oz cans</div>
      <h3>${p.name}</h3>
      <div class="stats"><span><b>${p.cal}</b> cal</span><span><b>${p.abv}</b> abv</span><span><b>organic</b></span></div>
      <div class="rating">★ ${p.rating} reviews</div>
      <div class="foot">
        <span class="price">${p.price}</span>
        <button class="add" onclick="event.preventDefault();addToCart()">add</button>
      </div>
    </div>
  </a>`;
}

// ---------- On-demand catalog (hiyo now page) ----------
// Retailer flags below match live feeds: blackberry lemon is in both networks,
// strawberry guava is Gopuff only, peach mango is DashMart only.
const NOW_PRODUCTS = [
  { line:"blackberry lemon",        format:"single can", name:"blackberry lemon",        img:"assets/can-blackberrylemon.jpg",       size:"12 fl oz",     spec:"30", price:"$4.49",  color:"#C2246E", live:"in gopuff + dashmart near you" },
  { line:"strawberry guava",        format:"single can", name:"strawberry guava",        img:"assets/can-strawberryguava.jpg",       size:"12 fl oz",     spec:"30", price:"$4.49",  color:"#E8547C", live:"in gopuff near you" },
  { line:"peach mango",             format:"single can", name:"peach mango",             img:"assets/can-peachmango.jpg",            size:"12 fl oz",     spec:"30", price:"$4.49",  color:"#F2A03D", live:"in dashmart near you" },
  { line:"watermelon lime",         format:"single can", name:"watermelon lime",         img:"assets/can-watermelonlime.jpg",        size:"12 fl oz",     spec:"30", price:"$4.49",  color:"#E4574F" },
  { line:"blackberry lemon",        format:"4-pack",     name:"blackberry lemon",        img:"assets/can-blackberrylemon.jpg",       size:"4 × 12 fl oz", spec:"30", price:"$15.99", color:"#C2246E", live:"in gopuff + dashmart near you" },
  { line:"strawberry guava",        format:"4-pack",     name:"strawberry guava",        img:"assets/can-strawberryguava.jpg",       size:"4 × 12 fl oz", spec:"30", price:"$15.99", color:"#E8547C", live:"in gopuff near you" },
  { line:"passion fruit tangerine", format:"4-pack",     name:"passion fruit tangerine", img:"assets/can-passionfruittangerine.jpg", size:"4 × 12 fl oz", spec:"30", price:"$15.99", color:"#F07B3F" },
  { line:"tropical pack",           format:"6-pack",     name:"tropical pack",           img:"assets/pack-tropical.jpg",             size:"6 × 12 fl oz", spec:"30", price:"$22.99", color:"#7B2D6B" },
];

function nowCardHTML(p) {
  const liveTag = p.live ? `<span class="now-live">${p.live}</span>` : "";
  return `
  <div class="now-card">
    <div class="now-thumb">
      <button class="now-add" onclick="addToCart()" aria-label="Add ${p.name}">add</button>
      <span class="now-protein">${p.spec}<small>calories</small></span>
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
    </div>
    <div class="now-body">
      <div class="now-format"><span class="tag line"><span class="dot" style="background:${p.color}"></span> ${p.line}</span> · ${p.format}</div>
      <h3>${p.name}</h3>
      ${liveTag}
      <div class="now-foot"><span class="now-size">${p.size}</span><span class="now-price">${p.price}</span></div>
    </div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("prodGrid");
  if (grid) grid.innerHTML = PRODUCTS.map(cardHTML).join("");
  const nowGrid = document.getElementById("nowGrid");
  if (nowGrid) nowGrid.innerHTML = NOW_PRODUCTS.map(nowCardHTML).join("");
  const c = sessionStorage.getItem("cartCount");
  if (c) setCartCount(parseInt(c, 10));
});

// hiyo now address check -> reveal grid
function nowCheck() {
  const el = document.getElementById("nowAddrState");
  const grid = document.getElementById("nowGridWrap");
  if (el) el.classList.add("show");
  if (grid) grid.classList.add("show");
}

// ---------- Cart ----------
function setCartCount(n) {
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = n);
  sessionStorage.setItem("cartCount", n);
}
function addToCart() {
  const el = document.querySelector(".cart-count");
  const n = (el ? parseInt(el.textContent, 10) : 0) + 1;
  setCartCount(n);
  toast("added to cart · eligible for 1-hour delivery ⚡");
}

// ---------- Homepage address availability ----------
function checkAvailability() {
  const box = document.getElementById("availResult");
  if (box) box.classList.add("show");
}

// ---------- PDP: purchase modes ----------
function setMode(mode) {
  document.querySelectorAll(".buy-mode").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  const isOneHr = mode === "onehr";
  const mod = document.getElementById("onehrModule");
  const stdBenefits = document.getElementById("stdBenefits");
  const stdBuyRow = document.getElementById("stdBuyRow");
  if (mod) mod.style.display = isOneHr ? "block" : "none";
  if (stdBenefits) stdBenefits.style.display = isOneHr ? "none" : "grid";
  if (stdBuyRow) stdBuyRow.style.display = isOneHr ? "none" : "flex";
  const addBtn = document.getElementById("addBtn");
  if (addBtn && !isOneHr) {
    addBtn.textContent = mode === "subscribe" ? "subscribe — $40.49" : "add to cart — $44.99";
  }
}
function pdpCheck() {
  const a = document.getElementById("pdpAvail");
  if (a) a.style.display = "block";
}
let q = 1;
function qty(d) {
  q = Math.max(1, q + d);
  const el = document.getElementById("qtyVal");
  if (el) el.textContent = q;
}

// ---------- Checkout: shipping + plan + totals ----------
const CO = { subtotal: 89.98, tax: 7.97, ship: 7.0, shipLabel: "1-hour delivery" };

function selectShip(el) {
  document.querySelectorAll("#shipOpts .co-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  CO.ship = parseFloat(el.dataset.cost);
  CO.shipLabel = el.dataset.label || "shipping";
  const isOneHr = el.classList.contains("onehr");
  const note = document.getElementById("routeNote");
  if (note) note.style.display = isOneHr ? "flex" : "none";
  const eta = document.getElementById("etaBadge");
  if (eta) eta.style.display = isOneHr ? "inline-flex" : "none";
  updateCheckoutTotals();
}
function updateCheckoutTotals() {
  const total = CO.subtotal + CO.ship + CO.tax;
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set("sumShipLabel", CO.shipLabel);
  set("sumShip", CO.ship === 0 ? "FREE" : "$" + CO.ship.toFixed(2));
  set("sumTotal", "$" + total.toFixed(2));
  const inst = (total / 4).toFixed(2);
  set("instAmt", "$" + inst);
  const pb = document.getElementById("placeBtn");
  if (pb) pb.textContent = "place order · $" + total.toFixed(2);
}
function selectPlan(el) {
  document.querySelectorAll("#planOpts .co-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
}
function placeOrder() {
  const oneHr = document.querySelector("#shipOpts .co-opt.selected.onehr");
  toast(oneHr ? "order placed ⚡ routing to nearest store — arriving in ~45 min"
              : "order placed ✓ thanks — your hiyo order is confirmed.");
}
document.addEventListener("DOMContentLoaded", updateCheckoutTotals);

// ---------- Slide-out cart drawer + rewards meter ----------
const CART = { name: "blackberry lemon", line: "blackberry lemon", color: "#C2246E", img: "assets/can-blackberrylemon.jpg", unit: 44.99, qty: 2, sub: false };
const TIERS = [
  { key: "ship", label: "free shipping",  at: 2, pos: 16 },
  { key: "gift", label: "free glassware", at: 3, pos: 58 },
  { key: "cart", label: "free 12-pack",   at: 4, pos: 100 },
];

function injectCartDrawer() {
  if (document.getElementById("cartDrawer")) return;
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
    <aside class="cart-drawer" id="cartDrawer" aria-label="Your cart">
      <div class="cart-head">
        <h2>your cart <span id="cartQtyHead">(2)</span></h2>
        <button class="cart-close" onclick="closeCart()" aria-label="Close cart">✕</button>
      </div>
      <div class="meter">
        <div class="meter-tiers" id="meterTiers"></div>
        <div class="meter-track"><div class="meter-fill" id="meterFill"></div><div id="meterNodes"></div></div>
        <div class="meter-msg" id="meterMsg"></div>
      </div>
      <div class="cart-eligible"><span>⚡</span> <span>this item is eligible for <b>1-hour delivery</b> in los angeles.</span></div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-foot">
        <div class="cart-sub-toggle">
          <label><input type="checkbox" id="cartSub" onchange="toggleSub()" /> subscribe to your cart &amp; save.</label>
          <span class="save">save 10%</span>
        </div>
        <button class="cart-checkout" onclick="location.href='checkout.html'" id="cartCheckoutBtn">checkout — $89.98</button>
        <div class="cart-fineprint">taxes, discounts and shipping calculated at checkout.</div>
      </div>
    </aside>`;
  document.body.appendChild(wrap);
  renderCart();
}

function renderCart() {
  const q = CART.qty;
  const tiers = document.getElementById("meterTiers");
  if (tiers) tiers.innerHTML = TIERS.map(t => `<div class="meter-tier ${q >= t.at ? "done" : ""}">${t.label}</div>`).join("");
  const nodes = document.getElementById("meterNodes");
  if (nodes) nodes.innerHTML = TIERS.map(t => {
    const state = q >= t.at ? (q === t.at ? "current" : "done") : "";
    return `<div class="meter-node ${state}" style="left:${t.pos}%"><span class="lbl">${t.at} pack${t.at>1?"s":""}</span></div>`;
  }).join("");
  const fill = document.getElementById("meterFill");
  if (fill) {
    let pct = 6;
    if (q >= 4) pct = 100; else if (q === 3) pct = 58; else if (q === 2) pct = 16; else pct = 6;
    fill.style.width = pct + "%";
  }
  const msg = document.getElementById("meterMsg");
  if (msg) {
    if (q >= 4) msg.innerHTML = `🎉 you've unlocked a <b>free 12-pack</b>!`;
    else if (q === 3) msg.innerHTML = `add <b>1 more pack</b> to unlock a free 12-pack.`;
    else if (q === 2) msg.innerHTML = `<span class="bolt">✓</span> free shipping unlocked — add 1 more for <b>free glassware</b>.`;
    else msg.innerHTML = `add <b>1 more pack</b> for free shipping.`;
  }
  const body = document.getElementById("cartBody");
  if (body) body.innerHTML = `
    <div class="cart-line">
      <div class="im"><img src="${CART.img}" alt="" /></div>
      <div class="info">
        <div class="ln"><span class="dot" style="background:${CART.color}"></span> ${CART.line}</div>
        <h3>${CART.name}</h3>
        <div class="pr">$${CART.unit.toFixed(2)}&nbsp; | &nbsp;12 pack – 12 fl oz.</div>
        <div class="sub-row"><span>subscription:<br/>${CART.sub ? "subscribe & save 10%" : "one-time purchase"}</span><a href="#" onclick="event.preventDefault();toggleSubLink()">edit</a></div>
        <div class="qty-row2">
          <div class="cart-stepper"><button onclick="cartQty(-1)">−</button><span id="cartLineQty">${CART.qty}</span><button onclick="cartQty(1)">+</button></div>
          <button class="rm" onclick="cartRemove()">remove</button>
        </div>
      </div>
    </div>`;
  const factor = CART.sub ? 0.9 : 1;
  const total = CART.qty * CART.unit * factor;
  const head = document.getElementById("cartQtyHead");
  if (head) head.textContent = `(${CART.qty})`;
  const btn = document.getElementById("cartCheckoutBtn");
  if (btn) btn.textContent = `checkout — $${total.toFixed(2)}`;
  setCartCount(CART.qty);
}
function openCart() { injectCartDrawer(); requestAnimationFrame(() => { document.getElementById("cartOverlay").classList.add("open"); document.getElementById("cartDrawer").classList.add("open"); }); }
function closeCart() { const o=document.getElementById("cartOverlay"), d=document.getElementById("cartDrawer"); if(o)o.classList.remove("open"); if(d)d.classList.remove("open"); }
function cartQty(d) { CART.qty = Math.max(1, CART.qty + d); renderCart(); }
function cartRemove() { CART.qty = 1; renderCart(); }
function toggleSub() { CART.sub = document.getElementById("cartSub").checked; renderCart(); }
function toggleSubLink() { CART.sub = !CART.sub; const c=document.getElementById("cartSub"); if(c)c.checked=CART.sub; renderCart(); }

// ---------- Mobile hamburger menu ----------
function injectMobileMenu() {
  if (document.getElementById("mobileMenu")) return;
  const active = location.pathname.endsWith("hiyo-now.html") ? "hiyo-now" : "";
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div class="menu-overlay" id="menuOverlay" onclick="closeMenu()"></div>
    <nav class="mobile-menu" id="mobileMenu" aria-label="Menu">
      <div class="mm-head">
        <span class="mm-word">hiyo</span>
        <button class="mm-close" onclick="closeMenu()" aria-label="Close menu">✕</button>
      </div>
      <div class="mm-links">
        <a href="index.html#shop">shop all</a>
        <a href="index.html#shop">classic pack</a>
        <a href="index.html#shop">tropical pack</a>
        <a href="index.html#onehour">learn more</a>
        <a href="hiyo-now.html" class="${active === "hiyo-now" ? "active" : ""}">hiyo now</a>
      </div>
      <div class="mm-cta"><a href="hiyo-now.html" class="btn btn-white btn-block">⚡ check your address</a></div>
      <div class="mm-sub">
        <a href="#">store locator</a>
        <a href="#">get a taste</a>
        <a href="checkout.html" onclick="event.preventDefault();closeMenu();openCart()">cart</a>
      </div>
    </nav>`;
  document.body.appendChild(wrap);
}
function openMenu() { injectMobileMenu(); requestAnimationFrame(() => { document.getElementById("menuOverlay").classList.add("open"); document.getElementById("mobileMenu").classList.add("open"); }); }
function closeMenu() { const o = document.getElementById("menuOverlay"), m = document.getElementById("mobileMenu"); if (o) o.classList.remove("open"); if (m) m.classList.remove("open"); }

// ---------- tiny toast ----------
function toast(msg) {
  let t = document.getElementById("__toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "__toast";
    t.style.cssText = "position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#46223F;color:#fff;padding:13px 22px;border-radius:999px;font-family:var(--mono),monospace;font-size:13px;z-index:200;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:opacity .25s ease;";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.style.opacity = "0"; }, 2600);
}
