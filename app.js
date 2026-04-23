const tabs = [
  { id: "co-jsou-data", label: "Zóna 1: Data" },
  { id: "v-pocitaci", label: "Zóna 2: Počítač" },
  { id: "mezi-pocitaci", label: "Zóna 3: Síť" },
  { id: "kviz", label: "Bossfight" },
];

const dataExamples = [
  {
    title: "Text",
    emoji: "💬",
    description: "Text je pro počítač jen série znaků, které se dají převést na čísla a bity.",
    binary: "01000001 01101000 01101111 01101010",
  },
  {
    title: "Obrázek",
    emoji: "🖼️",
    description: "Obrázek je složený z bodů a barev. I ty mají číselné hodnoty.",
    binary: "10101100 00110111 11100010",
  },
  {
    title: "Zvuk",
    emoji: "🔊",
    description: "Zvuk se dá uložit jako měření hlasitosti v různých okamžicích.",
    binary: "00110010 10011001 01100011",
  },
  {
    title: "Video",
    emoji: "🎬",
    description: "Video je spousta obrázků za sebou a často i přiložený zvuk.",
    binary: "11001010 01010101 01111000",
  },
];

const correctInternalPath = [
  { id: "keyboard", label: "Klávesnice", desc: "Zadáš znak nebo příkaz.", icon: "⌨️" },
  { id: "ram", label: "Paměť RAM", desc: "Data se krátce drží připravená pro práci.", icon: "🗂️" },
  { id: "cpu", label: "Procesor", desc: "Rozhoduje, co se s daty udělá.", icon: "🧠" },
  { id: "screen", label: "Monitor", desc: "Výsledek vidíš na obrazovce.", icon: "🖥️" },
  { id: "disk", label: "Disk", desc: "Když chceš, data se uloží natrvalo.", icon: "💾" },
];

const internalPuzzleOptions = [
  correctInternalPath[2],
  correctInternalPath[4],
  correctInternalPath[0],
  correctInternalPath[3],
  correctInternalPath[1],
];

const networkDeviceOptions = [
  { id: "router", label: "Router", icon: "📡" },
  { id: "monitor", label: "Monitor", icon: "🖥️" },
  { id: "keyboard", label: "Klávesnice", icon: "⌨️" },
  { id: "disk", label: "Disk", icon: "💾" },
];

const networkMethodOptions = [
  { id: "wifi", label: "Wi-Fi", icon: "📶" },
  { id: "ethernet", label: "Ethernet kabel", icon: "🔌" },
  { id: "usb", label: "USB kabel", icon: "🔌" },
  { id: "hdmi", label: "HDMI kabel", icon: "🔌" },
];

const quizQuestions = [
  {
    question: "Co jsou data?",
    options: [
      "Jen obrázky v telefonu",
      "Informace, které počítač ukládá a zpracovává",
      "Pouze internetové stránky",
    ],
    correct: 1,
    explain: "Data jsou informace: text, obrázek, zvuk, video, čísla a další.",
  },
  {
    question: "Která část počítače data zpracovává?",
    options: ["Procesor", "Myš", "Reproduktor"],
    correct: 0,
    explain: "Procesor je řídicí mozek počítače.",
  },
  {
    question: "Proč se zpráva při posílání po síti často rozdělí na pakety?",
    options: [
      "Aby se lépe přenesla a znovu složila",
      "Aby byla barevnější",
      "Aby ji nešlo nikdy přečíst",
    ],
    correct: 0,
    explain: "Síť přenáší menší části snadněji. Na konci se znovu spojí.",
  },
  {
    question: "Co může přenášet data mezi počítači bez kabelu?",
    options: ["Wi-Fi", "Sešit", "Tužka"],
    correct: 0,
    explain: "Wi-Fi přenáší data rádiovým signálem.",
  },
];

const missionList = [
  { key: "explorer", label: "Převeď text na 1 a 0" },
  { key: "inside", label: "Seřaď části počítače" },
  { key: "network", label: "Připoj počítač k internetu" },
  { key: "quiz", label: "Poraz závěrečný kvíz" },
];

const state = {
  activeTab: "co-jsou-data",
  selectedExample: dataExamples[0],
  binaryInput: "Ahoj",
  binaryOutput: "",
  insideSequence: [],
  insideFeedback: "",
  selectedDevice: "",
  selectedMethod: "",
  networkFeedback: "",
  selectedAnswers: {},
  checked: false,
  xp: 0,
  logMessage: "Vitej, datovy kadete. Tvoje mise prave zacina.",
  unlocked: {
    explorer: false,
    inside: false,
    network: false,
    quiz: false,
  },
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setLogMessage(message) {
  state.logMessage = message;
}

function addXpOnce(key, amount, message) {
  if (!state.unlocked[key]) {
    state.unlocked[key] = true;
    state.xp += amount;
    setLogMessage(message);
  }
}

function binaryPreview() {
  return Array.from(state.binaryInput || "")
    .map((char) => `${char}: ${char.charCodeAt(0).toString(2).padStart(8, "0")}`)
    .slice(0, 8);
}

function score() {
  return quizQuestions.reduce((sum, q, i) => sum + (state.selectedAnswers[i] === q.correct ? 1 : 0), 0);
}

function badgeHtml(icon, label, unlocked) {
  return `
    <div class="badge ${unlocked ? "unlocked" : ""}">
      <div class="badge-icon">${icon}</div>
      <div>
        <div class="badge-title">${escapeHtml(label)}</div>
        <div class="badge-state">${unlocked ? "Odemceno" : "Zatim zamceno"}</div>
      </div>
    </div>
  `;
}

function tabContent() {
  if (state.activeTab === "co-jsou-data") {
    return `
      <section class="zone-grid fade-in">
        <div class="panel">
          <div class="section-header">
            <div>
              <h2>Zona 1: Data</h2>
              <p style="margin-top:10px;">Nejprve mrkni na typy dat. Pak napis vlastni text a preved ho na 1 a 0.</p>
            </div>
            <div class="task-tag task-pink">Ukol: prevod</div>
          </div>
          <div class="example-grid">
            ${dataExamples.map((item) => `
              <button class="example-card ${state.selectedExample.title === item.title ? "active" : ""}" data-action="select-example" data-title="${escapeHtml(item.title)}">
                <div style="font-size:2rem;">${item.emoji}</div>
                <div style="margin-top:10px;font-weight:800;color:white;">${escapeHtml(item.title)}</div>
                <div style="margin-top:4px;color:var(--subtle);font-size:0.92rem;">Klikni a prohledni si ukazku.</div>
              </button>
            `).join("")}
          </div>
          <div class="rule-box">
            <div style="font-weight:800;color:white;">Pravidlo hry:</div>
            <p style="margin-top:8px;">Pocitac pracuje hlavne s <strong>0 a 1</strong>. Tomu rikame binarni zapis. Vsechno ostatni je pak jen chytre skladani.</p>
          </div>
        </div>
        <div class="panel">
          <div class="panel-header">
            <div>
              <h3>Prevodnik textu na bity</h3>
              <p style="font-size:0.95rem;">Zkus treba kratke slovo bez diakritiky. Pro zacatek to staci.</p>
            </div>
          </div>
          <div class="showcase">
            <div style="font-size:3rem;">${state.selectedExample.emoji}</div>
            <p style="margin-top:14px;">${escapeHtml(state.selectedExample.description)}</p>
            <div class="showcase-binary">Ukazka: ${escapeHtml(state.selectedExample.binary)}</div>
          </div>
          <div class="input-group">
            <label for="binaryInput">Napis text k prevodu:</label>
            <input id="binaryInput" class="text-input" value="${escapeHtml(state.binaryInput)}" maxlength="16" placeholder="Treba Ahoj" />
          </div>
          <div class="preview-strip">
            ${binaryPreview().map((item) => `<div class="binary-chip">${escapeHtml(item)}</div>`).join("")}
          </div>
          <div class="button-row">
            <button class="action primary" data-action="convert-binary">Prevest na 1 a 0</button>
          </div>
          <div class="result-box">
            <div class="label">Vysledek</div>
            <div style="margin-top:10px;min-height:64px;color:#bef264;font-family:Consolas,monospace;line-height:1.7;word-break:break-word;">
              ${escapeHtml(state.binaryOutput || "Zatim nic. Nejprve neco preved.")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  if (state.activeTab === "v-pocitaci") {
    return `
      <section class="zone-grid equal fade-in">
        <div class="panel">
          <div class="section-header">
            <div>
              <h2>Zona 2: Poskladej cestu dat</h2>
              <p style="margin-top:10px;">Klikanim poskladej casti pocitace v poradi, jak v teto ukazce putuji data.</p>
            </div>
            <div class="task-tag task-sky">Ukol: spravne poradi</div>
          </div>
          <div class="options-grid">
            ${internalPuzzleOptions.map((item) => {
              const selected = state.insideSequence.some((part) => part.id === item.id);
              return `
                <button class="option ${selected ? "active" : ""}" data-action="add-sequence" data-id="${item.id}" ${selected ? "disabled" : ""}>
                  <div style="display:flex;align-items:center;gap:12px;">
                    <div style="font-size:1.5rem;">${item.icon}</div>
                    <div>
                      <div style="font-weight:800;color:white;">${escapeHtml(item.label)}</div>
                      <div style="font-size:0.9rem;color:var(--subtle);margin-top:4px;">${escapeHtml(item.desc)}</div>
                    </div>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>
        <div class="panel">
          <div class="panel-header">
            <div>
              <h3>Tvoje sestavene poradi</h3>
              <p style="font-size:0.95rem;">Zacni od vstupu a skonci u vystupu nebo ulozeni.</p>
            </div>
          </div>
          <div class="sequence-box">
            ${state.insideSequence.length ? `
              <div class="sequence-line">
                ${state.insideSequence.map((item, index) => `
                  <span class="sequence-item">${item.icon} ${escapeHtml(item.label)}</span>
                  ${index < state.insideSequence.length - 1 ? '<span class="arrow">→</span>' : ""}
                `).join("")}
              </div>
            ` : `<div style="color:var(--subtle);line-height:1.7;">Zatim nic neposkladano. Klikni vlevo na casti pocitace a sestav poradi.</div>`}
          </div>
          <div class="button-row">
            <button class="action primary" data-action="check-sequence">Zkontrolovat poradi</button>
            <button class="action secondary" data-action="remove-last">Odebrat posledni</button>
            <button class="action secondary" data-action="reset-sequence">Reset</button>
          </div>
          <div class="status-box ${state.insideFeedback.startsWith("Spravne") ? "success" : ""}">
            ${escapeHtml(state.insideFeedback || "Napoveda: Klavesnice je vstup. RAM je kratka pamet. Procesor rozhoduje. Monitor ukazuje a disk uklada.")}
          </div>
        </div>
      </section>
    `;
  }

  if (state.activeTab === "mezi-pocitaci") {
    return `
      <section class="zone-grid equal fade-in">
        <div class="panel">
          <div class="section-header">
            <div>
              <h2>Zona 3: Pripoj pocitac k internetu</h2>
              <p style="margin-top:10px;">Vyber spravne sitove zarizeni a spravny zpusob pripojeni. Pak klikni na pripojeni.</p>
            </div>
            <div class="task-tag task-green">Ukol: byt online</div>
          </div>
          <div class="input-group" style="margin-top:20px;">
            <label>1. Vyber sitove zarizeni</label>
            <div class="options-grid">
              ${networkDeviceOptions.map((item) => `
                <button class="option ${state.selectedDevice === item.id ? "active" : ""}" data-action="pick-device" data-id="${item.id}">
                  <div style="display:flex;align-items:center;gap:12px;font-weight:800;color:white;">
                    <span style="font-size:1.5rem;">${item.icon}</span> ${escapeHtml(item.label)}
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
          <div class="input-group">
            <label>2. Vyber zpusob pripojeni</label>
            <div class="options-grid">
              ${networkMethodOptions.map((item) => `
                <button class="option ${state.selectedMethod === item.id ? "active" : ""}" data-action="pick-method" data-id="${item.id}">
                  <div style="display:flex;align-items:center;gap:12px;font-weight:800;color:white;">
                    <span style="font-size:1.5rem;">${item.icon}</span> ${escapeHtml(item.label)}
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-header">
            <div>
              <h3>Schema pripojeni</h3>
              <p style="font-size:0.95rem;">Pocitac musi mit cestu az k internetu.</p>
            </div>
          </div>
          <div class="schema-box">
            <div class="schema-line">
              <span class="schema-node">Pocitac</span>
              <span class="arrow">→</span>
              <span class="schema-node">${escapeHtml(networkMethodOptions.find((item) => item.id === state.selectedMethod)?.label || "?")}</span>
              <span class="arrow">→</span>
              <span class="schema-node">${escapeHtml(networkDeviceOptions.find((item) => item.id === state.selectedDevice)?.label || "?")}</span>
              <span class="arrow">→</span>
              <span class="schema-node final">Internet</span>
            </div>
          </div>
          <div class="button-row">
            <button class="action primary" data-action="connect-internet">Pripojit k internetu</button>
            <button class="action secondary" data-action="reset-connection">Reset</button>
          </div>
          <div class="status-box ${state.networkFeedback.startsWith("Pripojeno") ? "success" : ""}">
            ${escapeHtml(state.networkFeedback || "Napoveda: spravne sitove zarizeni je router. Pripojit se k nemu muzes pres Wi-Fi nebo ethernet kabel.")}
          </div>
        </div>
      </section>
    `;
  }

  const currentScore = score();
  return `
    <section class="zone-grid quiz fade-in">
      <div class="panel">
        <div class="section-header">
          <div>
            <h2>Bossfight: Kviz</h2>
            <p style="margin-top:10px;">Tohle je zaverecny souboj. Kdyz das vse spravne, beres posledni odznak.</p>
          </div>
          <div class="task-tag task-amber">Odmena: 40 XP</div>
        </div>
        <div class="questions">
          ${quizQuestions.map((q, qIndex) => `
            <div class="question-card">
              <div style="font-weight:800;color:white;">${qIndex + 1}. ${escapeHtml(q.question)}</div>
              <div class="answer-list">
                ${q.options.map((option, optIndex) => {
                  const chosen = state.selectedAnswers[qIndex] === optIndex;
                  const correct = q.correct === optIndex;
                  const checked = state.checked;
                  const classes = [
                    "answer-button",
                    chosen && !checked ? "selected" : "",
                    checked && correct ? "correct" : "",
                    checked && chosen && !correct ? "wrong" : "",
                  ].filter(Boolean).join(" ");
                  return `
                    <button class="${classes}" data-action="answer-question" data-q="${qIndex}" data-opt="${optIndex}">
                      ${escapeHtml(option)}
                    </button>
                  `;
                }).join("")}
              </div>
              ${state.checked ? `<p class="explain">${escapeHtml(q.explain)}</p>` : ""}
            </div>
          `).join("")}
        </div>
      </div>
      <aside class="score-box">
        <h3>Skore</h3>
        <div class="result-box" style="margin-top:18px;">
          <div class="label">Body</div>
          <div class="score-number">${state.checked ? `${currentScore}/${quizQuestions.length}` : "?/?"}</div>
          <div class="stars">${Array.from({ length: quizQuestions.length }, (_, i) => i < currentScore && state.checked ? "★" : "☆").join(" ")}</div>
          <p style="margin-top:14px;">
            ${state.checked
              ? currentScore === quizQuestions.length
                ? "Perfektni. Boss padl bez zbytecnych reci."
                : currentScore >= 2
                ? "Dobre. Boss dostal zasah, ale jeste se trochu cuka."
                : "Tentokrat te boss proskolil. Neva, opravny pokus existuje."
              : "Vyber odpovedi a pak to rozsekni tlacitkem dole."}
          </p>
        </div>
        <div class="button-row">
          <button class="action primary" data-action="check-quiz">Porazit bosse</button>
          <button class="action secondary" data-action="reset-quiz">Novy pokus</button>
        </div>
      </aside>
    </section>
  `;
}

function render() {
  const level = Math.floor(state.xp / 40) + 1;
  const progressInLevel = state.xp % 40;
  const unlockedCount = Object.values(state.unlocked).filter(Boolean).length;
  const missionPercent = (unlockedCount / missionList.length) * 100;

  document.getElementById("app").innerHTML = `
    <main class="app-shell">
      <section class="card hero fade-in">
        <div class="hero-grid">
          <div>
            <div class="pill">🎮 Mise: Zachran zpravu</div>
            <h1>Datova akademie</h1>
            <p style="margin-top:14px;max-width:760px;">
              Jsi datovy kadet. Tvuj ukol? Pochopit, co jsou data, jak jdou pocitacem,
              jak se pripojit k internetu a prezit zaverecny bossfight. Zadna nudna ucebnice. Tady se hraje.
            </p>
            <div class="hero-stats">
              <div class="stat">
                <div class="label">Uroven</div>
                <div class="value">⚡ ${level}</div>
              </div>
              <div class="stat">
                <div class="label">XP</div>
                <div class="value">⭐ ${state.xp}</div>
              </div>
              <div class="stat">
                <div class="label">Odznaky</div>
                <div class="value">🏆 ${unlockedCount}/4</div>
              </div>
            </div>
          </div>
          <div class="progress-card">
            <div style="font-weight:800;color:#f5d0fe;">🛡️ Prubeh mise</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width:${missionPercent}%;"></div>
            </div>
            <div style="margin-top:10px;color:var(--muted);">Hotovo: ${Math.round(missionPercent)} %</div>
            <div class="mission-list">
              ${missionList.map((mission) => `
                <div class="mission-item ${state.unlocked[mission.key] ? "done" : ""}">
                  ${state.unlocked[mission.key] ? "✓" : "○"} ${escapeHtml(mission.label)}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="main-grid">
        <div class="tabs">
          ${tabs.map((tab) => `
            <button class="tab-button ${state.activeTab === tab.id ? "active" : ""}" data-action="switch-tab" data-tab="${tab.id}">
              ${escapeHtml(tab.label)}
            </button>
          `).join("")}
        </div>
        <div class="panel">
          <div style="font-weight:800;color:#7dd3fc;">✨ Herni hlaseni</div>
          <div style="margin-top:10px;color:var(--muted);line-height:1.7;">${escapeHtml(state.logMessage)}</div>
          <div class="progress-bar">
            <div class="progress-fill mini-fill" style="width:${(progressInLevel / 40) * 100}%;"></div>
          </div>
          <div style="margin-top:10px;color:var(--subtle);font-size:0.9rem;">
            Do dalsi urovne zbyva ${40 - progressInLevel === 40 ? 0 : 40 - progressInLevel} XP
          </div>
        </div>
      </section>

      <section class="badges-grid">
        ${badgeHtml("📥", "Lovec dat", state.unlocked.explorer)}
        ${badgeHtml("🧠", "Vnitrni okruh", state.unlocked.inside)}
        ${badgeHtml("📡", "Sitovy spoj", state.unlocked.network)}
        ${badgeHtml("🏆", "Kvizovy sampion", state.unlocked.quiz)}
      </section>

      ${tabContent()}
    </main>
  `;

  const input = document.getElementById("binaryInput");
  if (input) {
    input.addEventListener("input", (event) => {
      state.binaryInput = event.target.value.slice(0, 16);
      render();
    });
  }
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const { action } = button.dataset;

  if (action === "switch-tab") {
    state.activeTab = button.dataset.tab;
  }

  if (action === "select-example") {
    state.selectedExample = dataExamples.find((item) => item.title === button.dataset.title) || dataExamples[0];
  }

  if (action === "convert-binary") {
    const clean = state.binaryInput.trim();
    if (!clean) {
      state.binaryOutput = "";
      setLogMessage("Nejdriv napis kratke slovo nebo vetu. Prazdno se prevadi blbe.");
    } else {
      state.binaryOutput = Array.from(clean)
        .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
        .join(" ");

      if (!state.unlocked.explorer) {
        addXpOnce("explorer", 25, "Odznak ziskan: Lovec dat. Dokazal(a) jsi prevest text na 1 a 0.");
      } else {
        setLogMessage("Prevod hotov. Pocitac text nevidi jako slovo, ale jako bity.");
      }
    }
  }

  if (action === "add-sequence") {
    const item = internalPuzzleOptions.find((part) => part.id === button.dataset.id);
    if (item && !state.insideSequence.some((part) => part.id === item.id) && state.insideSequence.length < correctInternalPath.length) {
      state.insideSequence = [...state.insideSequence, item];
      state.insideFeedback = "";
      setLogMessage(`Pridana cast: ${item.label}. Skladas cestu dat.`);
    }
  }

  if (action === "remove-last") {
    if (state.insideSequence.length) {
      state.insideSequence = state.insideSequence.slice(0, -1);
      state.insideFeedback = "";
      setLogMessage("Posledni cast odebrana. Dobre, mene skod nez spatne zapojeny kabel.");
    }
  }

  if (action === "reset-sequence") {
    state.insideSequence = [];
    state.insideFeedback = "";
    setLogMessage("Poradi smazano. Zacni znovu a tentokrat bez improvizace.");
  }

  if (action === "check-sequence") {
    const isCorrect =
      state.insideSequence.length === correctInternalPath.length &&
      state.insideSequence.every((item, index) => item.id === correctInternalPath[index].id);

    if (isCorrect) {
      state.insideFeedback = "Spravne. Data jdou v teto ukazce od vstupu pres pamet a procesor k vystupu nebo ulozeni.";
      if (!state.unlocked.inside) {
        addXpOnce("inside", 30, "Odznak ziskan: Vnitrni okruh. Poradi soucastek sedi.");
      } else {
        setLogMessage("Poradi je spravne. Tohle uz drzis pevne v ruce.");
      }
    } else {
      state.insideFeedback = "Tohle nesedi. Zkus zacit od vstupu, pak kratka pamet, procesor, vystup a nakonec ulozeni.";
      setLogMessage("Poradi nesedi. Pocitac by se nezhroutil, ale tvoje vysvetleni jo.");
    }
  }

  if (action === "pick-device") {
    state.selectedDevice = button.dataset.id;
  }

  if (action === "pick-method") {
    state.selectedMethod = button.dataset.id;
  }

  if (action === "connect-internet") {
    const success = state.selectedDevice === "router" && (state.selectedMethod === "wifi" || state.selectedMethod === "ethernet");
    if (success) {
      state.networkFeedback = "Pripojeno. Pocitac se pres Wi-Fi nebo ethernet spojil s routerem a ten ho pustil do internetu.";
      if (!state.unlocked.network) {
        addXpOnce("network", 35, "Odznak ziskan: Sitovy spoj. Pocitac je online.");
      } else {
        setLogMessage("Pripojeni funguje. Internet dnes prohral dalsi obrannou bitvu.");
      }
    } else {
      state.networkFeedback = "Takto to nepujde. Potrebujes router a spravny zpusob pripojeni: Wi-Fi nebo ethernet kabel.";
      setLogMessage("Pripojeni nevyslo. Monitor ani klavesnice internet opravdu nesiri.");
    }
  }

  if (action === "reset-connection") {
    state.selectedDevice = "";
    state.selectedMethod = "";
    state.networkFeedback = "";
    setLogMessage("Sitove zapojeni resetovano. Jdeme znovu.");
  }

  if (action === "answer-question") {
    if (!state.checked) {
      state.selectedAnswers[Number(button.dataset.q)] = Number(button.dataset.opt);
    }
  }

  if (action === "check-quiz") {
    state.checked = true;
    const currentScore = score();
    if (currentScore === quizQuestions.length && !state.unlocked.quiz) {
      addXpOnce("quiz", 40, "Boss porazen. Kviz jsi smetl a ziskal(a) jsi posledni odznak.");
    } else if (currentScore >= 2) {
      setLogMessage("Slusny zasah. Neco vis, neco jeste doklepnout a bude klid.");
    } else {
      setLogMessage("Kviz te trochu prohnal. To se stava i dospelym, bohuzel.");
    }
  }

  if (action === "reset-quiz") {
    state.selectedAnswers = {};
    state.checked = false;
    setLogMessage("Kviz resetovan. Druhy pokus byva casto mene bolestivy.");
  }

  render();
});

render();
