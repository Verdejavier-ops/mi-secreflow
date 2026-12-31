// Módulo 4: Pedidos para Obra Social, Presupuestos de Soporte Nutricional y Base de Precios (+30%)
// Basado en el modelo oficial: Instituto Médico Río Cuarto · Servicio de Soporte Nutricional

window.PresupuestosModule = (() => {
  const PRICES_KEY = "secreflow_precios_productos_v1";
  const HIST_KEY = "secreflow_pedidos_historial_v1";

  const DEFAULT_PRODUCTS = [
    { id: "prod_fres_hp", nombre: "FRESUBIN ENERGY HP", categoria: "Fórmula", unidad: "c/u", costo: 26923, margen: 30 },
    { id: "prod_fres_orig", nombre: "FRESUBIN ORIGINAL", categoria: "Fórmula", unidad: "c/u", costo: 21500, margen: 30 },
    { id: "prod_fres_en", nombre: "FRESUBIN ENERGY", categoria: "Fórmula", unidad: "c/u", costo: 24500, margen: 30 },
    { id: "prod_fres_fib", nombre: "FRESUBIN ORIGINAL FIBRE", categoria: "Fórmula", unidad: "c/u", costo: 23000, margen: 30 },
    { id: "prod_fres_2k", nombre: "FRESUBIN 2KCAL DRINK", categoria: "Fórmula", unidad: "c/u", costo: 11500, margen: 30 },
    { id: "prod_diben", nombre: "FRESUBIN DB / DIBEN", categoria: "Fórmula", unidad: "c/u", costo: 26000, margen: 30 },
    { id: "prod_supportan", nombre: "SUPPORTAN DRINK", categoria: "Fórmula", unidad: "c/u", costo: 12000, margen: 30 },
    { id: "prod_osmolite", nombre: "OSMOLITE HN / PLUS", categoria: "Fórmula", unidad: "c/u", costo: 22000, margen: 30 },
    { id: "prod_jevity", nombre: "JEVITY PLUS", categoria: "Fórmula", unidad: "c/u", costo: 24000, margen: 30 },
    { id: "prod_glucerna", nombre: "GLUCERNA RTH", categoria: "Fórmula", unidad: "c/u", costo: 25500, margen: 30 },
    { id: "prod_nutrison", nombre: "NUTRISON STANDARD / ENERGY", categoria: "Fórmula", unidad: "c/u", costo: 23500, margen: 30 },
    { id: "prod_peptamen", nombre: "PEPTAMEN HN", categoria: "Fórmula", unidad: "c/u", costo: 34000, margen: 30 },
    { id: "prod_fortisip", nombre: "FORTISIP MAX (LATA)", categoria: "Fórmula", unidad: "c/u", costo: 28000, margen: 30 },
    { id: "prod_np_bolsa", nombre: "BOLSA NUTRICIÓN PARENTERAL (NP)", categoria: "Fórmula", unidad: "c/u", costo: 85000, margen: 30 },
    { id: "ins_set", nombre: "SET DE INFUSIÓN", categoria: "Insumo", unidad: "por día", costo: 23077, margen: 30 },
    { id: "ins_sng", nombre: "SONDA NASOGÁSTRICA K108", categoria: "Insumo", unidad: "c/u", costo: 15000, margen: 30 },
    { id: "srv_hon", nombre: "HONORARIOS NUTRICIÓN", categoria: "Seguimiento", unidad: "por día", costo: 50000, margen: 0 }
  ];

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function init() {
    if (!localStorage.getItem(PRICES_KEY)) {
      localStorage.setItem(PRICES_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    }
    const fechaEl = document.getElementById("preFecha");
    if (fechaEl && !fechaEl.value) fechaEl.value = todayISO();

    populateSelects();
    bindEvents();
    renderPricesTable();
    renderHistoryTable();
    renderPreview();
  }

  function getProducts() {
    try {
      const saved = JSON.parse(localStorage.getItem(PRICES_KEY) || "[]");
      return saved.length ? saved : DEFAULT_PRODUCTS;
    } catch {
      return DEFAULT_PRODUCTS;
    }
  }

  function saveProducts(list) {
    localStorage.setItem(PRICES_KEY, JSON.stringify(list));
    populateSelects();
    renderPricesTable();
    renderPreview();
    if (window.App && App.pushToCloud) {
      App.pushToCloud("precios", { precios: list });
    }
  }

  function calcFinalPrice(costo, margen) {
    const c = Number(costo) || 0;
    const m = Number(margen) || 0;
    return Math.round(c * (1 + m / 100));
  }

  function formatMoneyAR(num) {
    const n = Number(num) || 0;
    return "$" + n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatIsoAR(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }

  function addDaysISO(iso, days) {
    if (!iso) return "";
    const dt = new Date(iso + "T00:00:00");
    dt.setDate(dt.getDate() + Math.max(0, days - 1));
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }

  function nextDayISO(iso) {
    if (!iso) return todayISO();
    const dt = new Date(iso + "T00:00:00");
    dt.setDate(dt.getDate() + 1);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  }

  function calcAgeFromDob(dobIso) {
    if (!dobIso) return "";
    const dob = new Date(dobIso + "T00:00:00");
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age >= 0 ? `${age} años` : "";
  }

  function populateSelects() {
    const products = getProducts();
    const formulas = products.filter(p => p.categoria === "Fórmula");
    const insumos = products.filter(p => p.categoria === "Insumo");
    const servicios = products.filter(p => p.categoria === "Seguimiento");

    const fSel = document.getElementById("preFormula");
    const prevF = fSel.value;
    fSel.innerHTML = formulas.map(p => {
      const finalP = calcFinalPrice(p.costo, p.margen);
      return `<option value="${p.id}">${p.nombre} (${formatMoneyAR(finalP)} c/u)</option>`;
    }).join("");
    if (prevF && formulas.some(p => p.id === prevF)) fSel.value = prevF;

    const iSel = document.getElementById("preInsumo");
    const prevI = iSel.value;
    iSel.innerHTML = insumos.map(p => {
      const finalP = calcFinalPrice(p.costo, p.margen);
      return `<option value="${p.id}">${p.nombre} (${formatMoneyAR(finalP)} ${p.unidad})</option>`;
    }).join("");
    if (prevI && insumos.some(p => p.id === prevI)) iSel.value = prevI;

    const sSel = document.getElementById("preHonorarios");
    const prevS = sSel.value;
    sSel.innerHTML = servicios.map(p => {
      const finalP = calcFinalPrice(p.costo, p.margen);
      return `<option value="${p.id}">${p.nombre} (${formatMoneyAR(finalP)} ${p.unidad})</option>`;
    }).join("");
    if (prevS && servicios.some(p => p.id === prevS)) sSel.value = prevS;
  }

  function switchPreMode(mode) {
    document.querySelectorAll("#preModeTabs .tab-btn").forEach(b => b.classList.toggle("active", b.dataset.premode === mode));
    document.getElementById("preSubGenerador").style.display = mode === "generador" ? "block" : "none";
    document.getElementById("preSubHistorial").style.display = mode === "historial" ? "block" : "none";
    document.getElementById("preSubPrecios").style.display = mode === "precios" ? "block" : "none";
    if (mode === "historial") renderHistoryTable();
  }

  function bindEvents() {
    document.querySelectorAll("#preModeTabs .tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchPreMode(btn.dataset.premode));
    });

    [
      "preTipoDoc", "preProrrogaNum", "prePaciente", "preDni", "preMutual", "prePlan", "preAfiliado",
      "preFechaNac", "preEdad", "preSexo", "preDx", "preFecha",
      "preVia", "preDias", "preFormula", "preUnidadesDia",
      "preIncludeInsumo", "preInsumo", "preIncludeHon", "preHonorarios"
    ].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        if (id === "preFechaNac") {
          const age = calcAgeFromDob(el.value);
          if (age) document.getElementById("preEdad").value = age;
        }
        renderPreview();
      });
      el.addEventListener("change", renderPreview);
    });

    document.getElementById("btnSavePre").addEventListener("click", saveCurrentOrder);
    document.getElementById("btnParseClinicPre").addEventListener("click", applyClinicPasteToPresupuesto);
    document.getElementById("preClinicPaste").addEventListener("paste", () => {
      setTimeout(applyClinicPasteToPresupuesto, 40);
    });
    document.getElementById("preHistSearch").addEventListener("input", renderHistoryTable);
    document.getElementById("btnAddPriceProduct").addEventListener("click", addPriceProduct);
    document.getElementById("btnPrintPre").addEventListener("click", () => App.printView("view-facturacion"));
    document.getElementById("btnCopyPreText").addEventListener("click", () => {
      const txt = document.getElementById("prePreview").innerText;
      navigator.clipboard.writeText(txt).then(() => App.toast("Pedido / Presupuesto copiado"));
    });
  }

  function renderImrcLetterhead() {
    return `
      <div class="imrc-letterhead">
        <div class="imrc-left">
          <svg width="46" height="34" viewBox="0 0 64 46" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M6 12C6 7.5 11 4 17 4C23 4 28 7.5 28 12V38H18V16C18 14 16 12.5 13.5 12.5C11 12.5 9 14 9 16V38H6V12Z" fill="#1e40af"/>
            <path d="M21 10C21 5.5 26 2 32 2C38 2 43 5.5 43 10V38H33V14C33 12 31 10.5 28.5 10.5C26 10.5 24 12 24 14V38H21V10Z" fill="#2563eb"/>
            <path d="M36 12C36 7.5 41 4 47 4C53 4 58 7.5 58 12V38H48V16C48 14 46 12.5 43.5 12.5C41 12.5 39 14 39 16V38H36V12Z" fill="#0284c7"/>
          </svg>
          <div>
            <div class="imrc-title">Instituto Médico<br/><span>Río Cuarto</span></div>
            <div class="imrc-motto">"Calidad y calidez humana"</div>
          </div>
        </div>
        <div class="imrc-right">
          <div class="imrc-serv-small">SERVICIO DE</div>
          <div class="imrc-serv-big">SOPORTE<br/>NUTRICIONAL</div>
        </div>
      </div>
    `;
  }

  function renderPreview() {
    const products = getProducts();
    const prof = App.getProfile();

    const tipoDoc = document.getElementById("preTipoDoc").value;
    const prorrogaNum = parseInt(document.getElementById("preProrrogaNum")?.value, 10) || 0;
    const prorrogaBadge = document.getElementById("preProrrogaBadge");
    if (prorrogaBadge) {
      prorrogaBadge.style.display = prorrogaNum > 0 ? "inline-flex" : "none";
      prorrogaBadge.textContent = `Prórroga N° ${prorrogaNum}`;
    }

    const paciente = document.getElementById("prePaciente").value.trim() || "APELLIDO, NOMBRE";
    const dni = document.getElementById("preDni")?.value.trim() || "—";
    const mutual = document.getElementById("preMutual").value.trim() || "—";
    const plan = document.getElementById("prePlan").value.trim() || "—";
    const afiliado = document.getElementById("preAfiliado").value.trim() || "—";
    const fechaNac = formatIsoAR(document.getElementById("preFechaNac").value) || "—";
    const edad = document.getElementById("preEdad").value.trim() || "—";
    const sexo = document.getElementById("preSexo").value;
    const dx = document.getElementById("preDx").value.trim() || "—";
    const fechaIso = document.getElementById("preFecha").value || todayISO();
    const fechaAR = formatIsoAR(fechaIso);

    const via = document.getElementById("preVia").value;
    const dias = Math.max(1, parseInt(document.getElementById("preDias").value, 10) || 7);
    const fechaFinAR = formatIsoAR(addDaysISO(fechaIso, dias));

    const formulaObj = products.find(p => p.id === document.getElementById("preFormula").value) || products[0];
    const unidDia = Math.max(1, parseFloat(document.getElementById("preUnidadesDia").value) || 2);
    const totalUnidades = Math.round(unidDia * dias);

    const includeInsumo = document.getElementById("preIncludeInsumo").checked;
    const insumoObj = products.find(p => p.id === document.getElementById("preInsumo").value);

    const includeHon = document.getElementById("preIncludeHon").checked;
    const honObj = products.find(p => p.id === document.getElementById("preHonorarios").value);

    // Cálculos con +30% (o margen configurado por producto)
    const formulaUnit = formulaObj ? calcFinalPrice(formulaObj.costo, formulaObj.margen) : 0;
    const formulaTotal = formulaUnit * totalUnidades;

    const honUnit = honObj ? calcFinalPrice(honObj.costo, honObj.margen) : 0;
    const honTotal = includeHon ? honUnit * dias : 0;

    const insumoUnit = insumoObj ? calcFinalPrice(insumoObj.costo, insumoObj.margen) : 0;
    const insumoQty = insumoObj && insumoObj.unidad === "c/u" ? 1 : dias;
    const insumoTotal = includeInsumo ? insumoUnit * insumoQty : 0;

    const grandTotal = formulaTotal + honTotal + insumoTotal;

    const isParenteral = formulaObj && formulaObj.nombre.toLowerCase().includes("parenteral");
    const tipoSoporteTxt = isParenteral ? "parenteral" : "enteral";

    const rowsHtml = [];
    if (formulaObj) {
      rowsHtml.push(`
        <tr>
          <td contenteditable="true"><strong>${formulaObj.nombre}</strong></td>
          <td contenteditable="true" style="text-align:center;">${formatMoneyAR(formulaUnit)} c/u × ${totalUnidades}</td>
          <td contenteditable="true" style="text-align:right;">${formatMoneyAR(formulaTotal)}</td>
        </tr>
      `);
    }
    if (includeHon && honObj) {
      rowsHtml.push(`
        <tr>
          <td contenteditable="true"><strong>${honObj.nombre}</strong></td>
          <td contenteditable="true" style="text-align:center;">${formatMoneyAR(honUnit)} × ${dias} días</td>
          <td contenteditable="true" style="text-align:right;">${formatMoneyAR(honTotal)}</td>
        </tr>
      `);
    }
    if (includeInsumo && insumoObj) {
      rowsHtml.push(`
        <tr>
          <td contenteditable="true"><strong>${insumoObj.nombre}</strong></td>
          <td contenteditable="true" style="text-align:center;">${formatMoneyAR(insumoUnit)} × ${insumoQty} ${insumoObj.unidad === "c/u" ? "u." : "días"}</td>
          <td contenteditable="true" style="text-align:right;">${formatMoneyAR(insumoTotal)}</td>
        </tr>
      `);
    }

    const presupuestoBlock = tipoDoc === "presupuesto" ? `
      <div class="imrc-budget-heading">
        <div class="imrc-budget-sub">SERVICIO DE SOPORTE NUTRICIONAL${prorrogaNum > 0 ? ` · PRÓRROGA N° ${prorrogaNum}` : ""}</div>
        <div class="imrc-budget-main">PRESUPUESTO POR ${dias} DÍAS</div>
      </div>

      <table class="imrc-table">
        <thead>
          <tr>
            <th>DETALLE</th>
            <th style="text-align:center;">PRECIO UNITARIO</th>
            <th style="text-align:right;">TOTAL</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml.join("")}
          <tr class="imrc-total-row">
            <td><strong>TOTAL</strong></td>
            <td></td>
            <td style="text-align:right;"><strong>${formatMoneyAR(grandTotal)}</strong></td>
          </tr>
        </tbody>
      </table>

      <div style="margin-top:16px; font-size:12.5px; color:#1e293b;">
        <div><strong>PACIENTE: ${paciente.toUpperCase()}</strong></div>
        <div>SE ADJUNTA PRESUPUESTO DE SOPORTE NUTRICIONAL ${tipoSoporteTxt.toUpperCase()}.</div>
      </div>
    ` : `
      <div style="margin-top:18px; padding:14px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; font-size:13.5px; color:#1e293b;">
        <strong>Resumen de Insumos y Prestaciones Solicitadas (${dias} días):</strong>
        <ul style="margin-top:8px; padding-left:18px;">
          ${formulaObj ? `<li contenteditable="true"><strong>${formulaObj.nombre}:</strong> ${unidDia} unidades/día — Total: <strong>${totalUnidades} unidades</strong>.</li>` : ""}
          ${includeInsumo && insumoObj ? `<li contenteditable="true"><strong>${insumoObj.nombre}:</strong> ${insumoQty} ${insumoObj.unidad === "c/u" ? "unidad(es)" : "días"}.</li>` : ""}
          ${includeHon && honObj ? `<li contenteditable="true"><strong>${honObj.nombre}:</strong> seguimiento nutricional diario durante ${dias} días.</li>` : ""}
        </ul>
      </div>
    `;

    const preview = document.getElementById("prePreview");
    preview.innerHTML = `
      ${renderImrcLetterhead()}

      <table class="imrc-meta-table">
        <tr><td class="imrc-meta-label">PACIENTE:</td><td contenteditable="true">${paciente.toUpperCase()}</td></tr>
        <tr><td class="imrc-meta-label">DNI:</td><td contenteditable="true">${dni}</td></tr>
        <tr><td class="imrc-meta-label">MUTUAL:</td><td contenteditable="true">${mutual.toUpperCase()}</td></tr>
        <tr><td class="imrc-meta-label">PLAN:</td><td contenteditable="true">${plan.toUpperCase()}</td></tr>
        <tr><td class="imrc-meta-label">N° Afiliado:</td><td contenteditable="true">${afiliado}</td></tr>
        <tr><td class="imrc-meta-label">FECHA NAC.:</td><td contenteditable="true">${fechaNac}</td></tr>
        <tr><td class="imrc-meta-label">EDAD:</td><td contenteditable="true">${edad}</td></tr>
        <tr><td class="imrc-meta-label">SEXO:</td><td contenteditable="true">${sexo}</td></tr>
        <tr><td class="imrc-meta-label">DX:</td><td contenteditable="true">${dx.toUpperCase()}</td></tr>
        <tr><td class="imrc-meta-label">FECHA:</td><td contenteditable="true">${fechaAR}</td></tr>
      </table>

      <hr style="border:none; border-top:1px solid #cbd5e1; margin:14px 0;" />

      <div style="font-size:13.5px; color:#1e293b; line-height:1.6;">
        <p contenteditable="true">
          Solicito ${prorrogaNum > 0 ? `prórroga (N° ${prorrogaNum}) de ` : ""}soporte nutricional ${tipoSoporteTxt} ${via}${includeInsumo ? ", insumos" : ""}${includeHon ? " y seguimiento nutricional" : ""} durante ${dias} días.
        </p>
        <p contenteditable="true" style="margin-top:4px;">
          <strong>Período:</strong> del ${fechaAR} al ${fechaFinAR} (${dias} días).
        </p>
        ${formulaObj ? `
        <p contenteditable="true" style="margin-top:4px;">
          <strong>Fórmula ${formulaObj.nombre}:</strong> ${unidDia} unidades por día, total ${totalUnidades} unidades.
        </p>` : ""}
      </div>

      ${presupuestoBlock}

      <div style="margin-top:34px; font-size:13px; color:#1e293b; line-height:1.5;">
        <div>${prof.nombre.replace(/^Lic\.\s*/i, "")}</div>
        <div>Lic. Nutrición</div>
        <div>${prof.matricula}</div>
      </div>

      <div style="margin-top:26px; padding-top:8px; border-top:1px solid #cbd5e1; font-size:11.5px; color:#475569;">
        Instituto Médico Río Cuarto • Servicio de Soporte Nutricional
      </div>
    `;
  }

  // ===== Gestión de Base de Precios =====
  function renderPricesTable() {
    const products = getProducts();
    const tbody = document.getElementById("preciosTableBody");
    tbody.innerHTML = products.map(p => {
      const finalP = calcFinalPrice(p.costo, p.margen);
      return `
        <tr>
          <td><strong>${p.nombre}</strong></td>
          <td><span class="badge ${p.categoria === "Fórmula" ? "badge-info" : p.categoria === "Insumo" ? "badge-warning" : "badge-success"}">${p.categoria}</span></td>
          <td>
            <input type="number" value="${p.costo}" min="0" step="100" style="width:115px; padding:6px 8px;"
              onchange="PresupuestosModule.updatePrice('${p.id}', 'costo', this.value)" />
          </td>
          <td>
            <input type="number" value="${p.margen}" min="0" max="200" step="5" style="width:72px; padding:6px 8px;"
              onchange="PresupuestosModule.updatePrice('${p.id}', 'margen', this.value)" /> %
          </td>
          <td><strong style="color:var(--primary);">${formatMoneyAR(finalP)}</strong> <small style="color:var(--text-light);">${p.unidad}</small></td>
          <td>
            <button type="button" class="btn btn-danger btn-sm" onclick="PresupuestosModule.deletePrice('${p.id}')">🗑️</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function updatePrice(id, field, val) {
    const list = getProducts();
    const item = list.find(p => p.id === id);
    if (!item) return;
    item[field] = parseFloat(val) || 0;
    saveProducts(list);
    App.toast(`Precio actualizado (${item.nombre})`);
  }

  function addPriceProduct() {
    const nombre = document.getElementById("newProdNombre").value.trim().toUpperCase();
    const categoria = document.getElementById("newProdCat").value;
    const unidad = document.getElementById("newProdUnidad").value;
    const costo = parseFloat(document.getElementById("newProdCosto").value) || 0;
    const margen = parseFloat(document.getElementById("newProdMargen").value);

    if (!nombre) return App.toast("Ingresá el nombre del producto o servicio");

    const list = getProducts();
    list.push({
      id: `prod_${Date.now()}`,
      nombre,
      categoria,
      unidad,
      costo,
      margen: isNaN(margen) ? 30 : margen
    });
    saveProducts(list);
    document.getElementById("newProdNombre").value = "";
    document.getElementById("newProdCosto").value = "";
    App.toast(`${nombre} agregado a la base de precios`);
  }

  function deletePrice(id) {
    const list = getProducts().filter(p => p.id !== id);
    saveProducts(list);
    App.toast("Producto eliminado de la base de precios");
  }

  // ===== Historial de Pedidos y Generación de Prórrogas =====
  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(HIST_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    localStorage.setItem(HIST_KEY, JSON.stringify(list));
    renderHistoryTable();
    if (window.App && App.pushToCloud) {
      App.pushToCloud("pedidos", { pedidos: list });
    }
  }

  function saveCurrentOrder() {
    const products = getProducts();
    const paciente = document.getElementById("prePaciente").value.trim();
    if (!paciente) return App.toast("Ingresá el nombre del paciente antes de guardar");

    const fechaIso = document.getElementById("preFecha").value || todayISO();
    const dias = Math.max(1, parseInt(document.getElementById("preDias").value, 10) || 7);
    const fechaFinIso = addDaysISO(fechaIso, dias);
    const formulaId = document.getElementById("preFormula").value;
    const formulaObj = products.find(p => p.id === formulaId) || products[0];
    const unidDia = Math.max(1, parseFloat(document.getElementById("preUnidadesDia").value) || 2);
    const totalUnidades = Math.round(unidDia * dias);

    const includeInsumo = document.getElementById("preIncludeInsumo").checked;
    const insumoId = document.getElementById("preInsumo").value;
    const insumoObj = products.find(p => p.id === insumoId);

    const includeHon = document.getElementById("preIncludeHon").checked;
    const honId = document.getElementById("preHonorarios").value;
    const honObj = products.find(p => p.id === honId);

    const formulaTotal = formulaObj ? calcFinalPrice(formulaObj.costo, formulaObj.margen) * totalUnidades : 0;
    const honTotal = includeHon && honObj ? calcFinalPrice(honObj.costo, honObj.margen) * dias : 0;
    const insumoQty = insumoObj && insumoObj.unidad === "c/u" ? 1 : dias;
    const insumoTotal = includeInsumo && insumoObj ? calcFinalPrice(insumoObj.costo, insumoObj.margen) * insumoQty : 0;
    const grandTotal = formulaTotal + honTotal + insumoTotal;

    const record = {
      id: `ped_${Date.now()}`,
      createdAt: new Date().toISOString(),
      tipoDoc: document.getElementById("preTipoDoc").value,
      prorrogaNum: parseInt(document.getElementById("preProrrogaNum")?.value, 10) || 0,
      paciente,
      dni: document.getElementById("preDni")?.value.trim() || "",
      mutual: document.getElementById("preMutual").value.trim(),
      plan: document.getElementById("prePlan").value.trim(),
      afiliado: document.getElementById("preAfiliado").value.trim(),
      fechaNac: document.getElementById("preFechaNac").value || "",
      edad: document.getElementById("preEdad").value.trim(),
      sexo: document.getElementById("preSexo").value,
      dx: document.getElementById("preDx").value.trim(),
      fechaInicio: fechaIso,
      fechaFin: fechaFinIso,
      dias,
      via: document.getElementById("preVia").value,
      formulaId,
      formulaNombre: formulaObj ? formulaObj.nombre : "",
      unidDia,
      totalUnidades,
      includeInsumo,
      insumoId,
      includeHon,
      honId,
      grandTotal
    };

    const list = getHistory();
    list.unshift(record);
    saveHistory(list.slice(0, 100));
    App.toast(`💾 ${record.prorrogaNum > 0 ? `Prórroga N° ${record.prorrogaNum}` : "Pedido"} de ${record.paciente} guardado`);
  }

  function renderHistoryTable() {
    const list = getHistory();
    const countEl = document.getElementById("preHistCount");
    if (countEl) countEl.textContent = list.length;

    const q = (document.getElementById("preHistSearch")?.value || "").trim().toLowerCase();
    const filtered = list.filter(h => {
      if (!q) return true;
      return `${h.paciente} ${h.dni} ${h.mutual} ${h.formulaNombre}`.toLowerCase().includes(q);
    });

    const tbody = document.getElementById("preHistTableBody");
    if (!tbody) return;

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-emoji">📚</div>Todavía no guardaste pedidos. Armá uno y tocá <strong>💾 Guardar Pedido</strong> para luego hacer prórrogas con 1 clic.</div></td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(h => `
      <tr>
        <td>
          <span class="badge ${h.prorrogaNum > 0 ? "badge-warning" : "badge-info"}">
            ${h.prorrogaNum > 0 ? `Prórroga N° ${h.prorrogaNum}` : "Pedido Inicial"}
          </span>
        </td>
        <td style="font-size:12.5px;">
          <strong>${formatIsoAR(h.fechaInicio)}</strong> al <strong>${formatIsoAR(h.fechaFin)}</strong>
          <div style="color:var(--text-light);">${h.dias} días</div>
        </td>
        <td>
          <strong>${h.paciente}</strong>
          ${h.dni ? `<div style="font-size:12px; color:var(--text-light);">DNI: ${h.dni}</div>` : ""}
        </td>
        <td>${h.mutual || "—"}</td>
        <td style="font-size:12.5px;">
          <strong>${h.formulaNombre}</strong>
          <div style="color:var(--text-light);">${h.unidDia}/día (${h.totalUnidades} u.)</div>
        </td>
        <td><strong>${h.tipoDoc === "presupuesto" ? formatMoneyAR(h.grandTotal) : "Solo pedido"}</strong></td>
        <td class="no-print" style="white-space:nowrap;">
          <button type="button" class="btn btn-primary btn-sm" onclick="PresupuestosModule.createProrroga('${h.id}')" title="Generar prórroga continuando desde el día siguiente">⏩ Prórroga</button>
          <button type="button" class="btn btn-soft btn-sm" onclick="PresupuestosModule.loadOrder('${h.id}')">Abrir</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="PresupuestosModule.deleteOrder('${h.id}')">🗑️</button>
        </td>
      </tr>
    `).join("");
  }

  function fillFormFromOrder(h, asProrroga = false) {
    document.getElementById("preTipoDoc").value = h.tipoDoc || "presupuesto";
    document.getElementById("prePaciente").value = h.paciente || "";
    if (document.getElementById("preDni")) document.getElementById("preDni").value = h.dni || "";
    document.getElementById("preMutual").value = h.mutual || "";
    document.getElementById("prePlan").value = h.plan || "";
    document.getElementById("preAfiliado").value = h.afiliado || "";
    document.getElementById("preFechaNac").value = h.fechaNac || "";
    document.getElementById("preEdad").value = h.edad || "";
    document.getElementById("preSexo").value = h.sexo || "Femenino";
    document.getElementById("preDx").value = h.dx || "";
    document.getElementById("preDias").value = h.dias || 7;
    document.getElementById("preVia").value = h.via || "por SNG con bomba de infusión";
    if (h.formulaId) document.getElementById("preFormula").value = h.formulaId;
    document.getElementById("preUnidadesDia").value = h.unidDia || 2;
    document.getElementById("preIncludeInsumo").checked = h.includeInsumo !== false;
    if (h.insumoId) document.getElementById("preInsumo").value = h.insumoId;
    document.getElementById("preIncludeHon").checked = h.includeHon !== false;
    if (h.honId) document.getElementById("preHonorarios").value = h.honId;

    if (asProrroga) {
      const nextNum = Math.min(5, (h.prorrogaNum || 0) + 1);
      document.getElementById("preProrrogaNum").value = String(nextNum);
      document.getElementById("preFecha").value = nextDayISO(h.fechaFin);
    } else {
      document.getElementById("preProrrogaNum").value = String(h.prorrogaNum || 0);
      document.getElementById("preFecha").value = h.fechaInicio || todayISO();
    }

    switchPreMode("generador");
    renderPreview();
  }

  function createProrroga(id) {
    const h = getHistory().find(x => x.id === id);
    if (!h) return;
    fillFormFromOrder(h, true);
    const nextNum = Math.min(5, (h.prorrogaNum || 0) + 1);
    App.toast(`⏩ Prórroga N° ${nextNum} armada desde el ${formatIsoAR(nextDayISO(h.fechaFin))}`);
  }

  function loadOrder(id) {
    const h = getHistory().find(x => x.id === id);
    if (!h) return;
    fillFormFromOrder(h, false);
    App.toast(`Pedido de ${h.paciente} abierto`);
  }

  function deleteOrder(id) {
    const updated = getHistory().filter(x => x.id !== id);
    saveHistory(updated);
    App.toast("Pedido eliminado del historial");
  }

  function applyClinicPasteToPresupuesto() {
    const box = document.getElementById("preClinicPaste");
    const parsed = App.parseClinicSystemText(box.value);
    if (!parsed || (!parsed.paciente && !parsed.dni && !parsed.obraSocial)) {
      App.toast("No se detectaron datos del sistema en el texto pegado");
      return;
    }
    if (parsed.paciente) document.getElementById("prePaciente").value = parsed.paciente;
    if (parsed.dni) document.getElementById("preDni").value = parsed.dni;
    if (parsed.obraSocial) document.getElementById("preMutual").value = parsed.obraSocial;
    if (parsed.plan) document.getElementById("prePlan").value = parsed.plan;
    if (parsed.afiliado) document.getElementById("preAfiliado").value = parsed.afiliado;
    if (parsed.fechaNac) document.getElementById("preFechaNac").value = parsed.fechaNac;
    if (parsed.edad) document.getElementById("preEdad").value = parsed.edad;
    if (parsed.sexo) document.getElementById("preSexo").value = parsed.sexo;
    renderPreview();
    App.toast(`✅ Datos del sistema cargados: ${parsed.paciente || "Paciente"}`);
  }

  // Cargar un paciente directo desde el Registro de Pacientes con Soporte
  function loadPatientFromRegistro(reg) {
    App.navigate("facturacion");
    if (window.FacturacionModule && FacturacionModule.switchFactMode) {
      FacturacionModule.switchFactMode("presupuestos");
    }
    switchPreMode("generador");
    document.getElementById("preProrrogaNum").value = "0";
    document.getElementById("prePaciente").value = reg.paciente || "";
    if (document.getElementById("preDni")) document.getElementById("preDni").value = reg.dni || "";
    document.getElementById("preMutual").value = reg.obraSocial && reg.obraSocial !== "Sin consignar" ? reg.obraSocial : "";
    if (reg.plan) document.getElementById("prePlan").value = reg.plan;
    if (reg.afiliado) document.getElementById("preAfiliado").value = reg.afiliado;
    if (reg.fechaNac) document.getElementById("preFechaNac").value = reg.fechaNac;
    if (reg.edad) document.getElementById("preEdad").value = reg.edad;
    if (reg.sexo) document.getElementById("preSexo").value = reg.sexo;
    document.getElementById("preDx").value = reg.diagnostico && reg.diagnostico !== "—" ? reg.diagnostico : "";
    document.getElementById("preFecha").value = reg.fechaInicio || todayISO();

    const tipoLower = (reg.tipo || "").toLowerCase();
    if (tipoLower.includes("parenteral")) {
      document.getElementById("preVia").value = "por vía venosa central / periférica";
      const npOpt = [...document.getElementById("preFormula").options].find(o => o.text.toLowerCase().includes("parenteral"));
      if (npOpt) document.getElementById("preFormula").value = npOpt.value;
    } else if (tipoLower.includes("oral")) {
      document.getElementById("preVia").value = "por vía oral (suplementación)";
    } else {
      document.getElementById("preVia").value = "por SNG con bomba de infusión";
    }

    renderPreview();
    App.toast(`💰 Datos de ${reg.paciente} transcriptos en Pedidos y Presupuestos`);
  }

  return {
    init,
    updatePrice,
    deletePrice,
    loadPatientFromRegistro,
    createProrroga,
    loadOrder,
    deleteOrder,
    refresh: () => { populateSelects(); renderPricesTable(); renderHistoryTable(); renderPreview(); }
  };
})();
