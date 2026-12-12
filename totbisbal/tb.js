// Arxiu de totbisbal — llistats, filtres i cercador (12.12.2026)
(() => {
const B = "/totbisbal";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const dca = iso => iso ? iso.slice(0, 10).split("-").reverse().join(".") : "";
const pla = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const MESOS = ["gener","febrer","març","abril","maig","juny","juliol","agost","setembre","octubre","novembre","desembre"];
const deMes = m => (/^[aeiou]/.test(MESOS[m]) ? "d'" : "de ") + MESOS[m];
const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
const PAS = 40;
const nf = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// ---------- fitxes estàtiques (entitats, interès, directori, carrers, fonoteca): filtre al moment
document.querySelectorAll("section").forEach(sec => {
  const f = sec.querySelector("input.filtre"), c = sec.querySelector("select.filtre-cat");
  if (!f && !c) return;
  const fitxes = [...sec.querySelectorAll(".fitxa")], compte = sec.querySelector(".compte");
  const filtra = () => {
    const t = pla(f ? f.value.trim() : ""), cat = c ? c.value : "";
    let n = 0;
    fitxes.forEach(x => { const ok = (!t || (x.dataset.q || "").includes(t)) && (!cat || x.dataset.cat === cat); x.hidden = !ok; if (ok) n++; });
    if (compte) compte.textContent = n === fitxes.length ? `${nf(n)} fitxes` : `${nf(n)} de ${nf(fitxes.length)} fitxes`;
  };
  f && f.addEventListener("input", filtra); c && c.addEventListener("change", filtra);
  filtra();
});

const caixa = document.getElementById("llistat");
if (caixa) {
  const sec = caixa.dataset.sec;
  const R = { noticies: articles, articles, entrevistes: articles, reportatges: articles, videoteca, agenda, premsa, cerca };
  (R[sec] || (() => {}))(caixa, sec);
}

// ---------- notícies, articles, entrevistes, reportatges
function element(x, sec, marca) {
  const img = x[5] ? `<img class="mini" src="${esc(x[5])}" alt="" loading="lazy">` : "";
  const ex = marca ? marca(x[4]) : esc(x[4]);
  return `<div class="element">${img}<div><span class="data">${dca(x[1])}${x[3] ? " · " + esc(x[3]) : ""}</span>` +
    `<a class="t" href="${B}/${sec}/${x[0]}.html">${marca ? marca(x[2]) : esc(x[2])}</a><p class="ex">${ex}</p></div></div>`;
}

function controls(caixa, html) {
  const d = document.createElement("div"); d.className = "controls"; d.innerHTML = html;
  caixa.before(d); return d;
}

async function articles(caixa, sec) {
  const dades = await json(`${B}/dades/${sec}.json`);
  const anys = [...new Set(dades.map(x => x[1].slice(0, 4)))].filter(Boolean).sort().reverse();
  const autors = sec === "articles" ? [...new Set(dades.map(x => x[3]))].sort((a, b) => a.localeCompare(b, "ca")) : [];
  const ctl = controls(caixa, `<label class="cerca">Cerca<input type="search" id="f-t" placeholder="Paraules del títol o de l'entradeta…"></label>
    <label>Any<select id="f-any"><option value="">Tots</option>${anys.map(a => `<option>${a}</option>`).join("")}</select></label>
    ${autors.length ? `<label>Autor/a<select id="f-au"><option value="">Tothom</option>${autors.map(a => `<option>${esc(a)}</option>`).join("")}</select></label>` : ""}
    <label class="check"><input type="checkbox" id="f-text"> També dins del text</label>`);
  let text = null, n = PAS;
  const pinta = async () => {
    const t = pla(ctl.querySelector("#f-t").value.trim()), any = ctl.querySelector("#f-any").value;
    const au = ctl.querySelector("#f-au")?.value || "", dins = ctl.querySelector("#f-text").checked && t.length > 2;
    if (dins && !text) { caixa.innerHTML = `<p class="buit">Carregant els textos…</p>`; text = await json(`${B}/dades/text-${sec}.json`); }
    const llista = dades.filter(x => (!any || x[1].startsWith(any)) && (!au || x[3] === au) &&
      (!t || pla(x[2] + " " + x[4] + " " + x[3]).includes(t) || (dins && (text[x[0]] || "").includes(t))));
    let h = `<p class="resum">${nf(llista.length)} resultats</p>`, darrer = "";
    llista.slice(0, n).forEach(x => { const a = x[1].slice(0, 4); if (a !== darrer && !t) { h += `<h3 class="any">${a}</h3>`; darrer = a; } h += element(x, sec); });
    if (!llista.length) h += `<p class="buit">No hi ha res amb aquests filtres.</p>`;
    if (llista.length > n) h += `<button class="mes" type="button">Mostra'n més (${llista.length - n})</button>`;
    caixa.innerHTML = h;
    caixa.querySelector(".mes")?.addEventListener("click", () => { n += PAS * 2; pinta(); });
  };
  ctl.addEventListener("input", () => { n = PAS; pinta(); });
  pinta();
}

// ---------- videoteca
async function videoteca(caixa) {
  const dades = await json(`${B}/dades/videoteca.json`);
  const anys = [...new Set(dades.map(x => x[1].slice(0, 4)))].filter(Boolean).sort().reverse();
  const cats = [...new Set(dades.flatMap(x => x[5] ? x[5].split(", ") : []))].sort((a, b) => a.localeCompare(b, "ca"));
  const ctl = controls(caixa, `<label class="cerca">Cerca<input type="search" id="f-t" placeholder="Títol o descripció…"></label>
    <label>Any<select id="f-any"><option value="">Tots</option>${anys.map(a => `<option>${a}</option>`).join("")}</select></label>
    <label>Tema<select id="f-cat"><option value="">Tots</option>${cats.map(a => `<option>${esc(a)}</option>`).join("")}</select></label>`);
  let n = PAS;
  const hash = (location.hash.match(/^#v(\d+)$/) || [])[1];
  const pinta = () => {
    const t = pla(ctl.querySelector("#f-t").value.trim()), any = ctl.querySelector("#f-any").value, cat = ctl.querySelector("#f-cat").value;
    const llista = dades.filter(x => (!any || x[1].startsWith(any)) && (!cat || (x[5] || "").split(", ").includes(cat)) && (!t || pla(x[2] + " " + x[3]).includes(t)));
    let h = `<p class="resum">${nf(llista.length)} vídeos</p><div class="llista">`;
    llista.slice(0, n).forEach(x => {
      h += `<article class="fitxa" id="v${x[0]}"><span class="data">${dca(x[1])}</span>${x[5] ? x[5].split(", ").map(c => `<span class="etiq">${esc(c)}</span>`).join("") : ""}` +
        `<b class="tit">${esc(x[2])}</b>${x[3] ? `<p class="petit">${esc(x[3])}</p>` : ""}` +
        `<div class="lloc-video"></div><button class="play" type="button" data-v="${x[4]}">▶ Mira el vídeo</button></article>`;
    });
    h += "</div>";
    if (llista.length > n) h += `<button class="mes" type="button">Mostra'n més (${llista.length - n})</button>`;
    caixa.innerHTML = h;
    caixa.querySelector(".mes")?.addEventListener("click", () => { n += PAS * 2; pinta(); });
  };
  caixa.addEventListener("click", e => {
    const b = e.target.closest(".play"); if (!b) return;
    b.previousElementSibling.innerHTML = `<div class="video"><iframe src="https://player.vimeo.com/video/${b.dataset.v}?dnt=1&autoplay=1" allow="autoplay; fullscreen" allowfullscreen title="Vídeo"></iframe></div>`;
    b.remove();
  });
  ctl.addEventListener("input", () => { n = PAS; pinta(); });
  if (hash) { const i = dades.findIndex(x => String(x[0]) === hash); if (i >= 0) n = Math.max(n, i + 1); }
  pinta();
  if (hash) document.getElementById("v" + hash)?.scrollIntoView();
}

// ---------- agenda
async function agenda(caixa) {
  const dades = await json(`${B}/dades/agenda.json`);
  const anys = [...new Set(dades.map(x => x[1].slice(0, 4)))].sort().reverse();
  const ctl = controls(caixa, `<label class="cerca">Cerca<input type="search" id="f-t" placeholder="Acte, lloc, organitzador…"></label>
    <label>Any<select id="f-any"><option value="">Tots</option>${anys.map(a => `<option>${a}</option>`).join("")}</select></label>
    <label>Mes<select id="f-mes"><option value="">Tots</option>${MESOS.map((m, i) => `<option value="${String(i + 1).padStart(2, "0")}">${m}</option>`).join("")}</select></label>`);
  let n = PAS;
  const pinta = () => {
    const t = pla(ctl.querySelector("#f-t").value.trim()), any = ctl.querySelector("#f-any").value, mes = ctl.querySelector("#f-mes").value;
    const llista = dades.filter(x => (!any || x[1].startsWith(any)) && (!mes || x[1].slice(5, 7) === mes) &&
      (!t || pla(x.slice(3).join(" ")).includes(t)));
    let h = `<p class="resum">${nf(llista.length)} actes</p><div class="llista">`, darrer = "";
    llista.slice(0, n).forEach(x => {
      const m = x[1].slice(0, 7);
      if (m !== darrer) { h += `<h3 class="any">${MESOS[+x[1].slice(5, 7) - 1]} ${x[1].slice(0, 4)}</h3>`; darrer = m; }
      h += `<article class="fitxa"><span class="data">${dca(x[1])}${x[2] ? " – " + dca(x[2]) : ""}${x[3] ? " · " + esc(x[3]) + " h" : ""}</span>` +
        `<b class="tit">${esc(x[4])}</b>${x[5] ? `<span class="petit">${esc(x[5])}</span>` : ""}` +
        `<span class="coord">${[x[6], x[7]].filter(Boolean).map(esc).join(" · ")}${x[8] ? " · Organitza: " + esc(x[8]) : ""}${x[9] ? " · " + esc(x[9]) : ""}</span>` +
        (x[10] ? `<details><summary>Més informació</summary><p class="petit">${esc(x[10])}</p></details>` : "") + `</article>`;
    });
    h += "</div>";
    if (llista.length > n) h += `<button class="mes" type="button">Mostra'n més (${llista.length - n})</button>`;
    caixa.innerHTML = h;
    caixa.querySelector(".mes")?.addEventListener("click", () => { n += PAS * 2; pinta(); });
  };
  ctl.addEventListener("input", () => { n = PAS; pinta(); });
  pinta();
}

// ---------- recull de premsa
async function premsa(caixa) {
  const anys = caixa.dataset.anys.split(",").reverse();
  const ctl = controls(caixa, `<label class="cerca">Cerca<input type="search" id="f-t" placeholder="Paraules del titular, mitjà…"></label>
    <label>Any<select id="f-any">${anys.map(a => `<option>${a}</option>`).join("")}</select></label>
    <label>Secció<select id="f-tip"><option value="">Totes</option><option value="A">Actualitat</option><option value="R">Recomanem</option><option value="H">Històries locals</option></select></label>`);
  const cache = {}; let n = PAS * 2;
  const wb = (d, u) => `https://web.archive.org/web/${d.replace(/-/g, "")}/${u}`;
  const pinta = async () => {
    const any = ctl.querySelector("#f-any").value, t = pla(ctl.querySelector("#f-t").value.trim()), tip = ctl.querySelector("#f-tip").value;
    if (!cache[any]) { caixa.innerHTML = `<p class="buit">Carregant…</p>`; cache[any] = await json(`${B}/dades/premsa-${any}.json`); }
    const llista = cache[any].filter(x => (!tip || x[5] === tip) && (!t || pla(x[1] + " " + x[3] + " " + x[4]).includes(t)));
    let h = `<p class="resum">${nf(llista.length)} enllaços el ${any}</p>`;
    llista.slice(0, n).forEach(x => {
      h += `<div class="element"><div><span class="data">${dca(x[0])} · ${esc(x[3])}${x[4] ? " · " + esc(x[4]) : ""}</span>` +
        `<a class="t" href="${esc(x[2])}" rel="noopener" target="_blank">${esc(x[1])}</a>` +
        `<a class="arxiu" href="${esc(wb(x[0], x[2]))}" rel="noopener" target="_blank">Còpia a l'Internet Archive</a></div></div>`;
    });
    if (llista.length > n) h += `<button class="mes" type="button">Mostra'n més (${llista.length - n})</button>`;
    caixa.innerHTML = h;
    caixa.querySelector(".mes")?.addEventListener("click", () => { n += PAS * 4; pinta(); });
  };
  ctl.addEventListener("input", () => { n = PAS * 2; pinta(); });
  pinta();
}

// ---------- cerca global
async function cerca(caixa) {
  const SEC = [["noticies", "Notícies"], ["articles", "L'article"], ["entrevistes", "Entrevistes"], ["reportatges", "Reportatges"]];
  const q = document.getElementById("q"), qt = document.getElementById("qtext");
  q.value = new URLSearchParams(location.search).get("q") || "";
  const dades = {}, text = {};
  await Promise.all(SEC.map(async ([s]) => { dades[s] = await json(`${B}/dades/${s}.json`); }));
  const vid = await json(`${B}/dades/videoteca.json`);
  const pinta = async () => {
    const t = pla(q.value.trim());
    if (t.length < 3) { caixa.innerHTML = `<p class="buit">Escriu almenys tres lletres.</p>`; return; }
    if (qt.checked) await Promise.all(SEC.filter(([s]) => !text[s]).map(async ([s]) => { text[s] = await json(`${B}/dades/text-${s}.json`); }));
    let h = "", tot = 0;
    for (const [s, nom] of SEC) {
      const r = dades[s].filter(x => pla(x[2] + " " + x[3] + " " + x[4]).includes(t) || (qt.checked && (text[s][x[0]] || "").includes(t)));
      tot += r.length;
      if (r.length) h += `<h3 class="any">${nom} (${r.length})</h3>` + r.slice(0, 60).map(x => element(x, s)).join("") +
        (r.length > 60 ? `<p class="petit"><a href="${B}/${s}/">Més resultats a ${nom}…</a></p>` : "");
    }
    const v = vid.filter(x => pla(x[2] + " " + x[3]).includes(t));
    tot += v.length;
    if (v.length) h += `<h3 class="any">Videoteca (${v.length})</h3>` + v.slice(0, 30).map(x =>
      `<div class="element"><div><span class="data">${dca(x[1])}</span><a class="t" href="${B}/videoteca/#v${x[0]}">${esc(x[2])}</a></div></div>`).join("");
    caixa.innerHTML = tot ? `<p class="resum">${nf(tot)} resultats</p>` + h : `<p class="buit">No hi ha cap resultat. Prova-ho marcant «Cerca també dins del text».</p>`;
  };
  let tm; q.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(pinta, 250); });
  qt.addEventListener("change", pinta);
  pinta();
}

// ---------- portada: un dia com avui
const ef = document.getElementById("efemerides");
if (ef) json(`${B}/dades/efemerides.json`).then(d => {
  const ara = new Date(), k = String(ara.getMonth() + 1).padStart(2, "0") + "-" + String(ara.getDate()).padStart(2, "0");
  const l = (d[k] || []).sort((a, b) => b[1] - a[1]);
  if (!l.length) return;
  ef.querySelector("h2").textContent = `📆 Un dia com avui (${ara.getDate()} ${deMes(ara.getMonth())}) a totbisbal`;
  document.getElementById("efem").innerHTML = l.slice(0, 12).map(x =>
    `<div class="element"><div><span class="data">${x[1]}</span><a class="t" href="${B}/noticies/${x[0]}.html">${esc(x[2])}</a></div></div>`).join("");
  ef.hidden = false;
});
})();
