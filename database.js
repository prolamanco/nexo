// ===== MÓDULO EXPERIMENTAL: BASE DE DATOS (LECTOR ONEDRIVE .XLSX 100% LOCAL Y POR EXPEDIENTE) =====
(() => {
  const escH = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IDB_NAME = "nexo_db_v1", IDB_STORE = "files", IDB_KEY = "active_xlsx";

  // Crea sección principal #vDb dentro de #deskMainStage (junto a #vForm / #vSet)
  const vDb = document.createElement("section");
  vDb.id = "vDb";
  vDb.hidden = true;
  const stage = $("#deskMainStage") || $("#vDra")?.parentNode;
  if (stage) stage.appendChild(vDb);

  let state = {
    fileName: "",
    loadedAt: "",
    wb: null,
    model: null,
    mode: "exp", // "exp" | "sheet"
    selectedExp: "",
    expQuery: "",
    qFilter: "",
    showEmpty: false,
    sheetIdx: 0,
    sheetQuery: ""
  };

  // ---------- IndexedDB local (solo en este navegador) ----------
  function idbOpen() {
    return new Promise((res, rej) => {
      if (!window.indexedDB || location.protocol === "file:") return rej(new Error("IndexedDB no disponible"));
      let done = false;
      const tmr = setTimeout(() => { if (!done) { done = true; rej(new Error("IndexedDB timeout")); } }, 600);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => { if (!done) { done = true; clearTimeout(tmr); res(req.result); } else { try { req.result.close(); } catch (_) {} } };
        req.onerror = () => { if (!done) { done = true; clearTimeout(tmr); rej(req.error); } };
        req.onblocked = () => { if (!done) { done = true; clearTimeout(tmr); rej(new Error("IndexedDB blocked")); } };
      } catch (e) {
        if (!done) { done = true; clearTimeout(tmr); rej(e); }
      }
    });
  }
  async function idbSave(rec) {
    try {
      const db = await idbOpen();
      await new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(rec, IDB_KEY);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
      db.close();
    } catch (e) {}
  }
  async function idbLoad() {
    try {
      const db = await idbOpen();
      const rec = await new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
        req.onsuccess = () => res(req.result || null);
        req.onerror = () => rej(req.error);
      });
      db.close();
      return rec;
    } catch (e) { return null; }
  }
  async function idbClear() {
    try {
      const db = await idbOpen();
      await new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(IDB_KEY);
        tx.oncomplete = () => res();
        tx.onerror = () => rej(tx.error);
      });
      db.close();
    } catch (e) {}
  }

  // ---------- Descompresor ZIP (Directorio Central + DecompressionStream deflate-raw) ----------
  async function unzipXlsx(arrayBuffer) {
    const u8 = new Uint8Array(arrayBuffer);
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const dec = new TextDecoder("utf-8");

    let eocd = -1;
    const minOff = Math.max(0, u8.length - 65560);
    for (let i = u8.length - 22; i >= minOff; i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("El archivo no es un Excel .xlsx válido (ZIP inválido).");

    const cdCount = dv.getUint16(eocd + 10, true);
    const cdOffset = dv.getUint32(eocd + 16, true);
    const entries = {};
    let p = cdOffset;
    for (let i = 0; i < cdCount && p + 46 <= u8.length; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true);
      const compSize = dv.getUint32(p + 20, true);
      const nameLen = dv.getUint16(p + 28, true);
      const extraLen = dv.getUint16(p + 30, true);
      const cmtLen = dv.getUint16(p + 32, true);
      const localOff = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nameLen));
      entries[name] = { method, compSize, localOff };
      p += 46 + nameLen + extraLen + cmtLen;
    }

    async function readText(entryName) {
      const e = entries[entryName];
      if (!e) return "";
      const lhNameLen = dv.getUint16(e.localOff + 26, true);
      const lhExtraLen = dv.getUint16(e.localOff + 28, true);
      const dataStart = e.localOff + 30 + lhNameLen + lhExtraLen;
      const slice = u8.subarray(dataStart, dataStart + e.compSize);
      if (e.method === 0) return dec.decode(slice);
      if (e.method === 8) {
        if (typeof DecompressionStream !== "function") {
          throw new Error("Tu navegador no soporta DecompressionStream para leer .xlsx localmente.");
        }
        const ds = new DecompressionStream("deflate-raw");
        const buf = await new Response(new Blob([slice]).stream().pipeThrough(ds)).arrayBuffer();
        return dec.decode(new Uint8Array(buf));
      }
      throw new Error("Método de compresión ZIP no soportado: " + e.method);
    }

    return { entries, readText };
  }

  // ---------- Conversión de Colores OOXML + Fechas/Horas Excel ----------
  function rgbToHls(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h, l, s];
  }
  function hue2rgb(p, q, t) {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  }
  function hlsToRgb(h, l, s) {
    if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return [
      Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      Math.round(hue2rgb(p, q, h) * 255),
      Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    ];
  }
  function applyTint(hex6, tint) {
    if (!hex6 || hex6.length !== 6) return "";
    let r = parseInt(hex6.slice(0, 2), 16), g = parseInt(hex6.slice(2, 4), 16), b = parseInt(hex6.slice(4, 6), 16);
    const t = Number(tint || 0);
    if (t) {
      let [h, l, s] = rgbToHls(r, g, b);
      l = t < 0 ? l * (1 + t) : l * (1 - t) + t;
      l = Math.max(0, Math.min(1, l));
      [r, g, b] = hlsToRgb(h, l, s);
    }
    return "#" + [r, g, b].map(x => ("0" + Math.max(0, Math.min(255, x)).toString(16)).slice(-2)).join("").toUpperCase();
  }

  function colToIdx(letters) {
    let n = 0;
    for (let i = 0; i < letters.length; i++) n = n * 26 + (letters.charCodeAt(i) - 64);
    return n - 1;
  }
  function idxToCol(idx) {
    let s = "", n = idx + 1;
    while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function parseRef(ref) {
    const m = /^([A-Z]+)(\d+)$/i.exec(ref || "");
    return m ? { c: colToIdx(m[1].toUpperCase()), r: parseInt(m[2], 10) - 1 } : null;
  }

  function excelSerialToDateStr(num) {
    if (num < 1 || num > 120000) return "";
    const days = num > 60 ? Math.floor(num) - 25569 : Math.floor(num) - 25568;
    const d = new Date(days * 86400000);
    if (isNaN(d.getTime())) return "";
    const dd = String(d.getUTCDate()).padStart(2, "0");
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const yy = d.getUTCFullYear();
    return `${dd}/${mm}/${yy}`;
  }
  function excelFractionToTimeStr(num) {
    const frac = num - Math.floor(num);
    const totalMin = Math.round(frac * 1440) % 1440;
    const hh = String(Math.floor(totalMin / 60)).padStart(2, "0");
    const mm = String(totalMin % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }
  function cleanNumericText(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return String(v);
    const s = String(v);
    if (/\.\d{8,}/.test(s) || /e[-+]?\d+/i.test(s)) {
      return String(Math.round(n * 1e6) / 1e6);
    }
    return s;
  }

  function formatCellValue(rawVal, styleInfo, rawType) {
    if (rawVal === null || rawVal === undefined || rawVal === "") return "";
    if (rawType === "s" || rawType === "inlineStr" || rawType === "str" || rawType === "e") return String(rawVal).trim();
    if (rawType === "b") return rawVal === "1" ? "SÍ" : "NO";
    const num = Number(rawVal);
    if (!Number.isFinite(num)) return String(rawVal).trim();
    if (styleInfo) {
      if (styleInfo.isTime && num >= 0 && num < 2) return excelFractionToTimeStr(num);
      if (styleInfo.isDate && num >= 1000 && num < 100000) {
        const dStr = excelSerialToDateStr(num);
        const frac = num - Math.floor(num);
        return frac > 0.0007 ? `${dStr} ${excelFractionToTimeStr(num)}` : dStr;
      }
    }
    return cleanNumericText(rawVal);
  }

  function isDateFormatCode(code) {
    if (!code) return false;
    const cleaned = String(code).replace(/\[[^\]]*\]/g, "").replace(/"[^"]*"/g, "");
    return /[yd]/i.test(cleaned) && !/^0+(\.0+)?$/.test(cleaned);
  }
  function isTimeFormatCode(code) {
    if (!code) return false;
    const cleaned = String(code).replace(/\[[^\]]*\]/g, "").replace(/"[^"]*"/g, "");
    return /[hs]/i.test(cleaned) && !/[yd]/i.test(cleaned);
  }

  // ---------- Parser Principal .XLSX ----------
  async function parseXlsxBuffer(arrayBuffer) {
    const zip = await unzipXlsx(arrayBuffer);
    const parser = new DOMParser();

    // 1. Workbook y relaciones
    const wbTxt = await zip.readText("xl/workbook.xml");
    const relsTxt = await zip.readText("xl/_rels/workbook.xml.rels");
    const wbDoc = parser.parseFromString(wbTxt, "application/xml");
    const relsDoc = parser.parseFromString(relsTxt, "application/xml");
    const relMap = {};
    relsDoc.querySelectorAll("Relationship").forEach(el => {
      relMap[el.getAttribute("Id")] = el.getAttribute("Target");
    });

    // 2. SharedStrings
    const ss = [];
    const ssTxt = await zip.readText("xl/sharedStrings.xml");
    if (ssTxt) {
      const ssDoc = parser.parseFromString(ssTxt, "application/xml");
      const sis = ssDoc.getElementsByTagName("si");
      for (let i = 0; i < sis.length; i++) {
        const ts = sis[i].getElementsByTagName("t");
        let txt = "";
        for (let j = 0; j < ts.length; j++) txt += ts[j].textContent || "";
        ss.push(txt);
      }
    }

    // 3. Theme1 colors (0:dk1, 1:lt1, 2:dk2, 3:lt2, 4..9:accent1..6, 10:hlink, 11:folHlink)
    const themeBase = ["000000", "FFFFFF", "1F497D", "EEECE1", "4F81BD", "C0504D", "9BBB59", "8064A2", "4BACC6", "F79646", "0000FF", "800080"];
    const thTxt = await zip.readText("xl/theme/theme1.xml");
    if (thTxt) {
      const thDoc = parser.parseFromString(thTxt, "application/xml");
      const scheme = thDoc.getElementsByTagName("a:clrScheme")[0] || thDoc.getElementsByTagName("clrScheme")[0];
      if (scheme) {
        const order = ["lt1", "dk1", "lt2", "dk2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"];
        // Nota OOXML: en styles.xml el índice theme=0 es lt1 y theme=1 es dk1 (o dk1/lt1 en algunos temas, clrScheme suele listar dk1, lt1, dk2, lt2)
        const idxMap = { lt1: 0, dk1: 1, lt2: 2, dk2: 3, accent1: 4, accent2: 5, accent3: 6, accent4: 7, accent5: 8, accent6: 9, hlink: 10, folHlink: 11 };
        for (const key of order) {
          const node = scheme.getElementsByTagName("a:" + key)[0] || scheme.getElementsByTagName(key)[0];
          if (!node) continue;
          const srgb = node.getElementsByTagName("a:srgbClr")[0] || node.getElementsByTagName("srgbClr")[0];
          const sys = node.getElementsByTagName("a:sysClr")[0] || node.getElementsByTagName("sysClr")[0];
          const val = (srgb && srgb.getAttribute("val")) || (sys && sys.getAttribute("lastClr"));
          if (val && /^[0-9A-F]{6}$/i.test(val)) themeBase[idxMap[key]] = val.toUpperCase();
        }
      }
    }

    // 4. Styles (numFmts + fills + cellXfs)
    const xfs = [];
    const stTxt = await zip.readText("xl/styles.xml");
    if (stTxt) {
      const stDoc = parser.parseFromString(stTxt, "application/xml");
      const customFmts = {};
      stDoc.querySelectorAll("numFmts > numFmt").forEach(el => {
        customFmts[Number(el.getAttribute("numFmtId"))] = el.getAttribute("formatCode") || "";
      });
      const fills = [];
      const fillsEl = stDoc.getElementsByTagName("fills")[0];
      if (fillsEl) {
        const fNodes = fillsEl.getElementsByTagName("fill");
        for (let i = 0; i < fNodes.length; i++) {
          const pf = fNodes[i].getElementsByTagName("patternFill")[0];
          const pat = pf ? (pf.getAttribute("patternType") || "") : "";
          let fillHex = "";
          if (pf && pat === "solid") {
            const fg = pf.getElementsByTagName("fgColor")[0];
            if (fg) {
              const rgb = fg.getAttribute("rgb");
              const th = fg.getAttribute("theme");
              const tint = fg.getAttribute("tint");
              if (rgb && rgb.length >= 6) {
                fillHex = "#" + rgb.slice(-6).toUpperCase();
              } else if (th !== null && th !== "") {
                const base = themeBase[Number(th)] || "";
                if (base) fillHex = applyTint(base, tint);
              }
            }
          }
          fills.push({ pat, fillHex });
        }
      }
      const xfsEl = stDoc.getElementsByTagName("cellXfs")[0];
      if (xfsEl) {
        const xNodes = xfsEl.getElementsByTagName("xf");
        for (let i = 0; i < xNodes.length; i++) {
          const fmtId = Number(xNodes[i].getAttribute("numFmtId") || 0);
          const fillId = Number(xNodes[i].getAttribute("fillId") || 0);
          const fmtCode = customFmts[fmtId] || "";
          const isBuiltInDate = (fmtId >= 14 && fmtId <= 17) || fmtId === 22 || (fmtId >= 27 && fmtId <= 36) || (fmtId >= 50 && fmtId <= 58);
          const isBuiltInTime = (fmtId >= 18 && fmtId <= 21) || (fmtId >= 45 && fmtId <= 47);
          const isDate = isBuiltInDate || isDateFormatCode(fmtCode);
          const isTime = isBuiltInTime || isTimeFormatCode(fmtCode);
          const fillObj = fills[fillId] || { pat: "", fillHex: "" };
          xfs.push({ fmtId, isDate, isTime, fillId, fillHex: fillObj.fillHex });
        }
      }
    }

    // 5. Leer todas las hojas
    const sheets = [];
    const shNodes = wbDoc.getElementsByTagName("sheet");
    for (let i = 0; i < shNodes.length; i++) {
      const shEl = shNodes[i];
      const name = shEl.getAttribute("name") || ("Hoja " + (i + 1));
      const hidden = shEl.getAttribute("state") === "hidden" || shEl.getAttribute("state") === "veryHidden";
      const rId = shEl.getAttribute("r:id") || shEl.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
      let target = relMap[rId] || "";
      if (target.startsWith("/")) target = target.slice(1);
      else if (target && !target.startsWith("xl/")) target = "xl/" + target;
      const shTxt = target ? await zip.readText(target) : "";
      if (!shTxt) continue;

      const shDoc = parser.parseFromString(shTxt, "application/xml");
      const merges = [];
      const mcEls = shDoc.getElementsByTagName("mergeCell");
      for (let m = 0; m < mcEls.length; m++) {
        const ref = mcEls[m].getAttribute("ref") || "";
        const parts = ref.split(":");
        if (parts.length === 2) {
          const p1 = parseRef(parts[0]), p2 = parseRef(parts[1]);
          if (p1 && p2) merges.push({ r1: p1.r, c1: p1.c, r2: p2.r, c2: p2.c });
        }
      }

      const rowMap = {}; // rIdx -> sparse array of { v, bg, raw }
      let maxR = 0, maxC = 0;
      const rowNodes = shDoc.getElementsByTagName("row");
      for (let ri = 0; ri < rowNodes.length; ri++) {
        const rowEl = rowNodes[ri];
        const rNum = parseInt(rowEl.getAttribute("r") || (ri + 1), 10) - 1;
        if (rNum > maxR) maxR = rNum;
        const cNodes = rowEl.getElementsByTagName("c");
        const cells = rowMap[rNum] || {};
        for (let ci = 0; ci < cNodes.length; ci++) {
          const cEl = cNodes[ci];
          const parsed = parseRef(cEl.getAttribute("r"));
          const cIdx = parsed ? parsed.c : ci;
          if (cIdx > maxC) maxC = cIdx;
          const t = cEl.getAttribute("t") || "";
          const sAttr = cEl.getAttribute("s");
          const st = sAttr !== null ? xfs[Number(sAttr)] : null;
          let rawVal = "";
          if (t === "inlineStr") {
            const isTs = cEl.getElementsByTagName("t");
            for (let k = 0; k < isTs.length; k++) rawVal += isTs[k].textContent || "";
          } else {
            const vEl = cEl.getElementsByTagName("v")[0];
            if (vEl) {
              rawVal = vEl.textContent || "";
              if (t === "s") rawVal = ss[Number(rawVal)] ?? "";
            }
          }
          const txt = formatCellValue(rawVal, st, t);
          const bg = st ? st.fillHex : "";
          if (txt !== "" || bg) {
            cells[cIdx] = { v: txt, bg, s: sAttr !== null ? Number(sAttr) : -1, raw: rawVal };
          }
        }
        rowMap[rNum] = cells;
      }

      sheets.push({ name, hidden, maxR: maxR + 1, maxC: maxC + 1, rowMap, merges });
    }

    return { sheets };
  }

  // ---------- Modelo Inteligente INISA (CRMxx <-> CRBxx, Control UCR, IMC y Hojas) ----------
  const norm = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const expNum = id => { const m = /(\d+)/.exec(String(id || "")); return m ? parseInt(m[1], 10) : 999999; };

  function classifyColorHex(hex, legendMap) {
    if (!hex) return null;
    const h = hex.toUpperCase();
    if (legendMap && legendMap[h]) return legendMap[h];
    const r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16);
    if (r >= 240 && g >= 240 && b >= 240) return null; // blanco / cebra muy suave
    if (r > 195 && g < 120 && b < 120) return { label: "Incompleto", bg: h, cls: "ucr-red" };
    if (g > r + 15 && g > b + 15 && g > 140) return { label: "Completo", bg: h, cls: "ucr-green" };
    if (r > 205 && g > 155 && b < 150) return { label: "Pendiente de visita", bg: h, cls: "ucr-orange" };
    if (b > r + 25 && b > 140) return { label: "Pendiente de análisis", bg: h, cls: "ucr-blue" };
    if (r > 195 && b > 125 && g < 135) return { label: "Perdido", bg: h, cls: "ucr-pink" };
    if (Math.abs(r - g) <= 14 && Math.abs(g - b) <= 14 && r >= 85 && r <= 185) return { label: "Se retiró", bg: h, cls: "ucr-gray" };
    return { label: "", bg: h, cls: "ucr-other" };
  }

  function buildSheetHeaders(sh, dataStartRow) {
    // Rellenar horizontalmente merges en filas de encabezado para heredar títulos de bloque
    const hdrGrid = [];
    const hRows = Math.max(1, Math.min(4, dataStartRow));
    for (let r = 0; r < hRows; r++) {
      hdrGrid[r] = [];
      const row = sh.rowMap[r] || {};
      for (let c = 0; c < sh.maxC; c++) {
        hdrGrid[r][c] = row[c]?.v ? String(row[c].v).replace(/\s+/g, " ").trim() : "";
      }
    }
    for (const m of (sh.merges || [])) {
      if (m.r1 < hRows) {
        const val = hdrGrid[m.r1][m.c1] || "";
        if (val) {
          for (let r = m.r1; r <= Math.min(hRows - 1, m.r2); r++) {
            for (let c = m.c1; c <= m.c2; c++) {
              if (!hdrGrid[r][c]) hdrGrid[r][c] = val;
            }
          }
        }
      }
    }
    const headers = [];
    for (let c = 0; c < sh.maxC; c++) {
      const parts = [];
      for (let r = 0; r < hRows; r++) {
        const v = (hdrGrid[r][c] || "").trim();
        if (v && parts[parts.length - 1] !== v) parts.push(v);
      }
      headers[c] = parts.length ? parts.join(" · ") : ("Col " + idxToCol(c));
    }
    return headers;
  }

  function formatFieldSmart(label, val, cellObj) {
    if (val === "" || val === null || val === undefined) return "";
    // Respaldo heurístico por si una celda de fecha/hora vino sin style numFmtId
    if (cellObj && cellObj.raw !== "" && !isNaN(Number(cellObj.raw))) {
      const n = Number(cellObj.raw);
      const nl = norm(label);
      if (/\b(fecha|nacimiento)\b/.test(nl) && n > 20000 && n < 80000 && !String(val).includes("/")) {
        return excelSerialToDateStr(n);
      }
      if (/\b(hora|tiempo)\b/.test(nl) && n >= 0 && n < 1 && !String(val).includes(":")) {
        return excelFractionToTimeStr(n);
      }
    }
    return String(val);
  }

  function bmiCategory(v) {
    const n = Number(v);
    if (!Number.isFinite(n) || n <= 0) return "";
    if (n < 18.5) return "Bajo peso";
    if (n < 25) return "Normal";
    if (n < 30) return "Sobrepeso";
    return "Obesidad";
  }

  function buildInisaModel(wb) {
    const sheets = wb.sheets || [];
    const findSheet = kw => sheets.find(s => norm(s.name).includes(kw));

    const shEstado = findSheet("estado de datos general");
    const shControl = findSheet("control de datos ucr");
    const shImc = findSheet("imc");
    const shC2 = findSheet("cuestionario 2");

    // 1. Leyenda de colores dinámica desde Control de Datos UCR (cols P-Q)
    const legendMap = {};
    const legendItems = [];
    if (shControl) {
      for (let r = 0; r < Math.min(20, shControl.maxR); r++) {
        const row = shControl.rowMap[r] || {};
        const p = row[15], q = row[16]; // Col P=15, Q=16
        if (p && p.bg && q && q.v) {
          const hex = p.bg.toUpperCase();
          const st = classifyColorHex(hex, null) || { cls: "ucr-other" };
          const obj = { label: String(q.v).trim(), bg: hex, cls: st.cls };
          legendMap[hex] = obj;
          legendItems.push(obj);
        }
      }
    }

    // 2. Relación CRB <-> CRM desde Cuestionario 2 (Col A = CRB, Col C = CRM) + respaldo numérico
    const crbToCrm = {}, crmToCrb = {};
    if (shC2) {
      for (let r = 0; r < shC2.maxR; r++) {
        const row = shC2.rowMap[r] || {};
        const a = String(row[0]?.v || "").trim().toUpperCase();
        const c = String(row[2]?.v || "").trim().toUpperCase();
        if (/^CRB\d+$/i.test(a) && /^CRM\d+$/i.test(c)) {
          crbToCrm[a] = c;
          crmToCrb[c] = a;
        }
      }
    }

    // 3. Indexar todos los expedientes CRM.. y CRB..
    const expMap = {}; // canonicalId ("CRM01") -> perfil completo
    function ensureExp(rawId) {
      const idUp = String(rawId || "").trim().toUpperCase();
      if (!/^CR[MB]\d+$/i.test(idUp)) return null;
      let canon = idUp;
      if (idUp.startsWith("CRB")) {
        canon = crbToCrm[idUp] || ("CRM" + idUp.slice(3));
        if (!crmToCrb[canon]) crmToCrb[canon] = idUp;
      }
      if (!expMap[canon]) {
        expMap[canon] = {
          id: canon,
          crbId: crmToCrb[canon] || ("CRB" + canon.slice(3)),
          estado: null,
          control: [],
          imc: null,
          sheets: []
        };
      }
      return expMap[canon];
    }

    // 4. Poblar Estado General
    if (shEstado) {
      for (let r = 1; r < shEstado.maxR; r++) {
        const row = shEstado.rowMap[r] || {};
        const id = String(row[0]?.v || "").trim();
        const ex = ensureExp(id);
        if (!ex) continue;
        ex.estado = {
          info: row[1]?.v || "",
          activo: row[2]?.v || "",
          ucr: row[3]?.v || "",
          redcap: row[4]?.v || ""
        };
      }
    }

    // 5. Poblar Control de Datos UCR (cols B..N = 1..13)
    if (shControl) {
      const hdrRow = shControl.rowMap[0] || {};
      const cols = [];
      for (let c = 1; c <= Math.min(13, shControl.maxC - 1); c++) {
        const nm = String(hdrRow[c]?.v || "").replace(/\s+/g, " ").trim();
        if (nm) cols.push({ c, name: nm });
      }
      for (let r = 1; r < shControl.maxR; r++) {
        const row = shControl.rowMap[r] || {};
        const id = String(row[0]?.v || "").trim();
        const ex = ensureExp(id);
        if (!ex) continue;
        ex.control = cols.map(col => {
          const cell = row[col.c];
          const clsObj = cell?.bg ? classifyColorHex(cell.bg, legendMap) : null;
          const valTxt = cell?.v && cell.v !== "t" ? cell.v : "";
          return {
            name: col.name,
            status: clsObj?.label || valTxt || (cell?.bg ? "Marcado" : "Sin registro"),
            bg: clsObj?.bg || cell?.bg || "",
            cls: clsObj?.cls || (cell?.bg ? "ucr-other" : "ucr-none")
          };
        });
      }
    }

    // 6. Poblar IMC y Promedios (cols A..F y AA..AJ)
    if (shImc) {
      for (let r = 1; r < shImc.maxR; r++) {
        const row = shImc.rowMap[r] || {};
        const id = String(row[0]?.v || "").trim();
        const ex = ensureExp(id);
        if (!ex) continue;
        const fmtN = (v, d = 2) => {
          const n = Number(v);
          return Number.isFinite(n) && n > 0 ? n.toFixed(d) : "";
        };
        const imcPre = fmtN(row[1]?.v, 2);
        const imc1 = fmtN(row[2]?.v, 2);
        const imc2 = fmtN(row[3]?.v, 2);
        const imc3 = fmtN(row[4]?.v, 2);
        const imc4 = fmtN(row[5]?.v, 2);
        // Cols AA(26)..AJ(35) pesos y estaturas promedio
        const p1 = fmtN(row[26]?.v, 1), e1 = fmtN(row[27]?.v, 2);
        const p2 = fmtN(row[28]?.v, 1), e2 = fmtN(row[29]?.v, 2);
        const p3 = fmtN(row[30]?.v, 1), e3 = fmtN(row[31]?.v, 2);
        const p4 = fmtN(row[32]?.v, 1), e4 = fmtN(row[33]?.v, 2);
        const pPre = fmtN(row[34]?.v, 1), ePre = fmtN(row[35]?.v, 2);
        const refImc = imc4 || imc3 || imc2 || imc1 || imcPre;
        ex.imc = {
          category: bmiCategory(imcPre || refImc),
          visits: [
            { label: "Antes embarazo", imc: imcPre, peso: pPre, estatura: ePre },
            { label: "1ª visita", imc: imc1, peso: p1, estatura: e1 },
            { label: "2ª visita", imc: imc2, peso: p2, estatura: e2 },
            { label: "3ª visita", imc: imc3, peso: p3, estatura: e3 },
            { label: "4ª visita (Post)", imc: imc4, peso: p4, estatura: e4 }
          ]
        };
      }
    }

    // 7. Extraer datos de TODAS las demás hojas clínicas (Cuestionarios, Antropometrías, Agua Corporal)
    const sheetMetaList = [];
    for (let si = 0; si < sheets.length; si++) {
      const sh = sheets[si];
      let dataStartRow = 1;
      for (let r = 0; r < Math.min(8, sh.maxR); r++) {
        const c0 = String(sh.rowMap[r]?.[0]?.v || "").trim();
        if (/^CR[MB]\d+$/i.test(c0)) { dataStartRow = r; break; }
      }
      const headers = buildSheetHeaders(sh, dataStartRow);
      sheetMetaList.push({ idx: si, name: sh.name, hidden: sh.hidden, dataStartRow, headers, sheet: sh });

      const nName = norm(sh.name);
      if (sh === shEstado || sh === shControl || sh === shImc || nName === "listas") continue;

      for (let r = dataStartRow; r < sh.maxR; r++) {
        const row = sh.rowMap[r] || {};
        const c0 = String(row[0]?.v || "").trim().toUpperCase();
        const ex = ensureExp(c0);
        if (!ex) continue;

        const fields = [];
        for (let c = 0; c < sh.maxC; c++) {
          const hdr = headers[c] || ("Col " + idxToCol(c));
          // Limpiar prefijos accidentales "t" de algunos encabezados de Excel
          const cleanHdr = hdr.replace(/^t(?=[A-ZÁÉÍÓÚ])/, "").replace(/\s*·\s*t$/, "").trim();
          const cell = row[c];
          const val = formatFieldSmart(cleanHdr, cell ? cell.v : "", cell);
          fields.push({ col: idxToCol(c), label: cleanHdr, value: val });
        }
        const filledCount = fields.filter(f => f.value !== "").length;
        if (filledCount > 0) {
          ex.sheets.push({
            sheetName: sh.name,
            participantId: c0,
            isBaby: c0.startsWith("CRB"),
            filledCount,
            fields
          });
        }
      }
    }

    const expedientes = Object.values(expMap).sort((a, b) => expNum(a.id) - expNum(b.id));
    return { expedientes, expMap, legendItems, sheetMetaList };
  }

  // ---------- Renderizado UI de #vDb ----------
  function renderUploadCard() {
    return `<div class="card db-upload-card" id="dbDropZone">
      <div class="db-upload-ico">📊</div>
      <h3>Base de datos en OneDrive (.xlsx)</h3>
      <p class="mu">Selecciona o arrastra tu archivo Excel descargado de OneDrive. Se analiza <b>100% en este dispositivo</b> (ningún dato clínico sale de tu navegador).</p>
      <div class="row" style="justify-content:center;gap:10px;margin-top:14px;flex-wrap:wrap">
        <label class="btn" style="width:auto;cursor:pointer">
          Seleccionar Excel (.xlsx)
          <input type="file" id="dbFileIn" accept=".xlsx" hidden>
        </label>
      </div>
      <p class="mu s" style="margin-top:10px">Compatible con las pestañas actuales (Control UCR, IMC, Cuestionarios, Antropometría y Agua Corporal).</p>
    </div>`;
  }

  function renderExpedienteDetail(ex) {
    if (!ex) return '<div class="card"><p class="mu">Selecciona un expediente de la lista para ver todo su historial.</p></div>';

    // 1. Resumen Visitas y Control UCR (PRIMERO)
    const ctrl = ex.control || [];
    const compCnt = ctrl.filter(x => x.cls === "ucr-green").length;
    const totCtrl = ctrl.length || 12;
    const pct = totCtrl ? Math.round((compCnt / totCtrl) * 100) : 0;

    const est = ex.estado || {};
    const statusPills = ctrl.length ? `<div class="db-ctrl-grid">${ctrl.map(item => `
      <div class="db-ctrl-item ${escH(item.cls)}" ${item.bg ? `style="--ucr-bg:${escH(item.bg)}"` : ""}>
        <span class="db-ctrl-dot"></span>
        <div class="db-ctrl-tx">
          <b>${escH(item.name)}</b>
          <small>${escH(item.status)}</small>
        </div>
      </div>`).join("")}</div>` : '<p class="mu s">Sin fila en Control de Datos UCR.</p>';

    const visitasSummaryHtml = `<div class="card db-sum-card">
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <div>
          <span class="slab" style="margin:0">Expediente unificado</span>
          <h3 style="margin:2px 0 0;font-size:20px">${escH(ex.id)} ${ex.crbId ? `<span class="tag">${escH(ex.crbId)}</span>` : ""}</h3>
        </div>
        <span class="sp"></span>
        ${est.activo ? `<span class="tag lime">${escH(est.activo)}</span>` : ""}
        <span class="tag co">${compCnt}/${totCtrl} completos (${pct}%)</span>
      </div>
      ${(est.ucr || est.redcap || est.info) ? `<div class="db-meta-strip">
        ${est.ucr ? `<div><small>Último UCR</small><b>${escH(est.ucr)}</b></div>` : ""}
        ${est.redcap ? `<div><small>Último RedCap</small><b>${escH(est.redcap)}</b></div>` : ""}
      </div>` : ""}
      <div class="bar" style="margin:10px 0 12px"><i style="width:${pct}%"></i></div>
      <b style="font-size:13px;display:block;margin-bottom:8px">Resumen de visitas y formularios (Control UCR)</b>
      ${statusPills}
    </div>`;

    // 2. Resumen IMC y Estado Nutricional (PRIMERO junto a visitas)
    let imcHtml = "";
    if (ex.imc) {
      const hasAnyImc = ex.imc.visits.some(v => v.imc || v.peso);
      imcHtml = `<div class="card db-imc-card">
        <div class="row" style="margin-bottom:10px;gap:8px">
          <b>Resumen de IMC y Estado Nutricional</b>
          <span class="sp"></span>
          ${ex.imc.category ? `<span class="tag lime">${escH(ex.imc.category)}</span>` : ""}
        </div>
        ${hasAnyImc ? `<div class="db-imc-grid">${ex.imc.visits.map(v => `
          <div class="db-imc-box ${v.imc ? "" : "is-empty"}">
            <small>${escH(v.label)}</small>
            <strong>${v.imc ? escH(v.imc) : "—"}</strong>
            <span>${v.peso ? `${escH(v.peso)} kg` : "Sin peso"}${v.estatura ? ` · ${escH(v.estatura)} m` : ""}</span>
          </div>`).join("")}</div>` : '<p class="mu s">Sin mediciones de IMC registradas todavía.</p>'}
      </div>`;
    }

    // 3. Todas las hojas/visitas de ESTA misma persona
    const q = norm(state.qFilter);
    const sectionsHtml = ex.sheets.length ? ex.sheets.map((sec, idx) => {
      const rows = sec.fields.filter(f => {
        if (!state.showEmpty && !f.value) return false;
        if (q && !norm(f.label).includes(q) && !norm(f.value).includes(q)) return false;
        return true;
      });
      if (q && !rows.length && !norm(sec.sheetName).includes(q)) return "";
      return `<details class="card db-sec-det" ${idx < 2 || q ? "open" : ""}>
        <summary class="db-sec-sum">
          <span>
            <b>${escH(sec.sheetName)}</b>
            <small class="mu s" style="margin-left:6px">${sec.isBaby ? `Bebé (${escH(sec.participantId)})` : `Madre (${escH(sec.participantId)})`}</small>
          </span>
          <span class="tag">${sec.filledCount} campos</span>
        </summary>
        ${rows.length ? `<div class="db-kv-list">${rows.map(f => `
          <div class="db-kv-row ${f.value ? "" : "is-blank"}">
            <span class="db-kv-k">${escH(f.label)}</span>
            <span class="db-kv-v">${f.value ? escH(f.value) : '<em class="mu">Vacío</em>'}</span>
          </div>`).join("")}</div>` : '<p class="mu s" style="margin-top:8px">Sin campos coincidentes.</p>'}
      </details>`;
    }).join("") : '<div class="card"><p class="mu">No hay cuestionarios ni mediciones registradas en hojas de visita para este expediente.</p></div>';

    return visitasSummaryHtml + imcHtml + `
      <div class="card db-detail-tools">
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <input type="search" id="dbFieldSearch" placeholder="🔍 Filtrar pregunta o valor dentro de ${escH(ex.id)}…" value="${escH(state.qFilter)}" style="flex:1;min-width:200px">
          <label class="opt" style="margin:0;padding:8px 12px"><input type="checkbox" id="dbShowEmpty" ${state.showEmpty ? "checked" : ""}><span>Mostrar vacíos</span></label>
        </div>
      </div>` + sectionsHtml;
  }

  function renderSheetExplorer() {
    const list = state.model?.sheetMetaList || [];
    const visibleList = list.filter(s => !s.hidden || norm(s.name).includes("estado"));
    const cur = visibleList[state.sheetIdx] || visibleList[0];
    if (!cur) return '<div class="card"><p class="mu">No hay hojas disponibles.</p></div>';

    const sh = cur.sheet;
    const q = norm(state.sheetQuery);
    const maxCols = Math.min(sh.maxC, 42);
    const bodyRows = [];
    for (let r = cur.dataStartRow; r < sh.maxR; r++) {
      const row = sh.rowMap[r] || {};
      const cells = [];
      let any = false, rowStr = "";
      for (let c = 0; c < maxCols; c++) {
        const cell = row[c];
        const v = formatFieldSmart(cur.headers[c] || "", cell ? cell.v : "", cell);
        if (v || cell?.bg) any = true;
        if (v) rowStr += " " + v;
        cells.push({ v, bg: cell?.bg || "" });
      }
      if (!any) continue;
      if (q && !norm(rowStr).includes(q)) continue;
      bodyRows.push({ rNum: r + 1, cells, expId: String(row[0]?.v || "").trim().toUpperCase() });
      if (bodyRows.length >= 160) break;
    }

    return `<div class="card">
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <select id="dbSheetSel" style="flex:1;min-width:200px">
          ${visibleList.map((s, i) => `<option value="${i}" ${cur === s ? "selected" : ""}>${escH(s.name)} (${s.sheet.maxR} filas)</option>`).join("")}
        </select>
        <input type="search" id="dbSheetSearch" placeholder="🔍 Filtrar filas de esta hoja…" value="${escH(state.sheetQuery)}" style="flex:1;min-width:190px">
      </div>
      <div class="db-tbl-wrap">
        <table class="db-tbl">
          <thead><tr>${cur.headers.slice(0, maxCols).map(h => `<th>${escH(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${bodyRows.length ? bodyRows.map(row => `<tr>${row.cells.map((cell, ci) => {
              const clsStyle = cell.bg ? `style="background:${escH(cell.bg)};color:#111"` : "";
              if (ci === 0 && /^CR[MB]\d+$/i.test(cell.v)) {
                return `<td ${clsStyle}><button type="button" class="db-link-exp" data-jump-exp="${escH(cell.v.toUpperCase())}">${escH(cell.v)}</button></td>`;
              }
              return `<td ${clsStyle}>${escH(cell.v)}</td>`;
            }).join("")}</tr>`).join("") : `<tr><td colspan="${maxCols}" class="mu" style="text-align:center;padding:18px">Sin filas coincidentes</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>`;
  }

  function renderDb() {
    const m = state.model;
    const hdr = `<div class="card hero db-hero">
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <button type="button" class="ghost" id="dbBackBtn">‹ Volver</button>
        <div>
          <h2 style="margin:0;font-size:20px">Base de datos <span class="tag co" style="font-size:11px;vertical-align:middle">Experimental</span></h2>
          <small style="opacity:.9">${m ? `${escH(state.fileName)} · ${m.expedientes.length} expedientes` : "Vista privada local desde tu Excel de OneDrive"}</small>
        </div>
        <span class="sp"></span>
        ${m ? `<label class="ghost" style="cursor:pointer;margin:0">Cambiar Excel<input type="file" id="dbFileIn" accept=".xlsx" hidden></label>
        <button type="button" class="ghost" id="dbClearBtn" title="Borrar copia guardada en este navegador">Quitar</button>` : ""}
      </div>
    </div>`;

    if (!m) {
      vDb.innerHTML = hdr + renderUploadCard();
      bindDbEvents();
      return;
    }

    const qExp = norm(state.expQuery);
    const filtExps = m.expedientes.filter(ex => {
      if (!qExp) return true;
      return norm(ex.id).includes(qExp) || norm(ex.crbId).includes(qExp) || norm(ex.imc?.category).includes(qExp) || norm(ex.estado?.activo).includes(qExp);
    });
    if (!state.selectedExp || !m.expMap[state.selectedExp]) {
      state.selectedExp = filtExps[0]?.id || m.expedientes[0]?.id || "";
    }
    const curExp = m.expMap[state.selectedExp] || null;

    const tabsHtml = `<div class="tabs2" style="margin-bottom:12px">
      <button type="button" data-dbmode="exp" class="${state.mode === "exp" ? "on" : ""}">Por expediente (${m.expedientes.length})</button>
      <button type="button" data-dbmode="sheet" class="${state.mode === "sheet" ? "on" : ""}">Explorar hojas (${(m.sheetMetaList || []).filter(s => !s.hidden).length})</button>
    </div>`;

    let bodyHtml = "";
    if (state.mode === "exp") {
      bodyHtml = `<div class="card db-exp-picker">
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <input type="search" id="dbExpSearch" placeholder="🔍 Buscar expediente (CRM01, CRB02, Normal…)" value="${escH(state.expQuery)}" style="flex:1;min-width:190px">
          <select id="dbExpSelect" style="width:auto;min-width:160px">
            ${filtExps.map(ex => `<option value="${escH(ex.id)}" ${ex.id === state.selectedExp ? "selected" : ""}>${escH(ex.id)}${ex.crbId ? ` / ${escH(ex.crbId)}` : ""}</option>`).join("")}
          </select>
        </div>
        <div class="db-exp-pills">
          ${filtExps.slice(0, 40).map(ex => `<button type="button" class="db-pill ${ex.id === state.selectedExp ? "on" : ""}" data-pick-exp="${escH(ex.id)}">${escH(ex.id)}</button>`).join("")}
        </div>
      </div>
      ${renderExpedienteDetail(curExp)}`;
    } else {
      bodyHtml = renderSheetExplorer();
    }

    vDb.innerHTML = hdr + tabsHtml + bodyHtml;
    bindDbEvents();
  }

  async function loadExcelFile(buf, fileName) {
    const wb = await parseXlsxBuffer(buf);
    const model = buildInisaModel(wb);
    state.wb = wb;
    state.model = model;
    state.fileName = fileName || "BaseDatos.xlsx";
    state.loadedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    if (!state.selectedExp && model.expedientes.length) state.selectedExp = model.expedientes[0].id;
    await idbSave({ name: state.fileName, buf });
    renderDb();
  }

  function bindDbEvents() {
    $("#dbBackBtn")?.addEventListener("click", () => window.closeDb && window.closeDb());

    const fIn = $("#dbFileIn");
    if (fIn) {
      fIn.onchange = async e => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const buf = await f.arrayBuffer();
          await loadExcelFile(buf, f.name);
          toast(`✓ ${f.name} cargado (${state.model.expedientes.length} expedientes)`);
        } catch (err) {
          toast((err && err.message) || "No se pudo leer el archivo .xlsx", "err");
        }
      };
    }

    const dz = $("#dbDropZone");
    if (dz) {
      dz.ondragover = e => { e.preventDefault(); dz.classList.add("is-drag"); };
      dz.ondragleave = () => dz.classList.remove("is-drag");
      dz.ondrop = async e => {
        e.preventDefault(); dz.classList.remove("is-drag");
        const f = e.dataTransfer?.files?.[0];
        if (!f) return;
        try {
          const buf = await f.arrayBuffer();
          await loadExcelFile(buf, f.name);
          toast(`✓ ${f.name} cargado`);
        } catch (err) {
          toast((err && err.message) || "No se pudo leer el archivo .xlsx", "err");
        }
      };
    }

    $("#dbClearBtn")?.addEventListener("click", async () => {
      await idbClear();
      state.wb = null; state.model = null; state.fileName = ""; state.selectedExp = "";
      renderDb();
      toast("Copia local eliminada de este dispositivo");
    });

    vDb.querySelectorAll("[data-dbmode]").forEach(b => {
      b.onclick = () => { state.mode = b.dataset.dbmode; renderDb(); };
    });

    $("#dbExpSearch")?.addEventListener("input", e => {
      const pos = e.target.selectionStart;
      state.expQuery = e.target.value;
      renderDb();
      const el = $("#dbExpSearch");
      if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} }
    });

    $("#dbExpSelect")?.addEventListener("change", e => {
      state.selectedExp = e.target.value;
      renderDb();
    });

    vDb.querySelectorAll("[data-pick-exp]").forEach(b => {
      b.onclick = () => { state.selectedExp = b.dataset.pickExp; renderDb(); };
    });

    $("#dbFieldSearch")?.addEventListener("input", e => {
      const pos = e.target.selectionStart;
      state.qFilter = e.target.value;
      renderDb();
      const el = $("#dbFieldSearch");
      if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} }
    });

    $("#dbShowEmpty")?.addEventListener("change", e => {
      state.showEmpty = !!e.target.checked;
      renderDb();
    });

    $("#dbSheetSel")?.addEventListener("change", e => {
      state.sheetIdx = Number(e.target.value) || 0;
      renderDb();
    });

    $("#dbSheetSearch")?.addEventListener("input", e => {
      const pos = e.target.selectionStart;
      state.sheetQuery = e.target.value;
      renderDb();
      const el = $("#dbSheetSearch");
      if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (_) {} }
    });

    vDb.querySelectorAll("[data-jump-exp]").forEach(b => {
      b.onclick = () => {
        let target = b.dataset.jumpExp;
        if (target.startsWith("CRB")) {
          const found = state.model.expedientes.find(ex => ex.crbId === target);
          if (found) target = found.id;
          else target = "CRM" + target.slice(3);
        }
        state.selectedExp = target;
        state.mode = "exp";
        renderDb();
        scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  window.openDb = async () => {
    if (window.closeDraDial) closeDraDial();
    if (window.closeSet) closeSet();
    ["#vDra", "#vAsis", "#vAlertas", "#vHist", "#vAvance", "#vCalDra", "#vForm"].forEach(s => {
      const el = $(s);
      if (el) el.hidden = true;
    });
    vDb.hidden = false;
    if (!state.model) {
      const saved = await idbLoad();
      if (saved && saved.buf) {
        try { await loadExcelFile(saved.buf, saved.name); } catch (e) { renderDb(); }
      } else {
        renderDb();
      }
    } else {
      renderDb();
    }
    if (typeof updateDesktopChrome === "function") updateDesktopChrome();
    scrollTo({ top: 0, behavior: "smooth" });
  };

  window.closeDb = () => {
    if (vDb.hidden) return;
    vDb.hidden = true;
    if (typeof view === "function") view();
    else if (typeof updateDesktopChrome === "function") updateDesktopChrome();
  };

  window.clearLocalDbCache = async () => {
    state.wb = null; state.model = null; state.fileName = ""; state.selectedExp = "";
    await idbClear();
  };

  // Helper de diagnóstico para pruebas automatizadas (no guarda datos)
  window.__testLoadDbBytes = async (base64Str, name) => {
    const bin = atob(base64Str);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    await loadExcelFile(bytes.buffer, name || "test.xlsx");
    return {
      expedientes: state.model?.expedientes?.length || 0,
      sheets: state.model?.sheetMetaList?.length || 0,
      selectedExp: state.selectedExp
    };
  };
})();
