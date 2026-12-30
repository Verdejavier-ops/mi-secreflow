// Módulo 3: Control de Stock Activo de Fórmulas Enterales (FEFO + Transcripción Inteligente / Voz)

window.StockModule = (() => {
  const STORAGE_KEY = "secreflow_stock_enteral_v1";
  let recognition = null;
  let isRecording = false;

  const MESES = {
    enero: 1, ene: 1,
    febrero: 2, feb: 2,
    marzo: 3, mar: 3,
    abril: 4, abr: 4,
    mayo: 5, may: 5,
    junio: 6, jun: 6,
    julio: 7, jul: 7,
    agosto: 8, ago: 8,
    septiembre: 9, setiembre: 9, sep: 9, set: 9,
    octubre: 10, oct: 10,
    noviembre: 11, nov: 11,
    diciembre: 12, dic: 12
  };

  function init() {
    populateCatalogDatalist();
    bindEvents();
    render();
  }

  function populateCatalogDatalist() {
    const dl = document.getElementById("formulasCatalogList");
    dl.innerHTML = window.SECREFLOW_FORMULAS.map(f => `<option value="${f.nombre}"></option>`).join("");

    const catSel = document.getElementById("stCategoria");
    const filterSel = document.getElementById("stFilterCat");
    const cats = window.SECREFLOW_CATEGORIAS_ENTERALES;

    catSel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join("");
    filterSel.innerHTML = `<option value="all">Todas las categorías</option>` + cats.map(c => `<option value="${c}">${c}</option>`).join("");
  }

  function bindEvents() {
    // Autocompletar categoría y presentación cuando elige una fórmula del catálogo
    document.getElementById("stNombre").addEventListener("change", (e) => {
      const match = matchCatalogFormula(e.target.value);
      if (match) {
        selectOrAddCategory(document.getElementById("stCategoria"), match.categoria);
        if (!document.getElementById("stPresentacion").value) {
          document.getElementById("stPresentacion").value = match.presentacion;
        }
      }
    });

    document.getElementById("btnAddStockManual").addEventListener("click", addManualItem);
    document.getElementById("btnTranscribeStock").addEventListener("click", transcribeQuickInput);
    document.getElementById("btnFillStockExample").addEventListener("click", () => {
      document.getElementById("stockQuickInput").value =
`12 Fresubin Energy venc 05/2027 lote FE22
8 Osmolite HN vence 15/02/2027
6 Fortisip Max vainilla 08/2027
5 Glucerna RTH marzo 2027
4 Peptamen HN vence 20/01/2027`;
    });

    document.getElementById("btnVoiceStock").addEventListener("click", toggleVoiceDictation);
    document.getElementById("stFilterCat").addEventListener("change", render);
    document.getElementById("stSearch").addEventListener("input", render);
    document.getElementById("btnCopyStockWa").addEventListener("click", copyWhatsAppSummary);
    document.getElementById("btnExportStockCsv").addEventListener("click", exportCsv);
    document.getElementById("btnPrintStock").addEventListener("click", () => App.printView("view-stock"));
  }

  function selectOrAddCategory(selectEl, value) {
    let found = false;
    for (const opt of selectEl.options) {
      if (opt.value === value) {
        selectEl.value = value;
        found = true;
        break;
      }
    }
    if (!found && value) {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = value;
      selectEl.appendChild(opt);
      selectEl.value = value;
    }
  }

  function getStock() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveStock(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    render();
    App.refreshDashboard();
    App.pushToCloud("stock", { stock: items });
  }

  function matchCatalogFormula(text) {
    const norm = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    let best = null;
    let bestLen = 0;

    for (const f of window.SECREFLOW_FORMULAS) {
      for (const alias of f.alias) {
        if (norm.includes(alias) && alias.length > bestLen) {
          best = f;
          bestLen = alias.length;
        }
      }
    }
    return best;
  }

  // Parser flexible de fechas de vencimiento -> YYYY-MM-DD
  function parseExpiryDate(text) {
    const norm = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    // 1) YYYY-MM-DD
    let m = norm.match(/\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/);
    if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;

    // 2) DD/MM/YYYY o DD-MM-YYYY o DD/MM/YY
    m = norm.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})\b/);
    if (m) {
      const dd = m[1].padStart(2, "0");
      const mm = m[2].padStart(2, "0");
      const yyyy = m[3].length === 2 ? `20${m[3]}` : m[3];
      return `${yyyy}-${mm}-${dd}`;
    }

    // 3) MM/YYYY o MM-YYYY (toma último día del mes)
    m = norm.match(/\b(\d{1,2})[\/\-](20\d{2})\b/);
    if (m) {
      const mm = parseInt(m[1], 10);
      const yyyy = parseInt(m[2], 10);
      if (mm >= 1 && mm <= 12) {
        const lastDay = new Date(yyyy, mm, 0).getDate();
        return `${yyyy}-${String(mm).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
      }
    }

    // 4) "marzo 2027" o "mar 27"
    const mesKeys = Object.keys(MESES).join("|");
    const mesRegex = new RegExp(`\\b(${mesKeys})(?:\\s+de)?\\s+(20\\d{2}|\\d{2})\\b`, "i");
    m = norm.match(mesRegex);
    if (m) {
      const mm = MESES[m[1].toLowerCase()];
      const yyyy = m[2].length === 2 ? parseInt(`20${m[2]}`, 10) : parseInt(m[2], 10);
      const lastDay = new Date(yyyy, mm, 0).getDate();
      return `${yyyy}-${String(mm).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;
    }

    return "";
  }

  function transcribeQuickInput() {
    const raw = document.getElementById("stockQuickInput").value.trim();
    if (!raw) {
      App.toast("Escribí o dictá al menos una fórmula enteral");
      return;
    }

    // Separar por saltos de línea o comas seguidas de número
    const chunks = raw
      .split(/\n+|,\s*(?=\d)/)
      .map(s => s.trim())
      .filter(Boolean);

    const items = getStock();
    let addedCount = 0;

    for (const chunk of chunks) {
      // Extraer cantidad (número al inicio o precedido por x / cant)
      let cantidad = 1;
      const qtyMatch = chunk.match(/^\s*(\d+)\s*(?:u\.?|unid\.?|unidades|bolsas|packs|latas|botellas|x)?\b/i)
        || chunk.match(/\b(?:x|cant\.?)\s*(\d+)\b/i);
      if (qtyMatch) {
        cantidad = parseInt(qtyMatch[1], 10) || 1;
      }

      const vencimiento = parseExpiryDate(chunk);

      // Extraer lote si existe
      const loteMatch = chunk.match(/\blote\s*[:#]?\s*([a-zA-Z0-9\-]+)/i);
      const lote = loteMatch ? loteMatch[1].toUpperCase() : "";

      // Buscar en catálogo de fórmulas enterales
      const catalog = matchCatalogFormula(chunk);

      // Detectar sabor si se menciona
      const saborMatch = chunk.match(/\b(vainilla|chocolate|frutilla|capuchino|neutro|sin sabor|frutas)\b/i);
      const sabor = saborMatch ? saborMatch[1].charAt(0).toUpperCase() + saborMatch[1].slice(1).toLowerCase() : "";

      let nombre = catalog ? catalog.nombre : chunk
        .replace(/^\s*\d+\s*(?:u\.?|unid\.?|unidades|bolsas|packs|latas|botellas|x)?\b/i, "")
        .replace(/\b(venc\.?|vence|vencimiento|vto\.?|lote\s*[a-zA-Z0-9\-]+)\b/gi, "")
        .replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g, "")
        .replace(/\b\d{1,2}[\/\-]20\d{2}\b/g, "")
        .replace(/\s+/g, " ")
        .trim();

      if (!nombre) continue;

      const presentacion = catalog
        ? (sabor ? `${catalog.presentacion} · ${sabor}` : catalog.presentacion)
        : (sabor || "Estándar");

      const categoria = catalog ? catalog.categoria : "Otra Fórmula Enteral";

      // Si ya existe misma fórmula + mismo vencimiento + mismo lote, sumar cantidad
      const existing = items.find(it =>
        it.nombre.toLowerCase() === nombre.toLowerCase() &&
        it.vencimiento === vencimiento &&
        (it.lote || "") === lote
      );

      if (existing) {
        existing.cantidad += cantidad;
      } else {
        items.push({
          id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          nombre,
          categoria,
          presentacion,
          cantidad,
          vencimiento,
          lote,
          updatedAt: new Date().toISOString()
        });
      }
      addedCount++;
    }

    if (!addedCount) {
      App.toast("No se pudieron interpretar fórmulas. Probá indicar cantidad y nombre.");
      return;
    }

    saveStock(items);
    document.getElementById("stockQuickInput").value = "";
    App.toast(`✅ ${addedCount} fórmula(s) transcripta(s) y ordenadas por vencimiento`);
  }

  function addManualItem() {
    const nombre = document.getElementById("stNombre").value.trim();
    const categoria = document.getElementById("stCategoria").value;
    const presentacion = document.getElementById("stPresentacion").value.trim();
    const cantidad = parseInt(document.getElementById("stCantidad").value, 10) || 0;
    const vencimiento = document.getElementById("stVencimiento").value;
    const lote = document.getElementById("stLote").value.trim();

    if (!nombre) {
      App.toast("Ingresá el nombre de la fórmula enteral");
      return;
    }

    const items = getStock();
    items.push({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      nombre,
      categoria,
      presentacion: presentacion || "Estándar",
      cantidad,
      vencimiento,
      lote,
      updatedAt: new Date().toISOString()
    });

    saveStock(items);
    document.getElementById("stNombre").value = "";
    document.getElementById("stPresentacion").value = "";
    document.getElementById("stCantidad").value = "1";
    document.getElementById("stVencimiento").value = "";
    document.getElementById("stLote").value = "";
    App.toast(`${nombre} agregado al stock`);
  }

  function adjustQty(id, delta) {
    const items = getStock();
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.cantidad = Math.max(0, (item.cantidad || 0) + delta);
    saveStock(items);
  }

  function deleteItem(id) {
    const items = getStock().filter(i => i.id !== id);
    saveStock(items);
    App.toast("Lote eliminado del stock");
  }

  function getExpiryStatus(dateStr) {
    if (!dateStr) return { level: "neutral", label: "Sin fecha", days: 99999 };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(dateStr + "T00:00:00");
    const days = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));

    if (days < 0) return { level: "danger", label: `Vencido (${Math.abs(days)} d)`, days };
    if (days <= 30) return { level: "danger", label: `Crítico (${days} d)`, days };
    if (days <= 90) return { level: "warning", label: `Próximo (${days} d)`, days };
    return { level: "success", label: `En fecha (${days} d)`, days };
  }

  function formatDateAR(iso) {
    if (!iso) return "—";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }

  function getSortedStock() {
    return getStock().sort((a, b) => {
      if (!a.vencimiento && !b.vencimiento) return a.nombre.localeCompare(b.nombre);
      if (!a.vencimiento) return 1;
      if (!b.vencimiento) return -1;
      return a.vencimiento.localeCompare(b.vencimiento);
    });
  }

  function render() {
    const allItems = getSortedStock();
    const filterCat = document.getElementById("stFilterCat").value;
    const search = document.getElementById("stSearch").value.trim().toLowerCase();

    let totalUnidades = 0;
    let rojo = 0;
    let amarillo = 0;
    let verde = 0;

    for (const it of allItems) {
      totalUnidades += it.cantidad || 0;
      const st = getExpiryStatus(it.vencimiento);
      if (st.level === "danger") rojo++;
      else if (st.level === "warning") amarillo++;
      else if (st.level === "success") verde++;
    }

    document.getElementById("stKpiUnidades").textContent = totalUnidades;
    document.getElementById("stKpiLotes").textContent = `${allItems.length} lotes registrados`;
    document.getElementById("stKpiRojo").textContent = rojo;
    document.getElementById("stKpiAmarillo").textContent = amarillo;
    document.getElementById("stKpiVerde").textContent = verde;

    const badge = document.getElementById("sidebarStockAlert");
    if (rojo > 0) {
      badge.textContent = rojo;
      badge.style.display = "inline-block";
    } else {
      badge.style.display = "none";
    }

    const filtered = allItems.filter(it => {
      if (filterCat !== "all" && it.categoria !== filterCat) return false;
      if (search && !`${it.nombre} ${it.categoria} ${it.presentacion} ${it.lote}`.toLowerCase().includes(search)) return false;
      return true;
    });

    const tbody = document.getElementById("stockTableBody");
    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7">
            <div class="empty-state">
              <div class="empty-emoji">📦</div>
              No hay fórmulas cargadas aún. Usá el cuadro de <strong>Dictado / Texto Rápido</strong> arriba para cargar tu stock en segundos.
            </div>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map(it => {
      const st = getExpiryStatus(it.vencimiento);
      return `
        <tr>
          <td><span class="badge badge-${st.level}">${st.label}</span></td>
          <td><strong>${formatDateAR(it.vencimiento)}</strong></td>
          <td>
            <strong>${it.nombre}</strong>
            <div style="font-size:12px; color:var(--text-light);">${it.presentacion || ""}</div>
          </td>
          <td><span class="badge badge-info">${it.categoria}</span></td>
          <td>
            <div class="qty-control">
              <button class="qty-btn no-print" onclick="StockModule.adjustQty('${it.id}', -1)">−</button>
              <span class="qty-val">${it.cantidad}</span>
              <button class="qty-btn no-print" onclick="StockModule.adjustQty('${it.id}', 1)">+</button>
            </div>
          </td>
          <td style="font-size:12.5px; color:var(--text-muted);">${it.lote || "—"}</td>
          <td class="no-print">
            <button class="btn btn-danger btn-sm" onclick="StockModule.deleteItem('${it.id}')">🗑️</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function toggleVoiceDictation() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      App.toast("Tu navegador no soporta dictado directo; usá el micrófono del teclado del celu/iPad");
      return;
    }

    const btn = document.getElementById("btnVoiceStock");
    if (isRecording && recognition) {
      recognition.stop();
      return;
    }

    recognition = new SpeechRec();
    recognition.lang = "es-AR";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => {
      isRecording = true;
      btn.classList.add("recording");
      btn.textContent = "⏹️ Detener dictado";
      App.toast("Escuchando... dictá cantidad, fórmula y vencimiento");
    };

    recognition.onresult = (event) => {
      const box = document.getElementById("stockQuickInput");
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript.trim() + "\n";
        }
      }
      if (transcript) {
        box.value = (box.value ? box.value.trim() + "\n" : "") + transcript.trim();
      }
    };

    recognition.onend = () => {
      isRecording = false;
      btn.classList.remove("recording");
      btn.textContent = "🎙️ Dictar por voz";
    };

    recognition.onerror = () => {
      isRecording = false;
      btn.classList.remove("recording");
      btn.textContent = "🎙️ Dictar por voz";
      App.toast("No se pudo iniciar el micrófono. Revisá los permisos.");
    };

    recognition.start();
  }

  function copyWhatsAppSummary() {
    const items = getSortedStock();
    if (!items.length) return App.toast("No hay stock para copiar");

    const lines = [
      `📦 *STOCK ACTIVO FÓRMULAS ENTERALES* (${new Date().toLocaleDateString("es-AR")})`,
      `_Ordenado por fecha de vencimiento (FEFO)_`,
      ""
    ];
    for (const it of items) {
      const st = getExpiryStatus(it.vencimiento);
      const icon = st.level === "danger" ? "🔴" : st.level === "warning" ? "🟠" : "🟢";
      lines.push(`${icon} *${it.cantidad} u.* · ${it.nombre} (${it.categoria}) — Vto: ${formatDateAR(it.vencimiento)}${it.lote ? ` · Lote ${it.lote}` : ""}`);
    }
    navigator.clipboard.writeText(lines.join("\n")).then(() => {
      App.toast("Resumen copiado listo para pegar en WhatsApp");
    });
  }

  function exportCsv() {
    const items = getSortedStock();
    if (!items.length) return App.toast("No hay stock para exportar");
    const headers = ["Vencimiento", "Estado", "Formula", "Categoria Dietoterapica", "Presentacion", "Cantidad", "Lote"];
    const rows = [headers.join(";")].concat(
      items.map(it => [
        formatDateAR(it.vencimiento),
        getExpiryStatus(it.vencimiento).label,
        `"${it.nombre}"`,
        `"${it.categoria}"`,
        `"${it.presentacion || ""}"`,
        it.cantidad,
        `"${it.lote || ""}"`
      ].join(";"))
    );
    App.downloadFile(rows.join("\n"), `Stock_Enteral_${new Date().toISOString().slice(0, 10)}.csv`, "text/csv;charset=utf-8;");
  }

  return { init, getSortedStock, getExpiryStatus, formatDateAR, adjustQty, deleteItem, refresh: render };
})();
