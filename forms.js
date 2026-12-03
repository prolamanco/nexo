// ===== Formularios (PILOTO): Cuestionario No. 1 sobre Machote PDF Oficial + Guardado en Google Drive =====
(()=>{
const AL=["Carne y/o pollo","Pescado y/o mariscos","Embutidos","Arroz, pasta o frijoles","Vegetales o ensalada","Pan o tortillas","Postre","Fresco sin azúcar","Fresco con azúcar","Agua","Huevos","Lácteos"];
const NSNR=["1. Sí","2. No","9. NS/NR"];
const S=[
  ["Datos de la entrevista",[
    ["P1","Identificador participante","t"],
    ["P2","Fecha de la entrevista","d"],
    ["P3","Hora de inicio","h"],
    ["P4","Lugar de entrevista","s",["1. Casa de habitación","2. Consultorio médico","3. Lugar de trabajo","4. INISA"]],
    ["P5","Entrevistador (a)","t"]
  ]],
  ["A. Características sociodemográficas",[
    ["A1","Fecha de nacimiento","d"],
    ["A2","Edad actual en años cumplidos","n"],
    ["A3","Nacionalidad","s",["1. Costarricense","2. Extranjera"]],
    ["A4","Lugar de residencia","g",["Provincia","Cantón","Distrito"],"Si no sabe / no responde, anote 9. NS/NR"],
    ["A5","¿Actualmente vive en una zona urbana o rural?","s",["1. Rural","2. Urbana","9. NS/NR"]],
    ["A6","¿Cuál es su estado conyugal actual?","s",["1. Soltera","2. Casada","3. Unión libre","4. Separada","5. Divorciada","6. Viuda","7. NS/NR"]],
    ["A7","¿Sabe leer y escribir?","s",["1. Sí","2. No"]],
    ["A8","Nivel educativo (Grado)","s",["0. Ninguno","1. Primaria","2. Secundaria","3. Parauniversitaria","4. Universitaria","9. NS/NR"],"Años de estudio"],
    ["A9","¿Cuál es su ocupación actual?","s",["1. Ama de casa","2. Trabajo técnico","3. Trabajo profesional","4. Estudiante","5. Trabajo independiente","6. Otro","9. NS/NR"],"Si es otro, ¿cuál?"],
    ["A10","De las personas que viven con usted en la vivienda, ¿cuántas trabajan?","t",null,"Escriba cantidad o NS/NR"],
    ["A11","¿Cuántas personas viven en su vivienda (incluyéndose)?","t",null,"Escriba cantidad o NS/NR"],
    ["A12","¿Cuántas personas menores de edad viven en su hogar?","t",null,"Escriba cantidad o NS/NR"],
    ["A13","Todas las personas que viven en su hogar, ¿comparten un mismo presupuesto?","s",NSNR],
    ["A14","La vivienda se encuentra sobre una calle pavimentada","s",["1. Sí","2. No"]],
    ["A15","La vivienda en la que usted vive es","s",["1. ¿Es propia totalmente pagada?","2. ¿Es propia pagando a plazos?","3. ¿Es alquilada?","4. Otra (cedida, prestada)?","5. ¿Está en precario?","6. Otro material (zinc, adobe)","9. NS/NR"]],
    ["A16","El piso de su vivienda es principalmente de…","s",["1. Cerámica, mosaico, terrazo","2. Cemento (ocre, lujado)","3. Madera","4. Material natural (chonta/rollizo)","5. Piso de tierra","6. Otro material","9. NS/NR"]],
    ["A17","La luz eléctrica de su vivienda proviene…","s",["1. Del ICE o de la CNFL","2. De la ESPH o la JASEC","3. De una cooperativa","4. De panel solar","5. De otra fuente","6. No hay luz eléctrica","9. NS/NR"]],
    ["A18","El agua que se consume en su vivienda proviene de","s",["1. Acueducto rural o cantonal (ASADA o CAAR)","2. Acueducto AyA, municipal, de empresa o cooperativa","3. Un pozo","4. Un río, quebrada o naciente","5. Otra fuente (lluvia, camión cisterna)","6. NS/NR"],"Si es otra fuente, especifique"],
    ["A19","Cocinan principalmente con","s",["1. Electricidad","2. Gas","3. Leña o carbón","4. Otro","5. Ninguno (no cocina)","9. NS/NR"],"Si es otro, ¿cuál?"]
  ]],
  ["B. Características gineco-obstétricas",[
    ["B1","¿Está usted asegurada con la Caja Costarricense de Seguro Social?","s",["1. Sí","2. No (pase a B3)","9. NS/NR (pase a B3)"]],
    ["B2","¿Qué tipo de seguro social tiene usted?","s",["1. Asalariado","2. Familiar","3. Por cuenta propia o voluntario","4. Por el Estado (incluye familiares)","5. Pensionado","6. Otro (estudiante, refugiado)","7. NS/NR"]],
    ["B3","¿Ha tenido enfermedades previas al embarazo?","s",NSNR],
    ["B4","Mencione cuáles enfermedades","t",null,null,1],
    ["B5","¿Dónde lleva su control prenatal?","s",["1. Consulta pública (EBAIS, clínica, hospital)","2. Consulta privada","3. Ambas pública y privada","4. Otras (especifique)","5. NS/NR"],"Si es otra, especifique"],
    ["B6","¿Cuántos partos y/o cesáreas y/o abortos ha tenido? (0 si ninguno, o NS/NR)","g",["Partos","Cesáreas","Abortos","Gestación"]],
    ["B7","¿Ha presentado alguna enfermedad durante el embarazo? ¿Cuál y en qué trimestre? (escriba «Ninguna» o NS/NR)","g",["1er trimestre","2do trimestre","3er trimestre"]],
    ["B8","Previo al embarazo, usted","y",["Fumaba","Consumía alcohol","Consumo de drogas"],"Si consumía drogas, ¿cuál?"]
  ]],
  ["C. Hábitos alimentarios",[
    ["C1","¿Cuáles tiempos de comida al día realiza? (puede marcar más de una)","m",["1. Desayuno","2. Merienda de media mañana","3. Almuerzo","4. Merienda de media tarde","5. Cena","6. Otro (especifique)","7. NS/NR"],"Si es otro, especifique"],
    ["C2","Piense en el almuerzo: ¿usted incluye con mucha frecuencia en esta comida…?","y",AL],
    ["C3","Piense en cena: ¿usted incluye con mucha frecuencia en esta comida…?","y",AL],
    ["C4","Y hablando de los alimentos que consume entre comidas: ¿consume usted…?","y",["Dulces","Frutas o vegetales","Galletas o pan","Papas o tortillas tostadas","No consume alimentos entre comidas","Otro"],"Si es otro, ¿cuál?"],
    ["C5","¿Con qué frecuencia durante la semana consume alimentos preparados fuera de casa?","s",["0. Ninguna","1. 1 o 2 veces a la semana","2. 3 o 4 veces a la semana","3. 5 o 6 veces a la semana","4. 7 o 8 veces a la semana","5. Más de 8 veces a la semana","6. NS/NR"]],
    ["C6","¿Cuáles tiempos de comida al día realiza fuera de casa? (puede marcar más de una)","m",["0. Ninguno","1. Desayuno","2. Merienda de media mañana","3. Almuerzo","4. Merienda de media tarde","5. Cena","6. Otro (especifique)","7. NS/NR"],"Si es otro, especifique"],
    ["C7","Cuando consume alimentos preparados fuera de casa, ¿qué tipo consume con mayor frecuencia? (puede marcar más de una)","m",["1. Comida tradicional costarricense","2. Pizza","3. Pastas","4. Pollo asado","5. Pollo frito","6. Tacos","7. Hamburguesa","8. Empanadas","9. Papas fritas","10. Otro (especifique)","11. NS/NR"],"Si es otro, especifique"],
    ["C8","¿Cuál es la principal razón para consumir alimentos preparados fuera de su hogar? (puede marcar más de una)","m",["1. Ninguna, siempre cocino en casa","2. Disponibilidad de alimentos ya listos para consumir","3. Tiempo","4. Cansancio","5. Trabajo","6. Estrés","7. Ocio","8. Otro (especifique)","9. NS/NR"],"Si es otro, especifique"]
  ]]
];

const Q=S.flatMap(s=>s[1]),K="ms_forms";
const ld=()=>{try{return JSON.parse(localStorage.getItem(K)||"[]")}catch(e){return[]}};
const sv=a=>{try{localStorage.setItem(K,JSON.stringify(a))}catch(e){toast("No se pudo guardar en este dispositivo","err")}};
let cur=null,fv=null,tm;
const sk=(q,a)=>q[0]==="B2"&&/^(2|9)/.test(a.B1||"");
const ok=(q,a)=>{
  const v=a[q[0]],t=q[2];
  if(q[5]||sk(q,a))return true;
  if(t==="m")return Array.isArray(v)?v.length>0:!!String(v??"").trim();
  if(t==="g")return q[3].every(f=>String(v?.[f]??"").trim())||/ns\/?nr/i.test(String(a[q[0]+"_x"]||""));
  if(t==="y")return q[3].every(f=>v?.[f]);
  return!!String(v??"").trim();
};
const save=(a,done)=>{
  const l=ld(),i=l.findIndex(x=>x.id===cur.id);
  cur.ans=a;cur.ts=Date.now();
  if(done!=null)cur.done=done;
  i<0?l.push(cur):l[i]=cur;
  sv(l);
};
const ctl=(q,a)=>{
  const[id,,t,o,x]=q,v=a[id];
  let h="";
  if(t==="s"||t==="m"){const mv=Array.isArray(v)?v:(v?[v]:[]);h=o.map(op=>`<label class="opt"><input type="${t==="s"?"radio":"checkbox"}" name="${id}" value="${esc(op)}"${(t==="s"?v===op:mv.includes(op))?" checked":""}><span>${esc(op)}</span></label>`).join("");}
  else if(t==="g")h=o.map(f=>`<input type="${id==="B6"?"text":"text"}" ${id==="B6"?'inputmode="text" ':""}data-g="${id}" data-f="${esc(f)}" placeholder="${esc(f)}" value="${esc(v?.[f]||"")}" style="margin-top:8px">`).join("");
  else if(t==="y")h=o.map(f=>{
    const altKey = (id==="B8" && f==="Consumo de drogas" && v?.["Consumía drogas"]) ? "Consumía drogas" : f;
    const curVal = v?.[f] || v?.[altKey];
    return `<div class="yrow"><span>${esc(f)}</span><div class="seg yn">${["Sí","No"].map(z=>`<label><input type="radio" name="${id}|${esc(f)}" data-y="${id}" data-f="${esc(f)}" value="${z}"${curVal===z?" checked":""}><span>${z}</span></label>`).join("")}</div></div>`;
  }).join("");
  else h=`<input type="${{d:"date",h:"time",n:"number"}[t]||"text"}"${t==="n"?' inputmode="numeric"':""} data-k="${id}" placeholder="${x&&!q[3]?esc(x):""}" value="${esc(v||"")}">`;
  if(x && (t==="s"||t==="m"||t==="g"||t==="y")) h+=`<input type="text" data-x="${id}" placeholder="${esc(x)}" value="${esc(a[id+"_x"]||"")}" style="margin-top:8px">`;
  return h;
};
const col=()=>{
  const a={},f=$("#fBody");
  f.querySelectorAll("[data-k]").forEach(e=>a[e.dataset.k]=e.value);
  f.querySelectorAll("[data-x]").forEach(e=>{if(e.value)a[e.dataset.x+"_x"]=e.value});
  f.querySelectorAll("[data-g]").forEach(e=>{(a[e.dataset.g]??={})[e.dataset.f]=e.value});
  f.querySelectorAll("input[type=radio]:checked").forEach(e=>{if(e.dataset.y)(a[e.dataset.y]??={})[e.dataset.f]=e.value;else a[e.name]=e.value});
  f.querySelectorAll("input[type=checkbox]:checked").forEach(e=>(a[e.name]??=[]).push(e.value));
  return a;
};
const prog=()=>{
  const a=col(),qs=Q.filter(q=>!q[5]&&!sk(q,a)),d=qs.filter(q=>ok(q,a)).length;
  $("#fp").textContent=`${d} de ${qs.length} respondidas`;
  $("#fbar").style.width=Math.round(d/qs.length*100)+"%";
  S.forEach((s,i)=>{
    const q2=s[1].filter(q=>!q[5]&&!sk(q,a)),n=q2.filter(q=>ok(q,a)).length,e=$("#fc"+i);
    e.textContent=n+"/"+q2.length;e.classList.toggle("on",n===q2.length);
  });
  document.querySelectorAll(".q.miss").forEach(e=>{const q=Q.find(z=>z[0]===e.dataset.q);if(ok(q,a))e.classList.remove("miss")});
  return a;
};
const at=(q,a)=>{
  const v=a[q[0]],t=q[2];let r;
  if(t==="m")r=(Array.isArray(v)?v:(v?[v]:[])).map(esc).join(", ");
  else if(t==="g")r=q[3].map(f=>`${esc(f)}: ${esc(v?.[f]||"—")}`).join(" · ");
  else if(t==="y")r=q[3].map(f=>`${esc(f)}: ${esc(v?.[f]||"—")}`).join("<br>");
  else r=esc(v||"");
  if(a[q[0]+"_x"])r+=` — ${esc(a[q[0]+"_x"])}`;
  return r||"—";
};

// ===== MOTOR DE RELLENADO SOBRE MACHOTE PDF OFICIAL (pdf-lib) =====
let _c1TemplateBytes=null;
async function getC1TemplateBytes(){
  if(_c1TemplateBytes) return _c1TemplateBytes;
  const res=await fetch("machotes/cuestionario1.pdf?v=4.0");
  if(!res||!res.ok) throw new Error("No se encontró machotes/cuestionario1.pdf");
  const ab=await res.arrayBuffer();
  _c1TemplateBytes=new Uint8Array(ab);
  return _c1TemplateBytes;
}
function fmtFechaEs(iso){
  if(!iso) return "";
  const m=String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m?`${m[3]}/${m[2]}/${m[1]}`:String(iso);
}
function leadingCode(val){
  const m=String(val||"").trim().match(/^(\d+)/);
  return m?m[1]:"";
}

async function buildFilledC1Pdf(x, templateOverride){
  if(!window.PDFLib) throw new Error("pdf-lib no cargado");
  const rawBytes = templateOverride || await getC1TemplateBytes();
  const pdfDoc = await window.PDFLib.PDFDocument.load(rawBytes);
  const pages = pdfDoc.getPages();
  const font = await pdfDoc.embedFont(window.PDFLib.StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(window.PDFLib.StandardFonts.HelveticaBold);
  const ink = window.PDFLib.rgb(0.06, 0.13, 0.38);
  const a = x.ans || {};

  const put = (pgIdx, txt, xPos, yPos, maxW = 190, size = 9, isBold = false) => {
    const pg = pages[pgIdx];
    const s = String(txt ?? "").replace(/\r?\n/g, " ").trim();
    if(!pg || !s) return;
    const f = isBold ? bold : font;
    let sz = size;
    while(sz > 6.5 && f.widthOfTextAtSize(s, sz) > maxW) sz -= 0.4;
    let out = s;
    while(out.length > 3 && f.widthOfTextAtSize(out, sz) > maxW) out = out.slice(0, -2) + "…";
    pg.drawText(out, { x: xPos, y: yPos, size: sz, font: f, color: ink });
  };
  const putWrap = (pgIdx, txt, xPos, yTop, maxW, lineH = 10.5, maxLines = 4, size = 8.5) => {
    const pg = pages[pgIdx];
    const s = String(txt ?? "").trim();
    if(!pg || !s) return;
    const words = s.split(/\s+/), lines = [];
    let curLine = "";
    for(const w of words){
      const test = curLine ? (curLine + " " + w) : w;
      if(font.widthOfTextAtSize(test, size) <= maxW) curLine = test;
      else { if(curLine) lines.push(curLine); curLine = w; }
    }
    if(curLine) lines.push(curLine);
    lines.slice(0, maxLines).forEach((ln, i) => put(pgIdx, ln, xPos, yTop - i * lineH, maxW, size, false));
  };
  const markX = (pgIdx, xPos, yPos, size = 9.5) => {
    const pg = pages[pgIdx];
    if(!pg) return;
    pg.drawText("X", { x: xPos, y: yPos, size, font: bold, color: ink });
  };

  const ip = String(a.P1 || "").trim();
  // Encabezado IP____ en páginas 2 a 6 (índices 1..5)
  for(let pi = 1; pi < pages.length; pi++){
    if(ip) put(pi, ip, 466, 669.5, 65, 8.5, true);
  }

  // ===== PÁGINA 1: PORTADA =====
  put(0, a.P1, 305, 571.2, 138, 10, true);
  put(0, fmtFechaEs(a.P2), 305, 552.2, 138, 10);
  put(0, a.P3, 305, 533.2, 138, 10);
  const p4c = leadingCode(a.P4);
  if(p4c === "1") markX(0, 492, 513);
  else if(p4c === "2") markX(0, 492, 494);
  else if(p4c === "3") markX(0, 492, 475);
  else if(p4c === "4") markX(0, 492, 456);
  put(0, a.P5, 305, 438.2, 138, 10);

  // ===== PÁGINA 2: A1..A16 =====
  put(1, fmtFechaEs(a.A1), 312, 614.5, 195, 9);
  put(1, a.A2 ? `${a.A2} años` : "", 312, 602.5, 195, 9);
  const a3c = leadingCode(a.A3);
  if(a3c === "1") markX(1, 334, 590.5);
  else if(a3c === "2") markX(1, 491, 590.5);

  if(a.A4){
    put(1, a.A4["Provincia"], 368, 578.2, 145, 8.5);
    put(1, a.A4["Cantón"], 362, 566.2, 150, 8.5);
    put(1, a.A4["Distrito"], 360, 554.2, 150, 8.5);
  }
  if(a.A4_x) put(1, a.A4_x, 360, 542.2, 150, 8.5);

  const a5c = leadingCode(a.A5);
  if(a5c === "1") markX(1, 363, 530);
  else if(a5c === "2") markX(1, 456, 530);
  else if(a5c === "9") markX(1, 519, 521);

  const a6c = leadingCode(a.A6);
  const a6Pos = { "1":[405,506.5], "2":[405,494.5], "3":[405,482.5], "4":[405,470.5], "5":[519,506.5], "6":[519,494.5], "7":[519,482.5] };
  if(a6Pos[a6c]) markX(1, a6Pos[a6c][0], a6Pos[a6c][1]);

  const a7c = leadingCode(a.A7);
  if(a7c === "1") markX(1, 405, 458.5);
  else if(a7c === "2") markX(1, 519, 458.5);

  const a8c = leadingCode(a.A8);
  const a8Pos = { "0":[405,434.5], "1":[405,422.5], "2":[405,410.5], "3":[405,398.5], "4":[405,386.5], "9":[405,374.5] };
  if(a8Pos[a8c]) markX(1, a8Pos[a8c][0], a8Pos[a8c][1]);
  if(a.A8_x && a8Pos[a8c] && ["1","2","3","4"].includes(a8c)){
    put(1, a.A8_x, 444, a8Pos[a8c][1] + 0.5, 48, 8.5);
  }

  const a9c = leadingCode(a.A9);
  const a9Pos = { "1":[405,362.5], "2":[405,350.5], "3":[405,338.5], "4":[405,326.5], "5":[519,362.5], "6":[519,350.5], "9":[519,326.5] };
  if(a9Pos[a9c]) markX(1, a9Pos[a9c][0], a9Pos[a9c][1]);
  if(a.A9_x) put(1, a.A9_x, 425, 339.5, 85, 8);

  const drawNumOrNSNR = (val, lineY, nsnrY) => {
    const v = String(val || "").trim();
    if(!v) return;
    if(/ns\/?nr|^9\b/i.test(v)) markX(1, 519, nsnrY);
    else put(1, v, 392, lineY, 35, 9);
  };
  drawNumOrNSNR(a.A10, 310, 310);
  drawNumOrNSNR(a.A11, 292, 291);
  drawNumOrNSNR(a.A12, 274.5, 275.5);

  const a13c = leadingCode(a.A13);
  if(a13c === "1") markX(1, 340, 245);
  else if(a13c === "2") markX(1, 416, 245);
  else if(a13c === "9") markX(1, 519, 245);

  const a14c = leadingCode(a.A14);
  if(a14c === "1") markX(1, 416, 220.5);
  else if(a14c === "2") markX(1, 492, 220.5);

  const a15c = leadingCode(a.A15);
  const a15Pos = { "1":[492,208.5], "2":[492,196.5], "3":[519,184.5], "4":[519,172.5], "5":[519,160.5], "6":[519,148.5], "9":[456,136.5] };
  if(a15Pos[a15c]) markX(1, a15Pos[a15c][0], a15Pos[a15c][1]);

  const a16c = leadingCode(a.A16);
  const a16Y = { "1":124.5, "2":112.5, "3":100.5, "4":88.5, "5":76.5, "6":64.5, "9":52.5 };
  if(a16Y[a16c] !== undefined) markX(1, 519, a16Y[a16c]);

  // ===== PÁGINA 3: A17..B5 =====
  const a17c = leadingCode(a.A17);
  const a17Y = { "1":637.5, "2":625.5, "3":613.5, "4":601.5, "5":589.5, "6":577.5, "9":565.5 };
  if(a17Y[a17c] !== undefined) markX(2, 519, a17Y[a17c]);

  const a18c = leadingCode(a.A18);
  const a18Y = { "1":549, "2":520, "3":508, "4":494, "5":470, "6":458.5 };
  if(a18Y[a18c] !== undefined) markX(2, 519, a18Y[a18c]);
  if(a.A18_x) put(2, a.A18_x, 314, 471.5, 165, 8);

  const a19c = leadingCode(a.A19);
  const a19Y = { "1":446.5, "2":434.5, "3":422.5, "4":411, "5":399, "9":387 };
  if(a19Y[a19c] !== undefined) markX(2, 519, a19Y[a19c]);
  if(a.A19_x) put(2, a.A19_x, 344, 412, 130, 8);

  const b1c = leadingCode(a.B1);
  if(b1c === "1") markX(2, 350, 351.5);
  else if(b1c === "2") markX(2, 424, 343);
  else if(b1c === "9") markX(2, 519, 343);

  if(!sk(["B2"], a)){
    const b2c = leadingCode(a.B2);
    const b2Y = { "1":328, "2":316, "3":304, "4":292, "5":280, "6":268, "7":256 };
    if(b2Y[b2c] !== undefined) markX(2, 519, b2Y[b2c]);
  }

  const b3c = leadingCode(a.B3);
  if(b3c === "1") markX(2, 347, 239);
  else if(b3c === "2") markX(2, 437, 239);
  else if(b3c === "9") markX(2, 519, 239);

  if(a.B4) putWrap(2, a.B4, 312, 212, 205, 11, 3, 8.5);

  const b5c = leadingCode(a.B5);
  const b5Y = { "1":162.5, "2":138, "3":109.5, "4":81, "5":56 };
  if(b5Y[b5c] !== undefined) markX(2, 519, b5Y[b5c]);
  if(a.B5_x) put(2, a.B5_x, 312, 68, 185, 8);

  // ===== PÁGINA 4: B6..C3 (1-6) =====
  if(a.B6){
    const pv = (k) => String(a.B6[k] ?? "").trim();
    const vals = [pv("Partos"), pv("Cesáreas"), pv("Abortos"), pv("Gestación")];
    const allZero = vals.every(v => v === "0" || v === "");
    if(/ns\/?nr/i.test(String(a.B6_x || ""))) markX(3, 519, 577);
    else if(allZero && vals.some(v => v === "0")) put(3, "0", 380, 638.5, 35, 9);
    put(3, pv("Partos"), 380, 626.5, 35, 9);
    put(3, pv("Cesáreas"), 380, 614.5, 35, 9);
    put(3, pv("Abortos"), 380, 602.5, 35, 9);
    put(3, pv("Gestación"), 380, 590.5, 35, 9);
  }
  if(a.B7){
    const t1 = String(a.B7["1er trimestre"] || "").trim();
    const t2 = String(a.B7["2do trimestre"] || "").trim();
    const t3 = String(a.B7["3er trimestre"] || "").trim();
    const allNone = [t1,t2,t3].every(v => !v || /^ningun/i.test(v));
    if(/ns\/?nr/i.test([t1,t2,t3,a.B7_x||""].join(" "))){
      put(3, "NS/NR", 402, 437, 110, 8.5);
    } else if(allNone && (t1||t2||t3)){
      put(3, "Ninguna", 402, 553.5, 110, 8.5);
    } else {
      if(t1 && !/^ningun/i.test(t1)) putWrap(3, t1, 402, 534, 120, 9.5, 2, 8);
      if(t2 && !/^ningun/i.test(t2)) putWrap(3, t2, 402, 499, 120, 9.5, 2, 8);
      if(t3 && !/^ningun/i.test(t3)) putWrap(3, t3, 402, 464, 120, 9.5, 2, 8);
    }
  }
  if(a.B8){
    const markYN = (pgI, val, yPos, xSi, xNo) => {
      if(val === "Sí") markX(pgI, xSi, yPos);
      else if(val === "No") markX(pgI, xNo, yPos);
    };
    markYN(3, a.B8["Fumaba"], 424.5, 430, 505);
    markYN(3, a.B8["Consumía alcohol"], 412.5, 430, 505);
    markYN(3, a.B8["Consumo de drogas"] || a.B8["Consumía drogas"], 389, 430, 505);
    if(a.B8_x) put(3, a.B8_x, 422, 377.5, 95, 8);
  }

  (a.C1 || []).forEach(v => {
    const c = leadingCode(v);
    const c1Y = { "1":342, "2":330, "3":318, "4":306, "5":294, "6":282, "7":270 };
    if(c1Y[c] !== undefined) markX(3, 519, c1Y[c]);
  });
  if(a.C1_x) put(3, a.C1_x, 412, 282, 95, 7.5);

  const markGridYN = (pgI, ansObj, list, startY, step = 12, xSi = 462, xNo = 520) => {
    if(!ansObj) return;
    list.forEach((lbl, idx) => {
      const val = ansObj[lbl];
      const yPos = startY - idx * step;
      if(val === "Sí") markX(pgI, xSi, yPos);
      else if(val === "No") markX(pgI, xNo, yPos);
    });
  };
  markGridYN(3, a.C2, AL, 258, 12, 462, 520);
  markGridYN(3, a.C3, AL.slice(0, 6), 114, 12, 462, 520);

  // ===== PÁGINA 5: C3 (7-12), C4..C8 (1-8) =====
  markGridYN(4, a.C3, AL.slice(6, 12), 637.5, 12, 462, 520);
  if(a.C4){
    const c4Coords = [
      ["Dulces", 565.5],
      ["Frutas o vegetales", 553.5],
      ["Galletas o pan", 541.5],
      ["Papas o tortillas tostadas", 529.5],
      ["No consume alimentos entre comidas", 506],
      ["Otro", 482.5]
    ];
    c4Coords.forEach(([k, yPos]) => {
      if(a.C4[k] === "Sí") markX(4, 462, yPos);
      else if(a.C4[k] === "No") markX(4, 520, yPos);
    });
    if(a.C4_x) put(4, a.C4_x, 314, 471.5, 110, 8);
  }

  const c5c = leadingCode(a.C5);
  const c5Y = { "0":459, "1":447, "2":435, "3":423, "4":411, "5":399, "6":387 };
  if(c5Y[c5c] !== undefined) markX(4, 519, c5Y[c5c]);

  (a.C6 || []).forEach(v => {
    const c = leadingCode(v);
    const c6Y = { "0":375, "1":363, "2":351, "3":339, "4":327, "5":315, "6":303, "7":291 };
    if(c6Y[c] !== undefined) markX(4, 519, c6Y[c]);
  });
  if(a.C6_x) put(4, a.C6_x, 412, 303, 95, 7.5);

  (a.C7 || []).forEach(v => {
    const c = leadingCode(v);
    const c7Y = { "1":279, "2":267, "3":255, "4":243, "5":231, "6":219, "7":207, "8":195, "9":183, "10":171, "11":159 };
    if(c7Y[c] !== undefined) markX(4, 519, c7Y[c]);
  });
  if(a.C7_x) put(4, a.C7_x, 412, 171, 95, 7.5);

  const c8Arr = Array.isArray(a.C8) ? a.C8 : (a.C8 ? [a.C8] : []);
  const c8Y = { "1":147, "2":131, "3":111.5, "4":99.5, "5":87.5, "6":75.5, "7":63.5, "8":51.5 };
  let c8Has9 = false;
  c8Arr.forEach(v => {
    const c = leadingCode(v);
    if(c8Y[c] !== undefined) markX(4, 519, c8Y[c]);
    if(c === "9") c8Has9 = true;
  });
  if(a.C8_x) put(4, a.C8_x, 412, 51.5, 95, 7.5);

  // ===== PÁGINA 6: C8 opción 9 =====
  if(c8Has9) markX(5, 519, 637.5);

  const bytes = await pdfDoc.save();
  const safeIp = String(a.P1 || "sin-IP").replace(/[^A-Za-z0-9_-]+/g, "-");
  const filename = `Cuestionario1_${safeIp}${a.P2 ? "_" + a.P2 : ""}.pdf`;
  return { bytes, filename, expediente: a.P1 || "Sin_IP" };
}
window.__buildC1Pdf = buildFilledC1Pdf;

function bytesToBase64(u8){
  let bin = "";
  const chunk = 0x8000;
  for(let i = 0; i < u8.length; i += chunk){
    bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
  }
  return btoa(bin);
}

async function pdf(x, mode = "download"){
  try{
    toast(mode === "cloud" ? "Generando y subiendo PDF a Google Drive…" : "Generando PDF oficial…");
    const { bytes, filename, expediente } = await buildFilledC1Pdf(x);
    if(mode === "cloud"){
      if(!TOK) return toast("Inicia sesión para guardar en Google Drive", "err");
      const pdfBase64 = bytesToBase64(bytes);
      const res = await api({ action: "savePdfDrive", expediente, filename, formName: "Cuestionario No.1", pdfBase64 });
      if(res && res.ok){
        const l = ld(), idx = l.findIndex(item => item.id === x.id);
        if(idx >= 0){ l[idx].cloud = true; l[idx].cloudName = res.name; sv(l); }
        if(cur && cur.id === x.id){ cur.cloud = true; cur.cloudName = res.name; }
        toast(`✓ Guardado en Google Drive (${res.folder}/${res.name})`);
        if(!vf.hidden && !$("#fBody")) vf.innerHTML = menuHTML();
        return true;
      } else {
        toast((res && res.error) || "No se pudo subir a Google Drive. Descárgalo localmente o verifica Codigo.gs.", "err");
        return false;
      }
    } else {
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      setTimeout(() => { link.remove(); URL.revokeObjectURL(url); }, 3000);
      try{ if(TOK) api({ action: "auditEvent", tipo: "FORM_PDF_DESCARGA", detalle: `${expediente} · ${filename}` }); }catch(e){}
      toast("✓ PDF oficial descargado");
      return true;
    }
  }catch(err){
    // Fallback de impresión HTML si faltara pdf-lib o el machote PDF
    const a=x.ans;$("#printArea").innerHTML=`<h2>CUESTIONARIO No.1 A LA MUJER EMBARAZADA</h2><p class="sm">PROYECTO: Composición corporal de mujeres embarazadas y sus hijos en Costa Rica.</p>${S.map(s=>`<h3>${esc(s[0])}</h3><table>${s[1].map(q=>`<tr><td class="c1">${q[0]}</td><td class="c2">${esc(q[1])}</td><td>${at(q,a)}</td></tr>`).join("")}</table>`).join("")}<p class="sm">Estado: ${x.done?"Completo":"Borrador"} · ${new Date(x.ts).toLocaleString("es-CR")}</p>`;
    const t=document.title;document.title=`Cuestionario1_${String(a.P1||"sin-IP").replace(/\W+/g,"-")}_${a.P2||""}`;window.print();setTimeout(()=>document.title=t,1500);
    return false;
  }
}

const lst=()=>{const l=ld().sort((a,b)=>b.ts-a.ts);return l.length?l.map(x=>`<div class="fl"><div><b>${esc(x.ans.P1||"Sin identificador")}</b> <span class="tag ${x.done?"st-a":"co"}">${x.done?"Completo":"Borrador"}</span>${x.cloud?' <span class="tag lime">☁ En Drive</span>':""}<p class="mu s">Cuestionario No.1 · ${new Date(x.ts).toLocaleString("es-CR")}</p></div><div class="row" style="gap:6px"><button type="button" class="ghost" data-o="${x.id}">Abrir</button><button type="button" class="ghost" data-p="${x.id}">PDF</button><button type="button" class="ghost" data-up="${x.id}">☁ Drive</button><button type="button" class="ghost" data-d="${x.id}">Borrar</button></div></div>`).join(""):'<p class="mu">Todavía no hay formularios guardados.</p>'};

if(!document.getElementById("printArea")) document.body.insertAdjacentHTML("beforeend",'<div id="printArea"></div>');
const vf=document.createElement("section");vf.id="vForm";vf.hidden=true;$("#vDra").after(vf);
const menuHTML=()=>`<div class="card hero"><h2>Formularios</h2><p>Piloto: se rellena sobre el machote PDF oficial UCR-INISA y se guarda privado en Google Drive.</p></div>
<div class="card"><b>1. Elige la visita</b><div class="vpick">${G.map((g,i)=>`<button type="button" class="ghost${fv===i?" on":""}" data-v="${i}"${i?" disabled":""}>${esc(g[0])}${i?" · pronto":""}</button>`).join("")}</div></div>
${fv===0?`<div class="card"><b>2. Elige el formulario</b><button type="button" class="btn" id="newF" style="margin-top:10px">Nuevo Cuestionario No. 1</button></div>`:""}
<div class="card"><b>Guardados en este dispositivo</b><p class="mu s" style="margin:4px 0 8px">Por seguridad clínica, los borradores locales se limpian al cerrar sesión. Guarda tu PDF en Google Drive al terminar.</p><div class="flist">${lst()}</div></div>
<button type="button" class="ghost" id="fExit" style="width:100%">‹ Volver a Registrar expediente</button>`;

function menu(){vf.innerHTML=menuHTML();}

function fill(){const a=cur.ans;vf.innerHTML=`<div class="card hero"><h2>Cuestionario No.1</h2><p>A la mujer embarazada · 1ª visita · se guarda en el dispositivo mientras escribes</p></div>
<div class="card sticky"><div class="row"><b id="fp">0 de 0</b><span class="sp"></span><span class="mu s" id="fs">Listo</span></div><div class="bar"><i id="fbar"></i></div></div>
<div id="fBody">${S.map((s,i)=>`<details class="card grp"${i?"":" open"}><summary><b>${s[0]}</b><span class="gc" id="fc${i}">0/${s[1].length}</span><span class="sp"></span><span class="chev">${ic("chev")}</span></summary><div class="gb">${s[1].map(q=>`<div class="q"${sk(q,a)?" hidden":""} data-q="${q[0]}"><label class="f">${q[0]}. ${esc(q[1])}</label>${ctl(q,a)}</div>`).join("")}</div></details>`).join("")}</div>
<div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="ghost" id="fBack">‹ Volver</button><span class="sp"></span><button type="button" class="ghost" id="fPdf">Descargar PDF</button><button type="button" class="ghost" id="fDrive">☁ Guardar en Drive</button><button type="button" class="btn" id="fEnd" style="width:auto;padding:12px 20px">Finalizar y Guardar</button></div>`;prog();if(window.enhanceAllSelects)enhanceAllSelects(vf);}

vf.onclick=async e=>{const t=e.target.closest("button");if(!t)return;
  if(t.id==="fExit"){vf.hidden=true;$("#vDra").hidden=false}
  else if(t.dataset.v!=null){fv=+t.dataset.v;menu()}
  else if(t.id==="newF"){cur={id:"F-"+Date.now(),ts:Date.now(),done:false,ans:{P2:new Date().toISOString().slice(0,10)}};fill();scrollTo({top:0,behavior:"smooth"})}
  else if(t.dataset.o){cur=ld().find(x=>x.id===t.dataset.o);if(cur){fill();scrollTo({top:0,behavior:"smooth"})}}
  else if(t.dataset.p){const item=ld().find(x=>x.id===t.dataset.p);if(item)await pdf(item,"download");}
  else if(t.dataset.up){const item=ld().find(x=>x.id===t.dataset.up);if(item){t.disabled=true;await pdf(item,"cloud");t.disabled=false;}}
  else if(t.dataset.d){if(confirm("¿Borrar este borrador guardado?")){sv(ld().filter(x=>x.id!==t.dataset.d));menu()}}
  else if(t.id==="fBack"){save(prog());menu()}
  else if(t.id==="fPdf"){save(prog());await pdf(cur,"download");}
  else if(t.id==="fDrive"){save(prog());t.disabled=true;await pdf(cur,"cloud");t.disabled=false;}
  else if(t.id==="fEnd"){const a=prog(),miss=Q.filter(q=>!q[5]&&!sk(q,a)&&!ok(q,a));
    if(miss.length){const q=miss[0],el=vf.querySelector(`[data-q="${q[0]}"]`);el.closest("details").open=true;el.classList.add("miss");el.scrollIntoView({behavior:"smooth",block:"center"});return toast(`Faltan ${miss.length} respuestas (empezando por ${q[0]})`,"err")}
    save(a,true);
    t.disabled=true;
    const okUp = await pdf(cur,"cloud");
    t.disabled=false;
    if(!okUp) await pdf(cur,"download");
    toast("✓ Cuestionario completado");menu();
  }
};
const onC=()=>{const a=prog();const b2=vf.querySelector('[data-q="B2"]');if(b2)b2.hidden=sk(["B2"],a);$("#fs").textContent="Guardando…";clearTimeout(tm);tm=setTimeout(()=>{save(a);$("#fs").textContent="Guardado"},350)};
vf.oninput=onC;vf.onchange=onC;
$("#vDra .hero").insertAdjacentHTML("afterend",`<button type="button" class="card fcard" id="openForms"><div><b>Llenar formulario</b> <span class="tag co">Piloto</span><p class="mu">Elige la visita, rellena el Cuestionario No.1 oficial y guárdalo en Google Drive o PDF.</p></div><span class="sp"></span><span class="chev" style="transform:rotate(-90deg)">${ic("chev")}</span></button>`);
$("#openForms").onclick=()=>{if(window.closeSet)closeSet();$("#vDra").hidden=true;vf.hidden=false;menu();scrollTo({top:0,behavior:"smooth"})};
})();
