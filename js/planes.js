// Módulo 1: Generador Instantáneo de Planes Alimentarios
window.PlanesModule = (() => {
  const STORAGE_KEY = "secreflow_planes_history_v1";
  let selectedConditions = new Set();
  let currentPlanData = null;
  let docMode = "plan"; // "plan" | "informe"

  const DIAS = ["Día 1 (Lunes)", "Día 2 (Martes)", "Día 3 (Miércoles)", "Día 4 (Jueves)", "Día 5 (Viernes)", "Día 6 (Sábado)", "Día 7 (Domingo)"];
  const DIAS_CORTOS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

  const LINKEDIN_URL = "https://www.linkedin.com/in/javier-verde-59b39948";

  function classifyImc(imc) {
    if (!imc) return "";
    if (imc < 18.5) return "bajo peso";
    if (imc < 25) return "normopeso";
    if (imc < 30) return "sobrepeso";
    if (imc < 35) return "obesidad grado I";
    if (imc < 40) return "obesidad grado II";
    return "obesidad grado III";
  }

  function renderOfficialLetterhead(prof) {
    return `
      <div class="official-letterhead">
        <div class="letterhead-brand">
          <svg class="letterhead-logo" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="32" cy="32" r="24" stroke="#cbd5e1" stroke-width="1.8" fill="#f8fafc"/>
            <line x1="32" y1="32" x2="32" y2="10" stroke="#1b7a58" stroke-width="2.2"/>
            <line x1="32" y1="32" x2="14" y2="44" stroke="#1b7a58" stroke-width="2.2"/>
            <line x1="32" y1="32" x2="50" y2="44" stroke="#1b7a58" stroke-width="2.2"/>
            <circle cx="32" cy="10" r="5" fill="#1b7a58"/>
            <circle cx="14" cy="44" r="5" fill="#0f4c3a"/>
            <circle cx="50" cy="44" r="5" fill="#259670"/>
            <circle cx="32" cy="32" r="7.5" fill="#134e4a"/>
          </svg>
          <div>
            <div class="letterhead-name">CRITERIA</div>
            <div class="letterhead-spec">NUTRICIÓN CLÍNICA</div>
            <div class="letterhead-prof">${prof.nombre}</div>
          </div>
        </div>
      </div>
    `;
  }

  function renderOfficialFooter(prof) {
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=2&color=1b365d&data=${encodeURIComponent(LINKEDIN_URL)}`;
    return `
      <div class="criteria-signature-block">
        <div>Criteria Nutrición Clínica</div>
        <div>${prof.nombre} · Licenciado en Nutrición · ${prof.matricula}</div>
      </div>
      <div class="official-footer">
        <div class="footer-left">
          <div><strong>CRITERIA</strong> Nutrición Clínica · ${prof.nombre}</div>
          <div class="footer-sub">LinkedIn profesional</div>
        </div>
        <img class="footer-qr" src="${qrSrc}" alt="QR LinkedIn profesional" />
      </div>
    `;
  }

  function init() {
    renderConditionChips();
    bindEvents();
    updateCalculations();
    generatePlan(false);
    renderHistory();
  }

  function renderConditionChips() {
    const container = document.getElementById("anamnesisChips");
    container.innerHTML = window.SECREFLOW_DB.condicionesAnamnesis.map(c => `
      <button type="button" class="chip" data-cond="${c.id}">${c.label}</button>
    `).join("");

    container.querySelectorAll(".chip").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.cond;
        if (selectedConditions.has(id)) {
          selectedConditions.delete(id);
          btn.classList.remove("selected");
        } else {
          selectedConditions.add(id);
          btn.classList.add("selected");
        }
        generatePlan(false);
      });
    });
  }

  function bindEvents() {
    document.querySelectorAll("#docModeTabs .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        setDocMode(btn.dataset.docmode);
      });
    });

    ["pPeso", "pTalla", "pPesoHab", "pPerfil", "pKcalCustom"].forEach(id => {
      document.getElementById(id).addEventListener("input", () => {
        updateCalculations();
      });
    });

    ["pPerfil", "pFormato", "infVgs"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", () => {
          updateCalculations();
          generatePlan(false);
        });
      }
    });

    ["pExclusiones", "pAnamnesis"].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", () => generatePlan(false));
      }
    });

    document.getElementById("btnGeneratePlan").addEventListener("click", () => {
      generatePlan(true);
    });

    document.getElementById("btnSavePlan").addEventListener("click", saveCurrentPlan);

    document.getElementById("btnToggleHistory").addEventListener("click", () => {
      const panel = document.getElementById("plansHistoryPanel");
      panel.style.display = panel.style.display === "none" ? "block" : "none";
      renderHistory();
    });

    document.getElementById("btnPrintPlan").addEventListener("click", () => {
      App.printView("view-planes");
    });

    document.getElementById("btnCopyPlanText").addEventListener("click", () => {
      const text = document.getElementById("planPreview").innerText;
      navigator.clipboard.writeText(text).then(() => {
        App.toast("Plan copiado al portapapeles");
      });
    });

    document.getElementById("btnAiEnhance").addEventListener("click", enhanceWithGemini);
    document.getElementById("btnParseConsulta").addEventListener("click", parseClinicalNote);
    document.getElementById("btnVoiceConsulta").addEventListener("click", toggleVoiceConsulta);
  }

  let consultaRec = null;
  let consultaRecording = false;

  function toggleVoiceConsulta() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      App.toast("Usá el micrófono del teclado del celu/iPad para dictar aquí");
      return;
    }
    const btn = document.getElementById("btnVoiceConsulta");
    if (consultaRecording && consultaRec) {
      consultaRec.stop();
      return;
    }
    consultaRec = new SpeechRec();
    consultaRec.lang = "es-AR";
    consultaRec.continuous = true;
    consultaRec.interimResults = false;

    consultaRec.onstart = () => {
      consultaRecording = true;
      btn.classList.add("recording");
      btn.textContent = "⏹️ Detener";
      App.toast("Escuchando nota de consulta...");
    };
    consultaRec.onresult = (event) => {
      const box = document.getElementById("pNotaRapida");
      let txt = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) txt += event.results[i][0].transcript.trim() + " ";
      }
      if (txt) box.value = (box.value ? box.value.trim() + " " : "") + txt.trim();
    };
    consultaRec.onend = () => {
      consultaRecording = false;
      btn.classList.remove("recording");
      btn.textContent = "🎙️ Dictar";
    };
    consultaRec.onerror = () => {
      consultaRecording = false;
      btn.classList.remove("recording");
      btn.textContent = "🎙️ Dictar";
    };
    consultaRec.start();
  }

  function toTitleCase(str) {
    return str
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  function formatDniAR(digits) {
    const d = digits.replace(/\D/g, "");
    if (d.length === 8) return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5)}`;
    if (d.length === 7) return `${d.slice(0, 1)}.${d.slice(1, 4)}.${d.slice(4)}`;
    return d;
  }

  function setConditionChip(condId, active) {
    const btn = document.querySelector(`#anamnesisChips .chip[data-cond="${condId}"]`);
    if (!btn) return;
    if (active) {
      selectedConditions.add(condId);
      btn.classList.add("selected");
    } else {
      selectedConditions.delete(condId);
      btn.classList.remove("selected");
    }
  }

  // Intérprete inteligente de notas clínicas naturales / dictado en consultorio
  function parseClinicalNote() {
    const raw = document.getElementById("pNotaRapida").value.trim();
    if (!raw) {
      App.toast("Escribí o dictá tu nota de consulta primero");
      return;
    }

    const norm = normalizeTextSimple(raw);
    const detected = [];

    // 1) Nombre del paciente (ej: "aca esta el paciente. juan carlos pochettino." o "paciente: ...")
    const nameMatch = raw.match(/(?:ac[aá]\s+est[aá]\s+el\s+paciente|paciente(?:\s+es)?)\s*[:.,\-]?\s*([a-zA-ZÁÉÍÓÚáéíóúÑñ]+(?:\s+[a-zA-ZÁÉÍÓÚáéíóúÑñ]+){1,3})/i);
    if (nameMatch) {
      const cleanName = nameMatch[1].replace(/\b(emograma|hemograma|dni|edad|peso|talla|con|de|que)\b.*$/i, "").trim();
      if (cleanName.split(/\s+/).length >= 2) {
        document.getElementById("pNombre").value = toTitleCase(cleanName);
        detected.push("Paciente");
      }
    }

    // 2) DNI
    const dniMatch = raw.match(/\bdni\s*[:.,\-]?\s*(\d{1,2}\.?\d{3}\.?\d{3})\b/i);
    if (dniMatch) {
      document.getElementById("pDni").value = formatDniAR(dniMatch[1]);
      detected.push("DNI");
    }

    // 3) Edad, Peso, Talla, Peso Habitual
    const edadMatch = norm.match(/\b(\d{2,3})\s*anos?\b/);
    if (edadMatch) {
      document.getElementById("pEdad").value = edadMatch[1];
      detected.push("Edad");
    }

    const pesoHabMatch = norm.match(/peso\s+habitual\s*(?:de|:)?\s*(\d{2,3}(?:[.,]\d)?)/);
    if (pesoHabMatch) {
      document.getElementById("pPesoHab").value = pesoHabMatch[1].replace(",", ".");
    }

    const pesoMatch = norm.match(/(?:peso\s+actual|peso|pesa)\s*(?:de|:)?\s*(\d{2,3}(?:[.,]\d)?)\s*(?:kg|kilos?)?/);
    if (pesoMatch && (!pesoHabMatch || pesoMatch.index !== pesoHabMatch.index)) {
      document.getElementById("pPeso").value = pesoMatch[1].replace(",", ".");
      detected.push("Peso");
    }

    const tallaM = norm.match(/(?:talla|mide|altura)\s*(?:de|:)?\s*(1[.,]\d{2}|2[.,]\d{2})\s*m?/);
    const tallaCm = norm.match(/(?:talla|mide|altura)\s*(?:de|:)?\s*(\d{3})\s*(?:cm)?/);
    if (tallaM) {
      document.getElementById("pTalla").value = Math.round(parseFloat(tallaM[1].replace(",", ".")) * 100);
      detected.push("Talla");
    } else if (tallaCm) {
      document.getElementById("pTalla").value = tallaCm[1];
      detected.push("Talla");
    }

    // 4) Evaluación bioquímica (tolera errores típicos de dictado: emograma, feremia, 7.6b, hto)
    const labExtractors = [
      { id: "labHemograma", rx: /(?:h?emograma)\s*(?:de|:)?\s*(normal|alterado|sin\s+particularidades|anemia|leucocitosis|\d+(?:[.,]\d+)?)/i },
      { id: "labHb", rx: /(?:hemoglobina|\bhb)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labHto", rx: /(?:hematocrito|\bhto)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labGlucemia", rx: /(?:glucemia|glicemia)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labPcr", rx: /(?:prote[ií]na\s+c\s+reactiva|\bpcr)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labFerremia", rx: /(?:ferr?emia)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labFerritina", rx: /(?:ferritina)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labInsulina", rx: /(?:insulina)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labB12", rx: /(?:(?:vitamina\s+)?b\s*12)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labAlbumina", rx: /(?:alb[uú]mina)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i },
      { id: "labProtTotales", rx: /(?:prote[ií]nas?\s+totales?)\s*(?:de|:)?\s*(\d+(?:[.,]\d+)?)/i }
    ];

    let labsFound = 0;
    for (const item of labExtractors) {
      const m = raw.match(item.rx);
      if (m) {
        let val = m[1].trim();
        if (/^normal$/i.test(val)) val = "Normal";
        else val = val.replace(".", ",");
        const el = document.getElementById(item.id);
        if (el) {
          el.value = val;
          labsFound++;
        }
      }
    }
    if (labsFound > 0) detected.push(`${labsFound} labs`);

    // 5) Clasificación VGS
    const vgsMatch = norm.match(/\bvgs\s*[:\-]?\s*([abc])\b/);
    if (vgsMatch) {
      document.getElementById("infVgs").value = `VGS ${vgsMatch[1].toUpperCase()}`;
      detected.push(`VGS ${vgsMatch[1].toUpperCase()}`);
    } else if (/no\s+esta\s+desnutrido|bien\s+nutrido|normonutrido/.test(norm)) {
      document.getElementById("infVgs").value = "VGS A";
      detected.push("VGS A");
    }

    // 6) Perfil Dietoterápico automático (incluye tus 7 Dietas de Alta del Drive)
    const perfilSel = document.getElementById("pPerfil");
    if (/gastrostomia|\bgtt\b/.test(norm)) {
      perfilSel.value = "gastrostomia_licuado";
    } else if (/pancreatitis/.test(norm)) {
      perfilSel.value = "pancreatitis_leve";
    } else if (/diverticul/.test(norm)) {
      perfilSel.value = "diverticulitis";
    } else if (/apendicect/.test(norm)) {
      perfilSel.value = "post_apendicectomia";
    } else if (/rica\s+en\s+fibras?|hemorroid|fisura|constipaci/.test(norm)) {
      perfilSel.value = "rica_en_fibras";
    } else if (/adecuada\s+gastro|gastrointestinal|gastritis|reflujo/.test(norm)) {
      perfilSel.value = "adecuada_gi";
    } else if (/insuficiencia\s+renal|\berc\b|renal/.test(norm)) {
      perfilSel.value = "renal_alta";
    } else if (/semiliquido|liquido|licuado/.test(norm)) {
      perfilSel.value = "semiliquido";
    } else if (/semisolido|procesado|papilla/.test(norm)) {
      perfilSel.value = "semisolido";
    } else if (/bajo\s+en\s+residuos|blando|estenosis/.test(norm)) {
      perfilSel.value = "blando_bajo_residuos";
    } else if (/hipercalorico/.test(norm)) {
      perfilSel.value = "hipercalorico_hiperproteico";
    } else if (/hiperproteico|rico\s+en\s+proteinas?|alta\s+en\s+proteinas?|alto\s+aporte\s+proteico/.test(norm)) {
      perfilSel.value = "hiperproteico";
    } else if (/diabet|glucemico/.test(norm)) {
      perfilSel.value = "diabetico";
    } else if (/hiposodico|sin\s+sal/.test(norm)) {
      perfilSel.value = "hiposodico";
    }

    // 7) Situación clínica y Título de Informe (ej: prequirúrgico / cirugía)
    if (/pre\s*quirurgic|preoperatori|cirugia/.test(norm)) {
      document.getElementById("infTitulo").value = "INFORME DE VALORACIÓN Y ABORDAJE NUTRICIONAL PREQUIRÚRGICO";
      const sitEl = document.getElementById("infSituacion");
      if (!sitEl.value.trim()) {
        sitEl.value = /digestiv/.test(norm)
          ? "En plan de cirugía digestiva mayor"
          : "En preparación nutricional prequirúrgica";
      }
      detected.push("Prequirúrgico");
    }

    // 8) Suplementación específica (inmunonutrientes, Fortisip, Fresubin, Supportan, Secalbum)
    if (/inmunonutri/.test(norm)) {
      const diasMatch = norm.match(/(cinco|\d+)\s*dias?\s*(previos?|antes)/);
      const diasTxt = diasMatch ? (diasMatch[1] === "cinco" ? "5" : diasMatch[1]) : "5";
      document.getElementById("infSuplementacion").value =
        `Se indica suplementación específica con inmunonutrientes durante los ${diasTxt} días previos a la cirugía, como estrategia de optimización nutricional preoperatoria.`;
      detected.push("Inmunonutrientes");
    }
    if (/fortisip/.test(norm)) setConditionChip("suplemento_fortisip", true);
    if (/fresubin|supportan/.test(norm)) setConditionChip("suplemento_fresubin", true);
    if (/secalbum|caseinato/.test(norm)) setConditionChip("suplemento_secalbum", true);

    // 9) Condiciones clínicas
    if (/disfagia|atraganta|degluci/.test(norm)) setConditionChip("disfagia", true);
    if (/lactosa/.test(norm)) setConditionChip("intolerancia_lactosa", true);
    if (/diabet/.test(norm)) setConditionChip("diabetes", true);
    if (/hipertension|\bhta\b/.test(norm)) setConditionChip("hta", true);
    if (/parkinson|levodopa/.test(norm)) setConditionChip("parkinson", true);
    if (/estenosis/.test(norm)) setConditionChip("estenosis", true);
    if (/renal|\berc\b/.test(norm)) setConditionChip("renal", true);

    // 10) Exclusiones ("no le gusta...", "no come...", etc.)
    const excl = extractExclusions("", raw);
    if (excl.length) {
      const exEl = document.getElementById("pExclusiones");
      const currentEx = exEl.value.trim();
      exEl.value = currentEx ? `${currentEx}, ${excl.join(", ")}` : excl.join(", ");
      detected.push(`Sin: ${excl.join(", ")}`);
    }

    updateCalculations();
    generatePlan(false);
    App.toast(`⚡ Interpretado: ${detected.join(" · ") || "datos aplicados"}`);
  }

  function setDocMode(mode) {
    docMode = mode === "informe" ? "informe" : "plan";
    document.querySelectorAll("#docModeTabs .tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.docmode === docMode);
    });
    document.getElementById("formatoPlanGroup").style.display = docMode === "plan" ? "block" : "none";
    document.getElementById("informeFieldsGroup").style.display = docMode === "informe" ? "block" : "none";
    document.getElementById("btnGeneratePlan").textContent = docMode === "informe"
      ? "🩺 Generar Informe para el Médico"
      : "⚡ Generar Plan al Instante";
    generatePlan(false);
  }

  function getCalculations() {
    const peso = parseFloat(document.getElementById("pPeso").value) || 0;
    const tallaCm = parseFloat(document.getElementById("pTalla").value) || 0;
    const pesoHab = parseFloat(document.getElementById("pPesoHab").value) || 0;
    const kcalCustom = parseFloat(document.getElementById("pKcalCustom").value) || 0;
    const perfil = window.SECREFLOW_DB.perfiles[document.getElementById("pPerfil").value];

    let imc = null;
    if (peso > 0 && tallaCm > 0) {
      const m = tallaCm / 100;
      imc = +(peso / (m * m)).toFixed(1);
    }

    let perdidaPct = null;
    let perdidaKg = null;
    if (peso > 0 && pesoHab > peso) {
      perdidaKg = +(pesoHab - peso).toFixed(1);
      perdidaPct = +(((pesoHab - peso) / pesoHab) * 100).toFixed(1);
    }

    let kcalObj = kcalCustom || 1800;
    let protObj = 85;
    if (peso > 0 && perfil) {
      const midKcal = (perfil.kcalKg[0] + perfil.kcalKg[1]) / 2;
      const midProt = (perfil.protKg[0] + perfil.protKg[1]) / 2;
      if (!kcalCustom) {
        kcalObj = Math.round((peso * midKcal) / 50) * 50;
      }
      protObj = Math.round(peso * midProt);
    }

    return { peso, tallaCm, pesoHab, imc, perdidaKg, perdidaPct, kcalObj, protObj, perfil };
  }

  function updateCalculations() {
    const c = getCalculations();
    document.getElementById("calcImc").textContent = c.imc ? `${c.imc} kg/m²` : "—";
    document.getElementById("calcPerdida").textContent = c.perdidaPct ? `-${c.perdidaPct}% (${c.perdidaKg} kg)` : "—";
    document.getElementById("calcKcal").textContent = `${c.kcalObj} kcal`;
    document.getElementById("calcProt").textContent = `${c.protObj} g/día`;
  }

  // ===== Motor Inteligente de Exclusiones y Sustituciones Dietoterápicas =====
  const FOOD_RULES = [
    {
      keys: ["mate cocido", "mate"],
      patterns: [/mate\s+cocido/gi, /\bmate\b/gi],
      candidates: [
        { key: "te", text: "té" },
        { key: "cafe", text: "café suave" },
        { key: "cacao", text: "cacao suave" },
        { key: "infusion", text: "infusión suave" }
      ]
    },
    {
      keys: ["cafe", "café"],
      patterns: [/caf[eé]\s+suave/gi, /caf[eé]\s+fr[ií]o/gi, /caf[eé]/gi],
      candidates: [
        { key: "te", text: "té" },
        { key: "mate cocido", text: "mate cocido" },
        { key: "cacao", text: "cacao suave" },
        { key: "vainilla", text: "esencia de vainilla" }
      ]
    },
    {
      keys: ["te", "té"],
      patterns: [/\bt[eé]\b/gi],
      candidates: [
        { key: "mate cocido", text: "mate cocido" },
        { key: "cafe", text: "café suave" },
        { key: "cacao", text: "leche tibia con vainilla" }
      ]
    },
    {
      keys: ["pollo", "pechuga", "muslo", "ave", "aves"],
      patterns: [
        /milanesa\s+de\s+pollo/gi,
        /bife\s+de\s+pollo/gi,
        /pechuga\s+de\s+pollo/gi,
        /pollo\s*\([^)]*\)/gi,
        /pollo\s+cremoso/gi,
        /pollo\s+desmenuzado(?:\s+fino)?/gi,
        /pollo\s+tierno(?:\s+desmenuzado)?/gi,
        /pollo\s+cocido(?:\s+procesado)?/gi,
        /\bpollo\b/gi
      ],
      candidates: [
        { key: "carne", text: "carne vacuna magra" },
        { key: "pescado", text: "pescado sin espinas (merluza)" },
        { key: "cerdo", text: "solomillo de cerdo magro" },
        { key: "huevo", text: "huevo cocido y ricota" }
      ]
    },
    {
      keys: ["pescado", "merluza", "atun", "atún", "mariscos"],
      patterns: [
        /milanesa\s+de\s+merluza/gi,
        /filete?\s+de\s+(?:merluza|pescado)/gi,
        /merluza(?:\s+sin\s+espinas)?/gi,
        /pescado(?:\s+sin\s+espinas)?/gi,
        /\bat[uú]n\b/gi
      ],
      candidates: [
        { key: "pollo", text: "pollo tierno" },
        { key: "carne", text: "carne vacuna magra" },
        { key: "huevo", text: "huevo y ricota" }
      ]
    },
    {
      keys: ["carne", "carne vacuna", "vaca", "res", "bife"],
      patterns: [
        /alb[oó]ndigas\s+de\s+carne\s+vacuna/gi,
        /hamburguesa(?:\s+casera)?\s+de\s+carne/gi,
        /estofado\s+de\s+carne/gi,
        /pan\s+de\s+carne(?:\s+casero)?/gi,
        /bife\s+de\s+(?:carne|cuadril)(?:\s+magr[oa])?/gi,
        /carne\s+(?:vacuna|magra|picada)(?:\s+magra)?(?:\s+picada)?(?:\s+fina)?/gi,
        /\bcarne\b/gi
      ],
      candidates: [
        { key: "pollo", text: "pollo tierno" },
        { key: "pescado", text: "pescado sin espinas" },
        { key: "huevo", text: "huevo y ricota" }
      ]
    },
    {
      keys: ["cerdo", "costeleta"],
      patterns: [/costeleta\s+de\s+cerdo(?:\s+magra)?(?:\s+tierna)?/gi, /\bcerdo\b/gi],
      candidates: [
        { key: "pollo", text: "pollo tierno" },
        { key: "carne", text: "carne vacuna magra" },
        { key: "pescado", text: "pescado sin espinas" }
      ]
    },
    {
      keys: ["jamon", "jamón", "jamon cocido", "jamón cocido", "fiambre", "fiambres"],
      patterns: [
        /tostado(?:\s+blando)?\s+de\s+jam[oó]n(?:\s+cocido|\s+magro)?\s+y\s+queso/gi,
        /tarta\s+de\s+jam[oó]n(?:\s+cocido)?\s+y\s+queso/gi,
        /empanadas(?:\s+peque[ñn]as)?\s+de\s+jam[oó]n(?:\s+cocido)?\s+y\s+queso/gi,
        /queso\s+y\s+jam[oó]n(?:\s+cocido)?/gi,
        /jam[oó]n(?:\s+cocido|\s+magro)?\s+y\s+queso/gi,
        /,?\s*jam[oó]n(?:\s+cocido|\s+magro)?/gi
      ],
      contextReplace: (match, slot, isKeyExcluded) => {
        const lower = match.toLowerCase();
        const isSweetOrLightSlot = slot === "desayuno" || slot === "merienda" || slot === "mediaManana" || slot === "colacion";
        const noQueso = isKeyExcluded("queso");
        const noTomate = isKeyExcluded("tomate");

        if (/tostado/.test(lower)) {
          if (noQueso) return "tostada con mermelada o dulce";
          return "tostado de queso fresco";
        }
        if (/tarta/.test(lower)) {
          return noQueso ? "tarta de verduras y huevo" : "tarta de zapallito, ricota y queso";
        }
        if (/empanadas/.test(lower)) {
          return noQueso ? "empanadas pequeñas de verduras" : "empanadas pequeñas de verdura y queso";
        }
        if (/queso/.test(lower)) {
          if (noQueso) return isSweetOrLightSlot ? "palta o mermelada" : "verduras salteadas";
          return isSweetOrLightSlot ? "queso fresco" : "queso y verduras";
        }
        return isSweetOrLightSlot ? (noQueso ? "" : " con queso fresco") : "";
      },
      candidates: [
        { key: "queso", text: "queso fresco" },
        { key: "ricota", text: "ricota" }
      ]
    },
    {
      keys: ["huevo", "huevos", "clara", "claras"],
      patterns: [
        /omelette(?:\s+de\s+[^+,.]+)?/gi,
        /tortilla\s+de\s+[^+,.]+/gi,
        /\d*\s*claras?(?:\s+de\s+huevo)?(?:\s+bien\s+cocidas?)?/gi,
        /\d*\s*huevos?(?:\s+hervidos?|\s+duros?|\s+revueltos?|\s+bien\s+cocidos?)?/gi
      ],
      candidates: [
        { key: "ricota", text: "ricota y queso untable" },
        { key: "pollo", text: "pollo desmenuzado" },
        { key: "queso", text: "queso fresco" }
      ]
    },
    {
      keys: ["yogur", "yogurt"],
      patterns: [/yogurt?(?:\s+bebible|\s+firme|\s+entero|\s+natural|\s+descremado|\s+suave|\s+saborizado)*/gi],
      candidates: [
        { key: "flan", text: "flan suave" },
        { key: "compota", text: "compota de fruta" },
        { key: "ricota", text: "ricota suave con fruta" }
      ]
    },
    {
      keys: ["leche", "lacteos", "lácteos"],
      patterns: [/leche(?:\s+fluida|\s+entera|\s+descremada|\s+en\s+polvo|\s+alta\s+en\s+prote[ií]nas)*/gi],
      candidates: [
        { key: "bebida vegetal", text: "bebida vegetal fortificada (sin lactosa)" },
        { key: "caldo", text: "caldo o agua" }
      ]
    },
    {
      keys: ["queso", "quesos", "ricota"],
      patterns: [/queso(?:\s+rallado|\s+crema|\s+untable|\s+fresco|\s+blando|\s+magro|\s+sin\s+sal|\s+port\s+salut|\s+senda)*/gi, /\bricota(?:\s+magra|\s+sin\s+sal)?\b/gi],
      candidates: [
        { key: "aceite", text: "aceite de oliva y hierbas" },
        { key: "huevo", text: "clara de huevo cocida" },
        { key: "palta", text: "palta pisada" }
      ]
    },
    {
      keys: ["banana", "bananas"],
      patterns: [/(?:½\s*)?banana(?:\s+madura)?(?:\s+pisada|\s+en\s+rodajas)?/gi],
      candidates: [
        { key: "pera", text: "pera madura" },
        { key: "durazno", text: "durazno maduro" },
        { key: "manzana", text: "manzana cocida" }
      ]
    },
    {
      keys: ["manzana", "manzanas"],
      patterns: [/manzana(?:\s+al\s+horno|\s+asada|\s+cocida|\s+pelada)?/gi],
      candidates: [
        { key: "pera", text: "pera" },
        { key: "durazno", text: "durazno" },
        { key: "banana", text: "banana madura" }
      ]
    },
    {
      keys: ["pera", "peras"],
      patterns: [/peras?(?:\s+al\s+natural|\s+madura|\s+pelada)?/gi],
      candidates: [
        { key: "manzana", text: "manzana" },
        { key: "durazno", text: "durazno" },
        { key: "banana", text: "banana madura" }
      ]
    },
    {
      keys: ["durazno", "duraznos"],
      patterns: [/duraznos?(?:\s+al\s+natural|\s+maduro|\s+pelado)?/gi],
      candidates: [
        { key: "pera", text: "pera" },
        { key: "manzana", text: "manzana" },
        { key: "banana", text: "banana madura" }
      ]
    },
    {
      keys: ["calabaza", "zapallo", "anco", "anquito"],
      patterns: [/\b(?:calabaza|zapallo|anquito|anco)\b/gi],
      candidates: [
        { key: "zanahoria", text: "zanahoria" },
        { key: "batata", text: "batata" },
        { key: "papa", text: "papa" }
      ]
    },
    {
      keys: ["papa", "papas"],
      patterns: [/\bpapas?\b/gi],
      candidates: [
        { key: "batata", text: "batata" },
        { key: "calabaza", text: "calabaza" },
        { key: "zanahoria", text: "zanahoria" }
      ]
    },
    {
      keys: ["batata"],
      patterns: [/\bbatatas?\b/gi],
      candidates: [
        { key: "papa", text: "papa" },
        { key: "calabaza", text: "calabaza" }
      ]
    },
    {
      keys: ["zanahoria", "zanahorias"],
      patterns: [/\bzanahorias?\b/gi],
      candidates: [
        { key: "calabaza", text: "calabaza" },
        { key: "zapallito", text: "zapallito pelado" },
        { key: "papa", text: "papa" }
      ]
    },
    {
      keys: ["zapallito", "zapallitos"],
      patterns: [/\bzapallitos?(?:\s+verdes?|\s+pelados?)?\b/gi],
      candidates: [
        { key: "calabaza", text: "calabaza" },
        { key: "zanahoria", text: "zanahoria" }
      ]
    },
    {
      keys: ["espinaca", "acelga"],
      patterns: [/\b(?:espinaca|acelga)\b/gi],
      candidates: [
        { key: "calabaza", text: "calabaza" },
        { key: "zanahoria", text: "zanahoria" }
      ]
    },
    {
      keys: ["polenta"],
      patterns: [/\bpolenta\b/gi],
      candidates: [
        { key: "arroz", text: "arroz cremoso" },
        { key: "maicena", text: "sémola o maicena cremosa" }
      ]
    },
    {
      keys: ["arroz"],
      patterns: [/arroz(?:\s+integral|\s+yaman[ií]|\s+cremoso|\s+con\s+leche)?/gi],
      candidates: [
        { key: "fideos", text: "fideos finos" },
        { key: "papa", text: "puré de papa y calabaza" }
      ]
    },
    {
      keys: ["fideos", "pastas", "ravioles", "canelones"],
      patterns: [/\b(?:fideos(?:\s+cinta|\s+integrales)?|pastas(?:\s+caseras|\s+rellenas)?|ravioles(?:\s+caseros)?|canelones)\b/gi],
      candidates: [
        { key: "arroz", text: "arroz cremoso" },
        { key: "polenta", text: "polenta cremosa" },
        { key: "papa", text: "puré mixto" }
      ]
    },
    {
      keys: ["flan", "serenito"],
      patterns: [/\b(?:flan(?:\s+casero|\s+cremoso|\s+homog[eé]neo|\s+de\s+vainilla)?|serenito)\b/gi],
      candidates: [
        { key: "yogur", text: "yogur cremoso" },
        { key: "compota", text: "compota de fruta con ricota" }
      ]
    },
    {
      keys: ["tomate", "salsa de tomate"],
      patterns: [/salsa\s+de\s+tomate(?:\s+suave)?/gi, /pur[eé]\s+de\s+tomate/gi, /\btomates?(?:\s+cherry)?\b/gi],
      candidates: [
        { key: "salsa blanca", text: "salsa blanca suave" },
        { key: "calabaza", text: "salsa suave de calabaza" }
      ]
    },
    {
      keys: ["vitina", "maicena"],
      patterns: [/\b(?:vitina|maicena)\b/gi],
      candidates: [
        { key: "avena", text: "avena extrafina cocida" },
        { key: "semola", text: "sémola cocida" }
      ]
    }
  ];

  function normalizeTextSimple(str) {
    return (str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function extractExclusions(explicitInput, anamnesisText) {
    const rawItems = [];

    // 1) Del campo dedicado de exclusiones (separado por coma, punto y coma, salto de línea o " y ")
    if (explicitInput && explicitInput.trim()) {
      explicitInput
        .split(/[,;\n]+|\s+y\s+|\s+ni\s+/i)
        .map(s => s.trim())
        .filter(Boolean)
        .forEach(s => rawItems.push(s));
    }

    // 2) Del texto libre de Anamnesis (detecta frases como "no le gusta mate cocido y pollo", "no come pescado", "evitar huevo", "alergia a...")
    if (anamnesisText && anamnesisText.trim()) {
      const clauses = anamnesisText.split(/[.\n;!]+/);
      const triggerRegex = /(?:no\s+le\s+gustan?|no\s+com[ea]n?|no\s+tom[ae]n?|no\s+toler[ae]n?|no\s+quiere|rechaz[ae]n?|evitar|excluir|al[eé]rgic[oa]\s+a|alergia\s+a|sin\s+consumir|odi[ae])\s+([^.\n;!]+)/gi;

      for (const clause of clauses) {
        let m;
        while ((m = triggerRegex.exec(clause)) !== null) {
          const captured = m[1]
            .replace(/\b(?:el|la|los|las|un|una|ni|tampoco|nada\s+de|consumir|comer|tomar)\b/gi, " ")
            .trim();
          captured
            .split(/[,]+|\s+y\s+|\s+ni\s+|\s+o\s+/i)
            .map(s => s.trim().replace(/\s+/g, " "))
            .filter(s => s.length >= 2 && s.length <= 35)
            .forEach(s => rawItems.push(s));
        }
      }
    }

    // Deduplicar manteniendo orden
    const seen = new Set();
    const cleaned = [];
    for (const item of rawItems) {
      const clean = item.replace(/^(?:el|la|los|las|de|del)\s+/i, "").trim();
      const norm = normalizeTextSimple(clean);
      if (!norm || norm.length < 2 || seen.has(norm)) continue;
      seen.add(norm);
      cleaned.push(clean);
    }
    return cleaned;
  }

  function applyFoodExclusions(text, exclusions, slot = "almuerzo") {
    if (!exclusions || !exclusions.length) return text;
    let out = text;
    const normExclSet = new Set(exclusions.map(normalizeTextSimple));

    const isKeyExcluded = (key) => {
      const nk = normalizeTextSimple(key);
      for (const ex of normExclSet) {
        if (ex === nk || ex.includes(nk) || nk.includes(ex)) return true;
      }
      return false;
    };

    // Aplicar reglas conocidas
    const matchedExclusions = new Set();
    for (const rule of FOOD_RULES) {
      const triggered = rule.keys.some(k => isKeyExcluded(k));
      if (!triggered) continue;
      rule.keys.forEach(k => matchedExclusions.add(normalizeTextSimple(k)));

      // Elegir primer candidato sustituto que NO esté también excluido
      const chosen = rule.candidates.find(c => !isKeyExcluded(c.key)) || { text: "opción alternativa según tolerancia" };

      for (const rx of rule.patterns) {
        out = out.replace(rx, (match) => {
          const replacement = rule.contextReplace
            ? rule.contextReplace(match, slot, isKeyExcluded)
            : chosen.text;
          if (!replacement) return "";
          // Respetar mayúscula inicial si el texto original empezaba con mayúscula
          if (match[0] && match[0] === match[0].toUpperCase() && match[0] !== match[0].toLowerCase()) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1);
          }
          return replacement;
        });
      }
    }

    // Para exclusiones libres que no estaban en FOOD_RULES (ej: "brócoli", "palta", "lentejas")
    for (const ex of exclusions) {
      const normEx = normalizeTextSimple(ex);
      let alreadyHandled = false;
      for (const mk of matchedExclusions) {
        if (normEx === mk || normEx.includes(mk) || mk.includes(normEx)) {
          alreadyHandled = true;
          break;
        }
      }
      if (alreadyHandled) continue;
      const escaped = ex.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(`\\b${escaped}s?\\b`, "gi");
      out = out.replace(rx, "alternativa a elección");
    }

    // Limpiar posibles duplicaciones o espacios sobrantes
    out = out
      .replace(/\b(t[eé]|caf[eé]\s+suave|mate\s+cocido)\s*(?:\/|o|,)\s*\1\b/gi, "$1")
      .replace(/\s+,/g, ",")
      .replace(/,\s*\./g, ".")
      .replace(/\s{2,}/g, " ")
      .trim();

    return out;
  }

  function adaptMealText(text, conds, exclusions, slot = "almuerzo") {
    let t = text;
    if (conds.has("intolerancia_lactosa")) {
      t = t.replace(/leche entera/gi, "leche deslactosada").replace(/leche fluida/gi, "leche deslactosada").replace(/yogur entero/gi, "yogur deslactosado");
    }
    if (conds.has("diabetes")) {
      t = t.replace(/azúcar \d+\s*g/gi, "edulcorante a gusto")
           .replace(/con azúcar/gi, "con edulcorante")
           .replace(/y miel/gi, "y mermelada sin azúcar")
           .replace(/con miel/gi, "sin azúcar");
    }
    if (conds.has("hta")) {
      const isLightSlot = slot === "desayuno" || slot === "merienda" || slot === "mediaManana" || slot === "colacion";
      t = t.replace(/queso rallado/gi, "queso sin sal / hierbas")
           .replace(/cubito de caldo/gi, "caldo casero sin sal")
           .replace(/jamón(?:\s+cocido)?\s+y\s+queso/gi, isLightSlot ? "queso fresco sin sal" : "verduras y queso sin sal");
    }
    if (exclusions && exclusions.length) {
      t = applyFoodExclusions(t, exclusions, slot);
    }
    return t;
  }

  function buildPlanObject() {
    const calc = getCalculations();
    const nombre = document.getElementById("pNombre").value.trim() || "PACIENTE";
    const dni = document.getElementById("pDni")?.value.trim() || "";
    const edad = document.getElementById("pEdad").value.trim();
    const anamnesis = document.getElementById("pAnamnesis").value.trim();
    const exclusionesInput = document.getElementById("pExclusiones")?.value.trim() || "";
    const exclusiones = extractExclusions(exclusionesInput, anamnesis);
    const formato = document.getElementById("pFormato").value;
    const perfil = calc.perfil;
    const condObjs = window.SECREFLOW_DB.condicionesAnamnesis.filter(c => selectedConditions.has(c.id));

    // Escalar valores orientativos si el objetivo calórico difiere mucho del menú base
    const baseAvgKcal = Math.round(
      perfil.desayunos.reduce((acc, _, i) => {
        return acc +
          perfil.desayunos[i].kcal +
          perfil.mediaManana[i].kcal +
          perfil.almuerzos[i].kcal +
          perfil.meriendas[i].kcal +
          perfil.colaciones[i].kcal +
          perfil.cenas[i].kcal;
      }, 0) / 7
    );

    const scale = calc.kcalObj && baseAvgKcal ? Math.max(0.75, Math.min(1.35, calc.kcalObj / baseAvgKcal)) : 1;

    const dias = DIAS.map((diaLabel, i) => {
      const hasFortisip = selectedConditions.has("suplemento_fortisip");
      const hasFresubin = selectedConditions.has("suplemento_fresubin");
      const hasSecalbum = selectedConditions.has("suplemento_secalbum");

      let mmDesc = adaptMealText(perfil.mediaManana[i].desc, selectedConditions, exclusiones, "mediaManana");
      let almDesc = adaptMealText(perfil.almuerzos[i].desc, selectedConditions, exclusiones, "almuerzo");
      let merDesc = adaptMealText(perfil.meriendas[i].desc, selectedConditions, exclusiones, "merienda");
      let cenDesc = adaptMealText(perfil.cenas[i].desc, selectedConditions, exclusiones, "cena");
      let colDesc = adaptMealText(perfil.colaciones[i].desc, selectedConditions, exclusiones, "colacion");
      let desDesc = adaptMealText(perfil.desayunos[i].desc, selectedConditions, exclusiones, "desayuno");

      let extraKcalMm = 0, extraProtMm = 0;
      let extraKcalAlm = 0, extraProtAlm = 0;

      if (hasFortisip) {
        almDesc += " + 5 medidas (31,5 g) Fortisip Max neutro incorporado fuera del fuego.";
        merDesc += " + 5 medidas (31,5 g) Fortisip Max vainilla/neutro en preparación tibia/fría.";
        extraKcalAlm += 140; extraProtAlm += 6;
        extraKcalMm += 140; extraProtMm += 6;
      }
      if (hasFresubin) {
        mmDesc = "Suplemento oral líquido (Fresubin 2kcal / Supportan, 1 botella bien fresca a sorbos lentos) — o " + mmDesc;
        extraKcalMm += 120; extraProtMm += 10;
      }
      if (hasSecalbum) {
        almDesc += " (+ 1 cda sopera de módulo proteico Secalbum disuelto en puré/salsa).";
        cenDesc += " (+ 1 cda sopera de Secalbum en preparación).";
        extraProtAlm += 10;
      }

      const comidas = [
        { hora: "08:00 · Desayuno", desc: desDesc, kcal: Math.round(perfil.desayunos[i].kcal * scale), prot: Math.round(perfil.desayunos[i].prot * scale) },
        { hora: "10:30 · Media mañana", desc: mmDesc, kcal: Math.round(perfil.mediaManana[i].kcal * scale) + extraKcalMm, prot: Math.round(perfil.mediaManana[i].prot * scale) + extraProtMm },
        { hora: "13:00 · Almuerzo", desc: almDesc, kcal: Math.round(perfil.almuerzos[i].kcal * scale) + extraKcalAlm, prot: Math.round(perfil.almuerzos[i].prot * scale) + extraProtAlm },
        { hora: "16:30 · Merienda", desc: merDesc, kcal: Math.round(perfil.meriendas[i].kcal * scale), prot: Math.round(perfil.meriendas[i].prot * scale) },
        { hora: "19:00 · Colación", desc: colDesc, kcal: Math.round(perfil.colaciones[i].kcal * scale), prot: Math.round(perfil.colaciones[i].prot * scale) },
        { hora: "21:00 · Cena", desc: cenDesc, kcal: Math.round(perfil.cenas[i].kcal * scale), prot: Math.round(perfil.cenas[i].prot * scale) }
      ];

      const totalKcal = comidas.reduce((s, m) => s + m.kcal, 0);
      const totalProt = comidas.reduce((s, m) => s + m.prot, 0);

      return { diaLabel, diaCorto: DIAS_CORTOS[i], comidas, totalKcal, totalProt };
    });

    const labs = [
      ["Hemograma", document.getElementById("labHemograma")?.value.trim()],
      ["Hemoglobina", document.getElementById("labHb")?.value.trim()],
      ["Hematocrito", document.getElementById("labHto")?.value.trim()],
      ["Glucemia", document.getElementById("labGlucemia")?.value.trim()],
      ["Proteína C reactiva", document.getElementById("labPcr")?.value.trim()],
      ["Ferremia", document.getElementById("labFerremia")?.value.trim()],
      ["Ferritina", document.getElementById("labFerritina")?.value.trim()],
      ["Insulina", document.getElementById("labInsulina")?.value.trim()],
      ["Vitamina B12", document.getElementById("labB12")?.value.trim()],
      ["Albúmina", document.getElementById("labAlbumina")?.value.trim()],
      ["Proteínas totales", document.getElementById("labProtTotales")?.value.trim()]
    ].filter(([, val]) => val);

    const labOtro = document.getElementById("labOtro")?.value.trim();
    if (labOtro) {
      const parts = labOtro.split(":");
      labs.push([parts[0].trim(), (parts.slice(1).join(":") || "—").trim()]);
    }

    return {
      id: Date.now().toString(),
      docMode,
      fecha: new Date().toLocaleDateString("es-AR"),
      nombre,
      dni,
      edad,
      peso: calc.peso,
      tallaCm: calc.tallaCm,
      pesoHab: calc.pesoHab,
      imc: calc.imc,
      perdidaPct: calc.perdidaPct,
      perdidaKg: calc.perdidaKg,
      kcalObj: calc.kcalObj,
      protObj: calc.protObj,
      kcalKgRange: perfil.kcalKg,
      protKgRange: perfil.protKg,
      perfilId: perfil.id,
      perfilNombre: perfil.nombre,
      subtitulo: perfil.subtitulo,
      criterio: perfil.criterio,
      evidencia: perfil.evidencia,
      fraccionamiento: perfil.fraccionamiento,
      recomendaciones: perfil.recomendaciones,
      evitar: exclusiones.length
        ? [`Preferencias / alimentos excluidos por el paciente: ${exclusiones.join(", ")} (reemplazados automáticamente en el menú).`, ...perfil.evitar]
        : perfil.evitar,
      condiciones: condObjs,
      exclusiones,
      anamnesis,
      formato,
      informe: {
        titulo: document.getElementById("infTitulo")?.value.trim() || "INFORME DE VALORACIÓN Y ABORDAJE NUTRICIONAL",
        situacion: document.getElementById("infSituacion")?.value.trim() || "",
        vgs: document.getElementById("infVgs")?.value || "",
        suplementacion: document.getElementById("infSuplementacion")?.value.trim() || "",
        labs
      },
      dias
    };
  }

  function generatePlan(showFeedback = true) {
    currentPlanData = buildPlanObject();
    if (docMode === "informe") {
      renderInformePreview(currentPlanData);
      if (showFeedback) App.toast("Informe de devolución médica generado");
    } else {
      renderPlanPreview(currentPlanData);
      if (showFeedback) {
        const msg = currentPlanData.exclusiones?.length
          ? `Plan adaptado (sin: ${currentPlanData.exclusiones.join(", ")})`
          : "Plan alimentario generado al instante";
        App.toast(msg);
      }
    }
  }

  function renderPlanPreview(plan) {
    const prof = App.getProfile();
    const condBadges = plan.condiciones.length
      ? plan.condiciones.map(c => `<span class="badge badge-info" style="margin-right:4px;">${c.label}</span>`).join("")
      : "";

    let menuHtml = "";

    if (plan.formato === "semanal_detallado") {
      menuHtml = plan.dias.map(d => `
        <div class="day-block">
          <div class="day-title">
            <span>${d.diaLabel}</span>
            <span>Subtotal estimado: ${d.totalKcal} kcal · ${d.totalProt} g prot.</span>
          </div>
          <table class="plan-table">
            <thead>
              <tr>
                <th style="width:145px;">Horario</th>
                <th>Preparación y cantidades (clic para editar)</th>
                <th style="width:65px;">Kcal</th>
                <th style="width:65px;">Prot (g)</th>
              </tr>
            </thead>
            <tbody>
              ${d.comidas.map(m => `
                <tr>
                  <td><strong>${m.hora}</strong></td>
                  <td contenteditable="true">${m.desc}</td>
                  <td contenteditable="true">${m.kcal}</td>
                  <td contenteditable="true">${m.prot}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `).join("");
    } else if (plan.formato === "tabla_semanal") {
      menuHtml = `
        <div class="table-wrap">
          <table class="plan-table" style="font-size:12px;">
            <thead>
              <tr>
                <th>Día</th>
                <th>Desayuno</th>
                <th>Media mañana</th>
                <th>Almuerzo</th>
                <th>Merienda</th>
                <th>Colación</th>
                <th>Cena</th>
              </tr>
            </thead>
            <tbody>
              ${plan.dias.map(d => `
                <tr>
                  <td><strong>${d.diaCorto}</strong></td>
                  ${d.comidas.map(m => `<td contenteditable="true">${m.desc}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        <p style="font-size:12px; color:#64748b; margin-top:8px;">
          Nota: las comidas pueden intercambiarse entre días según preferencia y tolerancia.
        </p>
      `;
    } else {
      // Formato Opciones Intercambiables (estilo Menu Hiperproteico.doc)
      const sections = [
        { title: "Opciones de Desayuno / Merienda", idx: 0 },
        { title: "Opciones de Colaciones / Media Mañana", idx: 1 },
        { title: "Opciones de Almuerzo", idx: 2 },
        { title: "Opciones de Cena", idx: 5 }
      ];
      menuHtml = sections.map(sec => `
        <div class="plan-section">
          <h3>${sec.title}</h3>
          <ul>
            ${plan.dias.map(d => `<li contenteditable="true">${d.comidas[sec.idx].desc}</li>`).join("")}
          </ul>
        </div>
      `).join("");
    }

    const preview = document.getElementById("planPreview");
    preview.innerHTML = `
      ${renderOfficialLetterhead(prof)}

      <div class="criteria-doc-title">PLAN DE ALIMENTACIÓN<br/><span style="font-size:13px; color:#1b7a58; font-weight:700;">${plan.subtitulo}</span></div>
      ${(condBadges || (plan.exclusiones && plan.exclusiones.length)) ? `
        <div style="margin-bottom:14px; text-align:center;">
          ${condBadges}
          ${plan.exclusiones && plan.exclusiones.length ? `<span class="badge badge-warning">🚫 Sin: ${plan.exclusiones.join(", ")}</span>` : ""}
        </div>
      ` : ""}

      <div class="plan-patient-meta">
        <div><strong>Paciente:</strong> <span contenteditable="true">${plan.nombre}</span>${plan.dni ? ` · <strong>DNI:</strong> ${plan.dni}` : ""}</div>
        ${plan.edad ? `<div><strong>Edad:</strong> ${plan.edad} años</div>` : ""}
        ${plan.peso ? `<div><strong>Peso actual:</strong> ${plan.peso} kg${plan.tallaCm ? ` · Talla: ${(plan.tallaCm / 100).toFixed(2)} m` : ""}</div>` : ""}
        ${plan.imc ? `<div><strong>IMC:</strong> ${plan.imc} kg/m²${plan.perdidaPct ? ` · Pérdida: -${plan.perdidaPct}%` : ""}</div>` : ""}
        <div><strong>Objetivo orientativo:</strong> ${plan.kcalObj} kcal/día · ~${plan.protObj} g proteínas</div>
        <div><strong>Fraccionamiento:</strong> ${plan.fraccionamiento} · <strong>Fecha:</strong> ${plan.fecha}</div>
      </div>

      ${plan.anamnesis ? `
        <div class="plan-section">
          <h3>Valoración y Consideraciones de Anamnesis</h3>
          <p contenteditable="true">${plan.anamnesis.replace(/\n/g, "<br/>")}</p>
        </div>
      ` : ""}

      <div class="plan-section">
        <h3>Criterio Dietoterápico y Evidencia Clínica</h3>
        <p contenteditable="true">${plan.criterio}</p>
        <div class="evidence-box">
          <strong>Referencia de Guías Clínicas:</strong> ${plan.evidencia}
        </div>
      </div>

      <div class="plan-section">
        <h3>Recomendaciones Prácticas</h3>
        <ul>
          ${plan.recomendaciones.map(r => `<li contenteditable="true">${r}</li>`).join("")}
        </ul>
      </div>

      ${plan.condiciones.length ? `
        <div class="plan-section">
          <h3>Pautas Específicas según Condición Clínica</h3>
          ${plan.condiciones.map(c => `
            <div class="alert-box">
              <strong>${c.label}:</strong> <span contenteditable="true">${c.notaClinica}</span>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <div class="plan-section">
        <h3>Alimentos y Preparaciones a Evitar</h3>
        <ul>
          ${plan.evitar.map(e => `<li contenteditable="true">${e}</li>`).join("")}
        </ul>
      </div>

      <div class="plan-section">
        <h3>Propuesta de Menú (${plan.formato === "opciones" ? "Opciones Intercambiables" : "7 Días"})</h3>
        ${menuHtml}
      </div>

      ${renderOfficialFooter(prof)}
    `;
  }

  function renderInformePreview(plan) {
    const prof = App.getProfile();
    const inf = plan.informe || {};
    const imcCat = classifyImc(plan.imc);

    const vgsDescMap = {
      "VGS A": "VGS A, correspondiente a paciente bien nutrido, sin evidencia de desnutrición según la valoración realizada",
      "VGS B": "VGS B, correspondiente a desnutrición moderada o riesgo nutricional elevado",
      "VGS C": "VGS C, compatible con desnutrición grave"
    };
    const vgsTexto = inf.vgs && vgsDescMap[inf.vgs]
      ? ` De acuerdo con la Valoración Global Subjetiva (VGS), se clasifica como ${vgsDescMap[inf.vgs]}.`
      : "";

    const antroTexto = plan.peso && plan.tallaCm && plan.imc
      ? `Presenta un peso actual de ${String(plan.peso).replace(".", ",")} kg y una talla de ${(plan.tallaCm / 100).toFixed(2).replace(".", ",")} m, con un índice de masa corporal (IMC) de ${String(plan.imc).replace(".", ",")} kg/m², correspondiente a ${imcCat}.`
      : (plan.peso ? `Presenta un peso actual de ${String(plan.peso).replace(".", ",")} kg.` : "Valoración antropométrica registrada en historia clínica.");

    const perdidaTexto = plan.perdidaPct
      ? ` Refiere un peso habitual de ${String(plan.pesoHab).replace(".", ",")} kg, con una pérdida ponderal involuntaria de ${String(plan.perdidaKg).replace(".", ",")} kg (${String(plan.perdidaPct).replace(".", ",")}%).`
      : "";

    const evalParrafo = `${inf.situacion ? `Paciente ${inf.situacion.charAt(0).toLowerCase() + inf.situacion.slice(1)}. ` : ""}${antroTexto}${perdidaTexto}${vgsTexto}`;

    const labRows = (inf.labs && inf.labs.length)
      ? inf.labs
      : [
          ["Hemograma", "A completar"],
          ["Hemoglobina", "—"],
          ["Glucemia", "—"],
          ["Proteína C reactiva", "—"],
          ["Albúmina", "—"],
          ["Proteínas totales", "—"]
        ];

    const hasSuplementoChip = plan.condiciones.filter(c => c.id.startsWith("suplemento_"));
    const supleText = inf.suplementacion
      ? inf.suplementacion
      : (hasSuplementoChip.length ? hasSuplementoChip.map(c => c.notaClinica).join(" ") : "");

    const condExtra = plan.condiciones
      .filter(c => !c.id.startsWith("suplemento_"))
      .map(c => `<p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.6; margin-top:8px;"><strong>${c.label}:</strong> ${c.notaClinica}</p>`)
      .join("");

    const preview = document.getElementById("planPreview");
    preview.innerHTML = `
      ${renderOfficialLetterhead(prof)}

      <div class="criteria-doc-title" contenteditable="true">${inf.titulo}</div>

      <div class="criteria-patient-lines">
        <div><strong>Paciente:</strong> <span contenteditable="true">${plan.nombre}</span>${plan.dni ? ` &nbsp;|&nbsp; <strong>DNI:</strong> <span contenteditable="true">${plan.dni}</span>` : ""}${plan.edad ? ` &nbsp;|&nbsp; <strong>Edad:</strong> ${plan.edad} años` : ""}</div>
        <div><strong>Situación clínica:</strong> <span contenteditable="true">${inf.situacion || "Valoración nutricional clínica"}</span></div>
      </div>

      <div class="criteria-section-title">1. Evaluación nutricional</div>
      <p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.65;">${evalParrafo}</p>
      ${plan.anamnesis ? `<p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.65; margin-top:6px;">${plan.anamnesis.replace(/\n/g, "<br/>")}</p>` : ""}

      <div class="criteria-section-title">2. Evaluación bioquímica</div>
      <table class="informe-table">
        <thead>
          <tr>
            <th style="width:50%;">Parámetro</th>
            <th>Resultado</th>
          </tr>
        </thead>
        <tbody>
          ${labRows.map(([k, v]) => `
            <tr>
              <td contenteditable="true">${k}</td>
              <td contenteditable="true">${v}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div class="criteria-section-title">3. Objetivos de la intervención nutricional</div>
      <p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.65;">
        Optimizar el estado nutricional${inf.situacion ? ` (${inf.situacion.charAt(0).toLowerCase() + inf.situacion.slice(1)})` : ""}, asegurar un aporte calórico-proteico adecuado (objetivo orientativo: ${plan.kcalObj} kcal/día y ~${plan.protObj} g de proteínas/día), preservar la masa magra y acompañar la evolución clínica del paciente.
      </p>

      <div class="criteria-section-title">4. Plan de intervención nutricional</div>
      <p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.65;">
        <strong>Plan alimentario ${plan.perfilNombre.toLowerCase()}:</strong> ${plan.criterio}
      </p>
      ${supleText ? `
        <p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.65; margin-top:8px;">
          <strong>Suplementación nutricional:</strong> ${supleText}
        </p>
      ` : ""}
      ${condExtra}

      <div class="criteria-section-title">5. Consideraciones finales</div>
      <p contenteditable="true" style="font-size:13.5px; color:#1e293b; line-height:1.65;">
        Paciente${inf.situacion ? ` ${inf.situacion.toLowerCase()}` : ""}${imcCat ? `, con ${imcCat}` : ""}${inf.vgs ? ` y ${inf.vgs}` : ""}. Se propone abordaje nutricional mediante plan alimentario ${plan.perfilNombre.toLowerCase()}${supleText ? ` y suplementación específica (${supleText})` : ""}, con seguimiento nutricional evolutivo coordinado con el equipo tratante.
      </p>

      ${renderOfficialFooter(prof)}
    `;
  }

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveCurrentPlan() {
    if (!currentPlanData) generatePlan(false);
    const history = getHistory();
    const record = {
      ...currentPlanData,
      id: Date.now().toString(),
      savedHtml: document.getElementById("planPreview").innerHTML,
      savedAt: new Date().toLocaleString("es-AR")
    };
    history.unshift(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 40)));
    renderHistory();
    App.refreshDashboard();
    App.pushToCloud("planes", { planes: history.slice(0, 40) });
    App.toast(`Plan de ${record.nombre} guardado en el historial`);
  }

  function renderHistory() {
    const history = getHistory();
    document.getElementById("plansHistoryCount").textContent = history.length;
    const list = document.getElementById("plansHistoryList");

    if (!history.length) {
      list.innerHTML = `<div class="empty-state"><div class="empty-emoji">📄</div>Todavía no guardaste planes. Generá uno y tocá <strong>Guardar</strong>.</div>`;
      return;
    }

    list.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Paciente</th>
              <th>Plan Base</th>
              <th>Objetivo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${history.map(h => `
              <tr>
                <td>${h.fecha}</td>
                <td><strong>${h.nombre}</strong></td>
                <td>
                  <span class="badge ${h.docMode === "informe" ? "badge-warning" : "badge-info"}">
                    ${h.docMode === "informe" ? "🩺 Informe Médico" : `🥗 ${h.perfilNombre}`}
                  </span>
                </td>
                <td>${h.kcalObj} kcal · ${h.protObj} g prot</td>
                <td>
                  <button class="btn btn-soft btn-sm" onclick="PlanesModule.loadFromHistory('${h.id}')">Abrir</button>
                  <button class="btn btn-danger btn-sm" onclick="PlanesModule.deleteFromHistory('${h.id}')">Borrar</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function loadFromHistory(id) {
    const item = getHistory().find(h => h.id === id);
    if (!item) return;
    currentPlanData = item;
    document.getElementById("pNombre").value = item.nombre || "";
    document.getElementById("pEdad").value = item.edad || "";
    document.getElementById("pPeso").value = item.peso || "";
    document.getElementById("pTalla").value = item.tallaCm || "";
    document.getElementById("pAnamnesis").value = item.anamnesis || "";
    if (item.perfilId) document.getElementById("pPerfil").value = item.perfilId;
    docMode = item.docMode === "informe" ? "informe" : "plan";
    document.querySelectorAll("#docModeTabs .tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.docmode === docMode);
    });
    document.getElementById("formatoPlanGroup").style.display = docMode === "plan" ? "block" : "none";
    document.getElementById("informeFieldsGroup").style.display = docMode === "informe" ? "block" : "none";
    if (item.savedHtml) {
      document.getElementById("planPreview").innerHTML = item.savedHtml;
    } else if (docMode === "informe") {
      renderInformePreview(item);
    } else {
      renderPlanPreview(item);
    }
    updateCalculations();
    document.getElementById("plansHistoryPanel").style.display = "none";
    App.toast(`Plan de ${item.nombre} cargado`);
  }

  function deleteFromHistory(id) {
    const updated = getHistory().filter(h => h.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    renderHistory();
    App.refreshDashboard();
    App.pushToCloud("planes", { planes: updated });
  }

  async function enhanceWithGemini() {
    const apiKey = App.getGeminiKey();
    if (!apiKey) {
      App.toast("Configurá tu API key de Gemini en ⚙️ Configuración (es opcional)");
      App.openSettings();
      return;
    }

    const plan = currentPlanData || buildPlanObject();
    const btn = document.getElementById("btnAiEnhance");
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Personalizando...";

    try {
      const prompt = `Sos asistente de nutrición clínica del ${App.getProfile().nombre}.
Redactá un bloque breve, claro y empático de "Adaptación Clínica Personalizada" (máximo 6 viñetas concretas basadas en guías ESPEN/ASPEN y dietoterapia clínica argentina) para el paciente ${plan.nombre} (${plan.edad || "adulto"} años, peso ${plan.peso || "no informado"} kg, objetivo ${plan.kcalObj} kcal y ${plan.protObj} g proteínas).
Plan base: ${plan.perfilNombre}.
Condiciones activas: ${plan.condiciones.map(c => c.label).join(", ") || "ninguna"}.
Anamnesis / notas del nutricionista: ${plan.anamnesis || "sin notas adicionales"}.
Devolvé SOLO texto limpio con viñetas (sin markdown complejo).`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      });

      if (!res.ok) throw new Error("Error al consultar Gemini API");
      const data = await res.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!aiText) throw new Error("Respuesta vacía de IA");

      const preview = document.getElementById("planPreview");
      const existing = preview.querySelector(".ai-custom-section");
      if (existing) existing.remove();

      const block = document.createElement("div");
      block.className = "plan-section ai-custom-section";
      block.innerHTML = `
        <h3>✨ Adaptación Clínica Personalizada (Asistida por IA)</h3>
        <div class="evidence-box" contenteditable="true" style="white-space:pre-line;">${aiText.trim()}</div>
      `;
      const sig = preview.querySelector(".plan-signature");
      preview.insertBefore(block, sig);
      App.toast("Adaptación personalizada agregada al plan");
    } catch (err) {
      App.toast("No se pudo conectar con Gemini: revisá tu API key o conexión");
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }

  return { init, getHistory, loadFromHistory, deleteFromHistory, refresh: renderHistory };
})();
