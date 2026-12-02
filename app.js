/* Fotos embutidas: vazio. O site usa as imagens da pasta fotos/ (choc.jpg, ninho.jpg, ...). */
const FOTOS = {};

"use strict";
/* Troque pelo número real, com DDI e DDD, só números. */
const WHATSAPP = "5561999999999";

/* cores: [massa, recheio, cobertura, topo] */
const BOLOS = [
  {id:"choc",n:"Chocolate belga",cat:"Chocolate",massa:"Chocolate fofinho",rec:"Brigadeiro belga",cob:"Ganache meio amargo",p:89,al:["Glúten","Leite","Ovos"],prazo:"2 dias",c:["#4a2a1c","#7a4a30","#2e170f","#c2185b"]},
  {id:"ninho",n:"Ninho com morango",cat:"Frutas",massa:"Pão de ló branco",rec:"Creme de leite ninho e morangos",cob:"Chantilly",p:85,al:["Glúten","Leite","Ovos"],prazo:"2 dias",c:["#fbe9c6","#fff6ea","#ffffff","#d6263f"]},
  {id:"red",n:"Red velvet",cat:"Especiais",massa:"Massa vermelha amanteigada",rec:"Cream cheese",cob:"Cream cheese e farelo",p:95,al:["Glúten","Leite","Ovos"],prazo:"3 dias",c:["#a3162f","#fff4ef","#fffaf6","#a3162f"]},
  {id:"cenoura",n:"Cenoura com brigadeiro",cat:"Tradicionais",massa:"Cenoura fofinha",rec:"Sem recheio",cob:"Brigadeiro cremoso",p:65,al:["Glúten","Leite","Ovos"],prazo:"1 dia",c:["#e8892b","#e8892b","#3a1e14","#3a1e14"]},
  {id:"limao",n:"Limão siciliano",cat:"Frutas",massa:"Massa de limão e iogurte",rec:"Creme de limão",cob:"Glacê de limão",p:78,al:["Glúten","Leite","Ovos"],prazo:"2 dias",c:["#f6e27a","#f9f3b0","#fffbe0","#7fb069"]},
  {id:"prestigio",n:"Prestígio",cat:"Chocolate",massa:"Chocolate",rec:"Coco cremoso",cob:"Ganache e coco ralado",p:82,al:["Glúten","Leite","Ovos"],prazo:"2 dias",c:["#4a2a1c","#f7efe2","#3a1e14","#f7efe2"]},
  {id:"dl",n:"Doce de leite com nozes",cat:"Especiais",massa:"Baunilha com canela",rec:"Doce de leite e nozes",cob:"Doce de leite",p:92,al:["Glúten","Leite","Ovos","Nozes"],prazo:"2 dias",c:["#f0d29a","#b8742f","#c88a3e","#8a5a2b"]},
  {id:"fuba",n:"Fubá com goiabada",cat:"Tradicionais",massa:"Fubá cremoso",rec:"Goiabada",cob:"Açúcar de confeiteiro",p:58,al:["Glúten","Leite","Ovos"],prazo:"1 dia",c:["#f3cf5a","#b3283a","#f9eed0","#b3283a"]}
];
const CATS = ["Todos", ...new Set(BOLOS.map(b => b.cat))];
const R$ = v => v.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const $ = s => document.querySelector(s);

function cake([m, r, c, t]) {
  return `<svg viewBox="0 0 200 150" role="img" aria-label="Ilustração do bolo"><ellipse cx="100" cy="132" rx="92" ry="12" fill="#fff" opacity=".7"/><rect x="34" y="88" width="132" height="40" rx="6" fill="${m}"/><rect x="34" y="78" width="132" height="12" fill="${r}"/><rect x="34" y="50" width="132" height="30" rx="6" fill="${m}"/><path d="M30 50q0-14 14-14h112q14 0 14 14v6q-8 10-14 0-8 12-16 0-8 12-16 0-8 12-16 0-8 12-16 0-8 12-16 0-8 12-16 0-8 12-14 0z" fill="${c}"/><circle cx="70" cy="30" r="9" fill="${t}"/><circle cx="100" cy="26" r="9" fill="${t}"/><circle cx="130" cy="30" r="9" fill="${t}"/></svg>`;
}

/* ---------- Fotos reais ----------
   1) Sua foto em fotos/<id>.jpg (ou .png) tem prioridade. Ids: choc, ninho, red, cenoura, limao, prestigio, dl, fuba.
   2) Se não existir, busca uma foto no Wikimedia Commons pelo sabor.
   3) Se nada for achado, mantém a ilustração. */
const FOTOQ = {
  choc:["bolo de chocolate",["chocolate"]],
  ninho:["strawberry cream cake",["strawberry","morango"]],
  red:["red velvet cake",["red velvet"]],
  cenoura:["bolo de cenoura",["cenoura","carrot"]],
  limao:["lemon cake",["lemon","limao"]],
  prestigio:["coconut chocolate cake",["coconut","coco","prestigio"]],
  dl:["dulce de leche cake",["dulce","doce de leite","caramel"]],
  fuba:["bolo de fubá",["fuba","cornmeal","corn"]]
};
const BAD = /logo|diagram|drawing|icon|recipe|mold|mould|ingredient|cupcake|muffin|brigadeiro|map|flag|person|man|woman/;
const tryImg = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(src); i.onerror = () => ok(null); i.src = src; });
const fotoCache = {};
function achaFoto(id) {
  if (FOTOS[id]) return Promise.resolve(FOTOS[id]);
  if (fotoCache[id]) return fotoCache[id];
  return fotoCache[id] = (async () => {
    const loc = await tryImg(`fotos/${id}.jpg`) || await tryImg(`fotos/${id}.png`);
    if (loc) return loc;
    const key = "bolo:" + id;
    try { const c = localStorage.getItem(key); if (c) return c; } catch (e) { /* sem cache */ }
    const [q, ks] = FOTOQ[id];
    try {
      const api = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=40&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=800&gsrsearch=" + encodeURIComponent(q);
      const j = await (await fetch(api)).json();
      let best = null, bs = -1e9;
      for (const pg of Object.values((j.query && j.query.pages) || {})) {
        const ii = pg.imageinfo && pg.imageinfo[0];
        if (!ii || ii.mime !== "image/jpeg" || ii.width < 900 || ii.width < ii.height * .9) continue;
        const t = norm(pg.title);
        if (!ks.some(k => t.includes(k)) || BAD.test(t)) continue;
        const sc = -(pg.index || 0);
        if (sc > bs) { bs = sc; best = ii.thumburl || ii.url; }
      }
      if (best) { try { localStorage.setItem(key, best); } catch (e) { /* ok */ } }
      return best;
    } catch (e) { return null; }
  })();
}
function hydrate(root) {
  root.querySelectorAll("img[data-foto]").forEach(async img => {
    const u = await achaFoto(img.dataset.foto);
    if (!u) return;
    img.onload = () => img.parentElement.classList.add("ok");
    img.src = u;
  });
}

/* ---------- Configurações do negócio ---------- */
const MSG_EXTRA = 15;                                   // taxa por mensagem escrita no bolo
const TAXAS = {"Retirada no ateliê":0,"Entrega zona 1 (até 5 km)":10,"Entrega zona 2 (5 a 10 km)":20,"Entrega zona 3 (acima de 10 km)":30};
const CUPONS = {PRIMEIRO10:0.10, DOCE5:0.05};           // código -> desconto
const EXTRA = {
  choc:{ing:"Chocolate 50%, ovos, manteiga, leite, açúcar e farinha de trigo.",cons:"Geladeira, até 5 dias"},
  ninho:{ing:"Farinha de trigo, ovos, leite ninho, creme de leite, chantilly e morangos frescos.",cons:"Geladeira, até 3 dias"},
  red:{ing:"Farinha de trigo, cacau, leitelho, ovos, cream cheese e frutas vermelhas.",cons:"Geladeira, até 4 dias"},
  cenoura:{ing:"Cenoura, ovos, óleo, farinha de trigo, chocolate e creme de leite.",cons:"Ambiente 2 dias, geladeira 5 dias"},
  limao:{ing:"Limão siciliano, iogurte, ovos, farinha de trigo e merengue.",cons:"Geladeira, até 3 dias"},
  prestigio:{ing:"Chocolate, coco, leite condensado, ovos e farinha de trigo.",cons:"Geladeira, até 4 dias"},
  dl:{ing:"Doce de leite, nozes, canela, manteiga, ovos e farinha de trigo.",cons:"Geladeira, até 5 dias"},
  fuba:{ing:"Fubá, ovos, leite, açúcar, goiabada e farinha de trigo.",cons:"Ambiente 2 dias, geladeira 4 dias"}
};

/* ---------- Estado (guardado no navegador) ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("avila:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("avila:" + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
};
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kgTxt = k => String(k).replace(".", ",");
const bolo = id => BOLOS.find(b => b.id === id);
const linha = i => (bolo(i.id).p * i.kg + (i.msg ? MSG_EXTRA : 0)) * i.qtd;
const FAV = "♥ Favoritos";
let itens = store.get("itens", []).filter(i => bolo(i.id));
let favs = store.get("favs", []);
let cupom = store.get("cupom", "");
let cat = "Todos", q = "", ord = "padrao";

function toast(t) { const e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove("on"), 1800); }

/* ---------- Giro 360° ao passar o mouse ----------
   Giro real: coloque fotos do bolo girando (de 8 a 36 quadros) em giro/<id>/1.jpg, 2.jpg, 3.jpg...
   Sem esses quadros, usa uma prévia 3D simulada a partir da foto única. */
const giroCache = {};
function quadros(id) {
  if (giroCache[id]) return giroCache[id];
  return giroCache[id] = (async () => {
    const fr = [];
    for (let n = 1; n <= 36; n++) { const u = await tryImg(`giro/${id}/${n}.jpg`); if (!u) break; fr.push(u); }
    return fr.length >= 8 ? fr : null;
  })();
}
function ligaGiro(root) {
  root.querySelectorAll(".foto").forEach(f => {
    const img = f.querySelector("img[data-foto]"); if (!img) return;
    let timer = null, k = 0, orig = null;
    quadros(img.dataset.foto).then(fr => { if (fr) f.classList.add("has360"); });
    f.addEventListener("mouseenter", async () => {
      const fr = await quadros(img.dataset.foto);
      if (!f.matches(":hover")) return;
      if (fr) { orig = img.getAttribute("src"); timer = setInterval(() => { k = (k + 1) % fr.length; img.src = fr[k]; }, 90); }
      else f.classList.add("sway");
    });
    f.addEventListener("mouseleave", () => {
      clearInterval(timer); timer = null; f.classList.remove("sway");
      if (orig) { img.src = orig; orig = null; }
    });
  });
}

/* ---------- Vitrine ---------- */
function renderChips() {
  $("#chips").innerHTML = [...CATS, FAV].map(c => `<button class="chip${c === cat ? " on" : ""}" role="tab" aria-selected="${c === cat}" aria-controls="grid" data-cat="${c}">${c}${c === FAV && favs.length ? " (" + favs.length + ")" : ""}</button>`).join("");
}
function renderGrid() {
  const list = BOLOS.filter(b => (cat === "Todos" || (cat === FAV ? favs.includes(b.id) : b.cat === cat)) && norm([b.n, b.massa, b.rec, b.cob].join(" ")).includes(norm(q)));
  if (ord === "menor") list.sort((a, b) => a.p - b.p);
  else if (ord === "maior") list.sort((a, b) => b.p - a.p);
  else if (ord === "nome") list.sort((a, b) => a.n.localeCompare(b.n, "pt-BR"));
  $("#grid").innerHTML = list.map(b => `
    <article class="bolo">
      <div class="foto"><div class="fb">${cake(b.c)}</div><img data-foto="${b.id}" alt="${b.n}" loading="lazy"><button class="fav${favs.includes(b.id) ? " on" : ""}" data-fav="${b.id}" aria-pressed="${favs.includes(b.id)}" aria-label="Favoritar ${b.n}">♥</button></div>
      <div class="bd">
        <h3>${b.n}</h3>
        <div class="preco">${R$(b.p)} <small>por kg</small></div>
        <dl><dt>Massa</dt><dd>${b.massa}</dd><dt>Recheio</dt><dd>${b.rec}</dd><dt>Cobertura</dt><dd>${b.cob}</dd><dt>Encomenda</dt><dd>${b.prazo} de antecedência</dd></dl>
        <div class="tags">${b.al.map(a => `<span>${a}</span>`).join("")}</div>
        <button class="link" data-det="${b.id}">Ver detalhes</button>
        <input class="msg" id="msg-${b.id}" maxlength="30" placeholder="Mensagem no bolo (+ ${R$(MSG_EXTRA)})" aria-label="Mensagem no bolo ${b.n}">
        <div class="buy">
          <select aria-label="Peso de ${b.n}" id="kg-${b.id}">${[1,1.5,2,3,4,5].map(k => `<option value="${k}">${kgTxt(k)} kg · serve ${Math.round(k * 10)}</option>`).join("")}</select>
          <button data-add="${b.id}">Adicionar</button>
        </div>
      </div>
    </article>`).join("") || `<p class="vazio">${cat === FAV ? "Você ainda não favoritou nenhum bolo. Toque no coração de um bolo para guardá-lo aqui." : "Nenhum bolo encontrado. Tente outro nome ou sabor."}</p>`;
  hydrate($("#grid"));
  ligaGiro($("#grid"));
}
function abrir(id) {
  const b = bolo(id), x = EXTRA[id], im = document.querySelector(`#grid img[data-foto="${id}"]`), src = im && im.getAttribute("src");
  $("#dlgBody").innerHTML = (src ? `<img src="${src}" alt="${b.n}">` : `<div class="fb2">${cake(b.c)}</div>`) + `<div class="dc"><h3>${b.n}</h3><p class="sub">${x.ing}</p>
    <dl><dt>Massa</dt><dd>${b.massa}</dd><dt>Recheio</dt><dd>${b.rec}</dd><dt>Cobertura</dt><dd>${b.cob}</dd><dt>Conservação</dt><dd>${x.cons}</dd><dt>Alérgenos</dt><dd>${b.al.join(", ")}</dd></dl>
    <table class="tab">${[1, 2, 3, 5].map(k => `<tr><td>${k} kg</td><td>serve ${k * 10} pessoas</td><td>${R$(b.p * k)}</td></tr>`).join("")}</table></div>`;
  $("#dlg").showModal();
}

/* ---------- Pedido ---------- */
function calc() {
  const sub = itens.reduce((s, i) => s + linha(i), 0), desc = sub * (CUPONS[cupom] || 0);
  const taxa = itens.length ? (TAXAS[$("#entrega").value] || 0) : 0;
  return {sub, desc, taxa, total: sub - desc + taxa};
}
function renderPedido() {
  $("#itens").innerHTML = itens.length ? itens.map((i, n) => `<div class="item"><span><b>${bolo(i.id).n}</b> · ${kgTxt(i.kg)} kg${i.msg ? `<br><small>Mensagem: “${esc(i.msg)}”</small>` : ""}</span><span class="qtd"><button class="q" data-q="${n}" data-d="-1" aria-label="Diminuir">−</button>${i.qtd}<button class="q" data-q="${n}" data-d="1" aria-label="Aumentar">+</button> ${R$(linha(i))} <button data-rm="${n}">Remover</button></span></div>`).join("") : `<p class="sub">Nenhum bolo no pedido ainda.</p>`;
  const c = calc();
  $("#resumo").innerHTML = `<div class="rl"><span>Subtotal</span><span>${R$(c.sub)}</span></div>` + (c.desc ? `<div class="rl"><span>Desconto (${cupom})</span><span>− ${R$(c.desc)}</span></div>` : "") + `<div class="rl"><span>Entrega</span><span>${c.taxa ? R$(c.taxa) : "Grátis"}</span></div><div class="total"><span>Total</span><span>${R$(c.total)}</span></div>`;
  $("#enviar").disabled = !itens.length;
  const n = itens.reduce((s, i) => s + i.qtd, 0);
  $("#navPed").textContent = "Meu pedido" + (n ? ` (${n})` : "");
  const dias = Math.max(1, ...itens.map(i => parseInt(bolo(i.id).prazo))), d = new Date();
  d.setDate(d.getDate() + dias);
  $("#data").min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/* ---------- Eventos ---------- */
$("#entrega").innerHTML = Object.keys(TAXAS).map(k => `<option>${k}</option>`).join("");
if (cupom) { $("#cupom").value = cupom; $("#cupomMsg").textContent = `Cupom ${cupom} aplicado: ${Math.round(CUPONS[cupom] * 100)}% de desconto.`; }
$("#chips").addEventListener("click", e => { const c = e.target.dataset.cat; if (c) { cat = c; renderChips(); renderGrid(); } });
$("#busca").addEventListener("input", e => { q = e.target.value; renderGrid(); });
$("#ordem").addEventListener("change", e => { ord = e.target.value; renderGrid(); });
$("#grid").addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.fav) { const id = t.dataset.fav; favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id]; store.set("favs", favs); renderChips(); renderGrid(); return; }
  if (t.dataset.det) { abrir(t.dataset.det); return; }
  if (t.dataset.add) {
    const id = t.dataset.add, kg = parseFloat($("#kg-" + id).value), msg = $("#msg-" + id).value.trim();
    const ex = itens.find(i => i.id === id && i.kg === kg && i.msg === msg);
    if (ex) ex.qtd++; else itens.push({id, kg, msg, qtd: 1});
    store.set("itens", itens); renderPedido(); toast(bolo(id).n + " adicionado ao pedido");
  }
});
$("#dlg").addEventListener("click", e => { if (e.target === e.currentTarget || e.target.dataset.close !== undefined) e.currentTarget.close(); });
$("#itens").addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.rm !== undefined) itens.splice(+t.dataset.rm, 1);
  else if (t.dataset.q !== undefined) { const i = itens[+t.dataset.q]; i.qtd += +t.dataset.d; if (i.qtd < 1) itens.splice(+t.dataset.q, 1); }
  else return;
  store.set("itens", itens); renderPedido();
});
$("#entrega").addEventListener("change", () => { $("#endereco").hidden = $("#entrega").selectedIndex === 0; renderPedido(); });
$("#btnCupom").addEventListener("click", () => {
  const c = $("#cupom").value.trim().toUpperCase(), m = $("#cupomMsg");
  if (!c) { cupom = ""; m.textContent = ""; }
  else if (CUPONS[c]) { cupom = c; m.textContent = `Cupom ${c} aplicado: ${Math.round(CUPONS[c] * 100)}% de desconto.`; }
  else { cupom = ""; m.textContent = "Cupom inválido."; }
  store.set("cupom", cupom); renderPedido();
});
$("#enviar").addEventListener("click", () => {
  const nome = $("#nome").value.trim(), data = $("#data").value, ent = $("#entrega").value, end = $("#endereco").value.trim(), err = $("#erro");
  if (!nome) { err.textContent = "Informe seu nome."; $("#nome").focus(); return; }
  if (!data) { err.textContent = "Escolha a data desejada."; $("#data").focus(); return; }
  if ($("#entrega").selectedIndex > 0 && !end) { err.textContent = "Informe o endereço de entrega."; $("#endereco").focus(); return; }
  err.textContent = "";
  const c = calc(), obs = $("#obs").value.trim();
  const linhas = itens.map(i => `• ${i.qtd}x ${bolo(i.id).n} — ${kgTxt(i.kg)} kg` + (i.msg ? ` (mensagem: “${i.msg}”)` : "") + ` — ${R$(linha(i))}`);
  const msg = ["Olá! Quero encomendar:", ...linhas, "", `Subtotal: ${R$(c.sub)}`, c.desc ? `Desconto (${cupom}): −${R$(c.desc)}` : null, `Entrega: ${ent}` + (c.taxa ? ` (${R$(c.taxa)})` : ""), end ? `Endereço: ${end}` : null, `Total: ${R$(c.total)}`, `Pagamento: ${$("#pagto").value}`, `Data desejada: ${data.split("-").reverse().join("/")}`, `Nome: ${nome}`, obs ? `Obs.: ${obs}` : null].filter(x => x !== null).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* ---------- Preferências de acessibilidade e tema ---------- */
const h = document.documentElement;
let P = Object.assign({tema: h.dataset.tema || "light", fonte: 100, alto: false, semmov: matchMedia("(prefers-reduced-motion: reduce)").matches, links: false, espaco: false}, store.get("prefs", {}));
function aplica() {
  h.dataset.tema = P.tema; h.style.fontSize = P.fonte + "%";
  ["alto", "semmov", "links", "espaco"].forEach(k => h.toggleAttribute("data-" + k, !!P[k]));
  $("#btnTema").textContent = P.tema === "dark" ? "☀ Modo claro" : "☾ Modo escuro";
  $("#btnTema").setAttribute("aria-pressed", P.tema === "dark");
  document.querySelectorAll("[data-pref]").forEach(c => { c.checked = !!P[c.dataset.pref]; });
  $("#fonteVal").textContent = P.fonte + "%";
  store.set("prefs", P); if (window.carPlay) carPlay();
}
$("#btnTema").addEventListener("click", () => { P.tema = P.tema === "dark" ? "light" : "dark"; aplica(); });
$("#btnAcess").addEventListener("click", () => $("#acess").showModal());
$("#acess").addEventListener("click", e => { if (e.target === e.currentTarget || e.target.dataset.close !== undefined) e.currentTarget.close(); });
$("#fMais").addEventListener("click", () => { P.fonte = Math.min(150, P.fonte + 10); aplica(); });
$("#fMenos").addEventListener("click", () => { P.fonte = Math.max(80, P.fonte - 10); aplica(); });
$("#fReset").addEventListener("click", () => { P.fonte = 100; aplica(); });
document.querySelectorAll("[data-pref]").forEach(c => c.addEventListener("change", () => { P[c.dataset.pref] = c.checked; aplica(); }));

/* ---------- Carrossel ---------- */
(function () {
  const ids = ["ninho", "red", "choc", "limao", "dl"], tr = $("#carTrack"), dots = $("#carDots");
  tr.innerHTML = ids.map(id => { const b = bolo(id); return `<div class="slide" role="group" aria-roledescription="slide"><div class="st"><h3>${b.n}</h3><p>${EXTRA[id].ing}</p><div class="preco">${R$(b.p)} <small>por kg</small></div><button class="btn" data-det2="${id}">Ver detalhes</button></div><div class="foto"><div class="fb">${cake(b.c)}</div><img data-foto="${id}" alt="Foto do bolo ${b.n}"></div></div>`; }).join("");
  hydrate(tr);
  dots.innerHTML = ids.map((id, i) => `<button data-i="${i}" aria-label="Ir para o slide ${i + 1}"></button>`).join("");
  const sl = [...tr.children]; let cur = 0, timer = null, pausado = false;
  function ir(n) {
    cur = (n + sl.length) % sl.length; tr.style.transform = `translateX(-${cur * 100}%)`;
    sl.forEach((s, i) => { s.inert = i !== cur; s.setAttribute("aria-label", `${i + 1} de ${sl.length}`); });
    [...dots.children].forEach((d, i) => { d.classList.toggle("on", i === cur); d.setAttribute("aria-current", i === cur); });
  }
  function stop() { clearInterval(timer); timer = null; }
  window.carPlay = function () { stop(); const parado = P.semmov || pausado; $("#carPlay").textContent = parado ? "Reproduzir" : "Pausar"; if (!parado) timer = setInterval(() => ir(cur + 1), 5000); };
  $("#carPrev").addEventListener("click", () => ir(cur - 1));
  $("#carNext").addEventListener("click", () => ir(cur + 1));
  $("#carPlay").addEventListener("click", () => { pausado = !pausado; if (P.semmov) { P.semmov = false; pausado = false; aplica(); return; } carPlay(); });
  dots.addEventListener("click", e => { if (e.target.dataset.i) ir(+e.target.dataset.i); });
  const car = $(".car");
  car.addEventListener("mouseenter", stop); car.addEventListener("focusin", stop);
  car.addEventListener("mouseleave", carPlay); car.addEventListener("focusout", carPlay);
  car.addEventListener("click", e => { if (e.target.dataset.det2) abrir(e.target.dataset.det2); });
  car.addEventListener("keydown", e => { if (e.key === "ArrowLeft") ir(cur - 1); if (e.key === "ArrowRight") ir(cur + 1); });
  ir(0);
})();

/* ---------- Formulários (contato e login) ---------- */
const emailOk = v => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());
function campo(el, msg) { $("#e-" + el.id).textContent = msg; el.setAttribute("aria-invalid", msg ? "true" : "false"); return !msg; }
$("#formContato").addEventListener("submit", e => {
  e.preventDefault();
  const n = $("#cnome"), m = $("#cemail"), t = $("#cmsg");
  const ok = [campo(n, n.value.trim().length < 3 ? "Informe seu nome (mínimo 3 letras)." : ""), campo(m, emailOk(m.value) ? "" : "Informe um e-mail válido."), campo(t, t.value.trim().length < 10 ? "Escreva pelo menos 10 caracteres." : "")];
  if (ok.includes(false)) { [n, m, t][ok.indexOf(false)].focus(); return; }
  const txt = `Olá! Sou ${n.value.trim()} (${m.value.trim()}). Assunto: ${$("#cassunto").value}.\n${t.value.trim()}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, "_blank");
  $("#cok").textContent = "Mensagem pronta! Confirme o envio no WhatsApp."; e.target.reset();
});
let user = store.get("user", null);
function renderUser() { const a = $("#navLogin"); a.textContent = user ? `Sair (${user.nome})` : "Entrar"; a.setAttribute("href", user ? "#" : "#login"); }
$("#navLogin").addEventListener("click", e => { if (user) { e.preventDefault(); user = null; store.set("user", null); renderUser(); toast("Você saiu da conta."); } });
$("#lver").addEventListener("change", e => { $("#lsenha").type = e.target.checked ? "text" : "password"; });
$("#formLogin").addEventListener("submit", e => {
  e.preventDefault();
  const m = $("#lemail"), s = $("#lsenha");
  const ok = [campo(m, emailOk(m.value) ? "" : "Informe um e-mail válido."), campo(s, s.value.length < 6 ? "A senha deve ter pelo menos 6 caracteres." : "")];
  if (ok.includes(false)) { (ok[0] ? s : m).focus(); return; }
  const nome = m.value.split("@")[0].replace(/[._-]+/g, " ");
  user = {nome: nome.charAt(0).toUpperCase() + nome.slice(1), email: m.value.trim()};
  store.set("user", $("#llembrar").checked ? user : null);
  renderUser(); toast(`Bem-vindo(a), ${user.nome}!`); e.target.reset(); location.hash = "#bolos";
});

/* ---------- Páginas: loja e login ---------- */
function rota() {
  const login = location.hash === "#login";
  $("#paginaLoja").hidden = login; $("#paginaLogin").hidden = !login;
  if (login) { window.scrollTo(0, 0); $("#lemail").focus(); return; }
  const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (el) el.scrollIntoView();
}
window.addEventListener("hashchange", rota);

$("#heroArt").innerHTML = `<div class="foto"><div class="fb">${cake(BOLOS[1].c)}</div><img data-foto="ninho" alt="Bolo de ninho com morango"></div>`;
hydrate($("#heroArt"));
renderChips(); renderGrid(); renderPedido(); renderUser(); aplica(); rota();