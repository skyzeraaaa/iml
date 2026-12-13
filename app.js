/* ===================== IML · CÓDIGO DO SITE =====================
   Você não precisa mexer aqui. O conteúdo fica na planilha
   (ou em dados.js, enquanto a planilha não estiver ligada).
   ================================================================ */

const MODOS = [
  { key: "crystal", nome: "Crystal" }, { key: "sword", nome: "Sword" }, { key: "mace", nome: "Mace" },
  { key: "axe", nome: "Axe" }, { key: "netherite_pot", nome: "Netherite Pot" }, { key: "smp", nome: "SMP" },
  { key: "uhc", nome: "UHC" }, { key: "cart", nome: "Cart" },
];
const PONTOS = { HT1: 60, LT1: 45, HT2: 30, LT2: 20, HT3: 10, LT3: 6, HT4: 4, LT4: 3, HT5: 2, LT5: 1 };
const ABAS = ["Config", "Cargos", "Membros", "Frotas", "Regras", "Conquistas", "Mods"];

const PAGINAS = [
  { href: "index.html", id: "inicio", nome: "Início" },
  { href: "hierarquia.html", id: "hierarquia", nome: "Hierarquia" },
  { href: "conquistas.html", id: "conquistas", nome: "Conquistas" },
  { href: "tiers.html", id: "tiers", nome: "Tiers" },
  { href: "regras.html", id: "regras", nome: "Regras" },
  { href: "mods.html", id: "mods", nome: "Mods" },
  { href: "recrutamento.html", id: "recrutamento", nome: "Recrutamento" },
];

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
  zoom: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>',
};
const svg = (k, st = "") => `<svg class="ic" viewBox="0 0 24 24"${st ? ` style="${st}"` : ""}>${I[k] || I.box}</svg>`;

/* ---------- leitura da planilha ---------- */
function parseCSV(txt) {
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < txt.length; i++) {
    const c = txt[i];
    if (q) { if (c === '"') { if (txt[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && txt[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += c;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  const keyOf = h => h.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "_");
  const heads = (rows.shift() || []).map(keyOf);
  return rows.filter(r => r.some(v => String(v).trim() !== ""))
    .map(r => Object.fromEntries(heads.map((h, i) => [h, (r[i] ?? "").trim()])).valueOf());
}
async function carregar() {
  const cache = "iml-dados-v1";
  if (typeof PLANILHA_ID === "string" && PLANILHA_ID.trim()) {
    try {
      const base = `https://docs.google.com/spreadsheets/d/${PLANILHA_ID.trim()}/gviz/tq?tqx=out:csv&sheet=`;
      const partes = await Promise.all(ABAS.map(a => fetch(base + encodeURIComponent(a)).then(r => { if (!r.ok) throw 0; return r.text(); })));
      const d = {}; ABAS.forEach((a, i) => d[a] = parseCSV(partes[i]));
      if (d.Membros.length) { try { localStorage.setItem(cache, JSON.stringify(d)); } catch (e) {} return d; }
    } catch (e) { console.warn("Planilha não carregou, usando reserva.", e); }
    try { const c = JSON.parse(localStorage.getItem(cache)); if (c && c.Membros) return c; } catch (e) {}
  }
  return DADOS_RESERVA;
}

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
const plat = p => p ? `<span class="plat plat-${esc(String(p).trim().replace(/\s+/g, "-"))}">${esc(p)}</span>` : "";
const person = m => `<div class="person"><div class="ava"><img src="${head(m.nick, 80)}" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${esc((clean(m.nick)[0] || "?").toUpperCase())}'))"></div><div class="pname"><span>${esc(m.nick)} ${plat(m.plataforma)}${m.recruta ? ' <span class="rec">Recruta</span>' : ""}</span>${m.discord ? `<small>@${esc(clean(m.discord))}</small>` : ""}</div></div>`;
const people = l => l.length ? `<div class="people">${l.map(person).join("")}</div>` : '<p class="empty">Ninguém aqui ainda.</p>';
const chipD = c => `<span class="chip d-${esc(c.dificuldade)}">${esc(c.dificuldade)}</span>`;
const chipR = c => `<span class="chip r-${esc(c.resultado)}">${esc(c.resultado)}</span>`;
const norm = t => String(t || "").toUpperCase().trim();
const pts = t => PONTOS[norm(t)] || 0;
const tcls = t => { const m = norm(t).match(/[HL]T([1-5])/); return m ? "t" + m[1] : "tu"; };
const tier = (t, modo, big) => `<span class="tier ${tcls(t)}${big ? " big" : ""}">${modo ? `<i>${esc(modo)}</i>` : ""}${esc(norm(t) || "UNR")}</span>`;
const total = m => MODOS.reduce((a, x) => a + pts(m[x.key]), 0);
const wave = (from, to) => `<div class="wave" style="--from:${from};--to:${to}"></div>`;
const tipoEvento = e => /killer/i.test(e) ? "Killer" : /end|ovo/i.test(e) ? "End" : /guerra/i.test(e) ? "Guerra" : "Outros";

function acard(c, i) {
  return `<article class="acard reveal" tabindex="0" data-i="${i}">
    <div class="pic" ${c.print ? `style="background-image:url('${esc(c.print)}')"` : ""}>${c.print ? "" : "IML"}<div class="chips">${chipD(c)}${chipR(c)}</div></div>
    <div class="info"><div><h3>${esc(c.titulo)}</h3><small>${esc(c.evento)}${c.quando ? " • " + c.quando.toLocaleDateString("pt-BR") : ""}</small></div><span class="go">${svg("zoom")}</span></div></article>`;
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

/* ---------- menu e rodapé ---------- */
function montarMolde(pagina) {
  const nav = document.createElement("header"); nav.className = "nav";
  nav.innerHTML = `<div class="wrap">
    <a href="index.html" class="brand"><img src="icon.png" alt=""><div><span>IML</span><small>IMPÉRIO</small></div></a>
    <nav class="menu" id="menu">${PAGINAS.map(p => `<a href="${p.href}"${p.id === pagina ? ' class="on" aria-current="page"' : ""}>${p.nome}</a>`).join("")}</nav>
    <a class="btn btn-red btn-sm" id="navDiscord" target="_blank" rel="noopener">${svg("chat")}Discord</a>
    <button class="burger" aria-label="Abrir menu" onclick="document.getElementById('menu').classList.toggle('open')">MENU</button></div>`;
  document.body.prepend(nav);
  const ft = document.createElement("footer");
  ft.innerHTML = `<div class="wrap"><div class="fgrid">
    <div><div class="fbrand"><img src="icon.png" alt=""><div><span>IML</span> Império</div></div><p>O Império vence unido.<br>Um por todos, todos pelo Império.</p></div>
    <div><h4>Navegação</h4>${PAGINAS.slice(0, 4).map(p => `<a href="${p.href}">${p.nome}</a>`).join("")}</div>
    <div><h4>Clã</h4>${PAGINAS.slice(4).map(p => `<a href="${p.href}">${p.nome}</a>`).join("")}</div>
    <div><h4>Comunidade</h4><a id="footDiscord" target="_blank" rel="noopener">Discord da IML</a><a href="#" onclick="copiarDiscord();return false">Copiar convite</a></div>
  </div><div class="fbottom"><span>© ${new Date().getFullYear()} IML. Todos os direitos reservados.</span><span>Não somos afiliados à Mojang Studios.</span></div></div>`;
  document.body.appendChild(ft);
  document.body.insertAdjacentHTML("beforeend", `<div class="toast" id="toast">Convite copiado!</div><button class="totop" id="totop" aria-label="Voltar ao topo" onclick="scrollTo({top:0})">${svg("up")}</button>`);
  addEventListener("scroll", () => $("#totop").classList.toggle("on", scrollY > 700), { passive: true });
  addEventListener("keydown", e => { if (e.key === "Escape") fecharModal(); });
}
function animar() {
  if (!("IntersectionObserver" in window)) { document.querySelectorAll(".reveal").forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
}

/* ===================== PÁGINAS ===================== */
const R = {};

R.inicio = () => {
  const destaque = D.porNick[String(D.cfg.destaque_nick || "").toLowerCase()] || D.membros[0];
  const vit = D.conquistas.filter(c => c.resultado === "Vitória").length;
  $("#heroSkin").src = bodyImg(destaque ? destaque.nick : "Steve");
  $("#heroBadge").innerHTML = destaque ? `<img src="${head(destaque.nick, 64)}" style="width:36px;border-radius:8px;image-rendering:pixelated" alt=""><div><b>${esc(destaque.nick)}</b><small>${esc(destaque.cargo || "IML")}</small></div>` : "";
  $("#stats").innerHTML = [[D.membros.length, "Membros", "users"], [D.conquistas.length, "Conquistas", "trophy"], [vit, "Vitórias", "crown"]]
    .map(([n, l, ic]) => `<div class="perk"><span class="pi">${svg(ic)}</span><span><b style="font-family:'Lilita One';font-weight:400;font-size:22px;color:var(--gold)">${n}</b><br>${l}</span></div>`).join("");
  const ult = D.conquistas.slice(0, 3);
  $("#ultimas").innerHTML = ult.map(acard).join("") || '<p class="empty">Nenhuma conquista ainda.</p>';
  ligarCards($("#ultimas"), ult);
};

R.hierarquia = () => {
  $("#ranks").innerHTML = D.cargos.map(c => {
    const ms = D.membros.filter(m => (m.cargo || "").trim().toLowerCase() === c.nome.trim().toLowerCase());
    return `<div class="rank reveal" style="--c:${esc(c.cor || "#E10600")}"><div><h3>${esc(c.nome)}<span class="cnt">${ms.length}</span></h3><p>${esc(c.descricao)}</p></div>${people(ms)}</div>`;
  }).join("");
  $("#fleets").innerHTML = D.frotas.map((f, i) => {
    const ms = D.membros.filter(m => (m.frota || "").trim().toLowerCase() === f.nome.trim().toLowerCase());
    const cmd = ms.filter(m => /comand/i.test(m.funcao || "")), mem = ms.filter(m => !/comand/i.test(m.funcao || ""));
    return `<div class="fleet reveal"><div class="n">${String(i + 1).padStart(2, "0")}</div><div><div class="ap">${esc(f.apelido)}</div><h3>${esc(f.nome)}</h3></div>
      <p class="quote">${esc(f.missao)}</p><div><h4>${cmd.length > 1 ? "Comandantes" : "Comandante"}</h4>${people(cmd)}</div><div><h4>Membros</h4>${people(mem)}</div></div>`;
  }).join("");
};

R.conquistas = () => {
  let filtro = "Todas";
  const tipos = ["Todas", "Killer", "End", "Guerra", "Outros"].filter(t => t === "Todas" || D.conquistas.some(c => tipoEvento(c.evento) === t));
  const conta = t => t === "Todas" ? D.conquistas.length : D.conquistas.filter(c => tipoEvento(c.evento) === t).length;
  const draw = () => {
    $("#filters").innerHTML = tipos.map(t => `<button class="fbtn${t === filtro ? " on" : ""}" data-t="${t}">${t}<b>${conta(t)}</b></button>`).join("");
    document.querySelectorAll(".fbtn").forEach(b => b.onclick = () => { filtro = b.dataset.t; draw(); });
    const lista = D.conquistas.filter(c => filtro === "Todas" || tipoEvento(c.evento) === filtro);
    $("#all").innerHTML = lista.map(acard).join("") || '<p class="empty">Nenhuma conquista aqui ainda.</p>';
    ligarCards($("#all"), lista); document.querySelectorAll("#all .reveal").forEach(e => e.classList.add("in"));
  };
  draw();
};

R.regras = () => {
  const rom = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  $("#rules").innerHTML = D.regras.map((r, i) => `<div class="rule reveal"><div class="num">${rom[i] || i + 1}</div><div><h3>${esc(r.titulo)}</h3><p class="quote">${esc(r.texto)}</p>${r.lema ? `<p class="lema">${esc(r.lema)}</p>` : ""}</div></div>`).join("");
};

R.mods = () => {
  $("#modlist").innerHTML = D.mods.map(m => `<div class="mod reveal"><div class="top"><span class="mi">${svg("box")}</span><span class="ver">v${esc(m.versao)}</span></div>
    <h3>${esc(m.nome)}</h3><p>${esc(m.descricao)}</p><p class="req"><b>Requisitos:</b> ${esc(m.requisitos || "Nenhum")}</p>
    ${m.arquivo ? `<a class="btn btn-red btn-sm" href="${esc(m.arquivo)}" download>Baixar</a>` : `<a class="btn btn-line btn-sm" href="${esc(D.discord)}" target="_blank" rel="noopener">Pegar no Discord</a>`}</div>`).join("");
};

R.recrutamento = () => {
  $("#convite").textContent = D.discord.replace(/^https?:\/\//, "");
  $("#hSemana").textContent = D.cfg.horario_semana || "-";
  $("#hFds").textContent = D.cfg.horario_fds || "-";
};

R.tiers = () => {
  let modo = "geral", busca = "";
  const score = (m, k) => k === "geral" ? total(m) : pts(m[k]);
  const rank = k => { let last = null, pos = 0; return [...D.membros].map(m => ({ m, s: score(m, k) })).sort((a, b) => b.s - a.s || a.m.nick.localeCompare(b.m.nick)).map((x, i) => { if (x.s !== last) { pos = i + 1; last = x.s; } return { ...x, pos }; }); };
  const nomeModo = k => (MODOS.find(x => x.key === k) || {}).nome || "Geral";
  const topo = () => {
    const r = rank("geral"), b = r[0];
    if (!b || !b.s) { $("#best").innerHTML = `<span class="tagline">${svg("crown", "width:14px;height:14px")}Melhor do momento</span><h2>Em breve</h2><p class="disc">Os tiers dos membros ainda estão sendo adicionados.</p>`; }
    else {
      const ts = MODOS.filter(x => pts(b.m[x.key])).sort((x, y) => pts(b.m[y.key]) - pts(b.m[x.key])).slice(0, 4);
      $("#best").innerHTML = `<img class="body" src="${bodyImg(b.m.nick)}" alt="" onerror="this.remove()"><span class="tagline">${svg("crown", "width:14px;height:14px")}Melhor do momento</span>
        <h2>${esc(b.m.nick)}</h2><p class="disc">@${esc(clean(b.m.discord))} ${plat(b.m.plataforma)}</p>
        <div class="score"><div class="pts"><b>${b.s}</b><small>Pontuação total</small></div><div class="chips">${ts.map(x => tier(b.m[x.key], x.nome)).join("")}</div></div>
        <button class="btn btn-line btn-sm" style="align-self:flex-start;margin-top:16px" onclick="perfil('${esc(b.m.nick)}')">Ver perfil completo</button>`;
      const h = $("#best h2"); let s = parseFloat(getComputedStyle(h).fontSize); while (h.scrollWidth > h.clientWidth && s > 24) { s -= 2; h.style.fontSize = s + "px"; }
    }
    const cores = ["#D8D8D8", "#E08A3C", "#C9B5B5"];
    $("#rivals").innerHTML = r.slice(1, 4).filter(x => x.s).map((x, i) => `<div class="rival" style="--c:${cores[i]}" onclick="perfil('${esc(x.m.nick)}')"><span class="pos">#${x.pos}</span><img src="${head(x.m.nick, 88)}" alt=""><div><div class="nm">${esc(x.m.nick)}</div><div class="p">${x.s} pontos</div></div></div>`).join("")
      || `<div class="rival" style="--c:#5A2426"><div><div class="nm">Em breve</div><div class="p">Os próximos colocados aparecem aqui.</div></div></div>`;
  };
  const abas = () => {
    $("#modes").innerHTML = [{ key: "geral", nome: "Geral" }, ...MODOS].map(x => `<button class="mode${x.key === modo ? " on" : ""}" data-k="${x.key}">${x.key === "geral" ? svg("trophy") : ""}${x.nome}${x.key === "geral" ? "" : `<b>${D.membros.filter(m => pts(m[x.key])).length}</b>`}</button>`).join("");
    document.querySelectorAll(".mode").forEach(b => b.onclick = () => { modo = b.dataset.k; abas(); linhas(); });
  };
  const linhas = () => {
    $("#colTier").textContent = modo === "geral" ? "Tiers" : "Tier em " + nomeModo(modo);
    let r = rank(modo); if (modo !== "geral") r = r.filter(x => x.s);
    if (busca) r = r.filter(x => (x.m.nick + " " + (x.m.discord || "")).toLowerCase().includes(busca));
    if (!r.length) { $("#rows").innerHTML = `<p class="empty" style="text-align:center;padding:30px">${busca ? "Nenhum jogador encontrado." : `Nenhum membro tem tier em ${esc(nomeModo(modo))} ainda.`}</p>`; return; }
    $("#rows").innerHTML = r.map(x => {
      const tt = modo === "geral" ? (MODOS.filter(k => pts(x.m[k.key])).sort((a, b) => pts(x.m[b.key]) - pts(x.m[a.key])).map(k => tier(x.m[k.key], k.nome)).join("") || tier("", "")) : tier(x.m[modo], "", true);
      const cls = x.s && x.pos <= 3 ? ` top${x.pos}` : "";
      return `<div class="trow${cls}" tabindex="0" data-n="${esc(x.m.nick)}"><div class="rk">${x.pos === 1 && x.s ? svg("crown", "width:16px;height:16px") : ""}#${x.pos}</div>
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
      <div class="mgrid">${MODOS.map(x => `<div class="mcell${pts(m[x.key]) ? " has" : ""}"><span>${x.nome}</span>${tier(m[x.key], "")}</div>`).join("")}</div></div></div>`);
  };
  $("#q").oninput = e => { busca = e.target.value.toLowerCase().trim(); linhas(); };
  $("#legend").innerHTML = "<b style='color:#fff'>Pontos:</b> " + Object.entries(PONTOS).map(([t, p]) => `${tier(t, "")} ${p}`).join(" ");
  topo(); abas(); linhas();
};

/* ---------- início ---------- */
(async function iniciar() {
  const pagina = document.body.dataset.page;
  montarMolde(pagina);
  D = preparar(await carregar());
  ["#navDiscord", "#footDiscord"].forEach(s => { const a = $(s); if (a) a.href = D.discord; });
  document.querySelectorAll("[data-discord]").forEach(a => a.href = D.discord);
  try { (R[pagina] || (() => {}))(); } catch (e) { console.error(e); }
  animar();
})();
