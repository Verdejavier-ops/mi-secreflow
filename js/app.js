// Coordinador principal de Mi SecreFlow (Navegación, Dashboard, Configuración y Backup)

window.App = (() => {
  const PROFILE_KEY = "secreflow_profile_v1";
  const GEMINI_KEY = "secreflow_gemini_key_v1";
  const CLOUD_URL_KEY = "secreflow_cloud_url_v1";
  const DEFAULT_CLOUD_URL = "https://script.google.com/macros/s/AKfycbxZbP9vC69p5N_pF_3M0RAKmXGKYqaxMDb_kooxT4I65zHjrU7IskOvr961KwlB1h5B/exec";

  function init() {
    bindNavigation();
    bindSettings();
    applyProfileUI();

    PlanesModule.init();
    FacturacionModule.init();
    PresupuestosModule.init();
    StockModule.init();

    refreshDashboard();
    updateCloudStatusUI();
    if (getCloudUrl()) {
      syncFromCloud(false);
    }
  }

  function bindNavigation() {
    document.querySelectorAll("[data-view]").forEach(btn => {
      btn.addEventListener("click", () => navigate(btn.dataset.view));
    });
  }

  function navigate(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll("[data-view]").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });

    window.scrollTo(0, 0);
    if (viewName === "dashboard") refreshDashboard();
  }

  function getProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
      return { ...window.SECREFLOW_DB.profesionalDefault, ...(saved || {}) };
    } catch {
      return window.SECREFLOW_DB.profesionalDefault;
    }
  }

  function getGeminiKey() {
    return localStorage.getItem(GEMINI_KEY) || "";
  }

  function getCloudUrl() {
    const saved = localStorage.getItem(CLOUD_URL_KEY);
    if (saved === null) return DEFAULT_CLOUD_URL;
    return saved.trim();
  }

  function updateCloudStatusUI(state = null) {
    const pill = document.getElementById("cloudStatusPill");
    if (!pill) return;
    const url = getCloudUrl();
    if (!url) {
      pill.className = "badge badge-neutral";
      pill.textContent = "📱 Modo local (sin nube)";
      return;
    }
    if (state === "syncing") {
      pill.className = "badge badge-info";
      pill.textContent = "☁️ Sincronizando...";
    } else if (state === "error") {
      pill.className = "badge badge-warning";
      pill.textContent = "☁️ Offline (guardado local)";
    } else {
      pill.className = "badge badge-success";
      pill.textContent = "☁️ Nube Google conectada";
    }
  }

  function toIsoDate(val) {
    if (!val) return "";
    const s = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const isoMatch = s.match(/^(\d{4}-\d{2}-\d{2})T/);
    if (isoMatch) return isoMatch[1];
    const arMatch = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
    if (arMatch) return `${arMatch[3]}-${arMatch[2].padStart(2, "0")}-${arMatch[1].padStart(2, "0")}`;
    // Limpiar paréntesis de zona horaria en español ej. "(hora estándar de Argentina)" que Safari rechaza
    const cleaned = s.replace(/\s*\([^)]*\)\s*/g, " ").trim();
    const d = new Date(cleaned);
    if (!isNaN(d.getTime())) {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
    return "";
  }

  async function syncFromCloud(showMsg = true) {
    const url = getCloudUrl();
    if (!url) {
      if (showMsg) openSettings();
      return;
    }
    updateCloudStatusUI("syncing");
    try {
      const res = await fetch(url, { method: "GET" });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Error nube");

      const d = json.data || {};
      if (Array.isArray(d.stock)) {
        const cleanStock = d.stock.map(it => ({ ...it, vencimiento: toIsoDate(it.vencimiento) }));
        localStorage.setItem("secreflow_stock_enteral_v1", JSON.stringify(cleanStock));
      }
      if (Array.isArray(d.planes)) {
        localStorage.setItem("secreflow_planes_history_v1", JSON.stringify(d.planes));
      }
      if (d.facturacion) {
        localStorage.setItem("secreflow_facturacion_last_v1", JSON.stringify(d.facturacion));
      }
      if (Array.isArray(d.registro)) {
        const cleanReg = d.registro.map(r => ({
          ...r,
          fechaInicio: toIsoDate(r.fechaInicio),
          fechaFin: toIsoDate(r.fechaFin)
        }));
        localStorage.setItem("secreflow_facturacion_registro_v1", JSON.stringify(cleanReg));
      }
      if (Array.isArray(d.precios) && d.precios.length) {
        localStorage.setItem("secreflow_precios_productos_v1", JSON.stringify(d.precios));
      }
      if (Array.isArray(d.pedidos)) {
        const cleanPed = d.pedidos.map(p => ({
          ...p,
          fechaInicio: toIsoDate(p.fechaInicio),
          fechaFin: toIsoDate(p.fechaFin)
        }));
        localStorage.setItem("secreflow_pedidos_historial_v1", JSON.stringify(cleanPed));
      }
      if (d.profile) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...getProfile(), ...d.profile }));
        applyProfileUI();
      }

      if (window.StockModule && StockModule.refresh) StockModule.refresh();
      if (window.PlanesModule && PlanesModule.refresh) PlanesModule.refresh();
      if (window.FacturacionModule && FacturacionModule.refresh) FacturacionModule.refresh();
      if (window.PresupuestosModule && PresupuestosModule.refresh) PresupuestosModule.refresh();
      refreshDashboard();
      updateCloudStatusUI("ok");
      if (showMsg) toast("☁️ Sincronizado con tu Google Sheets");
    } catch (err) {
      updateCloudStatusUI("error");
      if (showMsg) toast("No se pudo conectar con la nube. Revisá la URL de Apps Script.");
    }
  }

  async function pushToCloud(type, extraData = {}) {
    const url = getCloudUrl();
    if (!url) return;
    updateCloudStatusUI("syncing");
    try {
      const body = { type, ...extraData };
      if (type === "all") {
        body.stock = JSON.parse(localStorage.getItem("secreflow_stock_enteral_v1") || "[]");
        body.planes = JSON.parse(localStorage.getItem("secreflow_planes_history_v1") || "[]");
        body.facturacion = JSON.parse(localStorage.getItem("secreflow_facturacion_last_v1") || "null");
        body.registro = JSON.parse(localStorage.getItem("secreflow_facturacion_registro_v1") || "[]");
        body.precios = JSON.parse(localStorage.getItem("secreflow_precios_productos_v1") || "[]");
        body.pedidos = JSON.parse(localStorage.getItem("secreflow_pedidos_historial_v1") || "[]");
        body.profile = getProfile();
      }
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body)
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Error guardando");
      updateCloudStatusUI("ok");
    } catch (err) {
      updateCloudStatusUI("error");
    }
  }

  function applyProfileUI() {
    const p = getProfile();
    document.getElementById("dashProfName").textContent = p.nombre;
    document.getElementById("sidebarProfInfo").innerHTML = `
      <strong>${p.nombre}</strong>
      <span>${p.titulo} · ${p.matricula}</span>
    `;
  }

  function bindSettings() {
    const open = () => openSettings();
    const close = () => document.getElementById("settingsModal").classList.remove("open");

    document.getElementById("btnOpenSettings").addEventListener("click", open);
    document.getElementById("btnOpenSettingsMobile").addEventListener("click", open);
    document.getElementById("btnCloseSettings").addEventListener("click", close);
    document.getElementById("btnCloseSettings2").addEventListener("click", close);

    document.getElementById("settingsModal").addEventListener("click", (e) => {
      if (e.target.id === "settingsModal") close();
    });

    document.getElementById("btnSaveSettings").addEventListener("click", () => {
      const profile = {
        nombre: document.getElementById("cfgNombre").value.trim() || "Lic. Javier Verde",
        titulo: document.getElementById("cfgTitulo").value.trim() || "Lic. en Nutrición",
        matricula: document.getElementById("cfgMatricula").value.trim(),
        email: document.getElementById("cfgEmail").value.trim(),
        telefono: document.getElementById("cfgTelefono").value.trim()
      };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      const key = document.getElementById("cfgGeminiKey").value.trim();
      if (key) localStorage.setItem(GEMINI_KEY, key);
      else localStorage.removeItem(GEMINI_KEY);

      const cloudUrl = document.getElementById("cfgCloudUrl").value.trim();
      if (cloudUrl) localStorage.setItem(CLOUD_URL_KEY, cloudUrl);
      else localStorage.removeItem(CLOUD_URL_KEY);

      applyProfileUI();
      updateCloudStatusUI();
      if (cloudUrl) pushToCloud("profile", { profile });
      close();
      toast("Configuración guardada");
    });

    document.getElementById("btnSyncNow").addEventListener("click", () => {
      const cloudUrl = document.getElementById("cfgCloudUrl").value.trim();
      if (cloudUrl) localStorage.setItem(CLOUD_URL_KEY, cloudUrl);
      syncFromCloud(true);
    });

    document.getElementById("btnPushAllCloud").addEventListener("click", async () => {
      const cloudUrl = document.getElementById("cfgCloudUrl").value.trim();
      if (!cloudUrl) return toast("Pegá primero la URL de tu Google Apps Script");
      localStorage.setItem(CLOUD_URL_KEY, cloudUrl);
      await pushToCloud("all");
      toast("☁️ Datos locales subidos a tu Google Sheets");
    });

    document.getElementById("btnExportBackup").addEventListener("click", exportBackup);
    document.getElementById("fileImportBackup").addEventListener("change", importBackup);
  }

  function openSettings() {
    const p = getProfile();
    document.getElementById("cfgNombre").value = p.nombre || "";
    document.getElementById("cfgTitulo").value = p.titulo || "";
    document.getElementById("cfgMatricula").value = p.matricula || "";
    document.getElementById("cfgEmail").value = p.email || "";
    document.getElementById("cfgTelefono").value = p.telefono || "";
    document.getElementById("cfgCloudUrl").value = getCloudUrl();
    document.getElementById("cfgGeminiKey").value = getGeminiKey();
    document.getElementById("settingsModal").classList.add("open");
  }

  function exportBackup() {
    const payload = {
      app: "miSecre flow",
      exportedAt: new Date().toISOString(),
      profile: getProfile(),
      planes: JSON.parse(localStorage.getItem("secreflow_planes_history_v1") || "[]"),
      stock: JSON.parse(localStorage.getItem("secreflow_stock_enteral_v1") || "[]"),
      registro: JSON.parse(localStorage.getItem("secreflow_facturacion_registro_v1") || "[]"),
      precios: JSON.parse(localStorage.getItem("secreflow_precios_productos_v1") || "[]"),
      pedidos: JSON.parse(localStorage.getItem("secreflow_pedidos_historial_v1") || "[]"),
      facturacion: JSON.parse(localStorage.getItem("secreflow_facturacion_last_v1") || "null")
    };
    downloadFile(JSON.stringify(payload, null, 2), `MiSecreFlow_Backup_${new Date().toISOString().slice(0, 10)}.json`, "application/json");
    toast("Backup JSON descargado");
  }

  async function importBackup(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data.profile) localStorage.setItem(PROFILE_KEY, JSON.stringify(data.profile));
      if (Array.isArray(data.planes)) localStorage.setItem("secreflow_planes_history_v1", JSON.stringify(data.planes));
      if (Array.isArray(data.stock)) localStorage.setItem("secreflow_stock_enteral_v1", JSON.stringify(data.stock));
      if (Array.isArray(data.registro)) localStorage.setItem("secreflow_facturacion_registro_v1", JSON.stringify(data.registro));
      if (Array.isArray(data.precios)) localStorage.setItem("secreflow_precios_productos_v1", JSON.stringify(data.precios));
      if (Array.isArray(data.pedidos)) localStorage.setItem("secreflow_pedidos_historial_v1", JSON.stringify(data.pedidos));
      if (data.facturacion) localStorage.setItem("secreflow_facturacion_last_v1", JSON.stringify(data.facturacion));
      toast("Backup restaurado correctamente. Recargando...");
      setTimeout(() => location.reload(), 700);
    } catch {
      toast("El archivo JSON no es válido");
    }
  }

  function refreshDashboard() {
    const planes = PlanesModule.getHistory();
    const stock = StockModule.getSortedStock();
    const fact = FacturacionModule.getLastSummary();

    document.getElementById("kpiPlanesCount").textContent = planes.length;

    const totalUnidades = stock.reduce((s, i) => s + (i.cantidad || 0), 0);
    const criticos = stock.filter(i => {
      const st = StockModule.getExpiryStatus(i.vencimiento);
      return st.days <= 60;
    });

    document.getElementById("kpiStockTotal").textContent = totalUnidades;
    document.getElementById("kpiStockTipos").textContent = `${stock.length} lotes activos`;
    document.getElementById("kpiStockCritico").textContent = criticos.length;

    if (fact) {
      document.getElementById("kpiFactPendientes").textContent = `${fact.missingLiq} pend.`;
      document.getElementById("kpiFactSub").textContent = `${fact.matched} conciliados (${fact.date})`;
    }

    // Últimos planes
    const recentPlansEl = document.getElementById("dashRecentPlans");
    if (!planes.length) {
      recentPlansEl.innerHTML = `<div class="empty-state" style="padding:20px;">Todavía no guardaste planes. Creá el primero en <strong>Planes Alimentarios</strong>.</div>`;
    } else {
      recentPlansEl.innerHTML = planes.slice(0, 4).map(p => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--border); gap:8px;">
          <div>
            <strong style="font-size:14px;">${p.nombre}</strong>
            <div style="font-size:12px; color:var(--text-light);">${p.perfilNombre} · ${p.kcalObj} kcal · ${p.fecha}</div>
          </div>
          <button class="btn btn-soft btn-sm" onclick="App.navigate('planes'); PlanesModule.loadFromHistory('${p.id}');">Abrir</button>
        </div>
      `).join("");
    }

    // Próximos vencimientos
    const expEl = document.getElementById("dashExpiringStock");
    if (!stock.length) {
      expEl.innerHTML = `<div class="empty-state" style="padding:20px;">Sin fórmulas cargadas aún. Dictá tu stock en <strong>Stock Enteral</strong>.</div>`;
    } else {
      expEl.innerHTML = stock.slice(0, 4).map(it => {
        const st = StockModule.getExpiryStatus(it.vencimiento);
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--border); gap:8px;">
            <div>
              <strong style="font-size:14px;">${it.nombre} (${it.cantidad} u.)</strong>
              <div style="font-size:12px; color:var(--text-light);">${it.categoria} · Vto: ${StockModule.formatDateAR(it.vencimiento)}</div>
            </div>
            <span class="badge badge-${st.level}">${st.label}</span>
          </div>
        `;
      }).join("");
    }
  }

  function printView(viewId) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("print-target"));
    const el = document.getElementById(viewId);
    if (el) el.classList.add("print-target");
    window.print();
    setTimeout(() => {
      if (el) el.classList.remove("print-target");
    }, 500);
  }

  function downloadFile(content, filename, mimeType) {
    const blob = new Blob(["\uFEFF" + content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  document.addEventListener("DOMContentLoaded", init);

  function parseClinicSystemText(raw) {
    if (!raw || !raw.trim()) return null;
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const result = {
      dni: "",
      paciente: "",
      fechaNac: "",
      edad: "",
      sexo: "",
      afiliado: "",
      obraSocial: "",
      plan: ""
    };

    // 1) DNI: después de "D.N.I." o "DNI" (tolera ceros a la izquierda ej. 004824322 -> 4.824.322)
    const dniBlock = raw.match(/D\.?\s*N\.?\s*I\.?[\s:\-]*(\d{6,10})/i);
    if (dniBlock) {
      const cleanDigits = dniBlock[1].replace(/^0+/, "") || dniBlock[1];
      if (cleanDigits.length === 8) result.dni = `${cleanDigits.slice(0, 2)}.${cleanDigits.slice(2, 5)}.${cleanDigits.slice(5)}`;
      else if (cleanDigits.length === 7) result.dni = `${cleanDigits.slice(0, 1)}.${cleanDigits.slice(1, 4)}.${cleanDigits.slice(4)}`;
      else result.dni = cleanDigits;
    }

    // 2) Fecha Nac. (DD/MM/YYYY -> YYYY-MM-DD)
    const fnMatch = raw.match(/Fecha\s*Nac\.?\s*[:\-]?\s*(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/i);
    if (fnMatch) {
      result.fechaNac = `${fnMatch[3]}-${fnMatch[2].padStart(2, "0")}-${fnMatch[1].padStart(2, "0")}`;
    }

    // 3) Edad
    const edadMatch = raw.match(/Edad\s*[:\-]?\s*(\d{1,3})\b/i);
    if (edadMatch) {
      result.edad = `${edadMatch[1]} años`;
    }

    // 4) Sexo
    const sexoMatch = raw.match(/Sexo\s*[:\-]?\s*(Femenino|Masculino|F|M)\b/i);
    if (sexoMatch) {
      const s = sexoMatch[1].toUpperCase();
      result.sexo = (s === "F" || s === "FEMENINO") ? "Femenino" : "Masculino";
    }

    // 5) Nº Afiliado
    const afilMatch = raw.match(/N[º°o]?\s*\.?\s*Afiliado\s*[:\-]?\s*([A-Za-z0-9\-\/]+)/i);
    if (afilMatch) {
      result.afiliado = afilMatch[1].trim();
    }

    // 6) Financ. / Obra Social / Mutual
    const finMatch = raw.match(/(?:Financ\.?|Obra\s*Social|Mutual)\s*[:\-]?\s*([^\t\r\n]+)/i);
    if (finMatch) {
      result.obraSocial = finMatch[1].trim();
    }

    // 7) Plan
    const planMatch = raw.match(/Plan\s*[:\-]?\s*([^\t\r\n]+)/i);
    if (planMatch) {
      result.plan = planMatch[1].trim();
    }

    // 8) Nombre del paciente: línea puramente alfabética (ej. "CODO  MARIA CECILIA") antes de Fecha Nac.
    for (const line of lines) {
      if (/^(D\.?N\.?I\.?|Fecha|Edad|Sexo|Financ|Plan|N[º°o]|Obra|Mutual)/i.test(line)) continue;
      if (/^\d+$/.test(line.replace(/[\s.\-]/g, ""))) continue;
      if (line.includes(":") || line.includes("\t")) continue;
      const cleanName = line.replace(/\s+/g, " ").trim();
      const words = cleanName.split(" ").filter(w => /^[a-zA-ZÁÉÍÓÚáéíóúÑñ.'-]{2,}$/.test(w));
      if (words.length >= 2) {
        result.paciente = cleanName;
        break;
      }
    }

    return result;
  }

  return { navigate, getProfile, getGeminiKey, openSettings, refreshDashboard, printView, downloadFile, toast, syncFromCloud, pushToCloud, parseClinicSystemText, toIsoDate };
})();
