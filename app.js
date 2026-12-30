const $ = (s) => document.querySelector(s),
  main = $("main"),
  modal = $("dialog");
const fmt = (n) => n.toLocaleString("it-IT");
const escapeHTML = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const btn = (label, action, primary = false) =>
  `<button type="button" class="${primary ? "primary" : ""}" onclick="${action}">${label}</button>`;
const list = (a) =>
  "<ul>" + a.map((x) => "<li>" + x + "</li>").join("") + "</ul>";
const icons = [">_", "≡", "◈", "</>", "⌘"];
const terms = {
  Token: "Unità di testo elaborata dal modello, anche una parte di parola.",
  Input: "Informazioni ricevute dal modello.",
  Output: "Risposta generata.",
  "Context window": "Numero massimo di token gestibili insieme dal modello.",
  Prompt: "Istruzione o richiesta rivolta al modello.",
  "Context engineering":
    "Scelta e organizzazione delle informazioni fornite al modello.",
  Debugging: "Ricerca e correzione di errori nel software.",
  Refactoring:
    "Riorganizzazione del codice senza cambiare il comportamento osservabile.",
  "Unit test": "Test automatico di una singola unità di codice.",
  Diff: "Confronto che evidenzia righe aggiunte e rimosse.",
  Patch: "Insieme di modifiche applicabili al codice.",
  Repository: "Archivio di progetto con file e storia delle modifiche.",
  "Prompt caching":
    "Riutilizzo di elaborazioni precedenti per parti ripetute dell’input.",
  "Agente AI":
    "Sistema che pianifica ed esegue azioni tramite strumenti entro permessi definiti.",
  API: "Interfaccia per lo scambio di richieste e dati fra programmi.",
  "CLAUDE.md": "File di istruzioni di progetto per Claude Code.",
  "Stack trace": "Sequenza di chiamate che ha portato a un errore.",
  Firma: "Nome e parametri di una funzione, con eventuali tipi.",
  SQL: "Linguaggio per interrogare e modificare database relazionali.",
  "HTTP 500": "Codice che segnala un errore interno del server.",
  Log: "Registro degli eventi di un sistema.",
  Regressione:
    "Malfunzionamento introdotto in una funzionalità che prima funzionava.",
  "Workflow agentico": "Sequenza di attività svolte da un agente AI.",
  "Code review":
    "Revisione del codice per individuare problemi e miglioramenti.",
};
let state,
  volatile = false;
try {
  state = JSON.parse(localStorage.getItem("rescue1"));
} catch {
  volatile = true;
}
function save() {
  try {
    localStorage.setItem("rescue1", JSON.stringify(state));
  } catch {
    volatile = true;
    if (!$("#notice"))
      document
        .querySelector("header")
        .insertAdjacentHTML(
          "afterend",
          '<div id="notice">Salvataggio locale non disponibile. Mantieni aperta questa pagina.</div>',
        );
  }
}
function toggle() {
  $("#motion").textContent =
    "Animazioni " + (document.body.classList.toggle("off") ? "OFF" : "ON");
}
document.body.classList.add("off");
toggle();
if (matchMedia("(prefers-reduced-motion: reduce)").matches) toggle();
function show(html) {
  main.innerHTML = html;
  window.scrollTo(0, 0);
  const heading = main.querySelector("h1");
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}
function popup(html) {
  $("article").innerHTML = html;
  modal.showModal();
  modal.scrollTop = 0;
}
function dictionary() {
  popup(
    "<h2>Glossario</h2>" +
      Object.entries(terms)
        .map(([k, v]) => `<p><b>${k}</b> · ${v}</p>`)
        .join(""),
  );
}

// Circuito isometrico disegnato localmente
function art() {
  let paths = "";
  for (let i = 0; i < 6; i++) {
    const y = 95 + i * 20,
      x = 82 + i * 13;
    paths += `<path d="M0 ${y}H${x}l66 38h98"/><circle cx="${x}" cy="${y}" r="3" fill="#56f4e3"/>`;
  }
  return `<svg aria-hidden="true" viewBox="0 0 520 360">
 <defs>
 <pattern id="grid" width="56" height="32" patternUnits="userSpaceOnUse"><path d="M0 16L28 0L56 16L28 32Z" fill="none" stroke="#5face2" opacity=".13"/></pattern>
 <linearGradient id="chip"><stop stop-color="#214ca2"/><stop offset=".5" stop-color="#10224e"/><stop offset="1" stop-color="#196ab4"/></linearGradient>
 <linearGradient id="coin" x2=".8" y2="1"><stop stop-color="#fff5ac"/><stop offset=".54" stop-color="#ffc53d"/><stop offset="1" stop-color="#f09210"/></linearGradient>
 <g id="wire" stroke="#37c7f7" fill="none" opacity=".7">${paths}</g>
 <g id="plate"><path d="M100 210L260 126L420 210V232L260 316L100 232Z" fill="url(#chip)" stroke="#539bff"/><path d="M100 210L260 126L420 210L260 294Z" fill="#102756" stroke="#58f6ea" stroke-width="2"/><path d="M126 210L260 140L394 210L260 280Z" fill="#10386a" stroke="#3d90fc"/></g></defs>
 <path fill="url(#grid)" d="M0 0H520V360H0Z"/>
 <use href="#wire"/><use href="#wire" transform="translate(520 0) scale(-1 1)"/>
 <use href="#wire" transform="translate(0 410) scale(1 -1)"/><use href="#wire" transform="translate(520 410) scale(-1 -1)"/>
 <use href="#plate" y="23"/><use href="#plate" y="-10"/>
 <ellipse cx="260" cy="198" rx="97" ry="48" fill="#22efdc" opacity=".25" style="filter:blur(12px)"/>
 <ellipse cx="260" cy="200" rx="97" ry="46" stroke="#54ffed" fill="none" stroke-dasharray="6 5"/>
 <g class="float" transform="translate(0 0)"><g transform="rotate(13 260 130)">
 <circle cx="266" cy="133" r="87" fill="#b96713" stroke="#ffd14a" stroke-width="3"/>
 <circle cx="257" cy="128" r="87" fill="url(#coin)" stroke="#fff1a1" stroke-width="4"/>
 <circle cx="257" cy="128" r="73" fill="none" stroke="#bd7417" stroke-width="3"/>
 <circle cx="257" cy="128" r="67" fill="none" stroke="#ffe8a0" stroke-dasharray="3 5" stroke-width="4"/>
 <path d="M257 82L297 105V151L257 174L217 151V105Z M217 105L257 128L297 105M257 128V174M237 94L277 117V140" fill="none" stroke="#774416" stroke-width="8" stroke-linejoin="round"/></g></g></svg>`;
}
function home() {
  show(`<div class="hero">${art()}<section><div class="tag">● &nbsp; Missione ottimizzazione</div><h1>TOKEN <span class="accent">RESCUE</span></h1><h2>Massima qualità. Minimo spreco.</h2>
 <p>Richieste vaghe, chat infinite e agenti senza limiti stanno esaurendo le risorse dell’azienda. Sei l’AI Efficiency Specialist. Riduci gli sprechi senza sacrificare la qualità del software.</p>
 <div class="row"><b>◷ 15–20 min</b> · 5 missioni · 15 sfide</div></section></div>
 <div class="grid"><section class="panel"><h2>Accesso alla missione</h2>
 <p>Supera tre sfide per sbloccare ogni modulo. Solo il primo tentativo assegna punti. Puoi riprovare senza limiti di tempo.</p>
 <form onsubmit="start();return false"><label>Nome o nickname <small>(facoltativo)</small><input type="text" id="nick" placeholder="Inserisci il tuo nickname" maxlength="40" autocomplete="off"></label>
 <div class="row">${state ? btn(state.end ? "Apri report" : "Riprendi la missione", "play()", true) : ""}<button class="${state ? "" : "primary"}">Inizia la missione &nbsp; →</button></div></form>
 <p style="margin:15px 0 0"><small>${volatile ? "Salvataggio non disponibile" : "Progressi salvati solo su questo browser"} · 100 punti disponibili</small></p></section>
 <section class="panel"><h2>Moduli di sistema</h2>${missions.map(([name], i) => `<div class="module"><span class="icon">${escapeHTML(icons[i])}</span><small style="margin:0">0${i + 1}</small><strong>${name}</strong><small>${i < (state?.i || 0) / 3 && (state?.i || 0) >= (i + 1) * 3 ? "✓ Completato" : i === Math.floor((state?.i || 0) / 3) ? "<b>Disponibile</b>" : "Bloccato"}</small></div>`).join("")}</section></div>`);
}
function start() {
  if (
    state &&
    !confirm("Sostituire il percorso salvato con una nuova partita?")
  )
    return;
  state = {
    nick: $("#nick").value.trim(),
    start: Date.now(),
    i: 0,
    first: [],
    draft: [],
  };
  save();
  play();
}
function shuffle(a) {
  const arr = a.map((_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
const current = () => questions[state.i];
const correct = (q, a) =>
  a.length === q.key.length && q.key.every((x, i) => a[i] === x);
const won = (q, i) => correct(q, state.first[i] || []);
const score = (m) =>
  questions.reduce(
    (sum, q, i) => sum + ((!m || q.mission === m) && won(q, i) ? q.points : 0),
    0,
  );
const errors = () => questions.filter((q, i) => state.first[i] && !won(q, i));
function exercise(q) {
  const a = state.draft;
  return state.order
    .map((i) => {
      const text = escapeHTML(q.options[i]);
      if (q.choices.length)
        return `<label>${text}<select data-i="${i}" required><option value="">Scegli…</option>${state.labels.map((j) => `<option value="${j}" ${a[i] === j ? "selected" : ""}>${q.choices[j]}</option>`).join("")}</select></label>`;
      return `<label class="option"><input type="${q.type === "single" ? "radio" : "checkbox"}" name="opt" value="${i}" ${a.includes(i) ? "checked" : ""}>${q.type === "tree" ? "<code>" + (i === 7 ? "└─ " : "├─ ") + text + "</code>" : text}</label>`;
    })
    .join("");
}
function change() {
  const q = current();
  state.draft = q.choices.length
    ? Array.from(q.options, (_, i) => {
        const v = $('[data-i="' + i + '"]').value;
        return v === "" ? null : +v;
      })
    : Array.from(document.querySelectorAll(":checked"), (x) => +x.value).sort(
        (a, b) => a - b,
      );
  const secret = { 2.1: 3, 2.3: 7, 5.2: 1 }[q.id];
  $("#warning").innerHTML = state.draft.includes(secret)
    ? '<div class="note error">Attenzione alla sicurezza. Rimuovi password e segreti prima di condividere file o messaggi.</div>'
    : "";
  if ($("#preview"))
    $("#preview").textContent = state.draft.map((i) => q.options[i]).join(" ");
  if ($("#check"))
    $("#check").disabled = !state.draft.length || state.draft.includes(null);
  save();
}
function play() {
  if (state.end) return report();
  const q = current(),
    i = state.i;
  if (!state.order) {
    state.order =
      q.type === "tree" ? q.options.map((_, i) => i) : shuffle(q.options);
    state.labels = shuffle(q.choices);
  }
  const done = state.result,
    ok = done === "ok";
  const glossary = Object.keys(terms).filter((t) =>
    (q.title + " " + q.text + " " + q.options.join(" ") + " " + q.positive)
      .toLowerCase()
      .includes(t.toLowerCase()),
  );
  show(`<div class="game"><div class="row"><b>0${q.mission} / 05 · ${missions[q.mission - 1][0]}</b><span class="push">${score()} / 100 punti</span><small>Budget simulato · ${fmt(1500 - 100 * errors().length)} token</small></div>
 <progress aria-label="Sfide completate" value="${i + Number(ok)}" max="15"></progress>
 <section class="panel"><p class="tag">Sfida ${q.id} · ${q.points} punti ${state.first[i] && !won(q, i) ? "· 0 acquisiti" : ""}</p>
 <h1>${q.title}</h1><p>${q.text}</p>
 <small>${q.choices.length ? "Completa tutte le righe" : q.type === "single" ? "Una sola risposta" : "Seleziona tutte e sole le risposte corrette"}</small>
 <fieldset style="border:0;padding:0;margin:0;min-width:0" onchange="change()" ${done ? "disabled" : ""}>${exercise(q)}</fieldset>
 <div id="warning" role="alert"></div>${q.type === "compose" ? '<b>Composizione</b><p id="preview"></p>' : ""}
 <details><summary>Suggerimento e termini tecnici</summary><p>${q.hint}</p>${glossary.map((t) => "<p><b>" + t + "</b> · " + terms[t] + "</p>").join("")}</details>
 ${
   done
     ? `<div tabindex="-1" id="feedback" class="note ${ok ? "" : "error"}"><h3>${ok ? "Corretto! +" + (won(q, i) ? q.points : 0) + " punti" : "Risposta errata · 0 punti"}</h3>${ok ? q.positive : q.corrective}
 ${q.id === "3.2" ? comparison() : ""}
 ${!ok ? "<p>Riprova per proseguire. Il punteggio resta invariato.</p><details><summary>Mostra soluzione</summary>" + answer(q, q.key) + "</details>" : i % 3 === 2 ? "<h3>Modulo completato · " + score(q.mission) + "/20</h3>" + (i < 14 ? "Sbloccato " + missions[q.mission][0] : "") : ""}</div>
 ${btn(ok ? (i === 14 ? "Vai al report" : "Continua →") : "Riprova", ok ? "next()" : "retry()", true)}`
     : '<button class="primary" id="check" onclick="check()">Verifica risposta</button>'
 }
 </section><p><small>Budget di gioco · −100 token al primo errore di ogni sfida. Nessun consumo reale. Usa il logo per tornare alla schermata iniziale.</small></p></div>`);
  if (done) {
    change();
    $("#feedback").focus();
  } else change();
}
function check() {
  if (state.result) return;
  state.first[state.i] ??= state.draft.slice();
  state.result = correct(current(), state.draft) ? "ok" : "bad";
  save();
  play();
}
function retry() {
  state.result = null;
  save();
  play();
}
function next() {
  state.i++;
  state.draft = [];
  state.order = null;
  state.result = null;
  if (state.i === questions.length) state.end = Date.now();
  save();
  play();
}
const total = (n, p, r) => n * p + ((p + r) * n * (n - 1)) / 2;
const assumptions =
  "Modello teorico con cronologia completa, senza caching, messaggi di sistema, compressione o troncamento. Il consumo reale dipende dal prodotto e dalla gestione del contesto.";
function comparison() {
  const one = total(20, 100, 400),
    four = 4 * total(5, 100, 400);
  return `<h3>Input cumulativo</h3>1 × 20 · ${fmt(one)} token<div class="bar"></div>4 × 5 · ${fmt(four)} token<div class="bar" style="background:#55efcf;width:${(100 * four) / one}%"></div>
 <b>Risparmio teorico di ${fmt(one - four)} token (${fmt((100 * (one - four)) / one).slice(0, 4)}%)</b>
 <p>20 richieste indipendenti da 100 token e risposte da 400. In una chat si reinviano 190 scambi precedenti in totale, in quattro solo 40. ${assumptions}</p>`;
}
function lab() {
  popup(`<h2>Simulatore token</h2><p>${assumptions} Il punteggio resta invariato.</p>
 ${["Interazioni", "Token per domanda", "Token per risposta"].map((t, i) => `<label>${t} · <b id="v${i}"></b><input style="display:block;width:100%" type="range" min="1" max="${[100, 2000, 4000][i]}" value="${[20, 100, 400][i]}" oninput="plot()"></label>`).join("")}
 <div id="chart" aria-live="polite"></div><details><summary>Confronta 20 richieste</summary>${comparison()}</details>`);
  plot();
}
function plot() {
  const [n, p, r] = Array.from(
    document.querySelectorAll("dialog input"),
    (x, i) => {
      $("#v" + i).textContent = fmt(+x.value);
      return +x.value;
    },
  );
  $("#chart").innerHTML =
    `<div class="note">Input cumulativo · <b>${fmt(total(n, p, r))} token</b><br>Contesto dopo l’ultima risposta · ${fmt(n * (p + r))} token</div>
 Crescita del contesto dopo ogni risposta
 <div style="display:flex;align-items:end;gap:1px;height:110px">${Array.from({ length: n }, (_, i) => `<div title="Turno ${i + 1} · ${fmt((i + 1) * (p + r))}" style="background:#55efcf;flex:1;height:${(100 * (i + 1)) / n}%"></div>`).join("")}</div>
 <div class="row"><small>1 · ${fmt(p + r)}</small><small class="push">${n} · ${fmt(n * (p + r))} token</small></div>
 <small>Input cumulativo = n × p + (p + r) × n × (n − 1) / 2. n indica i turni, p la domanda e r la risposta.</small>`;
}
function answer(q, a) {
  return list(
    q.choices.length
      ? q.options.map((x, i) => x + " → " + q.choices[a[i]])
      : a.map((i) => q.options[i]),
  );
}
const criteria =
  "Ogni modulo vale 20 punti (6 + 6 + 8). Conta solo il primo tentativo, senza credito parziale. 0–49 AI Explorer · 50–69 Prompt Apprentice · 70–89 Token Optimizer · 90–100 AI Efficiency Expert.";
function teacher() {
  popup(
    `<h2>Guida docente</h2><p>Materiale aperto senza autenticazione. Per esercitazioni formative, inadatto a esami certificativi.</p><p>${criteria}</p>` +
      missions
        .map(
          ([name, goal], i) =>
            `<h3>${i + 1}. ${name}</h3><p>${goal}</p>` +
            questions
              .filter((q) => q.mission === i + 1)
              .map(
                (q) =>
                  `<details><summary>${q.id} · ${q.title} (${q.points} pt)</summary>${q.text}${list(q.options)}<b>Soluzione</b>${answer(q, q.key)}<p>${q.positive}</p>${q.id === "3.2" ? comparison() : ""}</details>`,
              )
              .join(""),
        )
        .join(""),
  );
}
function review() {
  popup(
    "<h2>Primi tentativi</h2>" +
      (errors()
        .map(
          (q) =>
            `<h3>${q.id} · ${q.title}</h3>${q.text}<p>La tua risposta</p>${answer(q, state.first[questions.indexOf(q)])}<b>Soluzione</b>${answer(q, q.key)}<p>${q.corrective}</p>`,
        )
        .join("") || "Tutto corretto al primo tentativo."),
  );
}
function report() {
  const s = score(),
    level =
      s >= 90
        ? "AI Efficiency Expert"
        : s >= 70
          ? "Token Optimizer"
          : s >= 50
            ? "Prompt Apprentice"
            : "AI Explorer";
  const seconds = Math.floor((state.end - state.start) / 1000);
  show(`<section class="panel game"><div id="result"><p class="tag">Token Rescue · Report finale</p>
 <h1>${escapeHTML(state.nick) || "Percorso completato"} · ${s}/100</h1><h2 class="accent">${level}</h2>
 <p>${15 - errors().length}/15 al primo tentativo · Durata incluse pause ${Math.floor(seconds / 60)} min ${seconds % 60} s</p>
 ${missions.map(([name], i) => `<div class="module">${name}<b class="push">${score(i + 1)}/20</b></div>`).join("")}
 <h3>Competenze acquisite al primo tentativo</h3>${list(missions.filter((m, i) => score(i + 1) === 20).map((m) => m[1])) || ""}
 ${missions.every((m, i) => score(i + 1) < 20) ? "Tutti i moduli sono stati completati con esercizio guidato." : ""}
 <h3>Argomenti da ripassare</h3>${errors().length ? list(errors().map((q) => q.title + " · " + q.hint)) : "Nessun errore. Applica le strategie al prossimo intervento sul codice."}</div>
 <div class="row actions">${btn("Copia il mio risultato", "copyReport()", true)}${btn("Stampa report", "window.print()")}${btn("Rivedi gli errori", "review()")}${btn("Ricomincia", "resetGame()")}</div><p id="status" role="status"></p></section>`);
}
async function copyReport() {
  const value = $("#result").innerText;
  try {
    await navigator.clipboard.writeText(value);
    $("#status").textContent =
      "Risultato copiato. Puoi condividerlo con il docente.";
  } catch {
    const area = document.createElement("textarea");
    $("#status").replaceChildren("Copia il testo selezionato.", area);
    area.value = value;
    area.select();
    if (document.execCommand("copy"))
      $("#status").textContent = "Risultato copiato.";
  }
}
function resetGame() {
  if (!confirm("Eliminare il risultato locale e ricominciare?")) return;
  state = null;
  save();
  home();
}
home();
