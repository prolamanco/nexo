// ===== MÓDULO COMPLETO DE FORMULARIOS UCR-INISA (10 FORMULARIOS · 4 VISITAS · PDF OFICIAL + DRIVE) =====
(()=>{
const AL=["Carne y/o pollo","Pescado y/o mariscos","Embutidos","Arroz, pasta o frijoles","Vegetales o ensalada","Pan o tortillas","Postre","Fresco sin azúcar","Fresco con azúcar","Agua","Huevos","Lácteos"];
const NSNR=["1. Sí","2. No","9. NS/NR"];
const SN=["1. Sí","2. No"];

const C1_SECTIONS=[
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

const C2_SECTIONS=[
  ["Identificación",[
    ["P2_1","Identificador del niño (CRB)","t"],
    ["P2_2","Código entrevistador","t"],
    ["P2_3","Identificador de la madre (CRM)","t"]
  ]],
  ["Datos del niño o niña participante",[
    ["P2_4","Sexo","s",["F. Mujer","M. Hombre"]],
    ["P2_5","Fecha de nacimiento","d"],
    ["P2_6","Fecha de la encuesta","d"],
    ["P2_7","Edad en meses y días","g",["Meses","Días"]],
    ["P2_8","Edad calculada por RedCap","t",null,"Opcional si lo calcula RedCap",1],
    ["P2_9","Peso al nacer (g)","dec"],
    ["P2_10","Talla al nacer (cm)","dec"],
    ["P2_11","Perímetro cefálico al nacer (cm)","dec"],
    ["P2_12","Edad gestacional al nacer (sem)","dec"],
    ["P2_13","Apgar al minuto 1","dec"],
    ["P2_14","Apgar al minuto 5","dec"]
  ]],
  ["Antecedentes de embarazo, parto y lactancia",[
    ["P2_15","¿La madre tuvo control prenatal?","s",SN],
    ["P2_16","¿Cuántas veces se controló el embarazo?","s",["1. 1 o 2 veces","2. 3 a 5 veces","3. Más de 5 veces","4. Ninguno"]],
    ["P2_17","¿La madre recibió algún suplemento durante el embarazo?","s",["1. Sí","2. No (pase a pregunta 2.21)"]],
    ["P2_18","Indique cuál suplemento recibió","t"],
    ["P2_19","¿En cuál trimestre la madre recibió el suplemento? (puede marcar varias)","m",["1. Primero","2. Segundo","3. Tercero"]],
    ["P2_20","¿Por cuánto tiempo tomó el suplemento?","g",["Semanas","Meses"]],
    ["P2_21","¿El nacimiento de su hijo(a) se realizó en un hospital?","s",SN],
    ["P2_22","¿El nacimiento fue por parto normal?","s",SN],
    ["P2_23","¿Durante el parto se presentó alguna situación o complicación que requirió intervención médica o cirugía?","s",SN],
    ["P2_24","¿El nacimiento fue por cesárea?","s",SN],
    ["P2_25","¿Estuvo con su hijo/a desde la primera hora de vida?","s",SN],
    ["P2_26","¿Le dio pecho en la primera hora de vida?","s",SN],
    ["P2_27","¿Recibió apoyo para comenzar la lactancia mientras estuvo en la maternidad?","s",SN],
    ["P2_28","¿Quién le brindó ese apoyo mientras estuvo en la maternidad?","t"],
    ["P2_29","¿Logró dar lactancia materna sin complicaciones durante su estancia en la maternidad?","s",SN],
    ["P2_30","¿Presentó alguna complicación durante el postparto?","s",SN],
    ["P2_31","Mencione cuál complicación presentó","t"],
    ["P2_32","¿En el primer mes de vida alimentó a su bebé con solo lactancia materna a libre demanda?","s",SN],
    ["P2_33","¿En el primer mes de vida alimentó a su bebé con horarios?","s",SN],
    ["P2_34","¿Tuvo dificultades con la lactancia materna?","s",SN],
    ["P2_35","¿Cuál dificultad presentó?","t"],
    ["P2_36","¿Recibió ayuda de alguna persona para resolver la dificultad con la lactancia materna?","s",SN],
    ["P2_37","¿Quién le brindó apoyo mientras estuvo en la maternidad?","t",null,null,1],
    ["P2_38","¿Cuál es el peso de la madre al final del embarazo? (kg)","dec"],
    ["P2_39","Al salir de la maternidad, su hijo(a) fue alimentado de la siguiente forma:","s",["1. Solo lactancia materna de manera exclusiva","2. Leche materna + fórmula","3. Fórmula + líquidos","4. Leche materna + líquidos","5. Solo fórmula"]]
  ]],
  ["Actualmente (alimentación del bebé)",[
    ["P2_40","¿Le da al bebé lactancia materna de forma exclusiva en este momento?","s",SN],
    ["P2_41","¿El bebé recibe la leche materna directa del pecho?","s",SN],
    ["P2_42","¿El bebé recibe leche materna extraída?","s",SN],
    ["P2_43","¿Con qué utensilio le brinda la leche materna extraída al bebé?","s",["1. En chupón","2. En beberito","3. En vaso","4. Con cuchara"]],
    ["P2_44","¿Al terminar la toma de leche materna, el bebé se comporta tranquilamente?","s",SN],
    ["P2_45","¿Al terminar la toma de leche materna, el bebé se comporta intranquilo?","s",SN],
    ["P2_46","¿Al terminar la toma de leche materna, el bebé está alerta?","s",SN],
    ["P2_47","¿El bebé se alimenta con lactancia materna de manera predominante?","s",SN],
    ["P2_48","¿Le da agua a su bebé?","s",SN],
    ["P2_49","¿Qué edad tenía su hijo cuando comenzó a darle agua?","t"],
    ["P2_50","¿Le da jugo u otro líquido a su bebé?","s",SN],
    ["P2_51","¿Qué edad tenía su hijo cuando comenzó a darle jugo u otro líquido?","t"],
    ["P2_52","¿Le da a su bebé además de la leche materna otro tipo de leche? (lactancia mixta)","s",SN],
    ["P2_53","¿El bebé recibe algún suplemento nutricional (vitaminas, hierro, vitamina C)?","s",SN],
    ["P2_54","¿Cuál es el suplemento nutricional que recibe el bebé?","t"],
    ["P2_55","¿Le da comida a su bebé?","s",SN],
    ["P2_56","¿Qué edad tenía su hijo cuando comenzó a darle comida?","t"]
  ]]
];

const bioFields = (start) => [
  [`q${start}`, `${start}. Impedancia`, "dec"],
  [`q${start+1}`, `${start+1}. Resistencia`, "dec"],
  [`q${start+2}`, `${start+2}. Reactancia`, "dec"],
  [`q${start+3}`, `${start+3}. Agua Corporal Total (kg o L)`, "dec"],
  [`q${start+4}`, `${start+4}. Agua Corporal Total (%)`, "dec"],
  [`q${start+5}`, `${start+5}. Agua Intracelular (L)`, "dec"],
  [`q${start+6}`, `${start+6}. Agua Extracelular (L)`, "dec"],
  [`q${start+7}`, `${start+7}. Masa Grasa (kg)`, "dec"],
  [`q${start+8}`, `${start+8}. Masa Grasa (%)`, "dec"],
  [`q${start+9}`, `${start+9}. Masa Libre de Grasa (kg)`, "dec"],
  [`q${start+10}`, `${start+10}. Masa Libre de Grasa (%)`, "dec"],
  [`q${start+11}`, `${start+11}. Índice Masa Libre de Grasa (IMLG kg/m²)`, "dec"],
  [`q${start+12}`, `${start+12}. Índice Masa Grasa (IMG kg/m²)`, "dec"]
];

const resCompFields = (start, opt = 1) => [
  [`q${start}`, `${start}. Agua corporal total (ACT) (kg)`, "dec", null, null, opt],
  [`q${start+1}`, `${start+1}. Masa libre de grasa (MLG) (kg)`, "dec", null, null, opt],
  [`q${start+2}`, `${start+2}. Masa libre de grasa (MLG) (%)`, "dec", null, null, opt],
  [`q${start+3}`, `${start+3}. Masa grasa (MG) (kg)`, "dec", null, null, opt],
  [`q${start+4}`, `${start+4}. Masa grasa (MG) (%)`, "dec", null, null, opt],
  [`q${start+5}`, `${start+5}. Agua corporal total (ACT) (%)`, "dec", null, null, opt],
  [`q${start+6}`, `${start+6}. Índice de Masa Libre de Grasa (IMLG) (kg/m²)`, "dec", null, null, opt],
  [`q${start+7}`, `${start+7}. Índice de la Masa Grasa (IMG) (kg/m²)`, "dec", null, null, opt],
  ["encargado", "Identificador del encargado de la prueba", "t", null, null, opt]
];

const FORMS = [
  {
    id:"c1", visit:0, name:"Cuestionario No. 1", short:"Cuestionario #1 · Madre",
    sub:"A la mujer embarazada · características sociodemográficas, gineco-obstétricas y hábitos",
    docTitle:"CUESTIONARIO No.1 A LA MUJER EMBARAZADA",
    driveName:"Cuestionario No.1", filePrefix:"Cuestionario1",
    kind:"quest", idField:"P1", dateField:"P2", sections:C1_SECTIONS,
    skip:(q,a)=>q[0]==="B2"&&/^(2|9)/.test(a.B1||"")
  },
  {
    id:"a1", visit:0, name:"Formulario No. 1 · Antropometría I Trimestre", short:"Antropometría y bioimpedancia (1ª visita)",
    sub:"I Trimestre · peso, estatura, pliegues y bioimpedancia de la embarazada",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 1",
    docSub:"ANTROPOMETRÍA DE LA EMBARAZADA · I TRIMESTRE",
    driveName:"Antropometria 1visita", filePrefix:"Formulario1_Antropometria_T1",
    kind:"table", idField:"id", dateField:"fecha", footerStaff:true,
    sections:[
      ["Datos generales",[
        ["id","Identificador de la embarazada","t",null,"Ej. CRM01"],
        ["fecha","Fecha","d"],
        ["q1","1. Edad gestacional (sem)","dec"],
        ["q1_1","1.1. Edad gestacional (días)","dec"],
        ["q2","2. Peso antes del embarazo (kg)","dec"],
        ["q3","3. Peso al inicio del control prenatal (kg)","dec"]
      ]],
      ["Antropometría (1ª y 2ª medición)",[
        ["p_peso","Peso al momento del estudio (kg)","p",["q4","q9","4. Primera medición","9. Segunda medición"]],
        ["p_est","Estatura (cm)","p",["q5","q10","5. Primera medición","10. Segunda medición"]],
        ["p_brazo","Circunferencia del brazo (cm)","p",["q6","q11","6. Primera medición","11. Segunda medición"]],
        ["p_tri","Pliegue Tríceps (mm)","p",["q7","q12","7. Primera medición","12. Segunda medición"]],
        ["p_sub","Pliegue Subescapular (mm)","p",["q8","q13","8. Primera medición","13. Segunda medición"]]
      ]],
      ["Bioimpedancia", bioFields(14)],
      ["Responsables",[
        ["medidor","Identificación medidor","t"],
        ["anotador","Identificación anotador","t"]
      ]]
    ]
  },
  {
    id:"a2", visit:1, name:"Formulario No. 2 · Antropometría II Trimestre", short:"Antropometría y bioimpedancia (2ª visita)",
    sub:"II Trimestre · mediciones duplicadas y bioimpedancia de la embarazada",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 2",
    docSub:"ANTROPOMETRÍA Y BIOIMPEDANCIA DE LA EMBARAZADA · II TRIMESTRE",
    driveName:"Antropometria 2visita", filePrefix:"Formulario2_Antropometria_T2",
    kind:"table", idField:"id", dateField:"fecha", footerStaff:true,
    sections:[
      ["Datos generales",[
        ["id","Identificador de la embarazada","t",null,"Ej. CRM01"],
        ["fecha","Fecha","d"],
        ["q1","1. Edad gestacional (sem)","dec"],
        ["q1_1","1.1. Edad gestacional (días)","dec"]
      ]],
      ["Antropometría (1ª y 2ª medición)",[
        ["p_peso","Peso (kg)","p",["q2","q6","2. Primera medición","6. Segunda medición"]],
        ["p_brazo","Circunferencia del brazo (cm)","p",["q3","q7","3. Primera medición","7. Segunda medición"]],
        ["p_tri","Pliegue Tríceps (mm)","p",["q4","q8","4. Primera medición","8. Segunda medición"]],
        ["p_sub","Pliegue Subescapular (mm)","p",["q5","q9","5. Primera medición","9. Segunda medición"]]
      ]],
      ["Bioimpedancia", bioFields(10)],
      ["Responsables",[
        ["medidor","Identificación medidor","t"],
        ["anotador","Identificación anotador","t"]
      ]]
    ]
  },
  {
    id:"a3", visit:2, name:"Formulario No. 3 · Antropometría III Trimestre", short:"Antropometría y bioimpedancia (3ª visita)",
    sub:"III Trimestre · mediciones duplicadas y bioimpedancia de la embarazada",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 3",
    docSub:"ANTROPOMETRÍA Y BIOIMPEDANCIA DE LA EMBARAZADA · III TRIMESTRE",
    driveName:"Antropometria 3visita", filePrefix:"Formulario3_Antropometria_T3",
    kind:"table", idField:"id", dateField:"fecha", footerStaff:true,
    sections:[
      ["Datos generales",[
        ["id","Identificador de la embarazada","t",null,"Ej. CRM01"],
        ["fecha","Fecha","d"],
        ["q1","1. Edad gestacional (sem)","dec"],
        ["q1_1","1.1. Edad gestacional (días)","dec"]
      ]],
      ["Antropometría (1ª y 2ª medición)",[
        ["p_peso","Peso (kg)","p",["q2","q6","2. Primera medición","6. Segunda medición"]],
        ["p_brazo","Circunferencia del brazo (cm)","p",["q3","q7","3. Primera medición","7. Segunda medición"]],
        ["p_tri","Pliegue Tríceps (mm)","p",["q4","q8","4. Primera medición","8. Segunda medición"]],
        ["p_sub","Pliegue Subescapular (mm)","p",["q5","q9","5. Primera medición","9. Segunda medición"]]
      ]],
      ["Bioimpedancia", bioFields(10)],
      ["Responsables",[
        ["medidor","Identificación medidor","t"],
        ["anotador","Identificación anotador","t"]
      ]]
    ]
  },
  {
    id:"ac3", visit:2, name:"Formulario No. 4 · Agua Corporal III Trimestre", short:"Agua corporal (3ª visita)",
    sub:"Óxido de deuterio en la embarazada · horas en formato 24h y muestreo 5h",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 4",
    docSub:"AGUA CORPORAL TOTAL POR DILUCIÓN DE ÓXIDO DE DEUTERIO EN LA EMBARAZADA (III TRIMESTRE)",
    driveName:"Agua corporal 3visita", filePrefix:"Formulario4_AguaCorporal_T3",
    kind:"table", idField:"id", dateField:"q1", pageBreakBeforeSec:"Resultados de la composición corporal",
    skip:(q,a)=>q[0]==="q8"&&/^1\b/.test(a.q7||""),
    sections:[
      ["Identificación",[
        ["id","Identificador de la embarazada","t",null,"Ej. CRM01"],
        ["q1","1. Fecha","d"]
      ]],
      ["Dosis",[
        ["q2","2. Número del frasco de dosis","t"],
        ["q3","3. Peso de la dosis (g)","dec"],
        ["q4","4. ¿Estaba la embarazada en ayunas, sin ingerir alimento o bebida?","s",SN],
        ["q5","5. Hora de la última introducción de alimentos (24h)","h"],
        ["q6","6. ¿Fue abierto el recipiente justo antes de administrar la dosis?","s",SN],
        ["q7","7. ¿Fue consumida completamente la dosis?","s",SN],
        ["q8","8. En caso negativo, peso de la dosis no consumida (g)","dec"]
      ]],
      ["Tiempo de muestreo",[
        ["q9","9. Muestra saliva basal - Volumen (ml)","dec"],
        ["q10","10. Hora de obtención de la muestra basal de saliva (24h)","h"],
        ["q11","11. Peso de la dosis (g) / Dosis volumen (ml)","dec"],
        ["q12","12. Agua de enjuague - Volumen (ml)","dec"],
        ["q13","13. Hora de finalización de ingestión agua enjuague (24h)","h"],
        ["q14","14. Líquidos entre basal y post-dosis - Volumen (ml)","dec"],
        ["q15","15. Hora en que consumió líquidos entre basal y post-dosis (24h)","h"],
        ["q16","16. Saliva post-dosis - Volumen (ml) (5 horas)","dec"],
        ["q17","17. Hora de obtención de muestra de saliva post-dosis (24h)","h"],
        ["obs","Observaciones","ta",null,"Ej. Merienda tomada, incidencias…",1]
      ]],
      ["Resultados de la composición corporal", resCompFields(18, 1)]
    ]
  },
  {
    id:"c2", visit:3, name:"Cuestionario No. 2 · Bebé y Lactancia", short:"Cuestionario #2 (4ª visita)",
    sub:"Nacimiento, antecedentes del embarazo/parto, lactancia y alimentación (3 meses)",
    docTitle:"CUESTIONARIO No. 2",
    docSub:"Información sobre nacimiento del bebé, antecedentes del embarazo y parto, lactancia materna y alimentación del bebé",
    driveName:"Cuestionario No.2", filePrefix:"Cuestionario2_Bebe_Lactancia",
    kind:"quest", idField:"P2_1", dateField:"P2_6", sections:C2_SECTIONS,
    footnote:"1 Lactancia materna predominante: significa que la fuente predominante de alimentación del lactante es la leche materna (incluida la leche extraída o de nodriza). El niño puede recibir además líquidos (agua y bebidas a base de agua, jugos de fruta), líquidos rituales y sales de rehidratación oral, gotas o jarabes (vitaminas, minerales y medicamentos).",
    skip:(q,a)=>{
      const id=q[0];
      if(["P2_18","P2_19","P2_20"].includes(id)&&/^2\b/.test(a.P2_17||""))return true;
      if(id==="P2_28"&&/^2\b/.test(a.P2_27||""))return true;
      if(id==="P2_31"&&/^2\b/.test(a.P2_30||""))return true;
      if(["P2_35","P2_36"].includes(id)&&/^2\b/.test(a.P2_34||""))return true;
      if(id==="P2_43"&&/^2\b/.test(a.P2_42||""))return true;
      if(id==="P2_49"&&/^2\b/.test(a.P2_48||""))return true;
      if(id==="P2_51"&&/^2\b/.test(a.P2_50||""))return true;
      if(id==="P2_54"&&/^2\b/.test(a.P2_53||""))return true;
      if(id==="P2_56"&&/^2\b/.test(a.P2_55||""))return true;
      return false;
    }
  },
  {
    id:"a4b", visit:3, name:"Formulario No. 5 · Antropometría Bebé (3 meses)", short:"Antropometría 4ª visita (bebé)",
    sub:"Peso, longitud supina, pliegues y circunferencias cefálica/braquial del niño o niña",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 5",
    docSub:"ANTROPOMETRÍA DEL NIÑO O NIÑA A LOS 3 MESES DE VIDA",
    driveName:"Antropometria 4visita Bebe", filePrefix:"Formulario5_Antropometria_Bebe",
    kind:"table", idField:"id", dateField:"q4", footerStaff:true,
    sections:[
      ["Datos del niño o niña",[
        ["id","1. Identificación niño (CRB)","t",null,"Ej. CRB01"],
        ["q2","2. Edad (meses)","dec"],
        ["q2_1","2.1. Edad (días)","dec"],
        ["q3","3. Sexo","s",["F. Femenino","M. Masculino"]],
        ["q4","4. Fecha de examen","d"],
        ["q5","5. Fecha de nacimiento niño","d"]
      ]],
      ["Antropometría (1ª y 2ª medición)",[
        ["p_peso","Peso (kg)","p",["q6","q12","6. 1ª medición","12. 2ª medición"]],
        ["p_long","Longitud supina (cm)","p",["q7","q13","7. 1ª medición","13. 2ª medición"]],
        ["p_tri","Pliegue Tricipital (mm)","p",["q8","q14","8. 1ª medición","14. 2ª medición"]],
        ["p_sub","Pliegue Subescapular (mm)","p",["q9","q15","9. 1ª medición","15. 2ª medición"]],
        ["p_cef","Circunferencia Cefálica (cm)","p",["q10","q16","10. 1ª medición","16. 2ª medición"]],
        ["p_bra","Circunferencia Braquial (cm)","p",["q11","q17","11. 1ª medición","17. 2ª medición"]]
      ]],
      ["Responsables",[
        ["medidor","Identificador medidor","t"],
        ["anotador","Identificador de anotador","t"]
      ]]
    ]
  },
  {
    id:"a4m", visit:3, name:"Formulario No. 6 · Antropometría Madre (Post-parto)", short:"Antropometría 4ª visita (madre)",
    sub:"3 meses post-parto · peso, brazo, cintura, pliegues y bioimpedancia de la madre",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 6",
    docSub:"ANTROPOMETRÍA Y BIOIMPEDANCIA DE LA MADRE 3 MESES POST-PARTO",
    driveName:"Antropometria 4visita Madre", filePrefix:"Formulario6_Antropometria_Postparto",
    kind:"table", idField:"id", dateField:"fecha", footerStaff:true,
    sections:[
      ["Datos generales",[
        ["id","Identificador participante (CRM)","t",null,"Ej. CRM01"],
        ["fecha","Fecha","d"],
        ["q1","1. Peso al final del embarazo (kg)","dec"]
      ]],
      ["Antropometría (1ª y 2ª medición)",[
        ["p_peso","Peso (kg)","p",["q2","q7","2. Primera medición","7. Segunda medición"]],
        ["p_brazo","Circunferencia del brazo (cm)","p",["q3","q8","3. Primera medición","8. Segunda medición"]],
        ["p_cint","Circunferencia de la cintura (cm)","p",["q4","q9","4. Primera medición","9. Segunda medición"]],
        ["p_tri","Pliegue Tricipital (mm)","p",["q5","q10","5. Primera medición","10. Segunda medición"]],
        ["p_sub","Pliegue Subescapular (mm)","p",["q6","q11","6. Primera medición","11. Segunda medición"]]
      ]],
      ["Bioimpedancia",[
        ...bioFields(12),
        ["q25","25. Edad Gestacional al nacer (sem)","dec",null,"Opcional si ya consta en expediente",1]
      ]],
      ["Responsables",[
        ["medidor","Identificación medidor","t"],
        ["anotador","Identificación anotador","t"]
      ]]
    ]
  },
  {
    id:"ac4m", visit:3, name:"Formulario No. 7 · Agua Corporal Madre (Post-parto)", short:"Agua corporal 4ª visita (madre)",
    sub:"Óxido de deuterio a los 3 meses postparto · muestreo de 3 horas (formato 24h)",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 7",
    docSub:"AGUA CORPORAL TOTAL POR DILUCIÓN DE ÓXIDO DE DEUTERIO EN LA MADRE A LOS 3 MESES POSTPARTO",
    driveName:"Agua corporal 4visita Madre", filePrefix:"Formulario7_AguaCorporal_Madre",
    kind:"table", idField:"id", dateField:"fecha", pageBreakBeforeSec:"Resultados de la composición corporal",
    skip:(q,a)=>q[0]==="q9"&&/^1\b/.test(a.q8||""),
    sections:[
      ["Identificación",[
        ["id","Identificador participante (CRM)","t",null,"Ej. CRM01"],
        ["fecha","Fecha","d"]
      ]],
      ["Dosis",[
        ["q1","1. Número del frasco de dosis","t"],
        ["q2","2. ¿A qué hora comió algo por última vez? (24h)","h"],
        ["q3","3. ¿A qué hora bebió algo por última vez? (24h)","h"],
        ["q4","4. ¿Ha bebido café, té o agua gaseosa desde ayer en la mañana?","s",SN],
        ["q5","5. ¿Realizó algún ejercicio que le haya hecho sudar mucho desde ayer en la mañana?","s",SN],
        ["q6","6. ¿Se siente enferma el día de hoy?","s",SN],
        ["q7","7. ¿Fue abierto el recipiente justo antes de administrar la dosis?","s",SN],
        ["q8","8. ¿Fue consumida completamente la dosis?","s",SN],
        ["q9","9. En caso negativo, peso de la dosis no consumida (g)","dec"]
      ]],
      ["Tiempo de muestreo",[
        ["q10","10. Muestra saliva basal - Volumen (ml)","dec"],
        ["q11","11. Hora de obtención de la muestra basal de saliva (24h)","h"],
        ["q12","12. Peso de la dosis (g) / Dosis volumen (ml)","dec"],
        ["q13","13. Hora de finalización de ingestión de la dosis (24h)","h"],
        ["q14","14. Agua de enjuague - Volumen (ml)","dec"],
        ["q15","15. Hora de finalización de ingestión agua enjuague (24h)","h"],
        ["q16","16. Líquidos entre basal y post-dosis - Volumen (ml)","dec"],
        ["q17","17. Hora en que consumió líquidos entre basal y post-dosis (24h)","h"],
        ["q18","18. Saliva post-dosis - Volumen (ml) (3 horas)","dec"],
        ["q19","19. Hora de obtención de muestra de saliva post-dosis (24h)","h"],
        ["obs","Observaciones","ta",null,"Ej. Incidencias o alimentación…",1]
      ]],
      ["Resultados de la composición corporal", resCompFields(20, 1)]
    ]
  },
  {
    id:"ac4b", visit:3, name:"Formulario No. 8 · Agua Corporal Bebé (3 meses)", short:"Agua corporal 4ª/5ª visita (bebé)",
    sub:"Óxido de deuterio en el niño o niña a los 3 meses de vida · muestreo 3h (24h)",
    docTitle:"FORMULARIO DE RECOLECCIÓN DE DATOS No. 8",
    docSub:"AGUA CORPORAL TOTAL POR DILUCIÓN DE ÓXIDO DE DEUTERIO EN EL NIÑO O NIÑA A LOS 3 MESES DE VIDA",
    driveName:"Agua corporal 4visita Bebe", filePrefix:"Formulario8_AguaCorporal_Bebe",
    kind:"table", idField:"id", dateField:"fecha", pageBreakBeforeSec:"Resultados de la composición corporal",
    skip:(q,a)=>q[0]==="q6"&&/^1\b/.test(a.q5||""),
    sections:[
      ["Identificación",[
        ["id","Identificador participante (CRB)","t",null,"Ej. CRB01"],
        ["fecha","Fecha","d"]
      ]],
      ["Dosis",[
        ["q1","1. ¿A qué hora comió algo por última vez? (24h)","h"],
        ["q2","2. ¿A qué hora bebió algo por última vez? (24h)","h"],
        ["q3","3. ¿Está enfermo el día de hoy?","s",SN],
        ["q4","4. ¿Fue abierto el recipiente justo antes de consumir la dosis?","s",SN],
        ["q5","5. ¿Fue consumida completamente la dosis?","s",SN],
        ["q6","6. En caso negativo, peso de la dosis no consumida (g)","dec"]
      ]],
      ["Tiempo de muestreo",[
        ["q7","7. Saliva basal - Volumen (ml)","dec"],
        ["q8","8. Saliva basal - Hora (24h)","h"],
        ["q9","9. Peso de la dosis (g) / Dosis volumen (ml)","dec"],
        ["q10","10. Hora de la dosis (24h)","h"],
        ["q11","11. Líquidos entre basal y post-dosis - Volumen (ml)","dec"],
        ["q12","12. Líquidos entre basal y post-dosis - Hora (24h)","h"],
        ["q13","13. Saliva post-dosis - Volumen (ml) (3 horas)","dec"],
        ["q14","14. Hora de obtención de muestra de saliva post-dosis (24h)","h"],
        ["q15","15. Observaciones","ta",null,"Ej. Tomas de leche materna o incidencias…",1]
      ]],
      ["Resultados de la composición corporal", resCompFields(16, 1)]
    ]
  }
];

const getFormDef = (fid) => FORMS.find(f => f.id === (fid || "c1")) || FORMS[0];
const K = "ms_forms";
const ld = () => { try { return JSON.parse(localStorage.getItem(K) || "[]"); } catch(e) { return []; } };
const sv = a => { try { localStorage.setItem(K, JSON.stringify(a)); } catch(e) { toast("No se pudo guardar en este dispositivo", "err"); } };
let cur = null, fv = null, tm;

const normDec = v => {
  const s = String(v ?? "").trim();
  if(!s) return "";
  return /^-?\d+(?:[.,]\d+)?$/.test(s) ? s.replace(",", ".") : s;
};
const sk = (fDef, q, a) => (fDef && fDef.skip) ? !!fDef.skip(q, a) : false;
const ok = (fDef, q, a) => {
  const v = a[q[0]], t = q[2];
  if(q[5] || sk(fDef, q, a)) return true;
  if(t === "m") return Array.isArray(v) ? v.length > 0 : !!String(v ?? "").trim();
  if(t === "p") return q[3].slice(0, 2).every(k => String(a[k] ?? "").trim());
  if(t === "g") return q[3].every(f => String(v?.[f] ?? "").trim()) || /ns\/?nr/i.test(String(a[q[0] + "_x"] || ""));
  if(t === "y") return q[3].every(f => v?.[f]);
  return !!String(v ?? "").trim();
};

const save = (a, done) => {
  const l = ld(), i = l.findIndex(x => x.id === cur.id);
  cur.ans = a; cur.ts = Date.now();
  if(done != null) cur.done = done;
  i < 0 ? l.push(cur) : l[i] = cur;
  sv(l);
};

const ctl = (q, a) => {
  const [id,, t, o, x] = q, v = a[id];
  let h = "";
  if(t === "s" || t === "m"){
    const mv = Array.isArray(v) ? v : (v ? [v] : []);
    h = o.map(op => `<label class="opt"><input type="${t==="s"?"radio":"checkbox"}" name="${id}" value="${esc(op)}"${(t==="s"?v===op:mv.includes(op))?" checked":""}><span>${esc(op)}</span></label>`).join("");
  } else if(t === "p"){
    const [k1, k2, l1, l2] = o;
    h = `<div class="pair-grid"><div class="pair-col"><small>${esc(l1)}</small><input type="text" inputmode="decimal" data-dec="1" data-k="${k1}" value="${esc(a[k1]||"")}"></div><div class="pair-col"><small>${esc(l2)}</small><input type="text" inputmode="decimal" data-dec="1" data-k="${k2}" value="${esc(a[k2]||"")}"></div></div>`;
  } else if(t === "g"){
    h = o.map(f => `<input type="text" data-g="${id}" data-f="${esc(f)}" placeholder="${esc(f)}" value="${esc(v?.[f]||"")}" style="margin-top:8px">`).join("");
  } else if(t === "y"){
    h = o.map(f => {
      const altKey = (id === "B8" && f === "Consumo de drogas" && v?.["Consumía drogas"]) ? "Consumía drogas" : f;
      const curVal = v?.[f] || v?.[altKey];
      return `<div class="yrow"><span>${esc(f)}</span><div class="seg yn">${["Sí","No"].map(z => `<label><input type="radio" name="${id}|${esc(f)}" data-y="${id}" data-f="${esc(f)}" value="${z}"${curVal===z?" checked":""}><span>${z}</span></label>`).join("")}</div></div>`;
    }).join("");
  } else if(t === "ta"){
    h = `<textarea data-k="${id}" placeholder="${x?esc(x):""}">${esc(v||"")}</textarea>`;
  } else {
    const it = { d: "date", h: "time", n: "number" }[t] || "text";
    const im = t === "n" ? ' inputmode="numeric"' : t === "dec" ? ' inputmode="decimal" data-dec="1"' : "";
    h = `<input type="${it}"${im} data-k="${id}" placeholder="${x&&!q[3]?esc(x):""}" value="${esc(v||"")}">`;
  }
  if(x && (t === "s" || t === "m" || t === "g" || t === "y")){
    h += `<input type="text" data-x="${id}" placeholder="${esc(x)}" value="${esc(a[id+"_x"]||"")}" style="margin-top:8px">`;
  }
  return h;
};

const col = () => {
  const a = {}, f = $("#fBody");
  if(!f) return a;
  f.querySelectorAll("[data-k]").forEach(e => {
    a[e.dataset.k] = e.dataset.dec ? normDec(e.value) : e.value;
  });
  f.querySelectorAll("[data-x]").forEach(e => { if(e.value) a[e.dataset.x + "_x"] = e.value; });
  f.querySelectorAll("[data-g]").forEach(e => { (a[e.dataset.g] ??= {})[e.dataset.f] = e.value; });
  f.querySelectorAll("input[type=radio]:checked").forEach(e => {
    if(e.dataset.y) (a[e.dataset.y] ??= {})[e.dataset.f] = e.value;
    else a[e.name] = e.value;
  });
  f.querySelectorAll("input[type=checkbox]:checked").forEach(e => (a[e.name] ??= []).push(e.value));
  return a;
};

const prog = () => {
  const fDef = getFormDef(cur?.fid);
  const allQs = fDef.sections.flatMap(s => s[1]);
  const a = col(), qs = allQs.filter(q => !q[5] && !sk(fDef, q, a)), d = qs.filter(q => ok(fDef, q, a)).length;
  const fpEl = $("#fp"), barEl = $("#fbar");
  if(fpEl) fpEl.textContent = `${d} de ${qs.length} respondidas`;
  if(barEl) barEl.style.width = (qs.length ? Math.round(d / qs.length * 100) : 100) + "%";
  fDef.sections.forEach((s, i) => {
    const q2 = s[1].filter(q => !q[5] && !sk(fDef, q, a)), n = q2.filter(q => ok(fDef, q, a)).length, e = $("#fc" + i);
    if(e){
      e.textContent = q2.length ? `${n}/${q2.length}` : "Opcional";
      e.classList.toggle("on", q2.length > 0 && n === q2.length);
    }
  });
  document.querySelectorAll(".q.miss").forEach(e => {
    const q = allQs.find(z => z[0] === e.dataset.q);
    if(q && ok(fDef, q, a)) e.classList.remove("miss");
  });
  return a;
};

const at = (q, a) => {
  const v = a[q[0]], t = q[2]; let r;
  if(t === "m") r = (Array.isArray(v) ? v : (v ? [v] : [])).map(esc).join(", ");
  else if(t === "p") r = `1ª: ${esc(a[q[3][0]]||"—")} · 2ª: ${esc(a[q[3][1]]||"—")}`;
  else if(t === "g") r = q[3].map(f => `${esc(f)}: ${esc(v?.[f]||"—")}`).join(" · ");
  else if(t === "y") r = q[3].map(f => `${esc(f)}: ${esc(v?.[f]||"—")}`).join("<br>");
  else r = esc(v || "");
  if(a[q[0] + "_x"]) r += ` — ${esc(a[q[0] + "_x"])}`;
  return r || "—";
};

// ===== UTILIDADES PDF COMPARTIDAS =====
let _c1TemplateBytes = null;
async function getC1TemplateBytes(){
  if(_c1TemplateBytes) return _c1TemplateBytes;
  const res = await fetch("machotes/cuestionario1.pdf?v=4.6");
  if(!res || !res.ok) throw new Error("No se encontró machotes/cuestionario1.pdf");
  const ab = await res.arrayBuffer();
  _c1TemplateBytes = new Uint8Array(ab);
  return _c1TemplateBytes;
}
function fmtFechaEs(iso){
  if(!iso) return "";
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : String(iso);
}
function leadingCode(val){
  const m = String(val || "").trim().match(/^([A-Za-z0-9]+)/);
  return m ? m[1] : "";
}
function winAnsiSafe(s){
  return String(s ?? "")
    .replace(/[\r\n]+/g, " ")
    .replace(/[✓✔]/g, "X")
    .replace(/→/g, "->")
    .replace(/²/g, "2")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/…/g, "...")
    .replace(/[^\x20-\xFF]/g, " ")
    .trim();
}
function wrapLines(txt, f, size, maxW){
  const s = winAnsiSafe(txt);
  if(!s) return [""];
  const words = s.split(/\s+/), out = [];
  let line = "";
  for(const w of words){
    const test = line ? (line + " " + w) : w;
    if(f.widthOfTextAtSize(test, size) <= maxW) line = test;
    else { if(line) out.push(line); line = w; }
  }
  if(line) out.push(line);
  return out.length ? out : [""];
}

// ===== MOTOR OPCIÓN 1 (MACHOTE PDF ORIGINAL ABRIL 2023 PARA CUESTIONARIO 1) =====
async function buildFilledC1PdfTemplate(x, templateOverride){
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
    const s = winAnsiSafe(txt);
    if(!pg || !s) return;
    const f = isBold ? bold : font;
    let sz = size;
    while(sz > 6.5 && f.widthOfTextAtSize(s, sz) > maxW) sz -= 0.4;
    let out = s;
    while(out.length > 3 && f.widthOfTextAtSize(out, sz) > maxW) out = out.slice(0, -2) + "...";
    pg.drawText(out, { x: xPos, y: yPos, size: sz, font: f, color: ink });
  };
  const putWrap = (pgIdx, txt, xPos, yTop, maxW, lineH = 10.5, maxLines = 4, size = 8.5) => {
    const lines = wrapLines(txt, font, size, maxW);
    lines.slice(0, maxLines).forEach((ln, i) => put(pgIdx, ln, xPos, yTop - i * lineH, maxW, size, false));
  };
  const markX = (pgIdx, xPos, yPos, size = 9.5) => {
    const pg = pages[pgIdx];
    if(!pg) return;
    pg.drawText("X", { x: xPos, y: yPos, size, font: bold, color: ink });
  };

  const ip = String(a.P1 || "").trim();
  for(let pi = 1; pi < pages.length; pi++){ if(ip) put(pi, ip, 466, 669.5, 65, 8.5, true); }
  put(0, ip, 296, 578.5, 130, 10, true);
  put(0, fmtFechaEs(a.P2), 296, 557.5, 130, 10);
  put(0, a.P3, 296, 536.5, 130, 10);
  const p4 = leadingCode(a.P4);
  if(p4 === "1") markX(0, 486, 515.5);
  else if(p4 === "2") markX(0, 486, 495);
  else if(p4 === "3") markX(0, 486, 474);
  else if(p4 === "4") markX(0, 486, 453.5);
  put(0, a.P5, 296, 428.5, 145, 9.5);

  put(1, fmtFechaEs(a.A1), 296, 619.5, 210, 9);
  put(1, a.A2, 296, 606.5, 120, 9);
  const a3 = leadingCode(a.A3);
  if(a3 === "1") markX(1, 338, 594); else if(a3 === "2") markX(1, 492, 594);
  if(a.A4){ put(1, a.A4["Provincia"], 338, 581, 180, 8.5); put(1, a.A4["Cantón"], 338, 569, 180, 8.5); put(1, a.A4["Distrito"], 338, 557, 180, 8.5); }
  const a5 = leadingCode(a.A5);
  if(a5 === "1") markX(1, 336, 533); else if(a5 === "2") markX(1, 456, 533); else if(a5 === "9") markX(1, 519, 520.5);
  const a6 = leadingCode(a.A6);
  const a6Pos = { "1":[399,507.5], "2":[399,494], "3":[399,482.5], "4":[399,470.5], "5":[522,507.5], "6":[522,494], "7":[522,482.5] };
  if(a6Pos[a6]) markX(1, a6Pos[a6][0], a6Pos[a6][1]);
  const a7 = leadingCode(a.A7);
  if(a7 === "1") markX(1, 338, 458.5); else if(a7 === "2") markX(1, 486, 458.5);
  const a8 = leadingCode(a.A8);
  const a8Pos = { "0":[340,432], "1":[402,421], "2":[402,409.5], "3":[402,398], "4":[402,386.5], "9":[402,374] };
  if(a8Pos[a8]) markX(1, a8Pos[a8][0], a8Pos[a8][1]);
  if(a.A8_x && ["1","2","3","4"].includes(a8)) put(1, a.A8_x, 456, a8Pos[a8][1], 65, 8.5);
  const a9 = leadingCode(a.A9);
  const a9Pos = { "1":[399,361], "2":[399,348.5], "3":[399,336.5], "4":[399,324.5], "5":[519,361], "6":[519,348.5], "9":[519,324.5] };
  if(a9Pos[a9]) markX(1, a9Pos[a9][0], a9Pos[a9][1]);
  if(a.A9_x) put(1, a.A9_x, 422, 326, 85, 7.5);
  const putQtyOrNs = (val, y) => { if(/ns\/?nr|^9$/i.test(String(val||"").trim())) markX(1, 519, y); else put(1, val, 315, y, 100, 8.5); };
  putQtyOrNs(a.A10, 304); putQtyOrNs(a.A11, 286); putQtyOrNs(a.A12, 267);
  const a13 = leadingCode(a.A13);
  if(a13 === "1") markX(1, 336, 239); else if(a13 === "2") markX(1, 412, 239); else if(a13 === "9") markX(1, 519, 239);
  const a14 = leadingCode(a.A14);
  if(a14 === "1") markX(1, 338, 217); else if(a14 === "2") markX(1, 486, 217);
  const a15 = leadingCode(a.A15);
  const a15Pos = { "1":[490,204.5], "2":[519,192.5], "3":[519,180.5], "4":[519,168.5], "5":[519,156.5], "6":[519,144.5], "9":[459,132.5] };
  if(a15Pos[a15]) markX(1, a15Pos[a15][0], a15Pos[a15][1]);
  const a16 = leadingCode(a.A16);
  const a16Y = { "1":120.5, "2":108.5, "3":96.5, "4":84.5, "5":72.5, "6":60.5, "9":48.5 };
  if(a16Y[a16] !== undefined) markX(1, 519, a16Y[a16]);

  const a17 = leadingCode(a.A17);
  const a17Y = { "1":619.5, "2":607.5, "3":595.5, "4":583.5, "5":571.5, "6":559.5, "9":547.5 };
  if(a17Y[a17] !== undefined) markX(2, 519, a17Y[a17]);
  const a18 = leadingCode(a.A18);
  const a18Y = { "1":527, "2":503, "3":479, "4":467, "5":443, "6":431 };
  if(a18Y[a18] !== undefined) markX(2, 519, a18Y[a18]);
  if(a.A18_x) put(2, a.A18_x, 294, 443, 210, 8);
  const a19 = leadingCode(a.A19);
  const a19Y = { "1":418.5, "2":406.5, "3":394.5, "4":382.5, "5":370.5, "9":358.5 };
  if(a19Y[a19] !== undefined) markX(2, 519, a19Y[a19]);
  if(a.A19_x) put(2, a.A19_x, 342, 383.5, 160, 8);
  const b1 = leadingCode(a.B1);
  if(b1 === "1") markX(2, 336, 326); else if(b1 === "2") markX(2, 424, 315); else if(b1 === "9") markX(2, 519, 315);
  const b2 = leadingCode(a.B2);
  const b2Y = { "1":295.5, "2":283.5, "3":271.5, "4":259.5, "5":247.5, "6":235.5, "7":223.5 };
  if(b2Y[b2] !== undefined) markX(2, 519, b2Y[b2]);
  const b3 = leadingCode(a.B3);
  if(b3 === "1") markX(2, 338, 200.5); else if(b3 === "2") markX(2, 434, 200.5); else if(b3 === "9") markX(2, 519, 200.5);
  putWrap(2, a.B4, 294, 174, 232, 10.5, 3, 8.5);
  const b5 = leadingCode(a.B5);
  const b5Y = { "1":133.5, "2":113, "3":92, "4":71.5, "5":50.5 };
  if(b5Y[b5] !== undefined) markX(2, 519, b5Y[b5]);
  if(a.B5_x) put(2, a.B5_x, 404, 71.5, 105, 8);

  if(a.B6){
    put(3, a.B6["Partos"], 356, 608, 120, 8.5);
    put(3, a.B6["Cesáreas"], 368, 595, 110, 8.5);
    put(3, a.B6["Abortos"], 362, 583, 115, 8.5);
    put(3, a.B6["Gestación"], 374, 571, 105, 8.5);
  }
  if(a.B7){
    putWrap(3, a.B7["1er trimestre"], 388, 520, 140, 9.5, 2, 7.5);
    putWrap(3, a.B7["2do trimestre"], 388, 495, 140, 9.5, 2, 7.5);
    putWrap(3, a.B7["3er trimestre"], 388, 470, 140, 9.5, 2, 7.5);
  }
  if(a.B8){
    if(a.B8["Fumaba"] === "Sí") markX(3, 444, 430.5); else if(a.B8["Fumaba"] === "No") markX(3, 515, 430.5);
    if(a.B8["Consumía alcohol"] === "Sí") markX(3, 444, 412.5); else if(a.B8["Consumía alcohol"] === "No") markX(3, 515, 412.5);
    const dr = a.B8["Consumo de drogas"] || a.B8["Consumía drogas"];
    if(dr === "Sí") markX(3, 444, 391); else if(dr === "No") markX(3, 515, 391);
    if(a.B8_x) put(3, a.B8_x, 424, 378.5, 45, 7);
  }
  (a.C1 || []).forEach(v => {
    const c = leadingCode(v);
    const c1Y = { "1":349, "2":337, "3":325, "4":313, "5":301, "6":289, "7":277 };
    if(c1Y[c] !== undefined) markX(3, 519, c1Y[c]);
  });
  if(a.C1_x) put(3, a.C1_x, 412, 289, 95, 7.5);
  const markGridYN = (pgIdx, obj, items, yStart, step, xSi, xNo) => {
    if(!obj) return;
    items.forEach((lbl, i) => {
      const v = obj[lbl];
      if(v === "Sí") markX(pgIdx, xSi, yStart - i * step, 8.5);
      else if(v === "No") markX(pgIdx, xNo, yStart - i * step, 8.5);
    });
  };
  markGridYN(3, a.C2, AL, 265, 12, 462, 520);
  markGridYN(3, a.C3, AL.slice(0, 6), 114, 12, 462, 520);
  markGridYN(4, a.C3, AL.slice(6, 12), 637.5, 12, 462, 520);
  if(a.C4){
    ["Dulces","Frutas o vegetales","Galletas o pan","Papas o tortillas tostadas","No consume alimentos entre comidas","Otro"]
      .forEach((lbl, i) => {
        const yy = [565.5, 553.5, 541.5, 524.5, 502.5, 479][i];
        const v = a.C4[lbl];
        if(v === "Sí") markX(4, 462, yy, 8.5); else if(v === "No") markX(4, 520, yy, 8.5);
      });
    if(a.C4_x) put(4, a.C4_x, 300, 471, 125, 7);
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
  if(c8Has9) markX(5, 519, 637.5);

  const bytes = await pdfDoc.save();
  const safeIp = String(a.P1 || "sin-IP").replace(/[^A-Za-z0-9_-]+/g, "-");
  return { bytes, filename: `Cuestionario1_${safeIp}${a.P2 ? "_" + a.P2 : ""}.pdf`, expediente: a.P1 || "Sin_IP" };
}

// ===== MODO PDF (CORREGIDO POR DEFECTO vs MACHOTE 2023 PARA C1) =====
const PDF_MODE_KEY = "nexo_pdf_mode";
function getPdfMode(){ try { return localStorage.getItem(PDF_MODE_KEY) === "template" ? "template" : "custom"; } catch(e){ return "custom"; } }
function setPdfMode(m){ try { localStorage.setItem(PDF_MODE_KEY, m === "template" ? "template" : "custom"); } catch(e){} }

async function loadHeaderStrip(pdfDoc, templateOverride){
  try {
    const rawTpl = templateOverride || await getC1TemplateBytes().catch(() => null);
    if(!rawTpl) return null;
    const tplDoc = await window.PDFLib.PDFDocument.load(rawTpl);
    const tplPages = tplDoc.getPages();
    const tplHdr = tplPages[5] || tplPages[0];
    if(tplHdr && tplHdr.node && tplHdr.node.Contents()){
      const { width: tw, height: th } = tplHdr.getSize();
      return await pdfDoc.embedPage(tplHdr, { left: 0, bottom: Math.max(0, th - 84), right: tw, top: th });
    }
  } catch(e){}
  return null;
}

function makeChromeHelper(pdfDoc, font, bold, headerStrip, formLabel){
  const { rgb, degrees } = window.PDFLib;
  const W = 612, H = 792, ML = 54, MR = 54, CW = W - ML - MR;
  const black = rgb(0.10, 0.12, 0.15);
  const muted = rgb(0.38, 0.41, 0.46);
  const borderCol = rgb(0.18, 0.20, 0.23);
  const wmColor = rgb(0.86, 0.88, 0.90);
  const pages = [];

  const drawHeaderBase = (pg) => {
    pg.drawText("UCR  ·  INISA  ·  CONFIDENCIAL", {
      x: 132, y: 295, size: 26, font: bold, color: wmColor, rotate: degrees(34), opacity: 0.55
    });
    pg.drawText(winAnsiSafe(`Proyecto Composición Corporal · ${formLabel}`), {
      x: 145, y: 268, size: 11.5, font, color: wmColor, rotate: degrees(34), opacity: 0.55
    });
    if(headerStrip){
      pg.drawPage(headerStrip, { x: 0, y: H - 84, width: W, height: 84 });
    } else {
      pg.drawText("UNIVERSIDAD DE COSTA RICA", { x: ML, y: H - 42, size: 11, font: bold, color: black });
      pg.drawText("INISA", { x: 290, y: H - 42, size: 15, font: bold, color: black });
      pg.drawText("Instituto de Investigaciones en Salud", { x: 345, y: H - 40, size: 9, font, color: muted });
      pg.drawLine({ start: { x: ML, y: H - 56 }, end: { x: W - MR, y: H - 56 }, thickness: 0.8, color: rgb(0.15, 0.55, 0.78) });
    }
  };

  const finalizeFooters = (withProjBannerOnFooter) => {
    const tot = pages.length;
    pages.forEach((pg, idx) => {
      if(withProjBannerOnFooter){
        pg.drawLine({ start: { x: ML, y: 58 }, end: { x: W - MR, y: 58 }, thickness: 0.65, color: borderCol });
        const b1 = "PROYECTO: Composición corporal de mujeres embarazadas y sus hijos en Costa Rica utilizando como indicadores la antropometría,";
        const b2 = "la bioimpedancia y el método de agua deuterada para la valoración del estado nutricional de los participantes";
        pg.drawText(b1, { x: (W - font.widthOfTextAtSize(b1, 6.8)) / 2, y: 47, size: 6.8, font, color: muted });
        pg.drawText(b2, { x: (W - font.widthOfTextAtSize(b2, 6.8)) / 2, y: 38, size: 6.8, font, color: muted });
      } else {
        pg.drawLine({ start: { x: ML, y: 42 }, end: { x: W - MR, y: 42 }, thickness: 0.7, color: borderCol });
      }
      pg.drawText("Teléfono: 2511-2150 / 2511-2136  |  https://www.inisa.ucr.ac.cr  |  inisa@ucr.ac.cr", {
        x: ML, y: 24, size: 7.7, font, color: black
      });
      const pgStr = `Página ${idx + 1} de ${tot}`;
      pg.drawText(pgStr, {
        x: W - MR - bold.widthOfTextAtSize(pgStr, 7.8), y: 24, size: 7.8, font: bold, color: black
      });
    });
  };
  return { W, H, ML, MR, CW, pages, drawHeaderBase, finalizeFooters };
}

// ===== MOTOR OPCIÓN 2: CUESTIONARIOS (C1 Y C2) =====
const C1_LABEL_FIX = {
  A3: { label: "Nacionalidad", opts: ["1. Costarricense", "2. Extranjera"] },
  A7: { opts: ["1. Sí", "2. No"] },
  A9: { opts: ["1. Ama de casa", "2. Trabajo técnico", "3. Trabajo profesional", "4. Estudiante", "5. Trabajo independiente", "6. Otro", "9. NS/NR"] },
  A13: { label: "Todas las personas que viven en su hogar, ¿comparten un mismo presupuesto?", opts: ["1. Sí", "2. No", "9. NS/NR"] },
  A14: { label: "La vivienda se encuentra sobre una calle pavimentada", opts: ["1. Sí", "2. No"] },
  A15: { label: "La vivienda en la que usted vive es", opts: ["1. ¿Es propia totalmente pagada?", "2. ¿Es propia pagando a plazos?", "3. ¿Es alquilada?", "4. Otra (cedida, prestada)", "5. ¿Está en precario?", "6. Otro material (zinc, adobe)", "9. NS/NR"] },
  B4: { label: "Mencione cuáles enfermedades" },
  C1: { label: "¿Cuáles tiempos de comida al día realiza? (Puede marcar más de una opción)" },
  C2: { label: "Piense en el almuerzo: ¿usted incluye con mucha frecuencia en esta comida…?" },
  C3: { label: "Piense en la cena: ¿usted incluye con mucha frecuencia en esta comida…?" },
  C4: { label: "Y hablando de los alimentos que consume entre comidas: ¿consume usted…?" },
  C6: { label: "¿Cuáles tiempos de comida al día realiza fuera de casa? (Puede marcar más de una opción)" },
  C7: { label: "Cuando consume alimentos preparados fuera de casa, ¿qué tipo consume con mayor frecuencia? (Puede marcar más de una opción)" },
  C8: { label: "¿Cuál es la principal razón para consumir alimentos preparados fuera de su hogar? (Puede marcar más de una opción)" }
};

async function buildQuestionnairePdf(fDef, x, templateOverride){
  if(!window.PDFLib) throw new Error("pdf-lib no cargado");
  const { PDFDocument, StandardFonts, rgb } = window.PDFLib;
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const headerStrip = await loadHeaderStrip(pdfDoc, templateOverride);
  const { W, H, ML, CW, pages, drawHeaderBase, finalizeFooters } = makeChromeHelper(pdfDoc, font, bold, headerStrip, fDef.name);
  const a = x.ans || {};
  const ip = winAnsiSafe(a[fDef.idField] || "");
  const black = rgb(0.10, 0.12, 0.15), muted = rgb(0.38, 0.41, 0.46), ink = rgb(0.06, 0.14, 0.42);
  const borderCol = rgb(0.18, 0.20, 0.23), subRule = rgb(0.84, 0.86, 0.88), secFill = rgb(0.95, 0.96, 0.97);
  const FOOTER_LIMIT = fDef.id === "c2" ? 86 : 56;

  const newPage = (pgTitleIp) => {
    const pg = pdfDoc.addPage([W, H]);
    pages.push(pg);
    drawHeaderBase(pg);
    const pn = pages.length;
    if(pn === 1 && fDef.id === "c1"){
      const b1 = "PROYECTO: Composición corporal de mujeres embarazadas y sus hijos en Costa Rica utilizando como indicadores la";
      const b2 = "antropometría, la bioimpedancia y el método de agua deuterada para la valoración del estado nutricional de los participantes";
      pg.drawText(b1, { x: (W - font.widthOfTextAtSize(b1, 7.6)) / 2, y: H - 102, size: 7.6, font, color: black });
      pg.drawText(b2, { x: (W - font.widthOfTextAtSize(b2, 7.6)) / 2, y: H - 112, size: 7.6, font, color: black });
    } else {
      const b1 = "PROYECTO: Composición corporal de mujeres embarazadas y sus hijos en Costa Rica utilizando como indicadores la";
      const b2 = "antropometría, la bioimpedancia y el método de agua deuterada para la valoración del estado";
      const b3p = `nutricional de los participantes. ${fDef.docTitle}. IP:`;
      pg.drawText(b1, { x: (W - font.widthOfTextAtSize(b1, 7.5)) / 2, y: H - 99, size: 7.5, font, color: black });
      pg.drawText(b2, { x: (W - font.widthOfTextAtSize(b2, 7.5)) / 2, y: H - 109, size: 7.5, font, color: black });
      const ipShown = pgTitleIp || "________________";
      const pW = font.widthOfTextAtSize(b3p, 7.5) + 3;
      const sx = (W - (pW + bold.widthOfTextAtSize(ipShown, 7.8))) / 2;
      pg.drawText(b3p, { x: sx, y: H - 119, size: 7.5, font, color: black });
      pg.drawText(ipShown, { x: sx + pW, y: H - 119, size: 7.8, font: bold, color: pgTitleIp ? ink : black });
    }
    return pg;
  };

  const drawBox = (pg, bx, by, checked) => {
    pg.drawRectangle({ x: bx, y: by, width: 8.5, height: 8.5, borderWidth: 0.75, borderColor: borderCol });
    if(checked) pg.drawText("X", { x: bx + 1.4, y: by + 1.2, size: 8, font: bold, color: ink });
  };
  const drawFitText = (pg, txt, tx, ty, maxW, size = 8.4, useBold = false, col = ink) => {
    const s = winAnsiSafe(txt);
    if(!s) return;
    const f = useBold ? bold : font;
    let sz = size;
    while(sz > 6.2 && f.widthOfTextAtSize(s, sz) > maxW) sz -= 0.35;
    let out = s;
    while(out.length > 3 && f.widthOfTextAtSize(out, sz) > maxW) out = out.slice(0, -2) + "...";
    pg.drawText(out, { x: tx, y: ty, size: sz, font: f, color: col });
  };

  let tableStartIdx = 0;
  let pg, curY;

  if(fDef.id === "c1"){
    const p1 = newPage(ip);
    const title1 = "CUESTIONARIO No.1 A LA MUJER EMBARAZADA";
    p1.drawText(title1, { x: (W - bold.widthOfTextAtSize(title1, 11.2)) / 2, y: H - 150, size: 11.2, font: bold, color: black });
    const drawP1Field = (code, label, val, yLine) => {
      p1.drawText(code, { x: 112, y: yLine, size: 9.8, font, color: black });
      p1.drawText(label, { x: 138, y: yLine, size: 9.8, font, color: black });
      p1.drawLine({ start: { x: 294, y: yLine - 2 }, end: { x: 460, y: yLine - 2 }, thickness: 0.75, color: borderCol });
      if(val) drawFitText(p1, val, 298, yLine + 1, 158, 9.6, code === "P1.", ink);
    };
    drawP1Field("P1.", "Identificador participante", ip, 588);
    drawP1Field("P2", "Fecha de la entrevista", fmtFechaEs(a.P2), 564);
    drawP1Field("P3", "Hora de inicio", a.P3 || "", 540);
    p1.drawText("P4", { x: 112, y: 516, size: 9.8, font, color: black });
    p1.drawText("Lugar de entrevista", { x: 138, y: 516, size: 9.8, font, color: black });
    const p4c = leadingCode(a.P4);
    [["1","Casa de habitación......................",516],["2","Consultorio médico....................",495],["3","Lugar de trabajo.......................",474],["4","INISA........................................",453]].forEach(([code, lbl, yy]) => {
      p1.drawText(lbl, { x: 294, y: yy, size: 9.8, font, color: black });
      p1.drawText(code, { x: 454, y: yy, size: 9.8, font: p4c === code ? bold : font, color: p4c === code ? ink : black });
      drawBox(p1, 470, yy - 1, p4c === code);
    });
    drawP1Field("P5", "Entrevistador (a)", a.P5 || "", 425);
    const intro = "Estimada participante, muchas gracias por aceptar participar en este proyecto. Se le solicita su colaboración para responder a las siguientes preguntas; la información recolectada será utilizada de manera confidencial y exclusivamente para fines académicos y de esta investigación. Este formulario tomará alrededor de 45 minutos a 1 hora responderla. No hay respuestas correctas ni incorrectas, todas serán de gran aporte para este proceso. Esta entrevista es completamente voluntaria, tiene el derecho de no responder alguna pregunta si así lo considera, simplemente avisa y continúas con la próxima pregunta, o bien, puede retirarse en el momento que lo desee. En caso de no comprender la pregunta, consulte a quien lo entrevista. Agradecemos de antemano su tiempo y colaboración.";
    wrapLines(intro, font, 9.4, 444).forEach((ln, idx) => p1.drawText(ln, { x: 84, y: 378 - idx * 14.5, size: 9.4, font, color: black }));
    tableStartIdx = 1;
    pg = newPage(ip);
    curY = H - 140;
  } else {
    pg = newPage(ip);
    const tMain = winAnsiSafe(fDef.docTitle);
    pg.drawText(tMain, { x: (W - bold.widthOfTextAtSize(tMain, 11)) / 2, y: H - 142, size: 11, font: bold, color: black });
    curY = H - 154;
    if(fDef.docSub){
      const subL = wrapLines(fDef.docSub, bold, 9.2, CW - 20);
      subL.forEach((ln, i) => pg.drawText(ln, { x: (W - bold.widthOfTextAtSize(ln, 9.2)) / 2, y: curY - i * 11.5, size: 9.2, font: bold, color: black }));
      curY -= subL.length * 11.5 + 8;
    }
    tableStartIdx = 0;
  }

  const COL_ID = 36, COL_Q = 152, COL_A = CW - COL_ID - COL_Q;
  const X_ID = ML, X_Q = ML + COL_ID, X_A = X_Q + COL_Q;
  const rowPadV = 5.5, qLineH = 10.2, optLineH = 11.8;

  const ensureSpace = (neededH) => {
    if(curY - neededH < FOOTER_LIMIT){
      pg = newPage(ip);
      curY = H - 140;
    }
  };
  const drawSectionBar = (title) => {
    const barH = 20;
    ensureSpace(barH + 40);
    pg.drawRectangle({ x: ML, y: curY - barH, width: CW, height: barH, color: secFill, borderColor: borderCol, borderWidth: 0.75 });
    pg.drawText(winAnsiSafe(title).toUpperCase(), { x: ML + 8, y: curY - 14, size: 8.9, font: bold, color: black });
    curY -= barH;
  };

  for(const sec of fDef.sections.slice(tableStartIdx)){
    drawSectionBar(sec[0]);
    for(const q of sec[1]){
      const [id, rawLabel, type, rawOpts, extraLbl] = q;
      const fix = (fDef.id === "c1" && C1_LABEL_FIX[id]) ? C1_LABEL_FIX[id] : {};
      const dispId = id.replace(/^P2_/, "2.");
      const qText = fix.label || rawLabel;
      const opts = fix.opts || rawOpts;
      const val = a[id];
      const extraVal = winAnsiSafe(a[id + "_x"] || "");
      const qLines = wrapLines(qText, font, 8.2, COL_Q - 10);
      const qNeedH = qLines.length * qLineH + rowPadV * 2;
      let aNeedH = 22, cellPlan = null;

      if(type === "s" || type === "m"){
        const selectedArr = Array.isArray(val) ? val : (val ? [val] : []);
        const selectedCodes = new Set(selectedArr.map(leadingCode).filter(Boolean));
        const totalSingleW = opts.reduce((s, o) => s + font.widthOfTextAtSize(winAnsiSafe(o), 8.1) + 22, 0);
        if(opts.length <= 3 && totalSingleW <= COL_A - 12 && !extraLbl){
          aNeedH = 22;
          cellPlan = { mode: "inline", opts, selectedCodes };
        } else {
          const maxOptW = Math.max(...opts.map(o => font.widthOfTextAtSize(winAnsiSafe(o), 8.0)));
          const useTwoCols = opts.length >= 6 && opts.length <= 9 && maxOptW <= (COL_A / 2 - 20) && id !== "A15" && id !== "A16" && id !== "C6";
          if(useTwoCols){
            const rows = Math.ceil(opts.length / 2);
            const extraH = (extraLbl && (extraVal || id === "A8" || id === "A9")) ? 17 : 0;
            aNeedH = rows * optLineH + extraH + rowPadV * 2;
            cellPlan = { mode: "cols2", opts, selectedCodes, extraVal, extraLbl };
          } else {
            const wrappedOpts = opts.map(o => ({ raw: o, code: leadingCode(o), lines: wrapLines(o, font, 8.0, COL_A - 28) }));
            const linesSum = wrappedOpts.reduce((acc, item) => acc + item.lines.length * 10.6 + 1.8, 0);
            const extraH = (extraLbl && (extraVal || id === "A8" || id === "A9" || id === "A18" || id === "A19" || id === "B5" || id === "C1" || id === "C6" || id === "C7" || id === "C8")) ? 17 : 0;
            aNeedH = linesSum + extraH + rowPadV * 2;
            cellPlan = { mode: "stack", wrappedOpts, selectedCodes, extraVal, extraLbl };
          }
        }
      } else if(type === "g"){
        const items = opts.map(f => ({ field: f, val: winAnsiSafe(val?.[f] || "") }));
        const extraLines = (extraLbl && extraVal) ? 1 : 0;
        aNeedH = (items.length + extraLines) * 13 + rowPadV * 2;
        cellPlan = { mode: "group", items, extraVal, extraLbl };
      } else if(type === "y"){
        const items = opts.map(f => {
          const altKey = (id === "B8" && f === "Consumo de drogas" && val?.["Consumía drogas"]) ? "Consumía drogas" : f;
          return { field: f, lines: wrapLines(f, font, 8.0, 178), ans: val?.[f] || val?.[altKey] || "" };
        });
        const itemsH = items.reduce((s, it) => s + Math.max(13, it.lines.length * 10 + 3.5), 0);
        const extraH = (extraLbl && extraVal) ? 14 : 0;
        aNeedH = itemsH + extraH + rowPadV * 2;
        cellPlan = { mode: "yn", items, extraVal, extraLbl };
      } else {
        let shown = winAnsiSafe(val || "");
        if(type === "d") shown = fmtFechaEs(val);
        const isSkipped = sk(fDef, q, a);
        const vLines = wrapLines(shown || (isSkipped ? "(No aplica)" : "—"), font, 8.4, COL_A - 16);
        aNeedH = vLines.length * 11.2 + rowPadV * 2;
        cellPlan = { mode: "text", vLines, isEmpty: !shown };
      }

      const rowH = Math.max(22, qNeedH, aNeedH);
      ensureSpace(rowH);
      const rowBottom = curY - rowH;
      pg.drawRectangle({ x: X_ID, y: rowBottom, width: COL_ID, height: rowH, borderWidth: 0.65, borderColor: borderCol });
      pg.drawRectangle({ x: X_Q, y: rowBottom, width: COL_Q, height: rowH, borderWidth: 0.65, borderColor: borderCol });
      pg.drawRectangle({ x: X_A, y: rowBottom, width: COL_A, height: rowH, borderWidth: 0.65, borderColor: borderCol });

      pg.drawText(dispId, { x: X_ID + 5, y: curY - 13, size: 8.2, font: bold, color: black });
      qLines.forEach((ln, li) => pg.drawText(ln, { x: X_Q + 5, y: curY - 12.5 - li * qLineH, size: 8.2, font, color: black }));

      const ax0 = X_A + 6; let ay = curY - 12.5;
      if(cellPlan.mode === "inline"){
        let cx = ax0;
        for(const o of cellPlan.opts){
          const isSel = cellPlan.selectedCodes.has(leadingCode(o));
          const txt = winAnsiSafe(o);
          drawBox(pg, cx, ay - 1, isSel);
          pg.drawText(txt, { x: cx + 12, y: ay, size: 8.1, font: isSel ? bold : font, color: isSel ? ink : black });
          cx += font.widthOfTextAtSize(txt, 8.1) + 24;
        }
      } else if(cellPlan.mode === "cols2"){
        const halfW = (COL_A - 12) / 2, rows = Math.ceil(cellPlan.opts.length / 2);
        cellPlan.opts.forEach((o, idx) => {
          const colIdx = idx < rows ? 0 : 1, rowIdx = idx < rows ? idx : idx - rows;
          const ox = ax0 + colIdx * halfW, oy = ay - rowIdx * optLineH;
          const isSel = cellPlan.selectedCodes.has(leadingCode(o));
          drawBox(pg, ox, oy - 1, isSel);
          drawFitText(pg, o, ox + 12, oy, halfW - 16, 8.0, isSel, isSel ? ink : black);
        });
        if(cellPlan.extraVal) drawFitText(pg, `${winAnsiSafe(cellPlan.extraLbl)}: ${cellPlan.extraVal}`, ax0, ay - rows * optLineH - 1, COL_A - 14, 7.9, true, ink);
      } else if(cellPlan.mode === "stack"){
        let oy = ay;
        for(const item of cellPlan.wrappedOpts){
          const isSel = cellPlan.selectedCodes.has(item.code);
          drawBox(pg, ax0, oy - 1, isSel);
          item.lines.forEach((ln, li) => pg.drawText(ln, { x: ax0 + 12, y: oy - li * 10.6, size: 8.0, font: isSel ? bold : font, color: isSel ? ink : black }));
          oy -= item.lines.length * 10.6 + 1.8;
        }
        if(cellPlan.extraVal) drawFitText(pg, `${winAnsiSafe(cellPlan.extraLbl)}: ${cellPlan.extraVal}`, ax0 + 12, oy - 2, COL_A - 22, 7.9, true, ink);
      } else if(cellPlan.mode === "group"){
        let gy = ay;
        cellPlan.items.forEach((it, idx) => {
          if(idx > 0) pg.drawLine({ start: { x: X_A, y: gy + 9.5 }, end: { x: X_A + COL_A, y: gy + 9.5 }, thickness: 0.4, color: subRule });
          const lblTxt = winAnsiSafe(it.field) + ":";
          pg.drawText(lblTxt, { x: ax0, y: gy, size: 8.1, font: bold, color: black });
          const valX = ax0 + bold.widthOfTextAtSize(lblTxt, 8.1) + 6;
          drawFitText(pg, it.val || "—", valX, gy, COL_A - (valX - X_A) - 8, 8.2, false, it.val ? ink : muted);
          gy -= 13;
        });
        if(cellPlan.extraVal) drawFitText(pg, `Nota: ${cellPlan.extraVal}`, ax0, gy, COL_A - 14, 7.9, true, ink);
      } else if(cellPlan.mode === "yn"){
        let yy = ay;
        cellPlan.items.forEach((it, idx) => {
          if(idx > 0) pg.drawLine({ start: { x: X_A, y: yy + 9.5 }, end: { x: X_A + COL_A, y: yy + 9.5 }, thickness: 0.4, color: subRule });
          it.lines.forEach((ln, li) => pg.drawText(ln, { x: ax0, y: yy - li * 10, size: 8.0, font, color: black }));
          const xSi = X_A + 202, xNo = X_A + 260, isSi = it.ans === "Sí", isNo = it.ans === "No";
          drawBox(pg, xSi, yy - 1, isSi); pg.drawText("1. Sí", { x: xSi + 11.5, y: yy, size: 8.0, font: isSi ? bold : font, color: isSi ? ink : black });
          drawBox(pg, xNo, yy - 1, isNo); pg.drawText("2. No", { x: xNo + 11.5, y: yy, size: 8.0, font: isNo ? bold : font, color: isNo ? ink : black });
          yy -= Math.max(13, it.lines.length * 10 + 3.5);
        });
        if(cellPlan.extraVal) drawFitText(pg, `${winAnsiSafe(cellPlan.extraLbl)}: ${cellPlan.extraVal}`, ax0, yy, COL_A - 14, 7.9, true, ink);
      } else {
        cellPlan.vLines.forEach((ln, li) => pg.drawText(ln, { x: ax0, y: ay - li * 11.2, size: 8.4, font, color: cellPlan.isEmpty ? muted : ink }));
      }
      curY -= rowH;
    }
  }

  if(fDef.footnote){
    const fnLines = wrapLines(fDef.footnote, font, 6.7, CW);
    const lastPg = pages[pages.length - 1];
    fnLines.forEach((ln, i) => lastPg.drawText(ln, { x: ML, y: 78 - i * 8, size: 6.7, font, color: muted }));
  }

  finalizeFooters(false);
  const bytes = await pdfDoc.save();
  const safeIp = (ip || "sin-IP").replace(/[^A-Za-z0-9_-]+/g, "-");
  const dt = a[fDef.dateField] || "";
  return { bytes, filename: `${fDef.filePrefix}_${safeIp}${dt ? "_" + dt : ""}.pdf`, expediente: ip || "Sin_IP", formName: fDef.driveName };
}

// ===== MOTOR PDF TABULAR OFICIAL (FORMULARIOS DE RECOLECCIÓN 1–8: ANTROPOMETRÍA Y AGUA CORPORAL) =====
async function buildTableRecoleccionPdf(fDef, x, templateOverride){
  if(!window.PDFLib) throw new Error("pdf-lib no cargado");
  const { PDFDocument, StandardFonts, rgb } = window.PDFLib;
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const headerStrip = await loadHeaderStrip(pdfDoc, templateOverride);
  const { W, H, ML, CW, pages, drawHeaderBase, finalizeFooters } = makeChromeHelper(pdfDoc, font, bold, headerStrip, fDef.name);
  const a = x.ans || {};
  const ip = winAnsiSafe(a[fDef.idField] || "");
  const black = rgb(0.10, 0.12, 0.15), muted = rgb(0.38, 0.41, 0.46), ink = rgb(0.06, 0.14, 0.42);
  const borderCol = rgb(0.15, 0.17, 0.20), secGray = rgb(0.84, 0.85, 0.87);
  const FOOTER_SAFE = 66;

  const newPage = (showTitle) => {
    const pg = pdfDoc.addPage([W, H]);
    pages.push(pg);
    drawHeaderBase(pg);
    let topY = H - 102;
    if(showTitle){
      const t1 = winAnsiSafe(fDef.docTitle);
      pg.drawText(t1, { x: (W - bold.widthOfTextAtSize(t1, 10.6)) / 2, y: topY, size: 10.6, font: bold, color: black });
      topY -= 14;
      if(fDef.docSub){
        wrapLines(fDef.docSub, bold, 9.2, CW - 10).forEach(ln => {
          pg.drawText(ln, { x: (W - bold.widthOfTextAtSize(ln, 9.2)) / 2, y: topY, size: 9.2, font: bold, color: black });
          topY -= 12;
        });
      }
      topY -= 6;
    }
    return { pg, curY: topY };
  };

  const drawBox = (pg, bx, by, checked) => {
    pg.drawRectangle({ x: bx, y: by, width: 8.5, height: 8.5, borderWidth: 0.75, borderColor: borderCol });
    if(checked) pg.drawText("X", { x: bx + 1.4, y: by + 1.2, size: 8, font: bold, color: ink });
  };
  const fitTxt = (pg, txt, tx, ty, maxW, size = 8.4, useBold = false, col = ink) => {
    const s = winAnsiSafe(txt);
    if(!s) return;
    const f = useBold ? bold : font;
    let sz = size;
    while(sz > 6.2 && f.widthOfTextAtSize(s, sz) > maxW) sz -= 0.35;
    let out = s;
    while(out.length > 3 && f.widthOfTextAtSize(out, sz) > maxW) out = out.slice(0, -2) + "...";
    pg.drawText(out, { x: tx, y: ty, size: sz, font: f, color: col });
  };

  let { pg, curY } = newPage(true);
  const C1 = 278, C2 = CW - C1; // 278 + 226 = 504
  const P1W = Math.round(C2 / 2), P2W = C2 - P1W; // 113 + 113

  const ensure = (h) => {
    if(curY - h < FOOTER_SAFE){
      const np = newPage(false);
      pg = np.pg; curY = np.curY;
    }
  };

  for(const sec of fDef.sections){
    const [secTitle, qs] = sec;
    if(fDef.pageBreakBeforeSec && secTitle.toLowerCase() === fDef.pageBreakBeforeSec.toLowerCase() && curY < H - 140){
      const np = newPage(false);
      pg = np.pg; curY = np.curY;
    }

    // Responsables al pie en 2 columnas lado a lado (igual al machote PDF oficial)
    if(fDef.footerStaff && secTitle === "Responsables"){
      const h = 24;
      ensure(h);
      const yB = curY - h;
      pg.drawRectangle({ x: ML, y: yB, width: C1, height: h, borderWidth: 0.7, borderColor: borderCol });
      pg.drawRectangle({ x: ML + C1, y: yB, width: C2, height: h, borderWidth: 0.7, borderColor: borderCol });
      fitTxt(pg, `Identificación medidor: ${winAnsiSafe(a.medidor || "")}`, ML + 6, curY - 15, C1 - 12, 8.2, false, a.medidor ? ink : black);
      fitTxt(pg, `Identificación anotador: ${winAnsiSafe(a.anotador || "")}`, ML + C1 + 6, curY - 15, C2 - 12, 8.2, false, a.anotador ? ink : black);
      curY -= h;
      continue;
    }

    const isPairSec = qs.some(q => q[2] === "p");
    const isBandSec = /bioimpedancia|dosis|muestreo|resultados/i.test(secTitle);
    const rowHStd = (fDef.id === "a1" || fDef.id === "a4m") ? 18.6 : 21;

    if(isPairSec){
      const bh = 18.5;
      ensure(bh + rowHStd);
      const yB = curY - bh;
      pg.drawRectangle({ x: ML, y: yB, width: C1, height: bh, color: secGray, borderWidth: 0.7, borderColor: borderCol });
      pg.drawRectangle({ x: ML + C1, y: yB, width: P1W, height: bh, color: secGray, borderWidth: 0.7, borderColor: borderCol });
      pg.drawRectangle({ x: ML + C1 + P1W, y: yB, width: P2W, height: bh, color: secGray, borderWidth: 0.7, borderColor: borderCol });
      pg.drawText("ANTROPOMETRÍA", { x: ML + (C1 - bold.widthOfTextAtSize("ANTROPOMETRÍA", 8.4)) / 2, y: curY - 12.5, size: 8.4, font: bold, color: black });
      pg.drawText("Primera medición", { x: ML + C1 + (P1W - bold.widthOfTextAtSize("Primera medición", 8.2)) / 2, y: curY - 12.5, size: 8.2, font: bold, color: black });
      pg.drawText("Segunda medición", { x: ML + C1 + P1W + (P2W - bold.widthOfTextAtSize("Segunda medición", 8.2)) / 2, y: curY - 12.5, size: 8.2, font: bold, color: black });
      curY -= bh;
    } else if(isBandSec){
      const bh = 18.5;
      ensure(bh + rowHStd);
      const yB = curY - bh;
      pg.drawRectangle({ x: ML, y: yB, width: CW, height: bh, color: secGray, borderWidth: 0.7, borderColor: borderCol });
      const st = winAnsiSafe(secTitle).toUpperCase();
      pg.drawText(st, { x: ML + (CW - bold.widthOfTextAtSize(st, 8.4)) / 2, y: curY - 12.5, size: 8.4, font: bold, color: black });
      curY -= bh;
    }

    for(const q of qs){
      const [qid, label, type, opts] = q;
      if(type === "p"){
        const [k1, k2, n1lbl, n2lbl] = opts;
        const p1Num = (leadingCode(n1lbl) || "") + ".";
        const p2Num = (leadingCode(n2lbl) || "") + ".";
        ensure(rowHStd);
        const yB = curY - rowHStd;
        pg.drawRectangle({ x: ML, y: yB, width: C1, height: rowHStd, borderWidth: 0.65, borderColor: borderCol });
        pg.drawRectangle({ x: ML + C1, y: yB, width: P1W, height: rowHStd, borderWidth: 0.65, borderColor: borderCol });
        pg.drawRectangle({ x: ML + C1 + P1W, y: yB, width: P2W, height: rowHStd, borderWidth: 0.65, borderColor: borderCol });
        fitTxt(pg, label, ML + 6, curY - 12.5, C1 - 12, 8.1, false, black);
        pg.drawText(p1Num, { x: ML + C1 + 6, y: curY - 12.5, size: 7.9, font, color: muted });
        fitTxt(pg, a[k1] || "", ML + C1 + 26, curY - 12.5, P1W - 32, 8.4, true, ink);
        pg.drawText(p2Num, { x: ML + C1 + P1W + 6, y: curY - 12.5, size: 7.9, font, color: muted });
        fitTxt(pg, a[k2] || "", ML + C1 + P1W + 26, curY - 12.5, P2W - 32, 8.4, true, ink);
        curY -= rowHStd;
      } else if(type === "ta"){
        const obsLines = wrapLines(a[qid] || "—", font, 8.2, CW - 14);
        const oh = Math.max(46, obsLines.length * 11 + 22);
        ensure(oh);
        const yB = curY - oh;
        pg.drawRectangle({ x: ML, y: yB, width: CW, height: oh, borderWidth: 0.65, borderColor: borderCol });
        pg.drawText(winAnsiSafe(label), { x: ML + 6, y: curY - 13, size: 8.2, font: bold, color: black });
        obsLines.forEach((ln, li) => pg.drawText(ln, { x: ML + 6, y: curY - 26 - li * 11, size: 8.2, font, color: a[qid] ? ink : muted }));
        curY -= oh;
      } else if(qid === "encargado"){
        const eh = 24;
        ensure(eh);
        const yB = curY - eh;
        pg.drawRectangle({ x: ML, y: yB, width: CW, height: eh, borderWidth: 0.65, borderColor: borderCol });
        fitTxt(pg, `${winAnsiSafe(label)}: ${winAnsiSafe(a[qid] || "")}`, ML + 6, curY - 15, CW - 12, 8.3, !!a[qid], a[qid] ? ink : black);
        curY -= eh;
      } else if(type === "s"){
        const qLines = wrapLines(label, font, 8.0, C1 - 12);
        const rh = Math.max(rowHStd, qLines.length * 10 + 9, opts.length * 12.5 + 7);
        ensure(rh);
        const yB = curY - rh;
        pg.drawRectangle({ x: ML, y: yB, width: C1, height: rh, borderWidth: 0.65, borderColor: borderCol });
        pg.drawRectangle({ x: ML + C1, y: yB, width: C2, height: rh, borderWidth: 0.65, borderColor: borderCol });
        qLines.forEach((ln, li) => pg.drawText(ln, { x: ML + 6, y: curY - 12.5 - li * 10, size: 8.0, font, color: black }));
        const selCode = leadingCode(a[qid]);
        opts.forEach((o, oi) => {
          const isSel = selCode === leadingCode(o);
          const oy = curY - 12.5 - oi * 12.5;
          drawBox(pg, ML + C1 + 8, oy - 1, isSel);
          pg.drawText(winAnsiSafe(o), { x: ML + C1 + 20, y: oy, size: 8.1, font: isSel ? bold : font, color: isSel ? ink : black });
        });
        curY -= rh;
      } else {
        const qLines = wrapLines(label, font, 8.0, C1 - 12);
        let dispVal = winAnsiSafe(a[qid] || "");
        if(type === "d") dispVal = fmtFechaEs(a[qid]);
        const rh = Math.max(rowHStd, qLines.length * 10 + 8);
        ensure(rh);
        const yB = curY - rh;
        pg.drawRectangle({ x: ML, y: yB, width: C1, height: rh, borderWidth: 0.65, borderColor: borderCol });
        pg.drawRectangle({ x: ML + C1, y: yB, width: C2, height: rh, borderWidth: 0.65, borderColor: borderCol });
        qLines.forEach((ln, li) => pg.drawText(ln, { x: ML + 6, y: curY - 12.5 - li * 10, size: 8.0, font, color: black }));
        const shown = dispVal || (sk(fDef, q, a) ? "(N.A.)" : "");
        if(shown) fitTxt(pg, shown, ML + C1 + 8, curY - 12.5, C2 - 14, 8.3, qid === fDef.idField, dispVal ? ink : muted);
        curY -= rh;
      }
    }
  }

  finalizeFooters(true);
  const bytes = await pdfDoc.save();
  const safeIp = (ip || "sin-IP").replace(/[^A-Za-z0-9_-]+/g, "-");
  const dt = a[fDef.dateField] || "";
  return { bytes, filename: `${fDef.filePrefix}_${safeIp}${dt ? "_" + dt : ""}.pdf`, expediente: ip || "Sin_IP", formName: fDef.driveName };
}

async function buildFormPdf(x, templateOverride){
  const fDef = getFormDef(x?.fid);
  if(fDef.id === "c1" && getPdfMode() === "template"){
    const res = await buildFilledC1PdfTemplate(x, templateOverride);
    res.formName = fDef.driveName;
    return res;
  }
  if(fDef.kind === "quest") return buildQuestionnairePdf(fDef, x, templateOverride);
  return buildTableRecoleccionPdf(fDef, x, templateOverride);
}
window.__buildC1Pdf = buildFormPdf;
window.__buildC1PdfCustom = (x, tpl) => buildQuestionnairePdf(getFormDef("c1"), x, tpl);
window.__buildC1PdfTemplate = buildFilledC1PdfTemplate;
window.__buildFormPdfById = (fid, ans, tpl) => buildFormPdf({ fid, ans }, tpl);

function bytesToBase64(u8){
  let bin = ""; const chunk = 0x8000;
  for(let i = 0; i < u8.length; i += chunk) bin += String.fromCharCode.apply(null, u8.subarray(i, i + chunk));
  return btoa(bin);
}

async function pdf(x, mode = "download"){
  const fDef = getFormDef(x?.fid);
  try {
    toast(mode === "cloud" ? "Generando y subiendo PDF a Google Drive…" : "Generando PDF oficial…");
    const { bytes, filename, expediente, formName } = await buildFormPdf(x);
    if(mode === "cloud"){
      if(!TOK) return toast("Inicia sesión para guardar en Google Drive", "err");
      const pdfBase64 = bytesToBase64(bytes);
      const res = await api({ action: "savePdfDrive", expediente, filename, formName: formName || fDef.driveName, pdfBase64 });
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
      link.href = url; link.download = filename;
      document.body.appendChild(link); link.click();
      setTimeout(() => { link.remove(); URL.revokeObjectURL(url); }, 3000);
      try { if(TOK) api({ action: "auditEvent", tipo: "FORM_PDF_DESCARGA", detalle: `${expediente} · ${filename}` }); } catch(e){}
      toast("✓ PDF oficial descargado");
      return true;
    }
  } catch(err){
    const a = x.ans || {};
    $("#printArea").innerHTML = `<h2>${esc(fDef.docTitle)}</h2><p class="sm">${esc(fDef.docSub||"")}</p>${fDef.sections.map(s => `<h3>${esc(s[0])}</h3><table>${s[1].map(q => `<tr><td class="c1">${q[0]}</td><td class="c2">${esc(q[1])}</td><td>${at(q, a)}</td></tr>`).join("")}</table>`).join("")}<p class="sm">Estado: ${x.done?"Completo":"Borrador"} · ${new Date(x.ts).toLocaleString("es-CR")}</p>`;
    const t = document.title;
    document.title = `${fDef.filePrefix}_${String(a[fDef.idField]||"sin-IP").replace(/\W+/g,"-")}`;
    window.print();
    setTimeout(() => document.title = t, 1500);
    return false;
  }
}

const lst = () => {
  const l = ld().sort((a, b) => b.ts - a.ts);
  return l.length ? l.map(x => {
    const fDef = getFormDef(x.fid);
    const idVal = (x.ans || {})[fDef.idField] || "Sin identificador";
    return `<div class="fl"><div><b>${esc(idVal)}</b> <span class="tag ${x.done?"st-a":"co"}">${x.done?"Completo":"Borrador"}</span>${x.cloud?' <span class="tag lime">☁ En Drive</span>':""}<p class="mu s">${esc(fDef.name)} · ${new Date(x.ts).toLocaleString("es-CR")}</p></div><div class="row" style="gap:6px"><button type="button" class="ghost" data-o="${x.id}">Abrir</button><button type="button" class="ghost" data-p="${x.id}">PDF</button><button type="button" class="ghost" data-up="${x.id}">☁ Drive</button><button type="button" class="ghost" data-d="${x.id}">Borrar</button></div></div>`;
  }).join("") : '<p class="mu">Todavía no hay formularios guardados.</p>';
};

if(!document.getElementById("printArea")) document.body.insertAdjacentHTML("beforeend", '<div id="printArea"></div>');
const vf = document.createElement("section");
vf.id = "vForm"; vf.hidden = true;
$("#vDra").after(vf);

const menuHTML = () => {
  const pm = getPdfMode();
  const vForms = fv != null ? FORMS.filter(f => f.visit === fv) : [];
  return `<div class="card hero"><h2>Formularios <span class="tag lime" style="font-size:11px;vertical-align:middle">Oficial</span></h2><p>Elige la visita y llena cualquiera de los 10 formularios oficiales UCR-INISA con PDF y guardado en Google Drive.</p></div>
<div class="card"><b>1. Elige la visita</b><div class="vpick">${G.map((g, i) => `<button type="button" class="ghost${fv===i?" on":""}" data-v="${i}">${esc(g[0])}</button>`).join("")}</div></div>
${fv != null ? `<div class="card"><b>2. Elige el formulario (${esc(G[fv][0])})</b>
  ${fv === 0 ? `<div style="margin-top:10px"><span class="mu s">Diseño del PDF para Cuestionario No. 1:</span><div class="vpick" style="margin-top:6px"><button type="button" class="ghost${pm==="custom"?" on":""}" data-pdfmode="custom">Corregido (Nuevo)</button><button type="button" class="ghost${pm==="template"?" on":""}" data-pdfmode="template">Machote original (2023)</button></div></div>` : ""}
  <div class="fpick-list">${vForms.map(f => `<button type="button" class="fpick-btn" data-newfid="${f.id}"><div><b>${esc(f.name)}</b><small>${esc(f.sub)}</small></div><span class="sp"></span><span class="chev" style="transform:rotate(-90deg)">${ic("chev")}</span></button>`).join("")}</div>
</div>` : ""}
<div class="card"><b>Guardados en este dispositivo</b><p class="mu s" style="margin:4px 0 8px">Por seguridad clínica, los borradores locales se limpian al cerrar sesión. Guarda tu PDF en Google Drive al terminar.</p><div class="flist">${lst()}</div></div>
<button type="button" class="ghost" id="fExit" style="width:100%">‹ Volver</button>`;
};

function menu(){ vf.innerHTML = menuHTML(); }

function fill(){
  const fDef = getFormDef(cur?.fid), a = cur.ans || {};
  vf.innerHTML = `<div class="card hero"><h2>${esc(fDef.name)}</h2><p>${esc(G[fDef.visit][0])} · ${esc(fDef.sub)}</p></div>
<div class="card sticky"><div class="row"><b id="fp">0 de 0</b><span class="sp"></span><span class="mu s" id="fs">Listo</span></div><div class="bar"><i id="fbar"></i></div></div>
<div id="fBody">${fDef.sections.map((s, i) => `<details class="card grp"${i?"":" open"}><summary><b>${esc(s[0])}</b><span class="gc" id="fc${i}">0/${s[1].length}</span><span class="sp"></span><span class="chev">${ic("chev")}</span></summary><div class="gb">${s[1].map(q => {const qLbl = (fDef.kind === "quest" ? (fDef.id === "c2" ? q[0].replace(/^P2_/, "2.") : q[0]) + ". " : "") + q[1]; return `<div class="q"${sk(fDef, q, a)?" hidden":""} data-q="${q[0]}"><label class="f">${esc(qLbl)}</label>${ctl(q, a)}</div>`;}).join("")}</div></details>`).join("")}</div>
<div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="ghost" id="fBack">‹ Volver</button><span class="sp"></span><button type="button" class="ghost" id="fPdf">Descargar PDF</button><button type="button" class="ghost" id="fDrive">☁ Guardar en Drive</button><button type="button" class="btn" id="fEnd" style="width:auto;padding:12px 20px">Finalizar y Guardar</button></div>`;
  prog();
  if(window.enhanceAllSelects) enhanceAllSelects(vf);
}

vf.onclick = async e => {
  const t = e.target.closest("button");
  if(!t) return;
  if(t.id === "fExit"){
    vf.hidden = true;
    if(typeof applyDraTab === "function") applyDraTab();
    else $("#vDra").hidden = false;
  } else if(t.dataset.v != null){ fv = +t.dataset.v; menu(); }
  else if(t.dataset.pdfmode){ setPdfMode(t.dataset.pdfmode); menu(); }
  else if(t.dataset.newfid || t.id === "newF"){
    const fid = t.dataset.newfid || "c1";
    const fDef = getFormDef(fid);
    const initAns = {};
    if(fDef.dateField) initAns[fDef.dateField] = new Date().toISOString().slice(0, 10);
    cur = { id: "F-" + Date.now(), fid, ts: Date.now(), done: false, ans: initAns };
    fill(); scrollTo({ top: 0, behavior: "smooth" });
  } else if(t.dataset.o){
    cur = ld().find(x => x.id === t.dataset.o);
    if(cur){ if(!cur.fid) cur.fid = "c1"; fill(); scrollTo({ top: 0, behavior: "smooth" }); }
  } else if(t.dataset.p){ const item = ld().find(x => x.id === t.dataset.p); if(item) await pdf(item, "download"); }
  else if(t.dataset.up){ const item = ld().find(x => x.id === t.dataset.up); if(item){ t.disabled = true; await pdf(item, "cloud"); t.disabled = false; } }
  else if(t.dataset.d){ if(confirm("¿Borrar este borrador guardado?")){ sv(ld().filter(x => x.id !== t.dataset.d)); menu(); } }
  else if(t.id === "fBack"){ clearTimeout(tm); save(prog()); menu(); }
  else if(t.id === "fPdf"){ clearTimeout(tm); save(prog()); await pdf(cur, "download"); }
  else if(t.id === "fDrive"){ clearTimeout(tm); save(prog()); t.disabled = true; await pdf(cur, "cloud"); t.disabled = false; }
  else if(t.id === "fEnd"){
    clearTimeout(tm);
    const fDef = getFormDef(cur?.fid);
    const allQs = fDef.sections.flatMap(s => s[1]);
    const a = prog(), miss = allQs.filter(q => !q[5] && !sk(fDef, q, a) && !ok(fDef, q, a));
    if(miss.length){
      const q = miss[0], el = vf.querySelector(`[data-q="${q[0]}"]`);
      el.closest("details").open = true; el.classList.add("miss");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      return toast(`Faltan ${miss.length} respuestas (${q[1].slice(0, 32)}…)`, "err");
    }
    save(a, true); t.disabled = true;
    const okUp = await pdf(cur, "cloud");
    t.disabled = false;
    if(!okUp) await pdf(cur, "download");
    toast("✓ Formulario completado"); menu();
  }
};

const onC = (e) => {
  if(!$("#fBody")) return;
  if(e && e.type === "change" && e.target && e.target.dataset?.dec){
    e.target.value = normDec(e.target.value);
  }
  const fDef = getFormDef(cur?.fid);
  const a = prog();
  fDef.sections.flatMap(s => s[1]).forEach(q => {
    const el = vf.querySelector(`[data-q="${q[0]}"]`);
    if(el) el.hidden = sk(fDef, q, a);
  });
  const fsEl = $("#fs"); if(fsEl) fsEl.textContent = "Guardando…";
  clearTimeout(tm);
  tm = setTimeout(() => {
    save(a);
    const fsDone = $("#fs"); if(fsDone) fsDone.textContent = "Guardado";
  }, 350);
};
vf.oninput = onC; vf.onchange = onC;

window.openDraForms = () => {
  if(window.closeDraDial) closeDraDial();
  if(window.closeSet) closeSet();
  ["#vDra","#vAlertas","#vHist","#vAvance","#vCalDra","#vDb"].forEach(s => { const el = $(s); if(el) el.hidden = true; });
  document.querySelectorAll("[data-dratab]").forEach(b => b.classList.remove("on"));
  if($("#fabDra")) $("#fabDra").classList.add("on");
  vf.hidden = false; menu();
  if(typeof updateDesktopChrome === "function") updateDesktopChrome();
  scrollTo({ top: 0, behavior: "smooth" });
};
})();
