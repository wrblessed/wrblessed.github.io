// Catálogo WRBLESSED — lista de interesse, filtros e galeria.
// Dados estáticos: nenhum backend, nenhuma dependência.

const STORAGE_KEY = "wrblessed-list-v1";
// Lista vira mensagem pronta no WhatsApp da loja.
const WHATSAPP_NUMBER = "5531972014470";

const PRODUCTS = [
  {
    id: "chinelo-lacoste-branco",
    name: "Chinelo Lacoste Slide Branco",
    category: "chinelos",
    desc: "Slide em EVA macio, crocodilo aplicado na tira e palmilha texturizada.",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    sizeLabel: "Tamanho",
    price: 99.9,
    art: "assets/produtos/chinelo-lacoste-branco-1.jpg",
    gallery: ["assets/produtos/chinelo-lacoste-branco-1.jpg"],
  },
  {
    id: "chinelo-lacoste-preto",
    name: "Chinelo Lacoste Slide Preto",
    category: "chinelos",
    desc: "Slide em EVA macio, crocodilo aplicado na tira e palmilha texturizada.",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    sizeLabel: "Tamanho",
    price: 99.9,
    art: "assets/produtos/chinelo-lacoste-preto-1.jpg",
    gallery: ["assets/produtos/chinelo-lacoste-preto-1.jpg"],
  },
  {
    id: "camisa-peruana-azul-marinho",
    name: "Camisa Peruana Lacoste Azul Marinho",
    category: "peruanas",
    desc: "Tecido leve, logo grande aplicado nas costas e crocodilo bordado na barra. Peça única — 1 unidade.",
    sizes: ["GG"],
    sizeLabel: "Tamanho disponível",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-azul-marinho-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-azul-marinho-1.jpg"],
  },
  {
    id: "camisa-peruana-vermelha-azul",
    name: "Camisa Peruana Lacoste Vermelha",
    category: "peruanas",
    desc: "Vermelha com detalhes em azul, tecido leve e crocodilo bordado no peito. Peça única — 1 unidade.",
    sizes: ["M"],
    sizeLabel: "Tamanho disponível",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-vermelha-azul-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-vermelha-azul-1.jpg"],
  },
  {
    id: "camisa-peruana-vermelha-logo",
    name: "Camisa Peruana Lacoste Vermelha Logo",
    category: "peruanas",
    desc: "Vermelha com logo grande nas costas e crocodilo bordado na barra. Peça única — 1 unidade.",
    sizes: ["M"],
    sizeLabel: "Tamanho disponível",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-vermelha-logo-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-vermelha-logo-1.jpg"],
  },
  {
    id: "camisa-peruana-lacoste-branca-logo-preto",
    name: "Camisa Peruana Lacoste Branca Logo Preto",
    category: "peruanas",
    desc: "Branca com logo preto grande aplicado nas costas. Tecido leve e caimento solto.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-lacoste-branca-logo-preto-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-lacoste-branca-logo-preto-1.jpg"],
  },
  {
    id: "camisa-peruana-lacoste-branca-logo-verde",
    name: "Camisa Peruana Lacoste Branca Logo Verde",
    category: "peruanas",
    desc: "Branca com logo Lacoste verde e crocodilo em círculo nas costas.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-lacoste-branca-logo-verde-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-lacoste-branca-logo-verde-1.jpg"],
  },
  {
    id: "camisa-peruana-mizuno-branca",
    name: "Camisa Peruana Mizuno Branca",
    category: "peruanas",
    desc: "Branca com logo Mizuno azul e assinatura Japan Engineered nas costas.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-mizuno-branca-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-mizuno-branca-1.jpg"],
  },
  {
    id: "camisa-peruana-mizuno-azul-marinho",
    name: "Camisa Peruana Mizuno Azul Marinho",
    category: "peruanas",
    desc: "Azul-marinho com logo Mizuno e assinatura Japan Engineered nas costas.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-mizuno-azul-marinho-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-mizuno-azul-marinho-1.jpg"],
  },
  {
    id: "camisa-peruana-lacoste-azul-marinho-logo-branco",
    name: "Camisa Peruana Lacoste Azul Marinho Logo Branco",
    category: "peruanas",
    desc: "Azul-marinho com logo Lacoste branco e crocodilo em círculo nas costas.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-lacoste-azul-marinho-logo-branco-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-lacoste-azul-marinho-logo-branco-1.jpg"],
  },
  {
    id: "camisa-peruana-lacoste-azul-claro",
    name: "Camisa Peruana Lacoste Azul Claro",
    category: "peruanas",
    desc: "Azul-claro com logo Lacoste branco e crocodilo em círculo nas costas.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-lacoste-azul-claro-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-lacoste-azul-claro-1.jpg"],
  },
  {
    id: "camisa-peruana-lacoste-verde",
    name: "Camisa Peruana Lacoste Verde",
    category: "peruanas",
    desc: "Verde musgo com logo Lacoste e crocodilo bordados no peito.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-lacoste-verde-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-lacoste-verde-1.jpg"],
  },
  {
    id: "camisa-peruana-lacoste-branca-logo-pequeno",
    name: "Camisa Peruana Lacoste Branca Logo Pequeno",
    category: "peruanas",
    desc: "Branca com logo Lacoste verde pequeno aplicado nas costas.",
    sizes: ["M", "G", "GG"],
    sizeLabel: "Tamanho",
    price: 89.99,
    priceNote: "2 por R$ 119,99",
    promo: { qty: 2, price: 119.99 },
    art: "assets/produtos/camisa-peruana-lacoste-branca-logo-pequeno-1.jpg",
    gallery: ["assets/produtos/camisa-peruana-lacoste-branca-logo-pequeno-1.jpg"],
  },
  {
    id: "regata-dri-fit",
    name: "Regata Dri Fit",
    category: "regatas",
    desc: "Malha dri fit lisa, alças finas.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/regata-dri-fit-1.jpg",
    gallery: [
      "assets/produtos/regata-dri-fit-1.jpg",
      "assets/produtos/regata-dri-fit-2.jpg",
      "assets/produtos/regata-dri-fit-3.jpg",
      "assets/produtos/regata-dri-fit-4.jpg",
    ],
  },
  {
    id: "regata-canelada",
    name: "Regata Canelada",
    category: "regatas",
    desc: "Canelada, modelagem ajustada ao corpo.",
    sizes: ["P", "M", "G", "GG"],
    art: "assets/produtos/regata-canelada-1.jpg",
    gallery: [
      "assets/produtos/regata-canelada-1.jpg",
      "assets/produtos/regata-canelada-2.jpg",
      "assets/produtos/regata-canelada-3.jpg",
      "assets/produtos/regata-canelada-4.jpg",
    ],
  },
  {
    id: "camiseta-pima",
    name: "Camiseta Pima",
    category: "camisetas",
    desc: "Malha fio 40.1 com elastano, estampa bordada.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/camiseta-pima-1.jpg",
    gallery: [
      "assets/produtos/camiseta-pima-1.jpg",
      "assets/produtos/camiseta-pima-2.jpg",
      "assets/produtos/camiseta-pima-3.jpg",
      "assets/produtos/camiseta-pima-4.jpg",
    ],
  },
  {
    id: "camisa-30-1",
    name: "Camisa Malha 30.1",
    category: "camisetas",
    desc: "Malha 30.1, estampas variadas.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/camisa-30-1-1.jpg",
    gallery: [
      "assets/produtos/camisa-30-1-1.jpg",
      "assets/produtos/camisa-30-1-2.jpg",
      "assets/produtos/camisa-30-1-3.jpg",
      "assets/produtos/camisa-30-1-4.jpg",
      "assets/produtos/camisa-30-1-5.jpg",
      "assets/produtos/camisa-30-1-6.jpg",
    ],
  },
  {
    id: "camisa-tailandesa",
    name: "Camisa Tailandesa",
    category: "camisetas",
    desc: "Padrão tailandesa 1.1, tecido leve.",
    sizes: ["P", "M", "G", "GG", "G1"],
    art: "assets/produtos/camisa-tailandesa-1.jpg",
    gallery: [
      "assets/produtos/camisa-tailandesa-1.jpg",
      "assets/produtos/camisa-tailandesa-2.jpg",
    ],
  },
  {
    id: "camisa-lacoste-pima",
    name: "Camisa Lacoste Pima",
    category: "camisetas",
    desc: "Malha pima, com etiqueta e sacola.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/camisa-lacoste-pima-1.jpg",
    gallery: [
      "assets/produtos/camisa-lacoste-pima-1.jpg",
      "assets/produtos/camisa-lacoste-pima-2.jpg",
      "assets/produtos/camisa-lacoste-pima-3.jpg",
      "assets/produtos/camisa-lacoste-pima-4.jpg",
      "assets/produtos/camisa-lacoste-pima-5.jpg",
      "assets/produtos/camisa-lacoste-pima-6.jpg",
    ],
  },
  {
    id: "polo-pique",
    name: "Polo Piquê",
    category: "polos",
    desc: "Piquê duplo com 3% de elastano.",
    sizes: ["G", "GG"],
    art: "assets/produtos/polo-pique-1.jpg",
    gallery: [
      "assets/produtos/polo-pique-1.jpg",
      "assets/produtos/polo-pique-2.jpg",
      "assets/produtos/polo-pique-3.jpg",
      "assets/produtos/polo-pique-4.jpg",
    ],
  },
  {
    id: "bermudao-elastano",
    name: "Bermudão Elastano",
    category: "bermudas",
    desc: "Bolso lateral e cordinha na cintura.",
    sizes: ["M", "G", "GG", "EXG"],
    art: "assets/produtos/bermudao-elastano-1.jpg",
    gallery: [
      "assets/produtos/bermudao-elastano-1.jpg",
      "assets/produtos/bermudao-elastano-2.jpg",
      "assets/produtos/bermudao-elastano-3.jpg",
      "assets/produtos/bermudao-elastano-4.jpg",
      "assets/produtos/bermudao-elastano-5.jpg",
      "assets/produtos/bermudao-elastano-6.jpg",
    ],
  },
  {
    id: "bermuda-elastano",
    name: "Bermuda Elastano",
    category: "bermudas",
    desc: "Bolso lateral, cordinha e símbolo emborrachado.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/bermuda-elastano-1.jpg",
    gallery: [
      "assets/produtos/bermuda-elastano-1.jpg",
      "assets/produtos/bermuda-elastano-2.jpg",
      "assets/produtos/bermuda-elastano-3.jpg",
      "assets/produtos/bermuda-elastano-4.jpg",
      "assets/produtos/bermuda-elastano-5.jpg",
      "assets/produtos/bermuda-elastano-6.jpg",
    ],
  },
  {
    id: "short-praia",
    name: "Short Praia",
    category: "bermudas",
    desc: "Tactel, cordinha e bolso lateral.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/short-praia-1.jpg",
    gallery: [
      "assets/produtos/short-praia-1.jpg",
      "assets/produtos/short-praia-2.jpg",
      "assets/produtos/short-praia-3.jpg",
      "assets/produtos/short-praia-4.jpg",
      "assets/produtos/short-praia-5.jpg",
      "assets/produtos/short-praia-6.jpg",
    ],
  },
  {
    id: "calca-jeans",
    name: "Calça Jeans",
    category: "calcas",
    desc: "Modelo jogador, lavagens variadas.",
    sizes: ["38", "40", "42", "44", "46", "48"],
    art: "assets/produtos/calca-jeans-1.jpg",
    gallery: [
      "assets/produtos/calca-jeans-1.jpg",
      "assets/produtos/calca-jeans-2.jpg",
      "assets/produtos/calca-jeans-3.jpg",
      "assets/produtos/calca-jeans-4.jpg",
      "assets/produtos/calca-jeans-5.jpg",
      "assets/produtos/calca-jeans-6.jpg",
    ],
  },
  {
    id: "conjunto-dry-fit",
    name: "Conjunto Dry Fit",
    category: "conjuntos",
    desc: "Camiseta e bermuda em dry fit.",
    sizes: ["P", "M", "G", "GG"],
    art: "assets/produtos/conjunto-dry-fit-1.jpg",
    gallery: [
      "assets/produtos/conjunto-dry-fit-1.jpg",
      "assets/produtos/conjunto-dry-fit-2.jpg",
      "assets/produtos/conjunto-dry-fit-3.jpg",
      "assets/produtos/conjunto-dry-fit-4.jpg",
      "assets/produtos/conjunto-dry-fit-5.jpg",
      "assets/produtos/conjunto-dry-fit-6.jpg",
    ],
  },
  {
    id: "corta-vento",
    name: "Corta Vento",
    category: "jaquetas",
    desc: "Símbolo refletivo e bolso lateral.",
    sizes: ["M", "G", "GG"],
    art: "assets/produtos/corta-vento-1.jpg",
    gallery: [
      "assets/produtos/corta-vento-1.jpg",
      "assets/produtos/corta-vento-2.jpg",
      "assets/produtos/corta-vento-3.jpg",
    ],
  },
];

const CATEGORIES = [
  ["tudo", "Tudo"],
  ["camisetas", "Camisetas"],
  ["peruanas", "Camisas Peruanas"],
  ["polos", "Polos"],
  ["regatas", "Regatas"],
  ["bermudas", "Bermudas"],
  ["calcas", "Calças"],
  ["conjuntos", "Conjuntos"],
  ["jaquetas", "Jaquetas"],
  ["chinelos", "Chinelos"],
];

const state = {
  category: "tudo",
  query: "",
  /** @type {{id:string,size:string,qty:number}[]} */
  list: loadList(),
  lightbox: { id: null, index: 0 },
};

const el = (sel) => document.querySelector(sel);
const grid = el("#grid");
const filters = el("#filters");
const emptyMsg = el("#empty");
const resultCount = el("#resultCount");
const listCount = el("#listCount");
const listItems = el("#listItems");
const cartSummary = el("#cartSummary");
const drawer = el("#drawer");
const backdrop = el("#backdrop");
const toastEl = el("#toast");
const lightbox = el("#lightbox");
const lbImg = el("#lbImg");
const lbName = el("#lbName");
const lbDesc = el("#lbDesc");
const lbCount = el("#lbCount");
const productById = (id) => PRODUCTS.find((p) => p.id === id);
const money = (value) => `R$ ${value.toFixed(2).replace(".", ",")}`;

/* ---------------- totais / promoções ---------------- */

function cartTotals() {
  let subtotal = 0;
  let hasUnpriced = false;
  const groups = new Map();

  for (const it of state.list) {
    const p = productById(it.id);
    if (!p) continue;
    if (p.price == null) {
      hasUnpriced = true;
      continue;
    }
    subtotal += p.price * it.qty;
    if (p.promo) {
      const key = `${p.promo.qty}:${p.promo.price}`;
      const g = groups.get(key) || { qty: 0, normal: 0, unit: p.price, promo: p.promo };
      g.qty += it.qty;
      g.normal += p.price * it.qty;
      g.unit = Math.max(g.unit, p.price);
      groups.set(key, g);
    }
  }

  let discount = 0;
  const promos = [];
  for (const g of groups.values()) {
    const sets = Math.floor(g.qty / g.promo.qty);
    if (!sets) continue;
    const promoTotal = sets * g.promo.price + (g.qty - sets * g.promo.qty) * g.unit;
    const saved = Math.max(0, g.normal - promoTotal);
    if (saved > 0) {
      discount += saved;
      promos.push({ label: `${g.promo.qty} por ${money(g.promo.price)}`, discount: saved });
    }
  }

  return { subtotal, discount, total: subtotal - discount, promos, hasUnpriced };
}

/* ---------------- persistência ---------------- */

function loadList() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(raw)
      ? raw.filter((it) => it && productById(it.id) && it.qty > 0)
      : [];
  } catch {
    return [];
  }
}

function saveList() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.list));
  } catch {
    /* modo privado: segue só em memória */
  }
}

/* ---------------- catálogo ---------------- */

function visibleProducts() {
  const q = state.query.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const byCat = state.category === "tudo" || p.category === state.category;
    const byQuery = !q || `${p.name} ${p.desc} ${p.category}`.toLowerCase().includes(q);
    return byCat && byQuery;
  });
}

function renderFilters() {
  filters.innerHTML = CATEGORIES.map(
    ([id, label]) =>
      `<button class="chip" role="tab" type="button" data-cat="${id}" aria-selected="${id === state.category}">${label}</button>`
  ).join("");
}

function cardHTML(p) {
  const sizes = p.sizes
    .map(
      (s, i) =>
        `<button class="size" type="button" data-size="${s}" aria-pressed="${i === 0}">${s}</button>`
    )
    .join("");
  const hasPrice = p.price != null;
  return `
    <article class="card" data-id="${p.id}">
      <div class="card-media-wrap">
        <button class="card-media" type="button" data-open="${p.id}" aria-label="Ver fotos de ${p.name}">
          <span class="media-frame">
            <span class="media-bg" style="background-image:url('${p.art}')" aria-hidden="true"></span>
            <img class="media-img" src="${p.art}" alt="${p.name}" loading="lazy" width="400" height="480" />
            ${p.priceNote ? `<span class="tag">Oferta</span>` : ""}
          </span>
          <span class="photos">${p.gallery.length} ${p.gallery.length > 1 ? "fotos" : "foto"}</span>
        </button>
      </div>
      <div class="card-body">
        <h3 class="card-name">${p.name}</h3>
        <p class="card-price${hasPrice ? "" : " consult"}">${
          hasPrice ? money(p.price) : "Sob consulta"
        }</p>
        ${p.priceNote ? `<p class="card-note">${p.priceNote}</p>` : ""}
        ${p.sizeLabel ? `<p class="size-label">${p.sizeLabel}</p>` : ""}
        <div class="sizes">${sizes}</div>
        <button class="btn primary card-add" type="button" data-add="${p.id}">Adicionar</button>
      </div>
    </article>`;
}

function sectionHTML(label, items, seeAllCat) {
  const head = seeAllCat
    ? `<button class="see-all" type="button" data-see-all="${seeAllCat}">Ver tudo (${items.length})</button>`
    : `<span class="see-all static">${items.length} ${items.length > 1 ? "peças" : "peça"}</span>`;
  return `
    <section class="cat-section">
      <div class="cat-head">
        <h2>${label}</h2>
        ${head}
      </div>
      <div class="row${seeAllCat ? "" : " wrap"}">${items.map(cardHTML).join("")}</div>
    </section>`;
}

function renderGrid() {
  const list = visibleProducts();
  const q = state.query.trim();

  if (!list.length) {
    grid.innerHTML = "";
    emptyMsg.hidden = false;
    resultCount.hidden = true;
    return;
  }
  emptyMsg.hidden = true;

  if (state.category === "tudo" && !q) {
    grid.innerHTML = CATEGORIES.filter(([id]) => id !== "tudo")
      .map(([id, label]) => {
        const items = list.filter((p) => p.category === id);
        return items.length ? sectionHTML(label, items, id) : "";
      })
      .join("");
    resultCount.hidden = false;
    resultCount.textContent = `${list.length} peças no catálogo`;
    return;
  }

  const active = CATEGORIES.find(([id]) => id === state.category)?.[1];
  const label = q ? `Busca: “${q}”` : active ?? "Catálogo";
  grid.innerHTML = sectionHTML(label, list, null);
  resultCount.hidden = false;
  resultCount.textContent = q
    ? `${list.length} ${list.length > 1 ? "resultados" : "resultado"}`
    : `em ${active}`;
}

/* ---------------- galeria ---------------- */

function openLightbox(id, index = 0) {
  const p = productById(id);
  if (!p) return;
  state.lightbox = { id, index };
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  paintLightbox();
  el("#lbClose").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = drawer.classList.contains("open") ? "hidden" : "";
  state.lightbox = { id: null, index: 0 };
}

function stepLightbox(delta) {
  const p = productById(state.lightbox.id);
  if (!p) return;
  const n = p.gallery.length;
  state.lightbox.index = (state.lightbox.index + delta + n) % n;
  paintLightbox();
}

function paintLightbox() {
  const p = productById(state.lightbox.id);
  if (!p) return;
  const i = state.lightbox.index;
  lbImg.src = p.gallery[i];
  lbImg.alt = `${p.name} — foto ${i + 1}`;
  lbName.textContent = p.name;
  if (lbDesc) lbDesc.textContent = p.desc || "";
  lbCount.textContent = `${i + 1} / ${p.gallery.length}`;
  const multi = p.gallery.length > 1;
  lightbox.querySelectorAll("[data-lb-prev], [data-lb-next]").forEach((b) => {
    b.hidden = !multi;
  });
  lightbox.querySelectorAll("[data-lb-dot]").forEach((b) => {
    b.setAttribute("aria-current", String(Number(b.dataset.lbDot) === i));
  });
}

/* ---------------- lista de interesse ---------------- */

function listUnits() {
  return state.list.reduce((n, it) => n + it.qty, 0);
}

function addToList(id, size) {
  const key = state.list.find((it) => it.id === id && it.size === size);
  if (key) key.qty += 1;
  else state.list.push({ id, size, qty: 1 });
  saveList();
  renderList();
  const p = productById(id);
  let promoApplied = false;
  if (p.promo) {
    const qty = state.list
      .filter((it) => {
        const other = productById(it.id);
        return (
          other?.promo &&
          other.promo.qty === p.promo.qty &&
          other.promo.price === p.promo.price
        );
      })
      .reduce((n, it) => n + it.qty, 0);
    promoApplied = qty > 0 && qty % p.promo.qty === 0;
  }
  toast(`${p.name} · ${size} na lista${promoApplied ? " — promoção aplicada" : ""}`);
}

function setQty(id, size, delta) {
  const it = state.list.find((x) => x.id === id && x.size === size);
  if (!it) return;
  it.qty += delta;
  if (it.qty <= 0) state.list = state.list.filter((x) => x !== it);
  saveList();
  renderList();
}

function renderList() {
  const units = listUnits();
  listCount.textContent = String(units);
  listCount.style.display = units ? "" : "none";

  if (!state.list.length) {
    listItems.innerHTML = `<p class="cart-empty">Sua lista está vazia.<br />Escolha as peças do catálogo.</p>`;
  } else {
    listItems.innerHTML = state.list
      .map((it, idx) => {
        const p = productById(it.id);
        if (!p) return "";
        return `
        <div class="cart-item" data-idx="${idx}">
          <img src="${p.art}" alt="" width="64" height="76" />
          <div>
            <h4>${p.name}</h4>
            <p class="meta">${p.sizeLabel ? `${p.sizeLabel}: ` : "Tamanho "}${it.size}</p>
            ${p.price != null ? `<p class="unit">${money(p.price)} cada</p>` : ""}
            ${p.promo ? `<p class="promo-tag">${p.promo.qty} por ${money(p.promo.price)}</p>` : ""}
            <div class="qty">
              <button type="button" data-dec="${idx}" aria-label="Diminuir quantidade">−</button>
              <span>${it.qty}</span>
              <button type="button" data-inc="${idx}" aria-label="Aumentar quantidade">+</button>
            </div>
          </div>
          <button class="remove" type="button" data-remove="${idx}">remover</button>
        </div>`;
      })
      .join("");
  }

  const t = cartTotals();
  cartSummary.hidden = !t.subtotal;
  if (t.subtotal) {
    cartSummary.innerHTML = `
      <div class="sum-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      ${t.promos
        .map(
          (pr) =>
            `<div class="sum-row discount"><span>Promoção ${pr.label}</span><span>− ${money(
              pr.discount
            )}</span></div>`
        )
        .join("")}
      <div class="sum-row total"><span>Total</span><span>${money(t.total)}</span></div>
      ${
        t.hasUnpriced
          ? `<p class="sum-note">Peças sob consulta não entram no total.</p>`
          : ""
      }
    `;
  }

  el("#checkout").disabled = state.list.length === 0;
}

function openList() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  el("#cartClose").focus();
}

function closeList() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
  if (lightbox.hidden) document.body.style.overflow = "";
}

/* ---------------- pedido no WhatsApp ---------------- */

function buildOrderMessage() {
  const items = state.list.map((it) => {
    const p = productById(it.id);
    return `• ${it.qty}x ${p.name} — Tam ${it.size}${
      p.price != null ? ` — ${money(p.price)} cada` : ""
    }`;
  });
  const notes = [
    ...new Set(state.list.map((it) => productById(it.id)?.orderNote).filter(Boolean)),
  ];
  const t = cartTotals();
  const totals = t.subtotal
    ? t.discount > 0
      ? [
          "",
          `Subtotal: ${money(t.subtotal)}`,
          ...t.promos.map((pr) => `Promoção ${pr.label}: − ${money(pr.discount)}`),
          `Total: ${money(t.total)}`,
          ...(t.hasUnpriced
            ? ["Peças sob consulta: valores confirmados no atendimento."]
            : []),
        ]
      : [
          "",
          `Total: ${money(t.total)}`,
          ...(t.hasUnpriced
            ? ["Peças sob consulta: valores confirmados no atendimento."]
            : []),
        ]
    : [];
  return [
    "Olá! Vi o catálogo da WRBLESSED e quero estas peças:",
    "",
    ...items,
    ...(notes.length ? ["", ...notes] : []),
    ...totals,
    "",
    "Pode me confirmar disponibilidade, valores e como sigo?",
  ].join("\n");
}

function buildOrderUrl() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage())}`;
}

function checkoutOnWhatsApp() {
  if (!state.list.length) {
    toast("Sua lista está vazia");
    return;
  }
  window.open(buildOrderUrl(), "_blank", "noopener");
  toast("Abrindo o WhatsApp com a lista");
}

/* ---------------- toast ---------------- */

let toastTimer = 0;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

/* ---------------- eventos ---------------- */

filters.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  state.category = btn.dataset.cat;
  filters.querySelectorAll(".chip").forEach((c) => {
    c.setAttribute("aria-selected", String(c === btn));
  });
  renderGrid();
  el("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll("a[data-cat]").forEach((a) => {
  a.addEventListener("click", () => {
    state.category = a.dataset.cat;
    state.query = "";
    el("#search").value = "";
    renderFilters();
    renderGrid();
  });
});

el("#search").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderGrid();
});

grid.addEventListener("click", (e) => {
  const seeAll = e.target.closest("[data-see-all]");
  if (seeAll) {
    state.category = seeAll.dataset.seeAll;
    state.query = "";
    el("#search").value = "";
    renderFilters();
    renderGrid();
    el("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const media = e.target.closest("[data-open]");
  if (media) {
    openLightbox(media.dataset.open, 0);
    return;
  }
  const sizeBtn = e.target.closest(".size");
  if (sizeBtn) {
    const card = sizeBtn.closest(".card");
    card.querySelector(".sizes").classList.remove("hint");
    card.querySelectorAll(".size").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === sizeBtn));
    });
    return;
  }
  const addBtn = e.target.closest("[data-add]");
  if (!addBtn) return;
  const card = addBtn.closest(".card");
  const chosen = card.querySelector('.size[aria-pressed="true"]');
  if (!chosen) {
    card.querySelector(".sizes").classList.add("hint");
    toast("Escolha um tamanho primeiro");
    return;
  }
  addToList(addBtn.dataset.add, chosen.dataset.size);
});

lightbox.addEventListener("click", (e) => {
  if (e.target.closest("[data-lb-close]")) {
    closeLightbox();
    return;
  }
  if (e.target.closest("[data-lb-prev]")) {
    stepLightbox(-1);
    return;
  }
  if (e.target.closest("[data-lb-next]")) {
    stepLightbox(1);
    return;
  }
  const dot = e.target.closest("[data-lb-dot]");
  if (dot) {
    state.lightbox.index = Number(dot.dataset.lbDot);
    paintLightbox();
  }
});

listItems.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  const rem = e.target.closest("[data-remove]");
  if (inc) {
    const it = state.list[Number(inc.dataset.inc)];
    if (it) setQty(it.id, it.size, +1);
  } else if (dec) {
    const it = state.list[Number(dec.dataset.dec)];
    if (it) setQty(it.id, it.size, -1);
  } else if (rem) {
    const it = state.list[Number(rem.dataset.remove)];
    if (it) {
      state.list = state.list.filter((x) => x !== it);
      saveList();
      renderList();
    }
  }
});

el("#cartOpen").addEventListener("click", openList);
el("#cartClose").addEventListener("click", closeList);
el("#checkout").addEventListener("click", checkoutOnWhatsApp);
backdrop.addEventListener("click", closeList);

document.addEventListener("keydown", (e) => {
  if (!lightbox.hidden) {
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightbox(-1);
    else if (e.key === "ArrowRight") stepLightbox(1);
    return;
  }
  if (e.key === "Escape" && drawer.classList.contains("open")) closeList();
});

/* ---------------- boot ---------------- */

// Hero: só os kits entram no carrossel (produtos com "kit" no nome).
// Cada kit entra com todas as fotos da galeria.
const KIT_PRODUCTS = PRODUCTS.filter((p) => /kit/i.test(p.name));
// Fotos de kit que aparecem só no carrossel (sem produto e sem valor).
const HERO_LOOKS = [
  "assets/produtos/kit-lacoste-vermelho-1.jpg",
  "assets/produtos/kit-lacoste-branco-1.jpg",
  "assets/produtos/kit-lacoste-branco-2.jpg",
];
const HERO_ARTS = [
  ...new Set([
    ...HERO_LOOKS,
    ...KIT_PRODUCTS.flatMap((p) => (p.gallery && p.gallery.length ? p.gallery : [p.art])),
  ]),
];
const HERO_INTERVAL_MS = 4500;
const HERO_FADE_MS = 280;

function rotateHero() {
  const img = document.getElementById("heroArt");
  if (!img || !HERO_ARTS.length) return;
  // O carrossel começa sempre por um kit.
  if (img.getAttribute("src") !== HERO_ARTS[0]) img.src = HERO_ARTS[0];
  // Pré-carrega as fotos para a troca não piscar vazio.
  HERO_ARTS.forEach((src) => {
    const pre = new Image();
    pre.src = src;
  });
  if (HERO_ARTS.length < 2) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let current = HERO_ARTS[0];
  setInterval(() => {
    const pool = HERO_ARTS.filter((src) => src !== current);
    const next = pool[Math.floor(Math.random() * pool.length)];
    current = next;
    // sai em fade, troca o src no escuro, volta em fade
    img.classList.add("is-out");
    setTimeout(() => {
      img.src = next;
      const reveal = () => setTimeout(() => img.classList.remove("is-out"), 20);
      if (img.complete) reveal();
      else img.onload = reveal;
    }, HERO_FADE_MS);
  }, HERO_INTERVAL_MS);
}

rotateHero();

renderFilters();
renderGrid();
renderList();

// Superfície para teste manual no console / automação.
window.__shop = {
  products: PRODUCTS,
  state,
  addToList,
  setQty,
  renderGrid,
  renderList,
  openList,
  closeList,
  openLightbox,
  closeLightbox,
  stepLightbox,
  buildOrderMessage,
  buildOrderUrl,
  checkoutOnWhatsApp,
  selectCategory(cat) {
    state.category = cat;
    renderFilters();
    renderGrid();
  },
};
