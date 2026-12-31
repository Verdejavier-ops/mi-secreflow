// Módulo 2: Control de Facturación por Cruce de 2 PDFs (Liquidación Clínica vs Evoluciones Sistema)
// Procesamiento 100% local en el navegador usando PDF.js

window.FacturacionModule = (() => {
  const STORAGE_KEY = "secreflow_facturacion_last_v1";
  const REG_STORAGE_KEY = "secreflow_facturacion_registro_v1";
  let liqRecords = [];
  let evoRecords = [];
  let lastReconciliation = null;
  let activeFilter = "all";
  let regFilter = "all";
  let pendingClinicMeta = {};
  let editingRegId = null;

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function init() {
    if (window.pdfjsLib) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
    const fechaInput = document.getElementById("regFechaInicio");
    if (fechaInput && !fechaInput.value) fechaInput.value = todayISO();
    bindEvents();
    renderRegistro();
    loadLastSummary();
  }

  function bindEvents() {
    // Sub-tabs: Mi Registro de Pacientes vs Cruce de PDFs
    document.querySelectorAll("#factModeTabs .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchFactMode(btn.dataset.factmode));
    });

    document.getElementById("btnAddRegistro").addEventListener("click", () => addRegistro(false));
    document.getElementById("btnCancelEditReg").addEventListener("click", cancelEditRegistro);
    document.getElementById("btnAddAndUseForOrder").addEventListener("click", () => addRegistro(true));
    document.getElementById("btnExportRegExcel").addEventListener("click", exportRegistroExcel);
    document.getElementById("btnExportRegCsv").addEventListener("click", exportRegistroCsv);
    document.getElementById("btnPrintReg").addEventListener("click", printRegistro);
    document.getElementById("fileFotoRegistro").addEventListener("change", handlePhotoUpload);

    document.getElementById("btnParseClinicReg").addEventListener("click", applyClinicPasteToRegistro);
    document.getElementById("regClinicPaste").addEventListener("paste", () => {
      setTimeout(applyClinicPasteToRegistro, 40);
    });
    document.getElementById("btnUseRegForCross").addEventListener("click", () => {
      switchFactMode("cruce");
      loadRegistroAsEvoluciones();
    });
    document.getElementById("btnLoadFromReg").addEventListener("click", loadRegistroAsEvoluciones);

    document.querySelectorAll("#regFilterTabs .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#regFilterTabs .tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        regFilter = btn.dataset.regfilter;
        renderRegistro();
      });
    });
    document.getElementById("regSearch").addEventListener("input", renderRegistro);

    setupFileInput("fileLiq", "dropLiq", "badgeFileLiq", "liq");
    setupFileInput("fileEvo", "dropEvo", "badgeFileEvo", "evo");

    document.getElementById("btnParseLiqManual").addEventListener("click", () => {
      const txt = document.getElementById("textLiqManual").value;
      if (!txt.trim()) return App.toast("Pegá el texto de la liquidación primero");
      liqRecords = parseRecordsFromText(txt, "liquidacion");
      updateFileBadge("badgeFileLiq", "dropLiq", `${liqRecords.length} registros (texto)`);
      App.toast(`Se detectaron ${liqRecords.length} registros en liquidación`);
    });

    document.getElementById("btnParseEvoManual").addEventListener("click", () => {
      const txt = document.getElementById("textEvoManual").value;
      if (!txt.trim()) return App.toast("Pegá el texto de tus evoluciones primero");
      evoRecords = parseRecordsFromText(txt, "evolucion");
      updateFileBadge("badgeFileEvo", "dropEvo", `${evoRecords.length} registros (texto)`);
      App.toast(`Se detectaron ${evoRecords.length} evoluciones`);
    });

    document.getElementById("btnRunReconcile").addEventListener("click", runReconciliation);
    document.getElementById("btnLoadFactDemo").addEventListener("click", loadDemoData);
    document.getElementById("btnExportFactCsv").addEventListener("click", exportCsv);
    document.getElementById("btnPrintFact").addEventListener("click", () => App.printView("view-facturacion"));

    document.querySelectorAll("#factTabs .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#factTabs .tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeFilter = btn.dataset.filter;
        renderTable();
      });
    });

    document.getElementById("factSearch").addEventListener("input", renderTable);
  }

  function setupFileInput(inputId, dropId, badgeId, side) {
    const input = document.getElementById(inputId);
    const drop = document.getElementById(dropId);

    ["dragenter", "dragover"].forEach(ev => {
      drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("dragover"); });
    });
    ["dragleave", "drop"].forEach(ev => {
      drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("dragover"); });
    });

    input.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      await handleFile(file, badgeId, dropId, side);
    });
  }

  async function handleFile(file, badgeId, dropId, side) {
    const badge = document.getElementById(badgeId);
    badge.className = "badge badge-info";
    badge.textContent = "Leyendo...";

    try {
      let text = "";
      if (file.name.toLowerCase().endsWith(".pdf")) {
        text = await extractTextFromPdf(file);
      } else {
        text = await file.text();
      }

      const records = parseRecordsFromText(text, side === "liq" ? "liquidacion" : "evolucion");
      if (side === "liq") {
        liqRecords = records;
      } else {
        evoRecords = records;
      }

      updateFileBadge(badgeId, dropId, `${file.name} (${records.length} reg.)`);
      App.toast(`Leído ${file.name}: ${records.length} registros detectados`);

      if (liqRecords.length && evoRecords.length) {
        runReconciliation();
      }
    } catch (err) {
      badge.className = "badge badge-danger";
      badge.textContent = "Error al leer";
      App.toast("No se pudo leer el archivo. Probá pegar el texto o verificar el PDF.");
      console.error(err);
    }
  }

  function updateFileBadge(badgeId, dropId, label) {
    const badge = document.getElementById(badgeId);
    badge.className = "badge badge-success";
    badge.textContent = label;
    document.getElementById(dropId).classList.add("loaded");
  }

  async function extractTextFromPdf(file) {
    if (!window.pdfjsLib) {
      throw new Error("PDF.js no está disponible offline. Usá el pegado de texto o CSV.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullLines = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();

      // Agrupar ítems por coordenada Y aproximada para reconstruir filas de tabla
      const rows = new Map();
      for (const item of content.items) {
        if (!item.str || !item.str.trim()) continue;
        const y = Math.round(item.transform[5] / 4) * 4;
        if (!rows.has(y)) rows.set(y, []);
        rows.get(y).push({ x: item.transform[4], str: item.str.trim() });
      }

      const sortedYs = [...rows.keys()].sort((a, b) => b - a);
      for (const y of sortedYs) {
        const line = rows.get(y)
          .sort((a, b) => a.x - b.x)
          .map(i => i.str)
          .join("  ");
        fullLines.push(line);
      }
    }
    return fullLines.join("\n");
  }

  // Parser flexible de líneas de liquidación o evolución clínica
  function parseRecordsFromText(rawText, sourceType) {
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 3);
    const ignoreRegex = /^(total|subtotal|página|pagina|fecha\s+paciente|liquidaci[oó]n|profesional|matr[ií]cula|cuit|periodo|per[ií]odo|resumen|instituci[oó]n|obra\s+social\s+paciente)/i;

    const dateRegex = /\b(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/;
    const moneyRegex = /(?:\$\s*)?(\d{1,3}(?:\.\d{3})+(?:,\d{2})?|\d+(?:[.,]\d{2}))(?=\s*$|\s+\S*$)/;
    const dniRegex = /\b(\d{7,8})\b/;

    const results = [];

    for (const line of lines) {
      if (ignoreRegex.test(line)) continue;

      const dateMatch = line.match(dateRegex);
      const fecha = dateMatch ? normalizeDate(dateMatch[1]) : "";

      let importe = 0;
      const moneyMatch = line.match(/\$\s*([\d.,]+)/) || (sourceType === "liquidacion" ? line.match(moneyRegex) : null);
      if (moneyMatch) {
        importe = parseArgentineMoney(moneyMatch[1]);
      }

      const dniMatch = line.match(dniRegex);
      const dni = dniMatch ? dniMatch[1] : "";

      // Limpiar la línea para extraer el nombre del paciente
      let cleaned = line
        .replace(dateRegex, " ")
        .replace(/\$\s*[\d.,]+/g, " ")
        .replace(/\b\d{7,8}\b/g, " ")
        .replace(/\b(osde|pami|apross|swiss medical|galeno|sancor|medife|omint|federada|ioma|particular|consulta|interconsulta|evolucion|evolución|nutricion|nutrición|internacion|internación|practica|práctica|cod\.?\s*\d+)\b/gi, " ")
        .replace(/[|;,\t]+/g, " ")
        .replace(/\b\d+[.,]?\d*\b/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      // Si viene con formato CSV (separado por ; o ,) intentar tomar la columna que parece nombre
      if (cleaned.length < 4 && (line.includes(";") || line.includes("\t"))) {
        const parts = line.split(/[;\t]/).map(p => p.trim());
        const nameCol = parts.find(p => /[a-zA-ZÁÉÍÓÚáéíóúÑñ]{3,}\s+[a-zA-ZÁÉÍÓÚáéíóúÑñ]{2,}/.test(p));
        if (nameCol) cleaned = nameCol;
      }

      // Debe tener al menos 2 palabras alfabéticas o un nombre razonable
      const words = cleaned.split(" ").filter(w => /^[a-zA-ZÁÉÍÓÚáéíóúÑñ.'-]{2,}$/.test(w));
      if (words.length < 2) continue;

      const paciente = words.slice(0, 4).join(" ");
      results.push({
        id: `${sourceType}_${results.length}`,
        paciente,
        normKey: normalizeNameKey(paciente),
        tokens: normalizeNameTokens(paciente),
        fecha,
        dni,
        importe,
        raw: line
      });
    }

    return results;
  }

  function parseArgentineMoney(str) {
    if (!str) return 0;
    let s = str.replace(/\s/g, "");
    if (s.includes(",") && s.includes(".")) {
      s = s.replace(/\./g, "").replace(",", ".");
    } else if (s.includes(",")) {
      s = s.replace(",", ".");
    } else if (/^\d{1,3}\.\d{3}$/.test(s)) {
      s = s.replace(".", "");
    }
    const n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }

  function normalizeDate(d) {
    const parts = d.split(/[\/\-]/);
    if (parts.length !== 3) return d;
    const dd = parts[0].padStart(2, "0");
    const mm = parts[1].padStart(2, "0");
    const yy = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
    return `${dd}/${mm}/${yy}`;
  }

  function stripAccents(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function normalizeNameTokens(name) {
    return stripAccents(name)
      .replace(/[^a-z\s]/g, " ")
      .split(/\s+/)
      .filter(t => t.length >= 2)
      .sort();
  }

  function normalizeNameKey(name) {
    return normalizeNameTokens(name).join(" ");
  }

  function isMatch(evo, liq, requireDate, fuzzy) {
    if (requireDate && evo.fecha && liq.fecha && evo.fecha !== liq.fecha) {
      return false;
    }
    if (evo.dni && liq.dni && evo.dni === liq.dni) {
      return true;
    }
    if (evo.normKey === liq.normKey) {
      return true;
    }
    if (!fuzzy) return false;

    // Coincidencia por tokens compartidos (tolera segundo nombre o inversión Apellido/Nombre)
    const setA = new Set(evo.tokens);
    const setB = new Set(liq.tokens);
    let common = 0;
    for (const t of setA) {
      if (setB.has(t)) common++;
    }
    const minLen = Math.min(setA.size, setB.size);
    if (minLen >= 2 && common >= 2) return true;
    if (minLen >= 2 && common / minLen >= 0.66) return true;
    return false;
  }

  function runReconciliation() {
    if (!liqRecords.length || !evoRecords.length) {
      App.toast("Cargá ambos archivos (Liquidación y Evoluciones) para corroborar");
      return;
    }

    const requireDate = document.getElementById("chkMatchByDate").checked;
    const fuzzy = document.getElementById("chkFuzzyMatch").checked;

    const usedLiq = new Set();
    const rows = [];

    for (const evo of evoRecords) {
      let matchedIdx = -1;
      for (let i = 0; i < liqRecords.length; i++) {
        if (usedLiq.has(i)) continue;
        if (isMatch(evo, liqRecords[i], requireDate, fuzzy)) {
          matchedIdx = i;
          break;
        }
      }

      if (matchedIdx !== -1) {
        usedLiq.add(matchedIdx);
        const liq = liqRecords[matchedIdx];
        rows.push({
          status: "matched",
          paciente: evo.paciente,
          evoInfo: `${evo.fecha || "Sin fecha"} · ${evo.raw}`,
          liqInfo: `${liq.fecha || "Sin fecha"} · ${liq.paciente}`,
          importe: liq.importe
        });
      } else {
        rows.push({
          status: "missing_liq",
          paciente: evo.paciente,
          evoInfo: `${evo.fecha || "Sin fecha"} · ${evo.raw}`,
          liqInfo: "No figura en la liquidación",
          importe: 0
        });
      }
    }

    for (let i = 0; i < liqRecords.length; i++) {
      if (usedLiq.has(i)) continue;
      const liq = liqRecords[i];
      rows.push({
        status: "missing_evo",
        paciente: liq.paciente,
        evoInfo: "No encontrado en tus evoluciones",
        liqInfo: `${liq.fecha || "Sin fecha"} · ${liq.raw}`,
        importe: liq.importe
      });
    }

    const matched = rows.filter(r => r.status === "matched").length;
    const missingLiq = rows.filter(r => r.status === "missing_liq").length;
    const missingEvo = rows.filter(r => r.status === "missing_evo").length;
    const totalAmount = rows.reduce((sum, r) => sum + (r.importe || 0), 0);

    lastReconciliation = {
      date: new Date().toLocaleDateString("es-AR"),
      matched,
      missingLiq,
      missingEvo,
      totalAmount,
      rows
    };

    const summary = {
      date: lastReconciliation.date,
      matched,
      missingLiq,
      missingEvo,
      totalAmount
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(summary));
    App.pushToCloud("facturacion", { facturacion: summary });

    document.getElementById("factResultsContainer").style.display = "block";
    document.getElementById("resMatched").textContent = matched;
    document.getElementById("resMissingLiq").textContent = missingLiq;
    document.getElementById("resMissingEvo").textContent = missingEvo;
    document.getElementById("resTotalAmount").textContent = formatMoney(totalAmount);
    document.getElementById("resDiffCounts").textContent = `${evoRecords.length} evol. vs ${liqRecords.length} liq.`;

    document.getElementById("btnExportFactCsv").disabled = false;
    document.getElementById("btnPrintFact").disabled = false;

    renderTable();
    App.refreshDashboard();
    App.toast(`Cruce listo: ${matched} conciliados, ${missingLiq} sin liquidar`);
  }

  function renderTable() {
    if (!lastReconciliation) return;
    const q = stripAccents(document.getElementById("factSearch").value.trim());
    const tbody = document.getElementById("factTableBody");

    const filtered = lastReconciliation.rows.filter(r => {
      if (activeFilter !== "all" && r.status !== activeFilter) return false;
      if (q && !stripAccents(r.paciente + " " + r.evoInfo + " " + r.liqInfo).includes(q)) return false;
      return true;
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-light);padding:24px;">No hay registros para este filtro.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(r => {
      const badge = r.status === "matched"
        ? `<span class="badge badge-success">✅ Conciliado</span>`
        : r.status === "missing_liq"
          ? `<span class="badge badge-danger">⚠️ Falta liquidar</span>`
          : `<span class="badge badge-warning">🔍 Sin evolución</span>`;

      return `
        <tr>
          <td>${badge}</td>
          <td><strong>${r.paciente}</strong></td>
          <td style="font-size:12.5px; color:var(--text-muted);">${r.evoInfo}</td>
          <td style="font-size:12.5px; color:var(--text-muted);">${r.liqInfo}</td>
          <td><strong>${r.importe ? formatMoney(r.importe) : "—"}</strong></td>
        </tr>
      `;
    }).join("");
  }

  function loadDemoData() {
    const demoLiq = `02/12/2026  SANTOMERO, MIGUEL ANGEL  OSDE  Interconsulta Nutricion  $ 18.500,00
03/12/2026  CAPPELLETTI, MIRTA  PAMI  Evolucion Internacion  $ 14.200,00
05/12/2026  PEREZ, HECTOR  APROSS  Interconsulta Nutricion  $ 16.000,00
08/12/2026  SUAREZ, ALICIA  SWISS MEDICAL  Seguimiento Nutricional  $ 19.000,00
10/12/2026  GOMEZ, ROBERTO  OSDE  Evolucion Internacion  $ 18.500,00`;

    const demoEvo = `02/12/2026  Miguel Angel Santomero  Valoracion nutricional inicial VGS C
03/12/2026  Mirta Cappelletti  Control plan semisolido 1600 kcal
05/12/2026  Hector Perez  Interconsulta nutricion sala comun
06/12/2026  Albuixech, Maria Laura  Evolucion nutricion enteral UTI
08/12/2026  Alicia Suarez  Adaptacion dieta liquida hiperproteica
09/12/2026  Fernandez, Carlos  Interconsulta soporte nutricional`;

    document.getElementById("textLiqManual").value = demoLiq;
    document.getElementById("textEvoManual").value = demoEvo;
    liqRecords = parseRecordsFromText(demoLiq, "liquidacion");
    evoRecords = parseRecordsFromText(demoEvo, "evolucion");
    updateFileBadge("badgeFileLiq", "dropLiq", `Ejemplo Liquidación (${liqRecords.length} reg.)`);
    updateFileBadge("badgeFileEvo", "dropEvo", `Ejemplo Evoluciones (${evoRecords.length} reg.)`);
    runReconciliation();
  }

  function exportCsv() {
    if (!lastReconciliation) return;
    const headers = ["Estado", "Paciente", "Evolucion", "Liquidacion", "Importe"];
    const lines = [headers.join(";")].concat(
      lastReconciliation.rows.map(r => [
        r.status === "matched" ? "Conciliado" : r.status === "missing_liq" ? "Falta liquidar" : "Sin evolucion",
        `"${r.paciente}"`,
        `"${r.evoInfo.replace(/"/g, "'")}"`,
        `"${r.liqInfo.replace(/"/g, "'")}"`,
        r.importe
      ].join(";"))
    );
    App.downloadFile(lines.join("\n"), `Conciliacion_Facturacion_${lastReconciliation.date.replace(/\//g, "-")}.csv`, "text/csv;charset=utf-8;");
  }

  function formatMoney(n) {
    return "$" + Math.round(n).toLocaleString("es-AR");
  }

  function getLastSummary() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch {
      return null;
    }
  }

  function loadLastSummary() {
    // Solo para tener disponible en dashboard
  }

  function switchFactMode(mode) {
    document.querySelectorAll("#factModeTabs .tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.factmode === mode);
    });
    document.getElementById("factSubRegistro").style.display = mode === "registro" ? "block" : "none";
    document.getElementById("factSubPresupuestos").style.display = mode === "presupuestos" ? "block" : "none";
    document.getElementById("factSubCruce").style.display = mode === "cruce" ? "block" : "none";
  }

  function getRegistros() {
    try {
      return JSON.parse(localStorage.getItem(REG_STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveRegistros(items) {
    localStorage.setItem(REG_STORAGE_KEY, JSON.stringify(items));
    renderRegistro();
    if (window.App && App.pushToCloud) {
      App.pushToCloud("registro", { registro: items });
    }
  }

  function applyClinicPasteToRegistro() {
    const box = document.getElementById("regClinicPaste");
    const parsed = App.parseClinicSystemText(box.value);
    if (!parsed || (!parsed.paciente && !parsed.dni && !parsed.obraSocial)) {
      App.toast("No se detectaron datos del sistema en el texto pegado");
      return;
    }
    if (parsed.paciente) document.getElementById("regPaciente").value = parsed.paciente;
    if (parsed.obraSocial) document.getElementById("regObraSocial").value = parsed.obraSocial;
    pendingClinicMeta = {
      dni: parsed.dni || "",
      fechaNac: parsed.fechaNac || "",
      edad: parsed.edad || "",
      sexo: parsed.sexo || "",
      afiliado: parsed.afiliado || "",
      plan: parsed.plan || ""
    };
    const extra = [parsed.dni ? `DNI ${parsed.dni}` : "", parsed.obraSocial, parsed.afiliado ? `Afil. ${parsed.afiliado}` : ""].filter(Boolean).join(" · ");
    App.toast(`✅ Datos cargados: ${parsed.paciente || "Paciente"}${extra ? ` (${extra})` : ""}`);
  }

  function editRegistro(id) {
    const item = getRegistros().find(r => r.id === id);
    if (!item) return;

    editingRegId = id;
    document.getElementById("regFechaInicio").value = item.fechaInicio || todayISO();
    document.getElementById("regPaciente").value = item.paciente || "";
    document.getElementById("regObraSocial").value = item.obraSocial && item.obraSocial !== "Sin consignar" ? item.obraSocial : "";
    document.getElementById("regTipo").value = item.tipo || "Nutrición Enteral";
    document.getElementById("regCama").value = item.cama && item.cama !== "—" ? item.cama : "";
    document.getElementById("regFechaFin").value = item.fechaFin || "";
    if (document.getElementById("regDiagnostico")) {
      document.getElementById("regDiagnostico").value = item.diagnostico && item.diagnostico !== "—" ? item.diagnostico : "";
    }

    pendingClinicMeta = {
      dni: item.dni || "",
      fechaNac: item.fechaNac || "",
      edad: item.edad || "",
      sexo: item.sexo || "",
      afiliado: item.afiliado || "",
      plan: item.plan || ""
    };

    document.getElementById("btnAddRegistro").textContent = "💾 Guardar Cambios";
    document.getElementById("btnCancelEditReg").style.display = "inline-flex";
    window.scrollTo({ top: 0, behavior: "smooth" });
    App.toast(`✏️ Editando a ${item.paciente}`);
  }

  function cancelEditRegistro() {
    editingRegId = null;
    pendingClinicMeta = {};
    if (document.getElementById("regClinicPaste")) document.getElementById("regClinicPaste").value = "";
    document.getElementById("regPaciente").value = "";
    document.getElementById("regObraSocial").value = "";
    if (document.getElementById("regDiagnostico")) document.getElementById("regDiagnostico").value = "";
    document.getElementById("regCama").value = "";
    document.getElementById("regFechaFin").value = "";
    document.getElementById("regFechaInicio").value = todayISO();
    document.getElementById("btnAddRegistro").textContent = "➕ Guardar en mi Registro";
    document.getElementById("btnCancelEditReg").style.display = "none";
  }

  function addRegistro(goToOrder = false) {
    const fechaInicio = document.getElementById("regFechaInicio").value || todayISO();
    const paciente = document.getElementById("regPaciente").value.trim();
    const diagnostico = document.getElementById("regDiagnostico")?.value.trim() || "—";
    const obraSocial = document.getElementById("regObraSocial").value.trim() || "Sin consignar";
    const tipo = document.getElementById("regTipo").value;
    const cama = document.getElementById("regCama").value.trim() || "—";
    const fechaFin = document.getElementById("regFechaFin").value || "";

    if (!paciente) {
      App.toast("Ingresá el nombre y apellido del paciente");
      return;
    }

    const items = getRegistros();
    let savedItem;

    if (editingRegId) {
      const idx = items.findIndex(r => r.id === editingRegId);
      savedItem = {
        ...(idx !== -1 ? items[idx] : {}),
        id: editingRegId,
        fechaInicio,
        paciente,
        diagnostico,
        obraSocial,
        tipo,
        cama,
        fechaFin,
        ...pendingClinicMeta
      };
      if (idx !== -1) items[idx] = savedItem;
      else items.unshift(savedItem);
    } else {
      savedItem = {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        fechaInicio,
        paciente,
        diagnostico,
        obraSocial,
        tipo,
        cama,
        fechaFin,
        ...pendingClinicMeta
      };
      items.unshift(savedItem);
    }

    const wasEditing = Boolean(editingRegId);
    saveRegistros(items);
    cancelEditRegistro();

    if (goToOrder && window.PresupuestosModule) {
      PresupuestosModule.loadPatientFromRegistro(savedItem);
    } else {
      App.toast(wasEditing ? `💾 Cambios guardados para ${paciente}` : `${paciente} registrado en Pacientes con Soporte`);
    }
  }

  function setFechaFinHoy(id) {
    const items = getRegistros();
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.fechaFin = todayISO();
    saveRegistros(items);
    App.toast(`Fecha de fin registrada hoy para ${item.paciente}`);
  }

  function updateFechaFin(id, newDate) {
    const items = getRegistros();
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.fechaFin = newDate;
    saveRegistros(items);
  }

  function deleteRegistro(id) {
    const items = getRegistros().filter(i => i.id !== id);
    saveRegistros(items);
    App.toast("Registro eliminado");
  }

  function safeIso(val) {
    if (!val) return "";
    if (window.App && App.toIsoDate) return App.toIsoDate(val);
    return String(val);
  }

  function calcDaysBetween(startIso, endIso) {
    const sIso = safeIso(startIso);
    const eIso = safeIso(endIso) || todayISO();
    if (!sIso) return 1;
    const s = new Date(sIso + "T00:00:00");
    const e = new Date(eIso + "T00:00:00");
    if (isNaN(s.getTime()) || isNaN(e.getTime())) return 1;
    const diff = Math.floor((e - s) / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, diff);
  }

  function formatIsoAR(iso) {
    const clean = safeIso(iso);
    if (!clean) return "—";
    const [y, m, d] = clean.split("-");
    if (!y || !m || !d) return clean;
    return `${d}/${m}/${y}`;
  }

  function renderRegistro() {
    const all = getRegistros();
    document.getElementById("regCountBadge").textContent = all.length;

    const activos = all.filter(r => !r.fechaFin).length;
    const neCount = all.filter(r => r.tipo.includes("Enteral") || r.tipo.includes("NE")).length;
    const npCount = all.filter(r => r.tipo.includes("Parenteral") || r.tipo.includes("NP")).length;
    const totalDias = all.reduce((sum, r) => sum + calcDaysBetween(r.fechaInicio, r.fechaFin), 0);

    document.getElementById("regKpiTotal").textContent = all.length;
    document.getElementById("regKpiActivos").textContent = activos;
    document.getElementById("regKpiNeNp").textContent = `${neCount} / ${npCount}`;
    document.getElementById("regKpiDias").textContent = totalDias;

    const q = stripAccents(document.getElementById("regSearch").value.trim());
    const filtered = all.filter(r => {
      if (regFilter === "activos" && r.fechaFin) return false;
      if (regFilter === "finalizados" && !r.fechaFin) return false;
      if (q && !stripAccents(`${r.paciente} ${r.diagnostico || ""} ${r.obraSocial} ${r.cama} ${r.tipo}`).includes(q)) return false;
      return true;
    });

    const tbody = document.getElementById("regTableBody");
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="9"><div class="empty-state"><div class="empty-emoji">📋</div>Todavía no registraste pacientes. Cargá el primero arriba con fecha de hoy, diagnóstico, obra social, NE/NP y cama.</div></td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(r => {
      const dias = calcDaysBetween(r.fechaInicio, r.fechaFin);
      const tipoBadge = r.tipo.includes("Parenteral")
        ? "badge-warning"
        : r.tipo.includes("Enteral")
          ? "badge-info"
          : "badge-neutral";

      return `
        <tr>
          <td><strong>${formatIsoAR(r.fechaInicio)}</strong></td>
          <td>
            <button type="button" onclick="FacturacionModule.editRegistro('${r.id}')" title="Clic para editar los datos del paciente" style="background:none; border:none; padding:0; text-align:left; font:inherit; font-weight:700; color:var(--primary); cursor:pointer; text-decoration:underline; text-underline-offset:2px;">
              ${r.paciente}
            </button>
          </td>
          <td style="font-size:12.5px; color:var(--text-muted);">${r.diagnostico || "—"}</td>
          <td>${r.obraSocial}</td>
          <td><span class="badge ${tipoBadge}">${r.tipo}</span></td>
          <td><strong>${r.cama}</strong></td>
          <td>
            ${r.fechaFin
              ? `<span class="badge badge-success">${formatIsoAR(r.fechaFin)}</span>`
              : `<span class="badge badge-warning">Activo</span>`}
          </td>
          <td><strong>${dias} d</strong></td>
          <td class="no-print" style="white-space:nowrap;">
            <button class="btn btn-soft btn-sm" onclick="FacturacionModule.openBudgetFor('${r.id}')" title="Transcribir datos de este paciente en Pedidos y Presupuestos">💰 Usar para Pedidos</button>
            ${!r.fechaFin
              ? `<button class="btn btn-secondary btn-sm" onclick="FacturacionModule.setFechaFinHoy('${r.id}')" title="Marcar fecha de fin hoy">✓ Fin hoy</button>`
              : `<button class="btn btn-secondary btn-sm" onclick="FacturacionModule.updateFechaFin('${r.id}', '')" title="Reabrir como activo">↺</button>`}
            <button class="btn btn-danger btn-sm" onclick="FacturacionModule.deleteRegistro('${r.id}')">🗑️</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function loadRegistroAsEvoluciones() {
    const items = getRegistros();
    if (!items.length) {
      App.toast("Tu registro de pacientes está vacío. Cargá al menos un paciente primero.");
      return;
    }
    evoRecords = items.map((r, idx) => ({
      id: `reg_${idx}`,
      paciente: r.paciente,
      normKey: normalizeNameKey(r.paciente),
      tokens: normalizeNameTokens(r.paciente),
      fecha: formatIsoAR(r.fechaInicio),
      dni: "",
      importe: 0,
      raw: `${r.obraSocial} · ${r.tipo} · Cama ${r.cama} (${calcDaysBetween(r.fechaInicio, r.fechaFin)} días)`
    }));
    updateFileBadge("badgeFileEvo", "dropEvo", `Mi Registro (${evoRecords.length} pac.)`);
    App.toast(`Se cargaron ${evoRecords.length} pacientes desde tu Registro`);
    if (liqRecords.length) runReconciliation();
  }

  function exportRegistroExcel() {
    const items = getRegistros();
    if (!items.length) return App.toast("No hay pacientes en tu registro para exportar");

    const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const rowsHtml = items.map(r => `
      <tr>
        <td>${esc(formatIsoAR(r.fechaInicio))}</td>
        <td>${esc(r.paciente)}</td>
        <td>${esc(r.dni || "")}</td>
        <td>${esc(r.diagnostico || "")}</td>
        <td>${esc(r.obraSocial)}</td>
        <td>${esc(r.plan || "")}</td>
        <td>${esc(r.afiliado || "")}</td>
        <td>${esc(r.tipo)}</td>
        <td>${esc(r.cama)}</td>
        <td>${esc(r.fechaFin ? formatIsoAR(r.fechaFin) : "Activo")}</td>
        <td>${calcDaysBetween(r.fechaInicio, r.fechaFin)}</td>
      </tr>
    `).join("");

    const excelHtml = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head><meta charset="UTF-8" /></head>
      <body>
        <table border="1">
          <thead>
            <tr style="background:#0f766e; color:#ffffff; font-weight:bold;">
              <th>Fecha Inicio</th>
              <th>Paciente</th>
              <th>DNI</th>
              <th>Diagnóstico</th>
              <th>Obra Social</th>
              <th>Plan</th>
              <th>N° Afiliado</th>
              <th>Tipo de Soporte</th>
              <th>Cama</th>
              <th>Fecha Fin</th>
              <th>Días</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </body>
      </html>
    `;

    App.downloadFile(excelHtml, `Registro_Pacientes_Soporte_${todayISO()}.xls`, "application/vnd.ms-excel;charset=utf-8;");
    App.toast("📊 Archivo Excel descargado");
  }

  function printRegistro() {
    const prof = App.getProfile();
    const meta = document.getElementById("regPrintMeta");
    if (meta) {
      meta.textContent = `${prof.nombre} · ${prof.matricula} · Emitido el ${new Date().toLocaleDateString("es-AR")} · Total: ${getRegistros().length} paciente(s)`;
    }
    App.printView("view-facturacion");
  }

  function exportRegistroCsv() {
    const items = getRegistros();
    if (!items.length) return App.toast("No hay pacientes en tu registro para exportar");
    const headers = ["Fecha Inicio", "Paciente", "Diagnostico", "Obra Social", "Soporte", "Cama", "Fecha Fin", "Dias"];
    const rows = [headers.join(";")].concat(
      items.map(r => [
        formatIsoAR(r.fechaInicio),
        `"${r.paciente}"`,
        `"${(r.diagnostico || "").replace(/"/g, "'")}"`,
        `"${r.obraSocial}"`,
        `"${r.tipo}"`,
        `"${r.cama}"`,
        r.fechaFin ? formatIsoAR(r.fechaFin) : "Activo",
        calcDaysBetween(r.fechaInicio, r.fechaFin)
      ].join(";"))
    );
    App.downloadFile(rows.join("\n"), `Registro_Pacientes_Soporte_${todayISO()}.csv`, "text/csv;charset=utf-8;");
  }

  // ===== Escaneo y Transcripción de Fotos (Cámara Celu/iPad o Imagen en Mac) =====
  let pendingPhotoPatients = [];

  async function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    e.target.value = "";

    const box = document.getElementById("fotoScanBox");
    const thumb = document.getElementById("fotoScanThumb");
    const status = document.getElementById("fotoScanStatus");
    const sub = document.getElementById("fotoScanSub");
    const resultsDiv = document.getElementById("fotoScanResults");

    const dataUrl = await readFileAsDataUrl(file);
    thumb.src = dataUrl;
    box.style.display = "block";
    resultsDiv.innerHTML = "";

    const geminiKey = App.getGeminiKey();
    try {
      let extracted = [];
      if (geminiKey) {
        status.textContent = "✨ Leyendo foto con IA (Gemini Vision)...";
        sub.textContent = "Reconociendo letra manuscrita o impresa: paciente, obra social, NE/NP, cama y fechas";
        extracted = await extractPatientsWithGemini(dataUrl, file.type || "image/jpeg", geminiKey);
      } else {
        status.textContent = "📷 Leyendo texto de la foto (OCR local)...";
        sub.textContent = "Tip: con tu API key gratuita de Gemini en ⚙️ Configuración también lee letra manuscrita con alta precisión.";
        const ocrText = await extractTextWithTesseract(dataUrl, (p) => {
          status.textContent = `📷 Leyendo foto (OCR ${Math.round(p * 100)}%)...`;
        });
        extracted = parsePatientsFromPhotoText(ocrText);
      }

      pendingPhotoPatients = extracted;
      if (!extracted.length) {
        status.textContent = "⚠️ No se detectaron pacientes claros en la foto";
        sub.textContent = geminiKey
          ? "Probá sacar la foto con más luz o más cerca del texto."
          : "Para letra manuscrita o fotos complejas, cargá tu API key gratuita de Gemini en ⚙️ Configuración.";
        return;
      }

      status.textContent = `✅ Se detectaron ${extracted.length} paciente(s) en la foto`;
      sub.textContent = "Revisá los datos y tocá Confirmar para sumarlos a tu Registro.";
      renderPhotoPreview(extracted);
    } catch (err) {
      status.textContent = "❌ Error al leer la foto";
      sub.textContent = err.message || "Verificá la imagen o tu conexión.";
    }
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function extractPatientsWithGemini(dataUrl, mimeType, apiKey) {
    const base64 = dataUrl.split(",")[1];
    const prompt = `Analizá esta imagen de un registro hospitalario/clínico de nutrición (puede ser manuscrito, impreso o foto de pantalla).
Extraé TODOS los pacientes que aparezcan y devolvé SOLO un JSON válido (sin markdown ni texto extra) con este formato exacto:
[
  {
    "fechaInicio": "YYYY-MM-DD (si no figura usar ${todayISO()})",
    "paciente": "Apellido, Nombre",
    "diagnostico": "Diagnóstico clínico o — si no figura",
    "obraSocial": "Nombre de obra social o Sin consignar",
    "tipo": "Nutrición Enteral" | "Nutrición Parenteral" | "Mixta (NE + NP)" | "Interconsulta / Oral",
    "cama": "Número o sector de cama/habitación o —",
    "fechaFin": "YYYY-MM-DD o vacío si no figura"
  }
]`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: base64 } }
          ]
        }]
      })
    });

    if (!res.ok) throw new Error("No se pudo conectar con Gemini Vision");
    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
    const cleanJson = rawText.replace(/```json|```/gi, "").trim();
    const arr = JSON.parse(cleanJson);
    return Array.isArray(arr) ? arr : [];
  }

  async function extractTextWithTesseract(dataUrl, onProgress) {
    if (!window.Tesseract) {
      throw new Error("El motor OCR no se cargó todavía. Revisá tu conexión o intentá en unos segundos.");
    }
    const result = await Tesseract.recognize(dataUrl, "spa", {
      logger: (m) => {
        if (m.status === "recognizing text" && onProgress) onProgress(m.progress || 0);
      }
    });
    return result?.data?.text || "";
  }

  function parsePatientsFromPhotoText(rawText) {
    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 4);
    const osRegex = /\b(OSDE|PAMI|APROSS|SWISS\s*MEDICAL|GALENO|SANCOR(?:\s*SALUD)?|MEDIF[EÉ]|OMINT|FEDERADA|IOMA|JER[AÁ]RQUICOS|PARTICULAR)\b/i;
    const camaRegex = /\b(?:cama|hab\.?|habitaci[oó]n|uti|uca|sala)\s*[:#\-]?\s*([a-zA-Z0-9\-]+)\b/i;
    const dateRegex = /\b(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/g;

    const out = [];
    for (const line of lines) {
      const dates = [...line.matchAll(dateRegex)].map(m => {
        const p = m[1].split(/[\/\-]/);
        const yyyy = p[2].length === 2 ? `20${p[2]}` : p[2];
        return `${yyyy}-${p[1].padStart(2, "0")}-${p[0].padStart(2, "0")}`;
      });

      const osMatch = line.match(osRegex);
      const camaMatch = line.match(camaRegex);

      let tipo = "Nutrición Enteral";
      const low = stripAccents(line);
      if (low.includes("parenteral") && low.includes("enteral")) tipo = "Mixta (NE + NP)";
      else if (low.includes("parenteral") || /\bnp\b/.test(low)) tipo = "Nutrición Parenteral";
      else if (low.includes("enteral") || /\bne\b/.test(low)) tipo = "Nutrición Enteral";
      else if (low.includes("interconsulta") || low.includes("oral")) tipo = "Interconsulta / Oral";

      let nameCandidate = line
        .replace(dateRegex, " ")
        .replace(osRegex, " ")
        .replace(camaRegex, " ")
        .replace(/\b(nutrici[oó]n|enteral|parenteral|mixta|ne|np|interconsulta|oral|fin|inicio|alta)\b/gi, " ")
        .replace(/[|;:\-_,]+/g, " ")
        .replace(/\b\d+\b/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      const words = nameCandidate.split(" ").filter(w => /^[a-zA-ZÁÉÍÓÚáéíóúÑñ]{2,}$/.test(w));
      if (words.length < 2) continue;

      out.push({
        fechaInicio: dates[0] || todayISO(),
        paciente: words.slice(0, 4).join(" "),
        diagnostico: "—",
        obraSocial: osMatch ? osMatch[1].toUpperCase() : "Sin consignar",
        tipo,
        cama: camaMatch ? camaMatch[0].toUpperCase() : "—",
        fechaFin: dates[1] || ""
      });
    }
    return out;
  }

  function renderPhotoPreview(list) {
    const div = document.getElementById("fotoScanResults");
    div.innerHTML = `
      <div class="table-wrap" style="background:#fff; border-radius:8px; border:1px solid var(--border); margin-bottom:10px;">
        <table class="data-table" style="font-size:12.5px;">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Paciente</th>
              <th>Diagnóstico</th>
              <th>Obra Social</th>
              <th>Soporte</th>
              <th>Cama</th>
              <th>Fecha Fin</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((p, idx) => `
              <tr>
                <td contenteditable="true" data-pidx="${idx}" data-field="fechaInicio">${p.fechaInicio || todayISO()}</td>
                <td contenteditable="true" data-pidx="${idx}" data-field="paciente"><strong>${p.paciente}</strong></td>
                <td contenteditable="true" data-pidx="${idx}" data-field="diagnostico">${p.diagnostico || "—"}</td>
                <td contenteditable="true" data-pidx="${idx}" data-field="obraSocial">${p.obraSocial}</td>
                <td contenteditable="true" data-pidx="${idx}" data-field="tipo">${p.tipo}</td>
                <td contenteditable="true" data-pidx="${idx}" data-field="cama">${p.cama}</td>
                <td contenteditable="true" data-pidx="${idx}" data-field="fechaFin">${p.fechaFin || ""}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" onclick="FacturacionModule.confirmPhotoPatients()">✅ Confirmar y Sumar al Registro</button>
        <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('fotoScanBox').style.display='none'">Cancelar</button>
      </div>
    `;
  }

  function confirmPhotoPatients() {
    if (!pendingPhotoPatients.length) return;
    // Leer posibles ediciones manuales en la tabla previa
    document.querySelectorAll("#fotoScanResults [data-pidx]").forEach(cell => {
      const idx = parseInt(cell.dataset.pidx, 10);
      const field = cell.dataset.field;
      if (pendingPhotoPatients[idx]) {
        pendingPhotoPatients[idx][field] = cell.innerText.trim();
      }
    });

    const items = getRegistros();
    let count = 0;
    for (const p of pendingPhotoPatients) {
      if (!p.paciente) continue;
      items.unshift({
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        fechaInicio: p.fechaInicio || todayISO(),
        paciente: p.paciente,
        diagnostico: p.diagnostico || "—",
        obraSocial: p.obraSocial || "Sin consignar",
        tipo: p.tipo || "Nutrición Enteral",
        cama: p.cama || "—",
        fechaFin: p.fechaFin || ""
      });
      count++;
    }
    saveRegistros(items);
    pendingPhotoPatients = [];
    document.getElementById("fotoScanBox").style.display = "none";
    App.toast(`✅ ${count} paciente(s) transcripto(s) desde la foto`);
  }

  function openBudgetFor(id) {
    const item = getRegistros().find(r => r.id === id);
    if (item && window.PresupuestosModule) {
      PresupuestosModule.loadPatientFromRegistro(item);
    }
  }

  return { init, getLastSummary, switchFactMode, setFechaFinHoy, updateFechaFin, deleteRegistro, editRegistro, openBudgetFor, confirmPhotoPatients, refresh: renderRegistro };
})();
