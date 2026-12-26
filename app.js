/* Warsha — made-to-order furniture catalogue for a fictional Cairo workshop.
   Every product, price and lead time here is invented. */

const FABRICS = [
  { id: "oat", name: "Oat linen", hex: "#d9c7a8", add: 0 },
  { id: "clay", name: "Clay weave", hex: "#b4683f", add: 450 },
  { id: "olive", name: "Olive bouclé", hex: "#7d8560", add: 900 },
  { id: "ink", name: "Ink velvet", hex: "#3c3a4a", add: 1250 },
  { id: "sand", name: "Sand canvas", hex: "#e6d8bf", add: 0 }
];

const SIZES = [
  { id: "small", name: "Small", factor: 0.85 },
  { id: "standard", name: "Standard", factor: 1 },
  { id: "large", name: "Large", factor: 1.24 }
];

const PRODUCTS = [
  {
    id: "p1", cat: "Seating", name: "Raml sofa", base: 21500, lead: "7 weeks",
    note: "Three-seat sofa, beech frame, removable covers.",
    art: "sofa", fabrics: ["oat", "clay", "olive", "ink"]
  },
  {
    id: "p2", cat: "Seating", name: "Hilal armchair", base: 9800, lead: "6 weeks",
    note: "Low armchair with a wide seat and a solid oak arm.",
    art: "chair", fabrics: ["oat", "clay", "sand", "ink"]
  },
  {
    id: "p3", cat: "Tables", name: "Sitt table", base: 12400, lead: "6 weeks",
    note: "Dining table for six, oak top on a steel base.",
    art: "table", fabrics: ["sand", "oat"]
  },
  {
    id: "p4", cat: "Tables", name: "Nuqta side table", base: 3400, lead: "4 weeks",
    note: "Round side table, solid beech, three heights.",
    art: "side", fabrics: ["sand"]
  },
  {
    id: "p5", cat: "Storage", name: "Khazan shelf", base: 14900, lead: "8 weeks",
    note: "Open shelving, five bays, wall-fixed.",
    art: "shelf", fabrics: ["sand", "oat"]
  },
  {
    id: "p6", cat: "Storage", name: "Sunduq sideboard", base: 18600, lead: "8 weeks",
    note: "Two-door sideboard with a soft-close hinge and cable cut-out.",
    art: "sideboard", fabrics: ["oat", "clay", "olive"]
  }
];

const money = n => new Intl.NumberFormat("en-EG").format(Math.round(n)) + " EGP";

/* ---------- artwork ---------- */

function art(kind, hex) {
  const wood = "#8d6547";
  const dark = "#5b3b2a";
  const fill = hex || "#d9c7a8";
  const wrap = (inner) =>
    '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
    '<rect width="400" height="300" fill="#efe4d4"/>' + inner +
    '<rect x="0" y="268" width="400" height="4" fill="#dccbb3"/></svg>';

  switch (kind) {
    case "sofa":
      return wrap(
        '<rect x="70" y="170" width="260" height="62" rx="14" fill="' + fill + '"/>' +
        '<rect x="70" y="128" width="260" height="48" rx="14" fill="' + fill + '" opacity=".85"/>' +
        '<rect x="86" y="232" width="14" height="30" rx="4" fill="' + dark + '"/>' +
        '<rect x="300" y="232" width="14" height="30" rx="4" fill="' + dark + '"/>' +
        '<rect x="176" y="140" width="4" height="80" fill="#00000018"/>'
      );
    case "chair":
      return wrap(
        '<rect x="130" y="150" width="140" height="70" rx="16" fill="' + fill + '"/>' +
        '<rect x="130" y="112" width="140" height="46" rx="16" fill="' + fill + '" opacity=".85"/>' +
        '<rect x="270" y="150" width="16" height="82" rx="8" fill="' + wood + '"/>' +
        '<rect x="144" y="220" width="12" height="34" rx="4" fill="' + dark + '"/>' +
        '<rect x="244" y="220" width="12" height="34" rx="4" fill="' + dark + '"/>'
      );
    case "table":
      return wrap(
        '<rect x="60" y="150" width="280" height="18" rx="8" fill="' + wood + '"/>' +
        '<rect x="88" y="168" width="14" height="96" rx="4" fill="' + dark + '"/>' +
        '<rect x="298" y="168" width="14" height="96" rx="4" fill="' + dark + '"/>' +
        '<rect x="88" y="246" width="224" height="10" rx="4" fill="' + dark + '" opacity=".7"/>'
      );
    case "side":
      return wrap(
        '<ellipse cx="200" cy="168" rx="86" ry="22" fill="' + wood + '"/>' +
        '<rect x="192" y="180" width="16" height="80" rx="6" fill="' + dark + '"/>' +
        '<ellipse cx="200" cy="262" rx="52" ry="12" fill="' + dark + '" opacity=".8"/>'
      );
    case "shelf":
      return wrap(
        '<rect x="80" y="80" width="240" height="180" rx="8" fill="none" stroke="' + wood + '" stroke-width="10"/>' +
        '<line x1="80" y1="140" x2="320" y2="140" stroke="' + wood + '" stroke-width="8"/>' +
        '<line x1="80" y1="200" x2="320" y2="200" stroke="' + wood + '" stroke-width="8"/>' +
        '<line x1="160" y1="80" x2="160" y2="260" stroke="' + wood + '" stroke-width="6"/>' +
        '<line x1="240" y1="80" x2="240" y2="260" stroke="' + wood + '" stroke-width="6"/>'
      );
    case "sideboard":
    default:
      return wrap(
        '<rect x="60" y="140" width="280" height="110" rx="10" fill="' + fill + '"/>' +
        '<line x1="200" y1="140" x2="200" y2="250" stroke="#00000022" stroke-width="3"/>' +
        '<circle cx="184" cy="195" r="5" fill="' + dark + '"/>' +
        '<circle cx="216" cy="195" r="5" fill="' + dark + '"/>' +
        '<rect x="76" y="250" width="12" height="20" rx="4" fill="' + dark + '"/>' +
        '<rect x="312" y="250" width="12" height="20" rx="4" fill="' + dark + '"/>'
      );
  }
}

/* ---------- state ---------- */

const state = {
  filter: "All",
  product: null,
  fabric: null,
  size: "standard",
  basket: []
};

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");

/* ---------- catalogue ---------- */

function renderFilters() {
  const cats = ["All"].concat([...new Set(PRODUCTS.map(p => p.cat))]);
  filters.innerHTML = "";
  cats.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.className = c === state.filter ? "is-active" : "";
    b.addEventListener("click", () => { state.filter = c; renderFilters(); renderGrid(); });
    filters.appendChild(b);
  });
}

function priceOf(product, fabricId, sizeId) {
  const fabric = FABRICS.find(f => f.id === fabricId) || FABRICS[0];
  const size = SIZES.find(s => s.id === sizeId) || SIZES[1];
  return Math.round((product.base + fabric.add) * size.factor);
}

function renderGrid() {
  grid.innerHTML = "";
  PRODUCTS.filter(p => state.filter === "All" || p.cat === state.filter).forEach(p => {
    const firstFabric = FABRICS.find(f => f.id === p.fabrics[0]);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<div class="card-art">' + art(p.art, firstFabric ? firstFabric.hex : "#d9c7a8") + "</div>" +
      '<div class="card-body">' +
        '<p class="card-cat">' + p.cat + "</p>" +
        "<h3>" + p.name + "</h3>" +
        '<p class="card-note">' + p.note + "</p>" +
        '<div class="card-foot">' +
          "<div><p class=\"card-price\">" + money(priceOf(p, p.fabrics[0], "standard")) + "</p>" +
          '<p class="card-from">from, standard size</p></div>' +
          '<button class="btn btn-ghost" type="button">Configure</button>' +
        "</div>" +
      "</div>";
    card.querySelector("button").addEventListener("click", () => openPanel(p));
    grid.appendChild(card);
  });
}

/* ---------- product panel ---------- */

const panel = document.getElementById("productPanel");
const panelArt = document.getElementById("panelArt");
const panelCat = document.getElementById("panelCat");
const panelTitle = document.getElementById("panelTitle");
const panelDesc = document.getElementById("panelDesc");
const swatches = document.getElementById("swatches");
const sizesEl = document.getElementById("sizes");
const panelPrice = document.getElementById("panelPrice");
const panelLead = document.getElementById("panelLead");

function openPanel(product) {
  state.product = product;
  state.fabric = product.fabrics[0];
  state.size = "standard";
  renderPanel();
  panel.hidden = false;
}

function renderPanel() {
  const p = state.product;
  if (!p) return;
  const fabric = FABRICS.find(f => f.id === state.fabric);
  panelArt.innerHTML = art(p.art, fabric.hex);
  panelCat.textContent = p.cat;
  panelTitle.textContent = p.name;
  panelDesc.textContent = p.note;

  swatches.innerHTML = "";
  p.fabrics.forEach(id => {
    const f = FABRICS.find(x => x.id === id);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "swatch" + (id === state.fabric ? " is-active" : "");
    b.style.background = f.hex;
    b.title = f.name + (f.add ? " (+" + money(f.add) + ")" : "");
    b.setAttribute("aria-label", f.name);
    b.addEventListener("click", () => { state.fabric = id; renderPanel(); });
    swatches.appendChild(b);
  });

  sizesEl.innerHTML = "";
  SIZES.forEach(s => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = s.id === state.size ? "is-active" : "";
    b.textContent = s.name;
    b.addEventListener("click", () => { state.size = s.id; renderPanel(); });
    sizesEl.appendChild(b);
  });

  panelPrice.textContent = money(priceOf(p, state.fabric, state.size));
  panelLead.textContent = p.lead + " from the order";
}

/* ---------- basket ---------- */

const basketDrawer = document.getElementById("basketDrawer");
const basketList = document.getElementById("basketList");
const basketEmpty = document.getElementById("basketEmpty");
const basketItems = document.getElementById("basketItems");
const basketTotal = document.getElementById("basketTotal");
const basketCount = document.getElementById("basketCount");
const placeOrder = document.getElementById("placeOrder");

function addToBasket() {
  const p = state.product;
  if (!p) return;
  const fabric = FABRICS.find(f => f.id === state.fabric);
  state.basket.push({
    id: p.id + "-" + state.fabric + "-" + state.size,
    name: p.name,
    fabric: fabric.name,
    size: SIZES.find(s => s.id === state.size).name,
    price: priceOf(p, state.fabric, state.size)
  });
  panel.hidden = true;
  renderBasket();
  basketDrawer.hidden = false;
}

function renderBasket() {
  basketList.innerHTML = "";
  state.basket.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML =
      "<div><strong>" + item.name + "</strong>" +
      '<p class="b-meta">' + item.size + " · " + item.fabric + " · " + money(item.price) + "</p>" +
      '<button class="b-remove" type="button">Remove</button></div>' +
      "<div>" + money(item.price) + "</div>";
    li.querySelector(".b-remove").addEventListener("click", () => {
      state.basket.splice(i, 1);
      renderBasket();
    });
    basketList.appendChild(li);
  });

  basketEmpty.hidden = state.basket.length > 0;
  basketItems.textContent = String(state.basket.length);
  basketCount.textContent = String(state.basket.length);
  const total = state.basket.reduce((s, x) => s + x.price, 0);
  basketTotal.textContent = money(total);
  placeOrder.disabled = state.basket.length === 0;
}

/* ---------- order ---------- */

const doneModal = document.getElementById("doneModal");
const doneLine = document.getElementById("doneLine");
const doneRef = document.getElementById("doneRef");
const doneTotal = document.getElementById("doneTotal");

function reference() {
  let n = "";
  for (let i = 0; i < 5; i++) n += Math.floor(Math.random() * 10);
  return "WSH-" + n;
}

placeOrder.addEventListener("click", () => {
  const total = state.basket.reduce((s, x) => s + x.price, 0);
  const count = state.basket.length;
  const names = state.basket.map(x => x.name).join(", ");
  doneLine.textContent = count + (count === 1 ? " piece" : " pieces") + ": " + names + ". The workshop will call to confirm the fabric before cutting.";
  doneRef.textContent = reference();
  doneTotal.textContent = money(total);
  basketDrawer.hidden = true;
  doneModal.hidden = false;
});

document.querySelector("[data-close-done]").addEventListener("click", () => {
  doneModal.hidden = true;
  state.basket = [];
  renderBasket();
});

/* ---------- wiring ---------- */

document.getElementById("addToBasket").addEventListener("click", addToBasket);
document.querySelector("[data-close-panel]").addEventListener("click", () => { panel.hidden = true; });
document.querySelector("[data-close-basket]").addEventListener("click", () => { basketDrawer.hidden = true; });
document.querySelector("[data-open-basket]").addEventListener("click", () => { renderBasket(); basketDrawer.hidden = false; });

[panel, basketDrawer, doneModal].forEach(el => {
  el.addEventListener("click", e => { if (e.target === el) el.hidden = true; });
});

renderFilters();
renderGrid();
renderBasket();
