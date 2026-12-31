/* ===================== IML · CÓDIGO DO SITE =====================
   Você não precisa mexer aqui. Todo o conteúdo fica no dados.js.
   ================================================================ */

const MODOS = [
  { key: "crystal", nome: "Crystal" }, { key: "sword", nome: "Sword" }, { key: "mace", nome: "Mace" },
  { key: "axe", nome: "Axe" }, { key: "netherite_pot", nome: "Netherite Pot" }, { key: "smp", nome: "SMP" },
  { key: "uhc", nome: "UHC" }, { key: "cart", nome: "Cart" },
];
const PONTOS = { HT1: 60, LT1: 45, HT2: 30, LT2: 20, HT3: 10, LT3: 6, HT4: 4, LT4: 3, HT5: 2, LT5: 1 };

const NAV = [
  { href: "index.html", id: "inicio", nome: "Início", ic: "home" },
  { nome: "O Clã", ic: "crown", sub: [
    { href: "hierarquia.html", id: "hierarquia", nome: "Hierarquia", ic: "crown", desc: "Cargos e frotas do Império" },
    { href: "perfil.html", id: "perfil", nome: "Membros", ic: "users", desc: "O perfil de cada membro" },
    { href: "regras.html", id: "regras", nome: "Regras", ic: "shield", desc: "As leis do Império" },
    { href: "historia.html", id: "historia", nome: "História", ic: "clock", desc: "A linha do tempo da IML" },
  ] },
  { href: "conquistas.html", id: "conquistas", nome: "Conquistas", ic: "trophy" },
  { href: "tiers.html", id: "tiers", nome: "Tiers", ic: "sword" },
  { nome: "Mídia", ic: "music", sub: [
    { href: "musicas.html", id: "musicas", nome: "Músicas", ic: "music", desc: "Os hinos da IML" },
    { href: "mods.html", id: "mods", nome: "Mods", ic: "box", desc: "Os mods do Império" },
  ] },
  { href: "recrutamento.html", id: "recrutamento", nome: "Recrutamento", ic: "flag" },
];
const PAGINAS = NAV.flatMap(n => n.sub || [n]);

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = n => String(n || "").trim().replace(/^[.@]/, "");
const head = (n, s = 80) => `https://mc-heads.net/avatar/${encodeURIComponent(clean(n))}/${s}`;
const bodyImg = n => `https://mc-heads.net/body/${encodeURIComponent(clean(n))}/400`;
const sim = v => /^(sim|s|x|true|1|yes)$/i.test(String(v || "").trim());
const I = {
  crown: '<path d="M2 7l5 5 5-8 5 8 5-5-2 12H4z"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v6a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
  sword: '<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
  spark: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  heart: '<path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/>',
  repeat: '<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
  home: '<path d="M3 11l9-8 9 8M5 9v12h14V9"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  pause: '<path class="pz" d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" fill="currentColor" stroke="none" rx="1"/>',
  mute: '<path d="M4 9h4l5-4v14l-5-4H4zM22 9l-6 6M16 9l6 6"/>',
  vol: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 0 1 0 6M19.5 6.5a8 8 0 0 1 0 11"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>',
};
const svg = (k, st = "") => `<svg class="ic" viewBox="0 0 24 24"${st ? ` style="${st}"` : ""}>${I[k] || I.box}</svg>`;

/* ---------- dados prontos ---------- */
let D = null;
function preparar(raw) {
  const cfg = Object.fromEntries((raw.Config || []).map(r => [String(r.chave || "").trim(), r.valor]));
  const membros = (raw.Membros || []).filter(m => m.nick).map(m => ({ ...m, recruta: sim(m.recruta) || /recruta/i.test(m.cargo || "") }));
  const porNick = Object.fromEntries(membros.map(m => [m.nick.toLowerCase(), m]));
  const ord = a => [...a].sort((x, y) => (+x.ordem || 99) - (+y.ordem || 99));
  const conquistas = (raw.Conquistas || []).filter(c => c.titulo).map(c => ({
    ...c, quando: parseData(c.data),
    pessoas: String(c.membros || "").split(/[,;\n]/).map(s => s.trim()).filter(Boolean).map(n => porNick[n.toLowerCase()] || { nick: n }),
  })).sort((a, b) => (b.quando || 0) - (a.quando || 0));
  return {
    cfg, membros, porNick, conquistas,
    cargos: ord(raw.Cargos || []).filter(c => c.nome),
    frotas: ord(raw.Frotas || []).filter(f => f.nome),
    regras: (raw.Regras || []).filter(r => r.titulo),
    mods: (raw.Mods || []).filter(m => m.nome),
    musicas: (raw.Musicas || []).filter(m => m.titulo),
    historia: (raw.Historia || []).filter(h => h.titulo && h.data),
    discord: cfg.discord || "#",
  };
}
function parseData(s) {
  s = String(s || "").trim(); if (!s) return null;
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{2}))?/);
  if (m) return new Date(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (m) return new Date(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0));
  m = s.match(/^Date\((\d+),(\d+),(\d+)(?:,(\d+),(\d+))?/);
  if (m) return new Date(+m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0));
  const d = new Date(s); return isNaN(d) ? null : d;
}
const fmtData = d => d ? d.toLocaleDateString("pt-BR") + " às " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "";

/* ---------- pedaços reaproveitados ---------- */
const plat = () => ""; // a plataforma (PC, PC Bomba, Pojav) não aparece mais no site
const person = m => `<${m.cargo !== undefined ? `a href="perfil.html?nick=${encodeURIComponent(m.nick)}"` : "div"} class="person"><div class="ava"><img src="${head(m.nick, 80)}" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${esc((clean(m.nick)[0] || "?").toUpperCase())}'))"></div><div class="pname"><span>${esc(m.nick)} ${plat(m.plataforma)}${m.recruta ? ' <span class="rec">Recruta</span>' : ""}</span>${m.discord ? `<small>@${esc(clean(m.discord))}</small>` : ""}${m._desde && m.entrada ? `<small class="desde">${svg("clock", "width:11px;height:11px")}${esc(desde(m))}</small>` : ""}</div></${m.cargo !== undefined ? "a" : "div"}>`;
const desde = (m, longo) => {
  if (!m.entrada) return "";
  const d = parseData(m.entrada);
  if (!d) return /^fundador/i.test(m.entrada) ? "Fundador do Império" : String(m.entrada);
  return longo ? `Na IML desde ${d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })}` : `Desde ${d.toLocaleDateString("pt-BR", { month: "short", year: "numeric" }).replace(".", "").replace(" de ", " ")}`;
};
const people = l => l.length ? `<div class="people">${l.map(person).join("")}</div>` : '<p class="empty">Ninguém aqui ainda.</p>';
const chipD = c => `<span class="chip d-${esc(c.dificuldade)}">${esc(c.dificuldade)}</span>`;
const chipR = c => `<span class="chip r-${esc(c.resultado)}">${esc(c.resultado)}</span>`;
const norm = t => String(t || "").toUpperCase().trim();
const pts = t => PONTOS[norm(t)] || 0;
const tcls = t => { const m = norm(t).match(/[HL]T([1-5])/); return m ? "t" + m[1] : "tu"; };
const tier = (t, modo, big) => `<span class="tier ${tcls(t)}${big ? " big" : ""}">${modo ? `<i>${esc(modo)}</i>` : ""}${esc(norm(t) || "UNR")}</span>`;
const total = m => MODOS.reduce((a, x) => a + pts(m[x.key]), 0);
const wave = (from, to) => `<div class="wave" style="--from:${from};--to:${to}"></div>`;
const mini = (src, cls) => `<img class="${cls}" src="thumbs/${esc(src)}" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${esc(src)}'">`;
const tipoEvento = e => /killer/i.test(e) ? "Killer" : /end|ovo/i.test(e) ? "End" : /guerra/i.test(e) ? "Guerra" : "Outros";

const rosto = (ps, max = 5) => ps.length ? `<span class="rostos">${ps.slice(0, max).map(p => `<img src="${head(p.nick, 48)}" alt="" title="${esc(p.nick)}" loading="lazy">`).join("")}${ps.length > max ? `<b>+${ps.length - max}</b>` : ""}</span>` : "";
function acard(c, i) {
  return `<article class="acard reveal" tabindex="0" data-i="${i}">
    <div class="pic">${c.print ? mini(c.print, "pimg") : "IML"}<div class="chips">${chipD(c)}${chipR(c)}</div></div>
    <div class="info"><small class="aev">${esc(c.evento)}${c.quando ? " • " + c.quando.toLocaleDateString("pt-BR") : ""}</small><h3>${esc(c.titulo)}</h3>
      ${c.premio ? `<p class="aprem">${svg("trophy", "width:13px;height:13px")}${esc(c.premio)}</p>` : ""}
      <div class="afoot">${rosto(c.pessoas)}<span class="go">${svg("zoom")}</span></div></div></article>`;
}
function ligarCards(root, lista) {
  root.querySelectorAll(".acard").forEach(el => {
    const abrir = () => abrirConquista(lista[+el.dataset.i]);
    el.onclick = abrir; el.onkeydown = e => { if (e.key === "Enter") abrir(); };
  });
}
function abrirConquista(c) {
  abrirModal(`${c.print ? `<img class="bigpic" src="${esc(c.print)}" alt="Print: ${esc(c.titulo)}">` : ""}
    <div class="bd"><div class="meta">${chipD(c)}${chipR(c)}<span>${esc(c.evento)}${c.quando ? " • " + fmtData(c.quando) : ""}</span></div>
    <h2>${esc(c.titulo)}</h2>${c.premio ? `<p class="prem">${esc(c.premio)}</p>` : ""}<p class="quote">${esc(c.descricao)}</p>${people(c.pessoas)}</div>`);
}
function abrirModal(html, cls = "") {
  let m = $("#modal");
  if (!m) { m = document.createElement("div"); m.id = "modal"; m.className = "modal"; m.onclick = e => { if (e.target === m) fecharModal(); }; document.body.appendChild(m); }
  m.innerHTML = `<div class="box ${cls}" role="dialog" aria-modal="true"><button class="close" aria-label="Fechar" onclick="fecharModal()">${svg("x")}</button>${html}</div>`;
  m.classList.add("on"); document.body.style.overflow = "hidden";
}
function fecharModal() { const m = $("#modal"); if (m) m.classList.remove("on"); document.body.style.overflow = ""; }
function copiarDiscord() {
  const t = $("#toast"); const show = () => { t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1600); };
  try { navigator.clipboard.writeText(D.discord).then(show, show); } catch (e) { show(); }
}

/* ---------- barra de navegação, gaveta do celular e rodapé ---------- */
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tocavel = matchMedia("(hover: none)").matches;
const fraco = tocavel || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;

function montarMolde(pagina) {
  const ativo = n => n.id === pagina || (n.sub || []).some(x => x.id === pagina);
  const item = n => n.sub
    ? `<div class="dd${ativo(n) ? " on" : ""}"><button class="ml" aria-haspopup="true" aria-expanded="false">${n.nome}${svg("down", "width:14px;height:14px")}</button>
        <div class="ddm">${n.sub.map(x => `<a href="${x.href}"${x.id === pagina ? ' class="on" aria-current="page"' : ""}><span class="di">${svg(x.ic)}</span><span><b>${x.nome}</b><small>${x.desc}</small></span></a>`).join("")}</div></div>`
    : `<a class="ml${ativo(n) ? " on" : ""}" href="${n.href}"${ativo(n) ? ' aria-current="page"' : ""}>${n.nome}</a>`;

  const nav = document.createElement("header"); nav.className = "nav";
  nav.innerHTML = `<div class="wrap">
    <a href="index.html" class="brand"><img src="icon.png" alt=""><div><span>IML</span><small>IMPÉRIO</small></div></a>
    <nav class="menu" id="menu"><span class="ind" aria-hidden="true"></span>${NAV.filter(n => n.id !== "recrutamento").map(item).join("")}</nav>
    <a class="dpill" id="navDiscord" target="_blank" rel="noopener"><span class="dot"></span>${svg("chat")}<span class="onl">Discord</span></a>
    <a class="navcta${pagina === "recrutamento" ? " on" : ""}" href="recrutamento.html">${svg("flag", "width:16px;height:16px")}Entrar na IML</a>
    <button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false"><i></i><i></i><i></i></button>
  </div><div class="prog" id="prog"></div>`;
  document.body.prepend(nav);

  const gav = document.createElement("div"); gav.className = "drawer"; gav.id = "drawer";
  gav.innerHTML = `<div class="dpanel">
    <div class="dhead"><img src="emblema.jpg" alt=""><div><b>IML</b><small>O Império</small></div></div>
    <nav>${(() => { let k = 0; const lk = p => `<a href="${p.href}" style="--i:${k++}"${p.id === pagina ? ' class="on"' : ""}><span class="di">${svg(p.ic)}</span>${p.nome}${svg("right", "width:16px;height:16px;margin-left:auto;opacity:.5")}</a>`;
      const soltos = NAV.filter(n => !n.sub && n.id !== "recrutamento"), grupos = NAV.filter(n => n.sub);
      return `<small class="dsec">Navegação</small>${soltos.map(lk).join("")}` + grupos.map(g => `<small class="dsec">${g.nome}</small>${g.sub.map(lk).join("")}`).join(""); })()}</nav>
    <a class="btn btn-gold" href="recrutamento.html">${svg("flag")}Entrar na IML</a>
    <a class="btn btn-red" id="drawerDiscord" target="_blank" rel="noopener">${svg("chat")}<span class="donl">Entrar no Discord</span></a></div>`;
  document.body.appendChild(gav);
  const abrirGav = on => { gav.classList.toggle("on", on); document.body.classList.toggle("travado", on); $("#burger").classList.toggle("x", on); $("#burger").setAttribute("aria-expanded", on); };
  $("#burger").onclick = () => abrirGav(!gav.classList.contains("on"));
  gav.onclick = e => { if (e.target === gav) abrirGav(false); };

  // menus suspensos
  nav.querySelectorAll(".dd").forEach(dd => {
    const b = dd.querySelector("button");
    b.onclick = e => { e.stopPropagation(); const on = !dd.classList.contains("open"); nav.querySelectorAll(".dd").forEach(x => { x.classList.remove("open"); x.querySelector("button").setAttribute("aria-expanded", false); }); dd.classList.toggle("open", on); b.setAttribute("aria-expanded", on); };
    if (!tocavel) { dd.onmouseenter = () => dd.classList.add("open"); dd.onmouseleave = () => dd.classList.remove("open"); }
  });
  document.addEventListener("click", () => nav.querySelectorAll(".dd.open").forEach(x => x.classList.remove("open")));

  // indicador que desliza atrás dos links
  const ind = nav.querySelector(".ind"), menu = $("#menu");
  const mover = el => { if (!el) { ind.style.opacity = 0; return; } const r = el.getBoundingClientRect(), m = menu.getBoundingClientRect(); ind.style.opacity = 1; ind.style.width = r.width + "px"; ind.style.transform = `translateX(${r.left - m.left}px)`; };
  const atual = () => menu.querySelector(".ml.on") || menu.querySelector(".dd.on > .ml");
  menu.querySelectorAll(".ml").forEach(el => el.addEventListener("mouseenter", () => mover(el)));
  menu.addEventListener("mouseleave", () => mover(atual()));
  addEventListener("load", () => mover(atual())); setTimeout(() => mover(atual()), 300); addEventListener("resize", () => mover(atual()));

  // barra some ao descer, volta ao subir, e mostra o progresso da página
  let ult = 0;
  const rolar = () => {
    const y = scrollY, alt = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("rolou", y > 12);
    nav.classList.toggle("some", y > 320 && y > ult && !gav.classList.contains("on"));
    ult = y;
    $("#prog").style.transform = `scaleX(${alt > 0 ? Math.min(1, y / alt) : 0})`;
    const tt = $("#totop"); if (tt) tt.classList.toggle("on", y > 700);
  };
  let pend = false;
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; rolar(); }); } }, { passive: true }); rolar();

  const ft = document.createElement("footer");
  ft.innerHTML = `<div class="wrap"><div class="fgrid">
    <div><div class="fbrand"><img src="icon.png" alt=""><div><span>IML</span> Império</div></div><p>O Império vence unido.<br>Um por todos, todos pelo Império.</p></div>
    <div><h4>Navegação</h4>${["inicio", "conquistas", "tiers", "recrutamento"].map(id => PAGINAS.find(p => p.id === id)).map(p => `<a href="${p.href}">${p.nome}</a>`).join("")}</div>
    <div><h4>Clã</h4>${["hierarquia", "perfil", "regras", "historia", "musicas", "mods"].map(id => PAGINAS.find(p => p.id === id)).map(p => `<a href="${p.href}">${p.nome}</a>`).join("")}</div>
    <div><h4>Comunidade</h4><a id="footDiscord" target="_blank" rel="noopener">Discord da IML</a><a href="#" onclick="copiarDiscord();return false">Copiar convite</a></div>
  </div><div class="fbottom"><span>© ${new Date().getFullYear()} IML. Todos os direitos reservados.</span><span>Não somos afiliados à Mojang Studios.</span></div></div>`;
  document.body.appendChild(ft);
  document.body.insertAdjacentHTML("beforeend", `<div class="toast" id="toast">Convite copiado!</div><button class="totop" id="totop" aria-label="Voltar ao topo" onclick="scrollTo({top:0,behavior:'smooth'})">${svg("up")}</button>`);
  addEventListener("keydown", e => { if (e.key === "Escape") { fecharModal(); abrirGav(false); } });
}

/* ---------- quantas pessoas online no Discord ---------- */
async function discordOnline() {
  const cod = String(D.discord).split("/").pop();
  if (!cod || cod === "#") return;
  let d = null;
  try { d = JSON.parse(sessionStorage.getItem("iml_dc") || "null"); if (d && Date.now() - d.t > 300000) d = null; } catch (e) {}
  if (!d) {
    try {
      const r = await fetch(`https://discord.com/api/v10/invites/${cod}?with_counts=true`);
      const j = await r.json();
      d = { on: j.approximate_presence_count, tot: j.approximate_member_count, t: Date.now() };
      try { sessionStorage.setItem("iml_dc", JSON.stringify(d)); } catch (e) {}
    } catch (e) { return; }
  }
  if (!d || !d.on) return;
  const p = $("#navDiscord"); p.classList.add("vivo"); p.querySelector(".onl").textContent = `${d.on} online`;
  const dd = $(".donl"); if (dd) dd.textContent = `Discord • ${d.on} online agora`;
  p.title = `${d.on} online de ${d.tot} membros no Discord`;
  document.querySelectorAll("[data-dc-on]").forEach(e => { e.dataset.count = d.on; e.textContent = "0"; contar(e); });
  document.querySelectorAll("[data-dc-tot]").forEach(e => e.textContent = d.tot);
  document.querySelectorAll(".dc-box").forEach(e => e.classList.add("on"));
}

/* ---------- animações ---------- */
function contar(el) {
  const alvo = +el.dataset.count || 0;
  if (reduz || !alvo) { el.textContent = alvo; return; }
  const t0 = performance.now(), dur = 1100;
  const passo = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(alvo * e); if (k < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
}

function animar() {
  // atraso em cascata para itens lado a lado
  const grupos = new Map();
  document.querySelectorAll(".reveal").forEach(el => { const p = el.parentElement; const i = grupos.get(p) || 0; grupos.set(p, i + 1); el.style.setProperty("--d", (i % 8) * 70 + "ms"); });
  const nums = [...document.querySelectorAll("[data-count]:not([data-dc-on])")];
  if (!("IntersectionObserver" in window)) { document.querySelectorAll(".reveal").forEach(e => e.classList.add("in")); nums.forEach(contar); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    if (e.target.dataset.count !== undefined) contar(e.target); else e.target.classList.add("in");
    io.unobserve(e.target);
  }), { threshold: .12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
  nums.forEach(el => io.observe(el));
}

function efeitos() {
  // troca de página rápida e fluida
  const vt = CSS.supports && CSS.supports("view-transition-name", "a");
  const interno = a => { const h = a && a.getAttribute("href"); return h && !h.startsWith("#") && a.target !== "_blank" && !a.hasAttribute("download") && !/^(https?:|mailto:)/.test(h); };
  // páginas já carregadas antes do clique (o navegador prepara a próxima enquanto o mouse passa por cima)
  if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
    const sr = document.createElement("script"); sr.type = "speculationrules";
    sr.textContent = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { selector_matches: "[target=_blank], [download]" } }] }, eagerness: "moderate" }] });
    document.head.appendChild(sr);
  } else {
    const feitos = new Set();
    const pre = a => { if (!interno(a)) return; const u = a.href.split("#")[0]; if (feitos.has(u)) return; feitos.add(u); const l = document.createElement("link"); l.rel = "prefetch"; l.href = u; document.head.appendChild(l); };
    document.addEventListener("pointerover", e => pre(e.target.closest("a[href]")), { passive: true });
    document.addEventListener("touchstart", e => pre(e.target.closest("a[href]")), { passive: true });
  }
  // sem suporte à transição nativa: um fade bem curto
  if (!vt) document.addEventListener("click", e => {
    const a = e.target.closest("a[href]"); if (!interno(a) || reduz || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault(); document.body.classList.add("saindo"); setTimeout(() => location.href = a.href, 90);
  });
  addEventListener("pageshow", () => document.body.classList.remove("saindo"));

  // onda ao clicar nos botões
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn, .mode, .fbtn, .dpill"); if (!b || reduz) return;
    const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2.2, o = document.createElement("span");
    o.className = "rip"; o.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.appendChild(o); setTimeout(() => o.remove(), 650);
  });

  if (reduz) return;

  // cartões inclinam e brilham seguindo o mouse
  inclinar();

  // brasas subindo no topo
  if (!fraco) document.querySelectorAll(".hero, .phero").forEach(brasas);
}

function inclinar() {
  if (reduz || tocavel) return;
  document.querySelectorAll(".mod2, .cdest, .rule2, .pp-card, .lider, .feat, .acard, .rule, .mod, .fleet, .step, .best, .cta, .rank, .pcard, .track, .tl-card").forEach(el => {
      if (el.dataset.tilt) return; el.dataset.tilt = 1; el.classList.add("tilt");
      el.insertAdjacentHTML("beforeend", '<i class="shine" aria-hidden="true"></i>');
      const forte = el.matches(".rank, .cta, .best, .track") ? 1.5 : 4;
      let raf = 0;
      el.addEventListener("pointermove", e => {
        if (raf) return; raf = requestAnimationFrame(() => raf = 0);
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", ((.5 - y) * forte).toFixed(2) + "deg"); el.style.setProperty("--ry", ((x - .5) * forte).toFixed(2) + "deg");
        el.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      });
      el.addEventListener("pointerenter", () => el.classList.add("mexe"));
      el.addEventListener("pointerleave", () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); setTimeout(() => { if (!el.matches(":hover")) el.classList.remove("mexe"); }, 260); });
    });
}

function brasas(alvo) {
  const c = document.createElement("canvas"); c.className = "brasas"; c.setAttribute("aria-hidden", "true"); alvo.prepend(c);
  const x = c.getContext("2d"); let W, H, vis = true, ult = 0;
  // brilho desenhado uma vez só e reaproveitado (bem mais leve)
  const spr = [0, 4, 8].map(h => { const k = document.createElement("canvas"); k.width = k.height = 24; const g = k.getContext("2d"), r = g.createRadialGradient(12, 12, 0, 12, 12, 12);
    r.addColorStop(0, `hsla(${h},100%,75%,1)`); r.addColorStop(.25, `hsla(${h},100%,55%,.9)`); r.addColorStop(1, `hsla(${h},100%,50%,0)`); g.fillStyle = r; g.fillRect(0, 0, 24, 24); return k; });
  const tam = () => { W = c.width = alvo.clientWidth; H = c.height = alvo.clientHeight; };
  const nova = y => ({ x: Math.random() * W, y: y ?? H + 10, s: 6 + Math.random() * 10, v: .5 + Math.random() * 1.2, o: Math.random() * 6.28, a: .4 + Math.random() * .6, k: Math.floor(Math.random() * 3) });
  tam(); addEventListener("resize", tam);
  const ps = Array.from({ length: Math.round(Math.min(18, W / 70)) }, () => nova(Math.random() * H));
  if ("IntersectionObserver" in window) new IntersectionObserver(es => vis = es[0].isIntersecting).observe(alvo);
  const loop = t => {
    requestAnimationFrame(loop);
    if (!vis || document.hidden || t - ult < 33) return; ult = t;
    x.clearRect(0, 0, W, H);
    for (const p of ps) {
      p.y -= p.v; p.x += Math.sin(t / 900 + p.o) * .5;
      if (p.y < -10) Object.assign(p, nova());
      x.globalAlpha = Math.min(1, p.y / H + .15) * p.a;
      x.drawImage(spr[p.k], p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
    }
  };
  requestAnimationFrame(loop);
}

/* ---------- contagem regressiva do próximo evento ---------- */
function contagem(box) {
  const nome = D.cfg.evento_nome, quando = parseData(D.cfg.evento_data), info = D.cfg.evento_info;
  const vazio = () => box.innerHTML = `<div class="cd-txt"><span class="tagline">${svg("clock", "width:14px;height:14px")}Próximo evento</span><h3>Nenhum evento marcado agora</h3><p>Fique de olho no canal de avisos do Discord. Quando tiver evento, a contagem aparece aqui.</p></div><a class="btn btn-red" data-discord target="_blank" rel="noopener" href="${esc(D.discord)}">${svg("chat")}Ver avisos</a>`;
  if (!quando) return vazio();
  const fim = quando.getTime() + 3 * 3600e3;
  box.innerHTML = `<div class="cd-txt"><span class="tagline">${svg("clock", "width:14px;height:14px")}Próximo evento</span><h3>${esc(nome || "Evento da IML")}</h3><p>${esc(fmtData(quando))}${info ? " • " + esc(info) : ""}</p></div>
    <div class="cd" id="cd">${["Dias", "Horas", "Min", "Seg"].map(l => `<div class="cdu"><b>00</b><small>${l}</small></div>`).join("")}</div>`;
  const bs = [...box.querySelectorAll(".cdu b")];
  const tick = () => {
    const agora = Date.now(), dt = quando - agora;
    if (dt <= 0) {
      if (agora < fim) { box.querySelector("#cd").outerHTML = `<div class="cd-live"><span class="dot"></span>Acontecendo agora!</div>`; return; }
      return vazio();
    }
    const v = [Math.floor(dt / 864e5), Math.floor(dt / 36e5) % 24, Math.floor(dt / 6e4) % 60, Math.floor(dt / 1e3) % 60].map(n => String(n).padStart(2, "0"));
    v.forEach((t, i) => { if (bs[i].textContent !== t) { bs[i].textContent = t; bs[i].classList.remove("flip"); void bs[i].offsetWidth; bs[i].classList.add("flip"); } });
    setTimeout(tick, 1000 - (agora % 1000));
  };
  tick();
}

/* ===================== PÁGINAS ===================== */
const R = {};

R.inicio = () => {
  const destaque = D.porNick[String(D.cfg.destaque_nick || "").toLowerCase()] || D.membros[0];
  const vit = D.conquistas.filter(c => c.resultado === "Vitória").length;
  $("#heroSkin").src = bodyImg(destaque ? destaque.nick : "Steve");
  $("#heroBadge").innerHTML = destaque ? `<img src="${head(destaque.nick, 64)}" style="width:36px;border-radius:8px;image-rendering:pixelated" alt=""><div><b>${esc(destaque.nick)}</b><small>${esc(destaque.cargo || "IML")}</small></div>` : "";
  $("#stats").innerHTML = [[D.membros.length, "Membros", "users"], [D.conquistas.length, "Conquistas", "trophy"], [vit, "Vitórias", "crown"]]
    .map(([n, l, ic]) => `<div class="perk"><span class="pi">${svg(ic)}</span><span><b style="font-family:'Lilita One';font-weight:400;font-size:22px" data-count="${n}">0</b><br>${l}</span></div>`).join("")
    + `<div class="perk dc-box"><span class="pi pi-on">${svg("chat")}</span><span><b style="font-family:'Lilita One';font-weight:400;font-size:22px" data-dc-on data-count="0">0</b><br>No Discord agora</span></div>`;
  if ($("#evento")) contagem($("#evento"));
  const ult = D.conquistas.slice(0, 3);
  $("#ultimas").innerHTML = ult.map(acard).join("") || '<p class="empty">Nenhuma conquista ainda.</p>';
  ligarCards($("#ultimas"), ult);
};

R.hierarquia = () => {
  const doCargo = c => D.membros.filter(m => (m.cargo || "").trim().toLowerCase() === c.nome.trim().toLowerCase());
  const lid = D.cargos.filter(c => /imperador/i.test(c.nome));
  const nRec = D.membros.filter(m => m.recruta).length;
  $("#hstats").innerHTML = [[D.membros.length - nRec, "membros oficiais", "users"], [nRec, "recrutas em teste", "flag"], [D.cargos.length, "cargos", "crown"], [D.frotas.length, "frotas", "shield"]]
    .map(([n, l, ic]) => `<div class="hst"><span class="hi">${svg(ic)}</span><b data-count="${n}">0</b><span>${l}</span></div>`).join("");
  // Imperador e Vice em destaque
  $("#lideres").innerHTML = lid.flatMap(c => doCargo(c).map(m => ({ m, c }))).map(({ m, c }) => `<a class="lider full reveal" href="perfil.html?nick=${encodeURIComponent(m.nick)}" style="--c:${esc(c.cor || "#E10600")}">
      <div class="lbody"><img src="${bodyImg(m.nick)}" alt="" loading="lazy" onerror="this.src='${head(m.nick, 160)}'"></div>
      <div class="linfo"><span class="cargo" style="--c:${esc(c.cor || "#E10600")}">${svg("crown", "width:14px;height:14px")}${esc(c.nome)}</span>
        <h3>${esc(m.nick)}</h3><p class="ldisc">${m.discord ? "@" + esc(clean(m.discord)) : ""} ${plat(m.plataforma)}</p>
        <p class="ldesc">${esc(c.descricao)}</p><span class="lver">Ver perfil${svg("right", "width:15px;height:15px")}</span></div></a>`).join("");
  // os outros cargos: um embaixo do outro, com os membros do lado
  $("#ranks").innerHTML = D.cargos.filter(c => !lid.includes(c)).map(c => {
    const ms = doCargo(c);
    return `<div class="rank reveal" style="--c:${esc(c.cor || "#E10600")}"><div><h3>${esc(c.nome)}<span class="cnt">${ms.length}</span></h3><p>${esc(c.descricao)}</p></div>${people(ms.map(m => ({ ...m, recruta: false })))}</div>`;
  }).join("");
  const caber = () => document.querySelectorAll(".lider.full h3").forEach(h => { h.style.fontSize = ""; let f = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > h.clientWidth && f > 15) { f -= 1; h.style.fontSize = f + "px"; } });
  caber(); addEventListener("resize", caber); if (document.fonts) document.fonts.ready.then(caber);
  $("#fleets").innerHTML = D.frotas.map((f, i) => {
    const ms = D.membros.filter(m => (m.frota || "").trim().toLowerCase() === f.nome.trim().toLowerCase()).sort((a, b) => ordemCargo(a) - ordemCargo(b)); // cargo mais alto primeiro
    const cmd = ms.filter(m => /comand/i.test(m.funcao || "")), mem = ms.filter(m => !/comand/i.test(m.funcao || ""));
    return `<div class="fleet reveal"><div class="n">${String(i + 1).padStart(2, "0")}</div><div><div class="ap">${esc(f.apelido)}</div><h3>${esc(f.nome)}</h3></div>
      <p class="quote">${esc(f.missao)}</p><div><h4>${cmd.length > 1 ? "Comandantes" : "Comandante"}</h4>${people(cmd)}</div><div><h4>Membros</h4>${people(mem)}</div></div>`;
  }).join("");
};

R.conquistas = () => {
  let filtro = "Todas", ordem = "novas";
  const tipos = ["Todas", "Killer", "End", "Guerra", "Outros"].filter(t => t === "Todas" || D.conquistas.some(c => tipoEvento(c.evento) === t));
  const conta = t => t === "Todas" ? D.conquistas.length : D.conquistas.filter(c => tipoEvento(c.evento) === t).length;
  const part = new Set(D.conquistas.flatMap(c => c.pessoas.map(p => p.nick.toLowerCase())));
  $("#cstats").innerHTML = [[D.conquistas.filter(c => c.resultado === "Vitória").length, "vitórias", "trophy"], [conta("Killer"), "Killers", "sword"], [conta("End"), "eventos do End", "flame"], [conta("Guerra"), "Guerra", "shield"], [part.size, "jogadores participaram", "users"]]
    .map(([n, l, ic]) => `<div class="hst"><span class="hi">${svg(ic)}</span><b data-count="${n}">0</b><span>${l}</span></div>`).join("");
  const d = D.conquistas[0];
  if (d) {
    $("#destaque").innerHTML = `<article class="cdest reveal" tabindex="0">
      <div class="cdpic">${d.print ? `<img src="${esc(d.print)}" alt="">` : ""}<div class="chips">${chipD(d)}${chipR(d)}</div></div>
      <div class="cdinfo"><span class="tagline">${svg("flame", "width:14px;height:14px")}Conquista mais recente</span>
        <small class="aev">${esc(d.evento)}${d.quando ? " • " + fmtData(d.quando) : ""}</small><h2>${esc(d.titulo)}</h2>
        ${d.premio ? `<p class="aprem">${svg("trophy", "width:14px;height:14px")}${esc(d.premio)}</p>` : ""}<p class="cdtxt">${esc(d.descricao)}</p>
        <div class="afoot">${rosto(d.pessoas, 8)}<span class="cdver">${svg("zoom", "width:15px;height:15px")}Ver o print</span></div></div></article>`;
    const el = $(".cdest"); el.onclick = () => abrirConquista(d); el.onkeydown = e => { if (e.key === "Enter") abrirConquista(d); };
  }
  $("#corder").onchange = e => { ordem = e.target.value; draw(); };
  const draw = () => {
    $("#filters").innerHTML = tipos.map(t => `<button class="fbtn${t === filtro ? " on" : ""}" data-t="${t}">${t}<b>${conta(t)}</b></button>`).join("");
    document.querySelectorAll(".fbtn").forEach(b => b.onclick = () => { filtro = b.dataset.t; draw(); });
    let lista = D.conquistas.filter(c => filtro === "Todas" || tipoEvento(c.evento) === filtro);
    if (ordem === "antigas") lista = [...lista].reverse();
    $("#all").innerHTML = lista.map(acard).join("") || '<p class="empty">Nenhuma conquista aqui ainda.</p>';
    ligarCards($("#all"), lista);
    document.querySelectorAll("#all .reveal").forEach((e, i) => { e.style.setProperty("--d", Math.min(i, 8) * 60 + "ms"); e.classList.add("in"); });
    if (window.inclinar) inclinar();
  };
  draw();
};

R.regras = () => {
  const rom = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const ico = t => /rival|domin/i.test(t) ? "sword" : /socorr|ajud|irmand/i.test(t) ? "users" : /obedi|ordem|ordens/i.test(t) ? "flag" : /respeit|superior/i.test(t) ? "crown" : /leal|trai/i.test(t) ? "heart" : "shield";
  $("#rindex").innerHTML = D.regras.map((r, i) => `<a href="#regra-${i + 1}"><span>${rom[i] || i + 1}</span>${esc(r.titulo)}</a>`).join("");
  $("#rules").innerHTML = D.regras.map((r, i) => `<article class="rule2 reveal" id="regra-${i + 1}">
      <div class="rtop"><span class="rnum2">${rom[i] || i + 1}</span><span class="rico">${svg(ico(r.titulo))}</span></div>
      <small class="rlab">Regra ${i + 1}</small><h3>${esc(r.titulo)}</h3><p class="rtxt">${esc(r.texto)}</p>
      ${r.lema ? `<p class="rlema"><span>“</span>${esc(r.lema)}</p>` : ""}</article>`).join("");
};

R.mods = () => {
  const slug = n => "mod-" + String(n).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-");
  const nomes = D.mods.map(m => m.nome);
  const reqs = m => {
    const t = String(m.requisitos || "").trim();
    if (!t || /^nenhum/i.test(t)) return `<span class="rq ok">${svg("shield", "width:13px;height:13px")}Funciona sozinho</span>`;
    return t.split(/\s*(?:,| e )\s*/).filter(Boolean).map(p => {
      const alvo = nomes.find(n => p.toLowerCase().startsWith(n.toLowerCase()));
      return alvo ? `<a class="rq" href="#${slug(alvo)}">${svg("box", "width:13px;height:13px")}${esc(p)}</a>` : `<span class="rq">${svg("box", "width:13px;height:13px")}${esc(p)}</span>`;
    }).join("");
  };
  const usam = n => D.mods.filter(m => String(m.requisitos || "").toLowerCase().includes(n.toLowerCase())).length;
  $("#mstats").innerHTML = [[D.mods.length, "mods do Império", "box"], ["1.21.11", "versão do Minecraft", "sword"], ["Fabric", "loader", "flag"], ["Skyzeraaaa", "criador", "crown"]]
    .map(([n, l, ic]) => `<div class="hst"><span class="hi">${svg(ic)}</span><b${typeof n === "number" ? ` data-count="${n}"` : ""}>${typeof n === "number" ? 0 : esc(n)}</b><span>${l}</span></div>`).join("");
  const botao = m => m.arquivo ? `<a class="btn btn-red btn-sm" href="${esc(m.arquivo)}" download>${svg("down", "width:16px;height:16px")}Baixar</a>` : `<a class="btn btn-line btn-sm" href="${esc(D.discord)}" target="_blank" rel="noopener">${svg("chat", "width:16px;height:16px")}Pegar no Discord</a>`;
  $("#modlist").innerHTML = D.mods.map((m, i) => {
    const n = usam(m.nome);
    return `<article class="mod2 reveal${i === 0 ? " base" : ""}" id="${slug(m.nome)}">
      <div class="mtop"><span class="mi2">${svg(i === 0 ? "crown" : "box")}</span><div><h3>${esc(m.nome)}</h3><span class="mver">v${esc(m.versao)}</span>${i === 0 && n ? `<span class="mbase">Base de ${n} mods</span>` : ""}</div></div>
      <p class="mdesc">${esc(m.descricao)}</p>
      <div class="mreq"><small>Precisa de</small><div>${reqs(m)}</div></div>
      <div class="mbtn">${botao(m)}</div></article>`;
  }).join("");
};

R.recrutamento = () => {
  $("#convite").textContent = D.discord.replace(/^https?:\/\//, "");
  $("#hSemana").textContent = D.cfg.horario_semana || "-";
  $("#hFds").textContent = D.cfg.horario_fds || "-";
  // atendimento aberto ou fechado agora (horário de Brasília)
  const faixa = t => { const m = String(t || "").match(/(\d{1,2}):(\d{2}).*?(\d{1,2}):(\d{2})/); if (!m) return null; const a = +m[1] * 60 + +m[2]; let b = +m[3] * 60 + +m[4]; if (b <= a) b += 1440; return [a, b, `${m[1].padStart(2, "0")}:${m[2]}`, `${m[3].padStart(2, "0")}:${m[4]}`]; };
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const dias = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], dia = dias.indexOf(p.weekday), agora = +p.hour * 60 + +p.minute;
  const doDia = d => faixa(d === 0 || d === 6 ? D.cfg.horario_fds : D.cfg.horario_semana);
  const hoje = doDia(dia), ontem = doDia((dia + 6) % 7), amanha = doDia((dia + 1) % 7);
  const aberto = (hoje && agora >= hoje[0] && agora < hoje[1]) || (ontem && ontem[1] > 1440 && agora < ontem[1] - 1440);
  const st = $("#status");
  if (hoje || amanha) {
    st.classList.add(aberto ? "aberto" : "fechado");
    st.querySelector("b").textContent = aberto ? "Atendimento aberto agora" : "Atendimento fechado agora";
    st.querySelector("small").textContent = aberto ? `A equipe está respondendo. Aberto até ${(hoje && agora >= hoje[0] ? hoje : ontem)[3]}.`
      : hoje && agora < hoje[0] ? `Abre hoje às ${hoje[2]}. Você pode abrir o atendimento mesmo assim.` : amanha ? `Abre amanhã às ${amanha[2]}. Você pode abrir o atendimento mesmo assim.` : "";
  }
  document.querySelectorAll(".faq button").forEach(b => b.onclick = () => { const it = b.parentElement, on = !it.classList.contains("on"); it.classList.toggle("on", on); b.setAttribute("aria-expanded", on); });
};

R.tiers = () => {
  let modo = "geral", busca = "";
  const score = (m, k) => k === "geral" ? total(m) : pts(m[k]);
  const rank = k => { let last = null, pos = 0; return [...D.membros].map(m => ({ m, s: score(m, k) })).sort((a, b) => b.s - a.s || a.m.nick.localeCompare(b.m.nick)).map((x, i) => { if (x.s !== last) { pos = i + 1; last = x.s; } return { ...x, pos }; }); };
  const nomeModo = k => (MODOS.find(x => x.key === k) || {}).nome || "Geral";
  const topo = () => {
    const r = rank("geral").filter(x => x.s);
    const comTier = r.length, nTiers = D.membros.reduce((a, m) => a + MODOS.filter(x => pts(m[x.key])).length, 0);
    const maior = D.membros.flatMap(m => MODOS.filter(x => pts(m[x.key])).map(x => norm(m[x.key]))).sort((a, b) => pts(b) - pts(a))[0];
    $("#tstats").innerHTML = [[comTier, "membros com tier", "users"], [nTiers, "tiers conquistados", "trophy"], [MODOS.length, "modos de PvP", "sword"], [maior || "—", "maior tier do clã", "crown"]]
      .map(([n, l, ic]) => `<div class="hst"><span class="hi">${svg(ic)}</span><b${typeof n === "number" ? ` data-count="${n}"` : ""}>${typeof n === "number" ? 0 : esc(n)}</b><span>${l}</span></div>`).join("");
    const top = r.slice(0, 3);
    if (!top.length) { $("#podio").innerHTML = '<p class="empty" style="text-align:center">Os tiers dos membros ainda estão sendo adicionados.</p>'; return; }
    const ord = top.length === 3 ? [top[1], top[0], top[2]] : top.length === 2 ? [top[1], top[0]] : [top[0]];
    $("#podio").innerHTML = ord.map(x => {
      const ts = MODOS.filter(k => pts(x.m[k.key])).sort((a, b) => pts(x.m[b.key]) - pts(x.m[a.key])).slice(0, 3);
      return `<button class="pod p${x === top[0] ? 1 : x === top[1] ? 2 : 3}" onclick="perfil('${esc(x.m.nick)}')" style="--c:${esc(corCargo(x.m))}">
        <span class="pmed">${x === top[0] ? svg("crown", "width:16px;height:16px") : ""}#${x.pos}</span>
        <img class="pbd" src="${bodyImg(x.m.nick)}" alt="" onerror="this.src='${head(x.m.nick, 160)}'">
        <div class="pbase"><b class="pnick">${esc(x.m.nick)}</b><span class="ppts"><b>${x.s}</b> pontos</span><span class="ptiers">${ts.map(k => tier(x.m[k.key], k.nome)).join("")}</span></div></button>`;
    }).join("");
  };
  const abas = () => {
    $("#modes").innerHTML = [{ key: "geral", nome: "Geral" }, ...MODOS].map(x => `<button class="mode${x.key === modo ? " on" : ""}" data-k="${x.key}">${x.key === "geral" ? svg("trophy") : ""}${x.nome}${x.key === "geral" ? "" : `<b>${D.membros.filter(m => pts(m[x.key])).length}</b>`}</button>`).join("");
    document.querySelectorAll(".mode").forEach(b => b.onclick = () => { modo = b.dataset.k; abas(); linhas(); });
  };
  const linhas = () => {
    $("#colTier").textContent = modo === "geral" ? "Tiers" : "Tier em " + nomeModo(modo);
    let r = rank(modo);
    const zeros = modo === "geral" ? r.filter(x => !x.s) : [];
    r = r.filter(x => x.s);
    $("#semtier").innerHTML = zeros.length && !busca ? `<h4>${svg("clock", "width:16px;height:16px")}Ainda sem tier <span>${zeros.length}</span></h4><div class="stg">${zeros.map(x => `<button class="stp" onclick="perfil('${esc(x.m.nick)}')"><img src="${head(x.m.nick, 64)}" alt="" loading="lazy"><span>${esc(x.m.nick)}</span></button>`).join("")}</div>` : "";
    if (busca) r = r.filter(x => (x.m.nick + " " + (x.m.discord || "")).toLowerCase().includes(busca));
    if (busca) { const zb = zeros.filter(x => (x.m.nick + " " + (x.m.discord || "")).toLowerCase().includes(busca)); r = r.concat(zb); }
    if (!r.length) { $("#rows").innerHTML = `<p class="empty" style="text-align:center;padding:30px">${busca ? "Nenhum jogador encontrado." : `Nenhum membro tem tier em ${esc(nomeModo(modo))} ainda.`}</p>`; return; }
    $("#rows").innerHTML = r.map((x, i) => {
      const tt = modo === "geral" ? (MODOS.filter(k => pts(x.m[k.key])).sort((a, b) => pts(x.m[b.key]) - pts(x.m[a.key])).map(k => tier(x.m[k.key], k.nome)).join("") || tier("", "")) : tier(x.m[modo], "", true);
      const cls = x.s && x.pos <= 3 ? ` top${x.pos}` : "";
      return `<div class="trow${cls}" tabindex="0" data-n="${esc(x.m.nick)}" style="--i:${Math.min(i, 14)}"><div class="rk">${x.pos === 1 && x.s ? svg("crown", "width:16px;height:16px") : ""}#${x.pos}</div>
        <div class="who"><img src="${head(x.m.nick, 92)}" alt="" loading="lazy"><div><div class="nm">${esc(x.m.nick)} ${plat(x.m.plataforma)}</div><small>@${esc(clean(x.m.discord))}</small></div></div>
        <div class="tiers">${tt}</div><div class="sc"><b>${x.s}</b><small>PTS</small></div></div>`;
    }).join("");
    document.querySelectorAll(".trow").forEach(el => { el.onclick = () => perfil(el.dataset.n); el.onkeydown = e => { if (e.key === "Enter") perfil(el.dataset.n); }; });
  };
  window.perfil = nick => {
    const m = D.porNick[nick.toLowerCase()]; if (!m) return;
    const g = rank("geral").find(x => x.m === m);
    abrirModal(`<div class="prof"><div class="bodyc"><img src="${bodyImg(m.nick)}" alt="Skin de ${esc(m.nick)}" onerror="this.src='${head(m.nick, 160)}'"></div>
      <div class="bd"><h2>${esc(m.nick)}</h2><div class="meta">@${esc(clean(m.discord))} ${plat(m.plataforma)} <span>${esc(m.cargo || "")}</span></div>
      <div class="tot"><div><b>${total(m)}</b><small>Pontos</small></div><div><b>${total(m) ? "#" + g.pos : "—"}</b><small>Posição geral</small></div><div><b>${MODOS.filter(x => pts(m[x.key])).length}</b><small>Modos</small></div></div>
      <div class="mgrid">${MODOS.map(x => `<div class="mcell${pts(m[x.key]) ? " has" : ""}"><span>${x.nome}</span>${tier(m[x.key], "")}</div>`).join("")}</div>
      <a class="btn btn-red btn-sm" style="margin-top:16px" href="perfil.html?nick=${encodeURIComponent(m.nick)}">${svg("users")}Abrir perfil completo</a></div></div>`);
  };
  $("#q").oninput = e => { busca = e.target.value.toLowerCase().trim(); linhas(); };
  $("#legend").innerHTML = "<b style='color:#fff'>Pontos:</b> " + Object.entries(PONTOS).map(([t, p]) => `${tier(t, "")} ${p}`).join(" ");
  topo(); abas(); linhas();
};

/* ---------- ranking geral (empates na mesma posição) ---------- */
function rankGeral() {
  let last = null, pos = 0;
  return [...D.membros].map(m => ({ m, s: total(m) })).sort((a, b) => b.s - a.s || a.m.nick.localeCompare(b.m.nick))
    .map((x, i) => { if (x.s !== last) { pos = i + 1; last = x.s; } return { ...x, pos }; });
}
const corCargo = m => (D.cargos.find(c => c.nome.trim().toLowerCase() === String(m.cargo || "").trim().toLowerCase()) || {}).cor || "#E10600";
const ordemCargo = m => { const i = D.cargos.findIndex(c => c.nome.trim().toLowerCase() === String(m.cargo || "").trim().toLowerCase()); return i < 0 ? 99 : i; };

/* ---------- membros e perfil ---------- */
R.perfil = () => {
  const nick = new URLSearchParams(location.search).get("nick");
  const m = nick && D.porNick[nick.toLowerCase()];
  if (!m) return listaMembros();
  document.title = `IML | ${m.nick}`;
  const g = rankGeral().find(x => x.m === m);
  const cqs = D.conquistas.filter(c => c.pessoas.some(p => p.nick.toLowerCase() === m.nick.toLowerCase()));
  const lista = [...D.membros].sort((a, b) => ordemCargo(a) - ordemCargo(b));
  const i = lista.indexOf(m), ant = lista[(i - 1 + lista.length) % lista.length], prox = lista[(i + 1) % lista.length];
  const cor = corCargo(m);
  const cargo = D.cargos.find(c => c.nome.trim().toLowerCase() === String(m.cargo || "").trim().toLowerCase());
  const frota = m.frota && D.frotas.find(f => f.nome.trim().toLowerCase() === m.frota.trim().toLowerCase());
  const modos = MODOS.filter(x => pts(m[x.key]));
  const melhor = [...modos].sort((a, b) => pts(m[b.key]) - pts(m[a.key]))[0];

  // topo do perfil: skin em 3D e as informações principais
  const ph = $(".phero"); ph.classList.add("pp-hero"); ph.style.setProperty("--c", cor);
  ph.innerHTML = `<div class="wrap pp">
    <div class="skin3d" style="--c:${esc(cor)}"><img class="skinfb" src="${bodyImg(m.nick)}" alt="Skin de ${esc(m.nick)}" onerror="this.src='${head(m.nick, 200)}'"><canvas id="sv"></canvas><span class="hint">Arraste para girar</span></div>
    <div class="pp-info">
      <div class="pchips"><span class="cargo" style="--c:${esc(cor)}">${svg(/imperador/i.test(m.cargo || "") ? "crown" : m.recruta ? "flag" : "shield", "width:14px;height:14px")}${esc(m.cargo || "Membro")}</span>${plat(m.plataforma)}</div>
      <h1>${esc(m.nick)}</h1>
      <div class="pp-linhas">
        ${m.discord ? `<span>${svg("chat", "width:16px;height:16px")}@${esc(clean(m.discord))}</span>` : ""}
        ${m.entrada ? `<span>${svg("clock", "width:16px;height:16px")}${esc(desde(m, true))}</span>` : ""}
        ${frota ? `<span>${svg("flag", "width:16px;height:16px")}${esc(m.funcao || "Membro")} da ${esc(frota.nome)}</span>` : ""}
        ${m.sa ? `<a class="sa-link" href="https://sapvp.com/u/${encodeURIComponent(clean(m.nick))}" target="_blank" rel="noopener">${svg("trophy", "width:16px;height:16px")}#${m.sa.geral} no ranking geral da SA PvP</a>` : ""}
      </div>
      <div class="pp-stats">
        <div><b data-count="${total(m)}">0</b><small>Pontos de tier</small></div>
        <div><b>${total(m) ? "#" + g.pos : "—"}</b><small>Posição geral</small></div>
        <div><b data-count="${cqs.length}">0</b><small>Conquistas</small></div>
        <div><b>${melhor ? esc(norm(m[melhor.key])) : "—"}</b><small>${melhor ? "Melhor tier • " + esc(melhor.nome) : "Melhor tier"}</small></div>
      </div>
    </div></div>`;

  $("#perfil").innerHTML = `
    <div class="pp-grid">
      <div class="pp-card reveal"><h3>${svg("sword")}Tiers de PvP<span class="pp-sub">${modos.length} de ${MODOS.length} modos</span></h3>${m.sa ? saSelo() : ""}
        <div class="mgrid">${MODOS.map(x => `<div class="mcell${pts(m[x.key]) ? " has" : ""}"><span>${x.nome}</span>${tier(m[x.key], "")}</div>`).join("")}</div>
        <a class="pp-link" href="tiers.html">Ver o ranking completo${svg("right", "width:14px;height:14px")}</a></div>
      <div class="pp-card reveal"><h3>${svg("crown")}Cargo e frota</h3>
        <div class="pp-bloco" style="--c:${esc(cor)}"><b>${esc(m.cargo || "Membro")}</b><p>${esc(cargo ? cargo.descricao : "")}</p></div>
        ${frota ? `<div class="pp-bloco"><b>${esc(frota.nome)} <small>${esc(frota.apelido || "")}</small></b><p>${esc(frota.missao)}</p><span class="pp-func">${esc(m.funcao || "Membro")}</span></div>` : `<div class="pp-bloco vazio"><p>Ainda não faz parte de nenhuma frota.</p></div>`}
      </div>
    </div>
    <h3 class="ptitle">${svg("trophy")}Conquistas<span class="pp-sub">${cqs.length}</span></h3>
    <div class="cards" id="pcq">${cqs.length ? cqs.map(acard).join("") : '<p class="empty">Ainda não participou de nenhuma conquista registrada. A próxima pode ser a dele.</p>'}</div>
    <div class="pp-nav">
      <a class="pp-viz reveal" href="perfil.html?nick=${encodeURIComponent(ant.nick)}" style="--c:${esc(corCargo(ant))}">${svg("left")}<img src="${head(ant.nick, 80)}" alt=""><div><small>Anterior</small><b>${esc(ant.nick)}</b></div></a>
      <a class="pp-todos" href="perfil.html">${svg("users")}Todos os membros</a>
      <a class="pp-viz dir reveal" href="perfil.html?nick=${encodeURIComponent(prox.nick)}" style="--c:${esc(corCargo(prox))}"><div><small>Próximo</small><b>${esc(prox.nick)}</b></div><img src="${head(prox.nick, 80)}" alt="">${svg("right")}</a>
    </div>`;
  ligarCards($("#pcq"), cqs);
  skin3d(m.nick);
};

function skin3d(nick) {
  const box = $(".skin3d"), cv = $("#sv"); if (!box || !cv) return;
  const iniciar = () => {
    try {
      const v = new skinview3d.SkinViewer({ canvas: cv, width: box.clientWidth, height: box.clientHeight });
      v.loadSkin(`https://mc-heads.net/skin/${encodeURIComponent(clean(nick))}`).then(() => box.classList.add("on3d")).catch(() => {});
      v.autoRotate = !reduz; v.autoRotateSpeed = .7; v.zoom = .82; v.fov = 55;
      if (v.controls) v.controls.enableZoom = false;
      if (!reduz) { v.animation = new skinview3d.WalkingAnimation(); v.animation.speed = .55; }
      addEventListener("resize", () => v.setSize(box.clientWidth, box.clientHeight));
    } catch (e) {}
  };
  if (window.skinview3d) return iniciar();
  const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/skinview3d@3.1.0/bundles/skinview3d.bundle.js"; sc.onload = iniciar; document.head.appendChild(sc);
}

function listaMembros() {
  let filtro = "Todos", busca = "", ordem = "cargo";
  const cargos = ["Todos", ...D.cargos.map(c => c.nome).filter(n => D.membros.some(m => String(m.cargo || "").trim().toLowerCase() === n.trim().toLowerCase()))];
  const nCq = m => D.conquistas.filter(c => c.pessoas.some(p => p.nick.toLowerCase() === m.nick.toLowerCase())).length;
  const ent = m => { const d = parseData(m.entrada); return d ? +d : (/funda/i.test(m.entrada || "") ? 1 : /alian/i.test(m.entrada || "") ? 2 : 0); };
  const ORD = { cargo: "Hierarquia", pontos: "Mais pontos", conquistas: "Mais conquistas", novos: "Mais novos", nome: "A a Z" };
  $("#perfil").innerHTML = `<div class="mtools2">
      <div class="filters" id="mf"></div>
      <div class="mright"><label class="msort">${svg("down", "width:14px;height:14px")}<select id="mo" aria-label="Ordenar">${Object.entries(ORD).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></label>
      <label class="search">${svg("search")}<input id="mq" placeholder="Buscar membro ou Discord..." autocomplete="off"></label></div>
    </div><p class="mcount" id="mc"></p><div class="mgrid2" id="ml"></div>`;
  const draw = () => {
    $("#mf").innerHTML = cargos.map(c => `<button class="fbtn${c === filtro ? " on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    document.querySelectorAll("#mf .fbtn").forEach(b => b.onclick = () => { filtro = b.dataset.c; draw(); });
    const l = D.membros.filter(m => (filtro === "Todos" || String(m.cargo || "").trim().toLowerCase() === filtro.trim().toLowerCase()) && (!busca || (m.nick + " " + (m.discord || "")).toLowerCase().includes(busca)))
      .sort((a, b) => ordem === "pontos" ? total(b) - total(a) || ordemCargo(a) - ordemCargo(b)
        : ordem === "conquistas" ? nCq(b) - nCq(a) || ordemCargo(a) - ordemCargo(b)
        : ordem === "novos" ? ent(b) - ent(a)
        : ordem === "nome" ? a.nick.localeCompare(b.nick)
        : ordemCargo(a) - ordemCargo(b) || a.nick.localeCompare(b.nick));
    $("#mc").innerHTML = `Mostrando <b>${l.length}</b> ${l.length === 1 ? "membro" : "membros"}${filtro !== "Todos" ? ` em <b>${esc(filtro)}</b>` : ""}`;
    $("#ml").innerHTML = l.map((m, i) => `<a class="pcard" href="perfil.html?nick=${encodeURIComponent(m.nick)}" style="--c:${esc(corCargo(m))};--i:${Math.min(i, 14)}">
      <div class="pbody"><img src="${bodyImg(m.nick)}" alt="" loading="lazy" onerror="this.src='${head(m.nick, 120)}'"></div>
      <div class="pinfo"><b>${esc(m.nick)}</b><span class="cargo" style="--c:${esc(corCargo(m))}">${esc(m.cargo || "Membro")}</span>
        <small class="pdisc">${m.discord ? "@" + esc(clean(m.discord)) : "&nbsp;"} ${plat(m.plataforma)}</small></div>
      <div class="pstats"><span><b>${total(m)}</b>pts de tier</span><span><b>${nCq(m)}</b>conquistas</span></div></a>`).join("") || '<p class="empty">Nenhum membro encontrado.</p>';
    if (window.inclinar) inclinar();
  };
  $("#mq").oninput = e => { busca = e.target.value.toLowerCase().trim(); draw(); };
  $("#mo").onchange = e => { ordem = e.target.value; draw(); };
  draw();
}

/* ---------- músicas ---------- */
R.musicas = () => {
  const ms = D.musicas;
  if (!ms.length) { $("#tracks").innerHTML = '<p class="empty">Nenhuma música ainda.</p>'; return; }
  const au = new Audio(); au.preload = "metadata";
  let atual = 0, ctx = null, an = null, dados = null, repetir = false, linhas = [], ultLinha = -1;
  // letra que acompanha a música (karaokê)
  const karaoke = () => {
    requestAnimationFrame(karaoke);
    if (!linhas.length || au.paused) return;
    const tt = au.currentTime + .15; let i = -1;
    for (let j = 0; j < linhas.length; j++) { if (+linhas[j].dataset.t <= tt) i = j; else break; }
    if (i === ultLinha) return; ultLinha = i;
    linhas.forEach((el, j) => { el.classList.toggle("agora", j === i); el.classList.toggle("foi", j < i); });
    const box = $("#lbox"), el = linhas[i];
    if (box && el) box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: reduz ? "auto" : "smooth" });
  };
  requestAnimationFrame(karaoke);
  const fmt = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";
  $("#ntot").textContent = ms.length;
  $("#tracks").innerHTML = ms.map((m, i) => `<div class="trk reveal" data-i="${i}" tabindex="0">
      <span class="tnum"><b>${String(i + 1).padStart(2, "0")}</b><span class="eq"><i></i><i></i><i></i><i></i></span></span>
      <img src="${esc(m.capa || "emblema.jpg")}" alt="" loading="lazy">
      <div class="tinf"><b>${esc(m.titulo)}</b><small>${esc(m.descricao || "IML")}</small></div>
      <span class="tdur">--:--</span><button class="tplay" aria-label="Tocar ${esc(m.titulo)}">${svg("play")}</button></div>`).join("");
  const rows = [...document.querySelectorAll(".trk")];
  const viz = $("#viz"), vx = viz.getContext("2d");
  const desenhar = () => {
    requestAnimationFrame(desenhar);
    if (document.hidden || (au.paused && performance.now() - (desenhar.u || 0) < 60)) return; desenhar.u = performance.now();
    if (viz.width !== viz.clientWidth || viz.height !== viz.clientHeight) { viz.width = viz.clientWidth; viz.height = viz.clientHeight; }
    const W = viz.width, H = viz.height, n = 64, bw = W / n;
    vx.clearRect(0, 0, W, H);
    if (an && !au.paused) an.getByteFrequencyData(dados);
    const gr = vx.createLinearGradient(0, H, 0, 0); gr.addColorStop(0, "rgba(138,0,0,.9)"); gr.addColorStop(1, "rgba(255,59,48,.25)");
    vx.fillStyle = gr;
    for (let i = 0; i < n; i++) {
      const v = an && !au.paused ? dados[Math.floor(i * dados.length / n * .7)] / 255 : (.12 + .08 * Math.sin(performance.now() / 500 + i / 2.5));
      const h = Math.max(3, v * H * .8);
      vx.fillRect(i * bw + bw * .2, H - h, bw * .6, h);
    }
  };
  desenhar();
  const mostrar = () => {
    const m = ms[atual];
    $("#nowT").textContent = m.titulo; $("#nowS").textContent = m.descricao || "IML";
    $("#plCover").src = m.capa || "emblema.jpg";
    if (!m.letra) { $("#letra").innerHTML = ""; linhas = []; return; }
    let k = 0;
    const html = m.letra.split("\n").map(l => {
      const t = l.trim();
      if (!t) return '<span class="lv"></span>';
      if (/^\[.*\]$/.test(t)) return `<span class="lsec">${esc(t.slice(1, -1))}</span>`;
      const tm = m.tempos ? m.tempos[k] : null; k++;
      return `<span class="ll"${tm != null ? ` data-t="${tm}"` : ""}>${esc(l)}</span>`;
    }).join("");
    $("#letra").innerHTML = `<h3 class="ptitle">${svg("music")}Letra${m.tempos ? '<span class="pp-sub">acompanha a música • clique numa linha para pular</span>' : ""}</h3><div class="lbox${m.tempos ? " sync" : ""}" id="lbox">${html}</div>`;
    linhas = [...document.querySelectorAll("#lbox .ll[data-t]")];
    linhas.forEach(el => el.onclick = () => { if (atual !== ms.indexOf(m) || !au.src) tocar(ms.indexOf(m)); au.currentTime = +el.dataset.t; if (au.paused) au.play(); });
    ultLinha = -1;
  };
  const marcar = () => {
    const toc = !au.paused;
    rows.forEach((r, i) => { r.classList.toggle("on", i === atual); r.classList.toggle("tocando", i === atual && toc); r.querySelector(".tplay").innerHTML = svg(i === atual && toc ? "pause" : "play"); });
    $("#nowPlay").innerHTML = svg(toc ? "pause" : "play"); $(".player").classList.toggle("tocando", toc);
    $("#plTag").innerHTML = `${svg(toc ? "music" : "play", "width:14px;height:14px")}${toc ? "Tocando agora" : "Pronto para tocar"}`;
  };
  const tocar = i => {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); an = ctx.createAnalyser(); an.fftSize = 256; dados = new Uint8Array(an.frequencyBinCount); ctx.createMediaElementSource(au).connect(an); an.connect(ctx.destination); } catch (e) { ctx = null; an = null; } }
    if (ctx && ctx.state === "suspended") ctx.resume();
    if (i === atual && au.src) { au.paused ? au.play() : au.pause(); return; }
    atual = (i + ms.length) % ms.length; au.src = ms[atual].arquivo; au.play().catch(() => {}); mostrar();
  };
  rows.forEach((r, i) => { r.onclick = () => tocar(i); r.onkeydown = e => { if (e.key === "Enter") tocar(i); }; });
  $("#nowPlay").onclick = () => tocar(atual);
  $("#bPrev").onclick = () => { if (au.currentTime > 3) au.currentTime = 0; else tocar(atual - 1); };
  $("#bNext").onclick = () => tocar(atual + 1);
  $("#bRep").onclick = () => { repetir = !repetir; $("#bRep").classList.toggle("on", repetir); };
  let ultVol = .8;
  const setVol = v => { au.volume = v; au.muted = v === 0; const r = $("#vol"); r.value = v; r.style.setProperty("--v", v * 100 + "%"); $("#vpct").textContent = Math.round(v * 100) + "%"; $("#bMute").innerHTML = svg(v === 0 ? "mute" : "vol"); $("#bMute").classList.toggle("on", v === 0); };
  $("#vol").oninput = e => { setVol(+e.target.value); if (+e.target.value) ultVol = +e.target.value; };
  $("#bMute").onclick = () => setVol(au.volume > 0 && !au.muted ? 0 : ultVol || .8);
  setVol(.8);
  // barra de tempo igual à do YouTube: clicar, segurar e arrastar
  const barra = $("#prog2"); let arrastando = false;
  const pos = e => { const r = barra.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); };
  const pinta = k => { $("#fill2").style.width = k * 100 + "%"; $("#knob").style.left = k * 100 + "%"; if (au.duration) $("#tcur").textContent = fmt(k * au.duration); };
  barra.addEventListener("pointerdown", e => { if (!au.src) tocar(atual); arrastando = true; barra.classList.add("segurando"); barra.setPointerCapture(e.pointerId); pinta(pos(e)); e.preventDefault(); });
  barra.addEventListener("pointermove", e => { const r = barra.getBoundingClientRect(); const k = pos(e); $("#dica").textContent = fmt(k * (au.duration || 0)); $("#dica").style.left = k * 100 + "%"; if (arrastando) pinta(k); });
  const soltar = e => { if (!arrastando) return; arrastando = false; barra.classList.remove("segurando"); const k = pos(e); if (au.duration) au.currentTime = k * au.duration; };
  barra.addEventListener("pointerup", soltar); barra.addEventListener("pointercancel", soltar);
  barra.addEventListener("keydown", e => { if (!au.duration) return; if (e.key === "ArrowRight") au.currentTime = Math.min(au.duration, au.currentTime + 5); if (e.key === "ArrowLeft") au.currentTime = Math.max(0, au.currentTime - 5); });
  ["play", "pause"].forEach(ev => au.addEventListener(ev, marcar));
  au.addEventListener("ended", () => { if (repetir) { au.currentTime = 0; au.play(); } else if (atual < ms.length - 1) tocar(atual + 1); else marcar(); });
  au.addEventListener("timeupdate", () => { if (arrastando) return; const k = au.currentTime / au.duration || 0; $("#fill2").style.width = k * 100 + "%"; $("#knob").style.left = k * 100 + "%"; $("#tcur").textContent = fmt(au.currentTime); $("#tdur").textContent = fmt(au.duration); barra.setAttribute("aria-valuenow", Math.round(k * 100)); });
  ms.forEach((m, i) => { const a = new Audio(); a.preload = "metadata"; a.src = m.arquivo; a.onloadedmetadata = () => { rows[i].querySelector(".tdur").textContent = fmt(a.duration); if (i === 0 && !au.src) $("#tdur").textContent = fmt(a.duration); }; });
  mostrar(); marcar();
};

/* ---------- linha do tempo ---------- */
const TIPOS = {
  inicio: { ic: "flag", nome: "Fundação" }, marco: { ic: "crown", nome: "Marco" }, vitoria: { ic: "trophy", nome: "Vitória" },
  alianca: { ic: "users", nome: "Aliança" }, rival: { ic: "sword", nome: "Rival" }, queda: { ic: "flame", nome: "Queda" }, traicao: { ic: "x", nome: "Traição" },
};
R.historia = () => {
  const porTitulo = Object.fromEntries(D.conquistas.map(c => [c.titulo.trim().toLowerCase(), c]));
  const usadas = new Set();
  const itens = D.historia.map(h => {
    const c = h.conquista ? porTitulo[h.conquista.trim().toLowerCase()] : null; if (c) usadas.add(c);
    return { quando: parseData(h.data), tipo: TIPOS[h.tipo] ? h.tipo : "marco", titulo: h.titulo, texto: h.texto, c };
  });
  D.conquistas.filter(c => c.quando && !usadas.has(c)).forEach(c => itens.push({ quando: c.quando, tipo: "vitoria", titulo: c.titulo, texto: c.descricao, c }));
  const l = itens.filter(x => x.quando).sort((a, b) => a.quando - b.quando);
  let mes = "";
  $("#tl").innerHTML = '<div class="tl-line"><i id="tlfill"></i></div>' + l.map((x, i) => {
    const m = x.quando.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    const cab = m !== mes ? `<div class="tl-mes reveal"><span>${esc(m)}</span></div>` : ""; mes = m;
    const t = TIPOS[x.tipo], c = x.c;
    return `${cab}<div class="tl-item ${i % 2 ? "dir" : "esq"} tl-${x.tipo} reveal"><span class="tl-dot">${svg(t.ic)}</span>
      <article class="tl-card${c ? " clic" : ""}"${c ? ` tabindex="0" data-i="${i}"` : ""}>${c && c.print ? `<div class="tl-pic">${mini(c.print, "pimg")}</div>` : ""}
        <div class="tl-bd"><div class="meta"><span class="tl-tipo">${t.nome}</span><span>${x.quando.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" })}</span></div>
        <h3>${esc(x.titulo)}</h3>${c && c.premio ? `<p class="prem">${esc(c.premio)}</p>` : ""}<p>${esc(x.texto)}</p>${c ? `<span class="tl-ver">${svg("zoom", "width:15px;height:15px")}Ver o print</span>` : ""}</div></article></div>`;
  }).join("") + `<div class="tl-fim reveal"><img src="emblema.jpg" alt=""><b>E a história continua...</b><small>O próximo capítulo pode ter o seu nome.</small><a class="btn btn-red" href="recrutamento.html">${svg("play")}Entrar para a IML</a></div>`;
  document.querySelectorAll(".tl-card.clic").forEach(el => { const ab = () => abrirConquista(l[+el.dataset.i].c); el.onclick = ab; el.onkeydown = e => { if (e.key === "Enter") ab(); }; });
  const tl = $("#tl"), f = $("#tlfill");
  let pend = false;
  const enche = () => { const r = tl.getBoundingClientRect(); const k = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height)); f.style.transform = `scaleY(${k})`; };
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; enche(); }); } }, { passive: true }); enche();
};

/* ---------- tiers ao vivo da SA PvP ---------- */
const SA_API = "https://www.sapvp.com/api/players/search/nickname?name=";
const SA_TIER = { 1: "LT5", 2: "HT5", 3: "LT4", 4: "HT4", 5: "LT3", 6: "HT3", 7: "LT2", 8: "HT2", 9: "LT1", 10: "HT1" };
let SA = { ok: false, t: 0 };
async function sincronizarSA() {
  let cache = null;
  try { cache = JSON.parse(sessionStorage.getItem("iml_sa") || "null"); } catch (e) {}
  let dados = cache && Date.now() - cache.t < 600000 ? cache : null;
  if (!dados) {
    const lista = await Promise.all(D.membros.map(m => fetch(SA_API + encodeURIComponent(clean(m.nick)))
      .then(r => r.ok ? r.json() : null).then(j => { const p = Array.isArray(j) ? j[0] : j; return p && String(p.nickname || "").toLowerCase() === clean(m.nick).toLowerCase() ? p : null; })
      .catch(() => undefined)));
    if (lista.every(x => x === undefined)) return false;
    dados = { t: Date.now(), p: {} };
    D.membros.forEach((m, i) => { if (lista[i]) dados.p[m.nick.toLowerCase()] = lista[i]; });
    try { sessionStorage.setItem("iml_sa", JSON.stringify(dados)); } catch (e) {}
  }
  D.membros.forEach(m => {
    const p = dados.p[m.nick.toLowerCase()]; if (!p) return;
    MODOS.forEach(x => { delete m[x.key]; });
    (p.rankings || []).forEach(r => { const k = String(r.tierList || "").toLowerCase(); if (MODOS.some(x => x.key === k) && SA_TIER[r.tier] && !r.restricted) m[k] = SA_TIER[r.tier]; });
    m.sa = { geral: p.overall, pontos: p.points, uuid: p.uuid };
  });
  SA = { ok: true, t: dados.t };
  return true;
}
const comTempo = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(false), ms))]);
const saSelo = () => SA.ok ? `<div class="sa-selo"><span class="dot"></span>Tiers ao vivo da <a href="https://sapvp.com/ranking" target="_blank" rel="noopener">SA PvP</a><small>atualizado ${new Date(SA.t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</small></div>` : "";

/* ---------- início ---------- */
(async function iniciar() {
  const pagina = document.body.dataset.page;
  montarMolde(pagina);
  D = preparar(DADOS);
  ["#navDiscord", "#footDiscord", "#drawerDiscord"].forEach(s => { const a = $(s); if (a) a.href = D.discord; });
  document.querySelectorAll("[data-discord]").forEach(a => a.href = D.discord);
  if (pagina === "tiers" || pagina === "perfil") { try { await comTempo(sincronizarSA(), 3500); } catch (e) {} }
  try { (R[pagina] || (() => {}))(); } catch (e) { console.error(e); }
  if (pagina === "tiers" && $("#tstats")) $("#tstats").insertAdjacentHTML("beforebegin", saSelo());
  animar(); efeitos(); discordOnline();
})();
