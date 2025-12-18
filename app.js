const state = {
  products: [],
  filtered: [],
};

function moneyGBP(n){
  return new Intl.NumberFormat("en-GB", {style:"currency", currency:"GBP"}).format(n);
}

function el(id){ return document.getElementById(id); }

function renderProducts(list){
  const grid = el("grid");
  grid.innerHTML = "";
  if(!list.length){
    grid.innerHTML = `<div class="notice"><strong>No matches.</strong> Try a different search or category.</div>`;
    return;
  }
  for(const p of list){
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${escapeHtml(p.name)}"/>
      <div class="body">
        <div class="meta">
          <div>
            <div class="title">${escapeHtml(p.name)}</div>
            <div class="small">${escapeHtml(p.category)}</div>
          </div>
          <div class="price">${moneyGBP(p.price_gbp)}</div>
        </div>
        <div class="desc">${escapeHtml(p.description)}</div>
        <div class="actions">
          <a class="btn primary" href="${p.payment_link}" target="_blank" rel="noopener">Buy now</a>
          <a class="btn" href="#contact" data-enquire="${p.name}">Enquire</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  }
}

function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function applyFilters(){
  const q = (el("q").value || "").trim().toLowerCase();
  const cat = el("cat").value;
  const sort = el("sort").value;

  let out = [...state.products];

  if(cat !== "All"){
    out = out.filter(p => p.category === cat);
  }
  if(q){
    out = out.filter(p => (p.name + " " + p.description).toLowerCase().includes(q));
  }

  if(sort === "price_asc") out.sort((a,b)=>a.price_gbp-b.price_gbp);
  if(sort === "price_desc") out.sort((a,b)=>b.price_gbp-a.price_gbp);
  if(sort === "name_asc") out.sort((a,b)=>a.name.localeCompare(b.name));

  state.filtered = out;
  renderProducts(out);
}

async function init(){
  const res = await fetch("products.json", {cache:"no-store"});
  state.products = await res.json();

  // Populate category dropdown from products
  const categories = Array.from(new Set(state.products.map(p=>p.category))).sort();
  const catSelect = el("cat");
  for(const c of categories){
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    catSelect.appendChild(opt);
  }

  el("q").addEventListener("input", applyFilters);
  el("cat").addEventListener("change", applyFilters);
  el("sort").addEventListener("change", applyFilters);

  document.addEventListener("click", (e)=>{
    const a = e.target.closest("a[data-enquire]");
    if(!a) return;
    const name = a.getAttribute("data-enquire");
    const msg = el("message");
    msg.value = `Hi, I’m interested in: ${name}\n\nPlease tell me about availability and delivery.`;
  });

  applyFilters();
}

init().catch(err=>{
  console.error(err);
  el("grid").innerHTML = `<div class="notice"><strong>Could not load products.</strong> Ensure products.json is accessible on your host.</div>`;
});
