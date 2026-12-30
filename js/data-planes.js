// Base de datos clínica de Mi SecreFlow
// Extraída y estructurada a partir de los planes reales en DIETAS/ del Lic. Javier Verde (MP 3220)
// + recomendaciones basadas en guías clínicas (ESPEN / ASPEN / Dietoterapia Clínica).

window.SECREFLOW_DB = {
  profesionalDefault: {
    nombre: "Lic. Javier Verde",
    titulo: "Lic. en Nutrición",
    matricula: "MP 3220",
    email: "verdejavier@gmail.com",
    ciudad: "Río Cuarto, Córdoba",
    telefono: ""
  },

  // Perfiles dietoterápicos principales (combinables)
  perfiles: {
    hiperproteico: {
      id: "hiperproteico",
      nombre: "Hiperproteico",
      subtitulo: "PLAN ALIMENTARIO HIPERPROTEICO · FRACCIONADO",
      fuente: "Base: Menu Hiperproteico.doc + Guías ESPEN",
      kcalKg: [25, 30],
      protKg: [1.3, 1.6],
      fraccionamiento: "6 comidas (cada 2 a 3 horas)",
      criterio: "Alimentación fraccionada de alto valor proteico y volumen moderado, priorizando proteínas de alto valor biológico (carnes magras, huevo, lácteos, quesos) y técnicas de enriquecimiento natural para preservar o recuperar masa muscular.",
      evidencia: "Guías ESPEN (Nutrición Clínica / Geriatría / Paciente Hospitalizado): aporte proteico de 1,2–1,5 g/kg/día (hasta 1,6–2,0 g/kg en catabolismo elevado o recuperación de masa magra), distribuido en 20–30 g de proteína por comida principal para optimizar la síntesis proteica muscular.",
      recomendaciones: [
        "Comer fraccionadamente durante el día cada 2 a 3 horas, en volúmenes manejables y con alta densidad nutricional.",
        "Incluir una fuente proteica de alto valor biológico en todas las comidas principales y colaciones (huevo, claras, pollo, carne magra, pescado, lácteos, quesos).",
        "Enriquecer preparaciones: agregar 1 cucharadita de leche en polvo al rebozado o infusiones, y enriquecer purés con clara de huevo cocida, queso untable o queso rallado.",
        "Priorizar leche fluida entera o alta en proteínas (ej. Protein) según tolerancia; optar por reducida en lactosa si presenta distensión.",
        "Si la ingesta oral no alcanza a cubrir el 75% del requerimiento, evaluar suplementación oral (ej. Fresubin 2kcal, Fortisip Max o módulo proteico Secalbum)."
      ],
      evitar: [
        "Ayunos prolongados o salteo de comidas.",
        "Caldos claros o infusiones sin acompañamiento que desplacen el apetito antes del plato principal.",
        "Alimentos de muy bajo valor nutricional en reemplazo de comidas principales."
      ],
      desayunos: [
        { desc: "1 taza de leche fluida entera (o reducida en lactosa) con infusión (té/mate cocido) + 1 tostado de jamón cocido y queso.", kcal: 340, prot: 19 },
        { desc: "1 taza de leche alta en proteínas (ej. Protein) con infusión + 2 rodajas de pan francés con queso untable (1 cda sopera).", kcal: 310, prot: 18 },
        { desc: "1 taza de leche fluida con infusión + 2 rodajas de pan lactal con queso untable y mermelada.", kcal: 320, prot: 14 },
        { desc: "1 taza de leche fluida con infusión + 2 rodajas de pan lactal con queso fresco (40 g) y dulce de membrillo.", kcal: 350, prot: 17 },
        { desc: "Yogur firme o bebible (200 g) + 2 rodajas de pan francés con queso fresco/senda.", kcal: 330, prot: 18 },
        { desc: "Infusión con leche entera enriquecida con 1 cda de leche en polvo + omelette suave de 1 huevo y queso (o tostado de queso).", kcal: 360, prot: 21 },
        { desc: "1 taza de leche fluida con café/mate cocido + galletitas tipo Bay Biscuit/porteñitas con queso crema.", kcal: 310, prot: 13 }
      ],
      mediaManana: [
        { desc: "Yogur entero con frutas frescas picadas.", kcal: 170, prot: 8 },
        { desc: "Maicena con leche entera y esencia de vainilla.", kcal: 210, prot: 9 },
        { desc: "Arroz con leche (enriquecido con 1 cda de leche en polvo o módulo proteico).", kcal: 230, prot: 11 },
        { desc: "Tostado pequeño de queso en pan lactal.", kcal: 220, prot: 12 },
        { desc: "Flan casero o comercial (120–150 g) con queso crema o dulce.", kcal: 180, prot: 7 },
        { desc: "Queso fresco (40 g) con dulce de membrillo.", kcal: 200, prot: 10 },
        { desc: "Licuado de frutas con leche entera (200 ml) y 1 cda de leche en polvo.", kcal: 240, prot: 12 }
      ],
      almuerzos: [
        { desc: "Pollo (muslo o pechuga, 120 g) con verduras al horno (zanahoria, anco, papa) + 1 huevo hervido. Postre: Ensalada de frutas.", kcal: 540, prot: 40 },
        { desc: "Milanesa a la napolitana al horno (agregar 1 cdita de leche en polvo al rebozado) + puré mixto enriquecido con clara de huevo. Postre: Durazno al natural.", kcal: 580, prot: 38 },
        { desc: "Filete de merluza al horno (140 g) con puré de calabaza y zanahoria con leche y 1 clara de huevo. Postre: Postre de vainilla.", kcal: 490, prot: 36 },
        { desc: "Canelones de ricota y carne con salsa blanca y queso rallado. Postre: Banana.", kcal: 590, prot: 34 },
        { desc: "Bife de pollo (130 g) con puré de papa, zapallo y zanahoria con queso rallado. Postre: Compota de manzana.", kcal: 510, prot: 37 },
        { desc: "Bife de carne magra (120 g) con arroz cremoso con queso. Postre: Pera al natural.", kcal: 550, prot: 36 },
        { desc: "Hamburguesa casera de carne (120 g) con puré mixto preparado con leche y enriquecido con clara de huevo. Postre: Gelatina con frutas.", kcal: 530, prot: 37 }
      ],
      meriendas: [
        { desc: "Mate cocido con leche entera + tostado de jamón y queso.", kcal: 330, prot: 18 },
        { desc: "Café o té con leche + pan lactal con queso untable y mermelada.", kcal: 300, prot: 13 },
        { desc: "Yogur bebible o firme + pancakess suaves (o galletitas con queso crema).", kcal: 310, prot: 14 },
        { desc: "Infusión con leche entera + pan francés con queso fresco y dulce de membrillo.", kcal: 340, prot: 16 },
        { desc: "Licuado de banana con leche entera y 1 cda de leche en polvo.", kcal: 290, prot: 14 },
        { desc: "Mate cocido con leche + 2 tostadas con queso crema y miel.", kcal: 310, prot: 13 },
        { desc: "Infusión con leche alta en proteínas + budín casero o vainillas con queso untable.", kcal: 320, prot: 15 }
      ],
      colaciones: [
        { desc: "Postre de vainilla o flan (120 g).", kcal: 150, prot: 6 },
        { desc: "Yogur natural o saborizado (150 g).", kcal: 140, prot: 7 },
        { desc: "Arroz con leche (1 porción chica).", kcal: 190, prot: 7 },
        { desc: "Compota de fruta con 2 cdas de ricota.", kcal: 165, prot: 9 },
        { desc: "Porción de queso fresco (35 g) con fruta.", kcal: 170, prot: 9 },
        { desc: "Flan casero o Serenito (120 g).", kcal: 160, prot: 6 },
        { desc: "Licuado liviano de fruta con leche (150 ml).", kcal: 175, prot: 8 }
      ],
      cenas: [
        { desc: "Pan de carne casero (120 g) con puré mixto preparado con leche y enriquecido con clara de huevo. Postre: Postre de frutilla.", kcal: 510, prot: 34 },
        { desc: "Fideos cinta con salsa bolognesa + queso crema y queso rallado. Postre: Merengue con rodajas de durazno.", kcal: 560, prot: 30 },
        { desc: "Budín de verduras con huevo y queso (porción generosa) + pollo desmenuzado. Postre: Manzana.", kcal: 460, prot: 32 },
        { desc: "Tortilla de papas, huevo (2 unidades) y queso + calabaza al horno. Postre: Manzana al horno.", kcal: 490, prot: 26 },
        { desc: "Tarta de jamón, queso y ricota (2 porciones) + ensalada cocida. Postre: Flan de vainilla.", kcal: 530, prot: 29 },
        { desc: "Milanesa de merluza al horno con arroz con queso. Postre: Ensalada de frutas.", kcal: 500, prot: 33 },
        { desc: "Polenta preparada con leche, enriquecida con queso crema, carne picada magra y queso rallado. Postre: Compota de pera.", kcal: 540, prot: 31 }
      ]
    },

    hipercalorico_hiperproteico: {
      id: "hipercalorico_hiperproteico",
      nombre: "Hipercalórico + Hiperproteico",
      subtitulo: "PLAN ALIMENTARIO HIPERCALÓRICO E HIPERPROTEICO · ENRIQUECIDO",
      fuente: "Base: Menu Hiperproteico.doc + Menú Semanal Mirta + Guías ESPEN Desnutrición",
      kcalKg: [30, 35],
      protKg: [1.3, 1.8],
      fraccionamiento: "6 comidas de alta densidad calórico-proteica",
      criterio: "Plan diseñado para revertir pérdida de peso, desnutrición o hipercatabolismo: tomas frecuentes de poco volumen y alta densidad energética y proteica, mediante enriquecimiento con lácteos enteros, huevo, quesos, aceite, crema y suplementación oral cuando está indicada.",
      evidencia: "Guías ESPEN (Desnutrición / Paciente Oncológico / Adulto Mayor Frágil): aporte energético de 30–35 kcal/kg/día y proteico de 1,2–1,5 g/kg/día (hasta 1,8 g/kg en depleción severa). Priorizar fortificación alimentaria y suplementos orales (ONS) entre comidas para no desplazar la ingesta principal.",
      recomendaciones: [
        "Fraccionar en 6 tomas diarias cada 2 a 3 horas: priorizar calidad calórico-proteica por sobre grandes volúmenes.",
        "Enriquecer todas las preparaciones saladas con aceite crudo (1–2 cdas), queso rallado, queso crema, ricota, crema de leche o claras de huevo cocidas.",
        "Preparar polenta, sémola, purés, sopas y salsas con leche entera en lugar de agua, sumando 1 cucharada extra de leche en polvo.",
        "Si utiliza suplemento en polvo (Fortisip Max / Secalbum), incorporarlo dentro de las preparaciones tibias fuera del fuego; nunca hervirlo.",
        "Consumir los líquidos al final de las comidas para evitar saciedad precoz."
      ],
      evitar: [
        "Productos light, descremados o bajos en calorías (salvo indicación clínica puntual).",
        "Sopas aguadas o ensaladas voluminosas al inicio de la comida que generen plenitud rápida.",
        "Saltear colaciones de media mañana o tarde."
      ],
      desayunos: [
        { desc: "Mate cocido con leche entera + 2 galletitas con manteca y miel + 1 tostada con queso crema.", kcal: 420, prot: 14 },
        { desc: "Café con leche entera enriquecida con leche en polvo + 2 tostadas con queso crema, jamón y miel.", kcal: 440, prot: 19 },
        { desc: "Té con leche entera + tostado de jamón y queso en pan lactal + 1 cda de queso crema.", kcal: 430, prot: 20 },
        { desc: "Leche entera con cacao/café + 2 rodajas de pan con queso fresco y dulce de membrillo.", kcal: 410, prot: 17 },
        { desc: "Yogur entero cremoso con granola suave/avena cocida, banana y miel + 1 tostada con queso.", kcal: 450, prot: 17 },
        { desc: "Mate cocido con leche entera + panqueque o 2 tostadas con queso crema y dulce de leche.", kcal: 430, prot: 15 },
        { desc: "Infusión con leche entera enriquecida + 2 galletitas con manteca y miel + tostada con queso fresco.", kcal: 420, prot: 16 }
      ],
      mediaManana: [
        { desc: "Yogur entero + ½ banana pisada + 1 cda de leche en polvo (o suplemento oral).", kcal: 250, prot: 11 },
        { desc: "Postrecito cremoso (tipo Serenito/flan) + ½ pera madura + 1 cda de leche en polvo.", kcal: 245, prot: 9 },
        { desc: "Licuado de leche entera (200 ml) con banana, miel y 1 cda de leche en polvo.", kcal: 310, prot: 13 },
        { desc: "Arroz con leche entera con crema y canela (150 g).", kcal: 280, prot: 10 },
        { desc: "Yogur entero + ½ durazno o pera + 1 cda de queso crema o leche en polvo.", kcal: 240, prot: 10 },
        { desc: "Compota de frutas + 2 cdas generosas de ricota + 1 cdita de miel.", kcal: 235, prot: 11 },
        { desc: "Maicena cocida con leche entera, yema/leche en polvo y azúcar.", kcal: 270, prot: 11 }
      ],
      almuerzos: [
        { desc: "Pollo cremoso con queso + puré de papa y calabaza enriquecido con aceite, leche y queso rallado. Postre: Flan con dulce de leche.", kcal: 690, prot: 40 },
        { desc: "Pastas caseras con salsa suave de pollo, queso crema y queso rallado. Postre: Arroz con leche.", kcal: 710, prot: 36 },
        { desc: "Milanesa de pollo al horno (rebozado con leche en polvo) + puré mixto enriquecido con clara y manteca. Postre: Serenito/postre cremoso.", kcal: 680, prot: 39 },
        { desc: "Merluza al horno con crema/queso + arroz cremoso con queso rallado y aceite. Postre: Ensalada de frutas con crema.", kcal: 640, prot: 37 },
        { desc: "Albóndigas de carne vacuna con salsa suave + puré mixto enriquecido. Postre: Arroz con leche.", kcal: 670, prot: 38 },
        { desc: "Pastel de papa con carne/pollo, huevo, queso gratinado y aceite. Postre: Ensalada de frutas o flan.", kcal: 700, prot: 38 },
        { desc: "2 empanadas pequeñas de jamón y queso al horno + puré de calabaza con queso crema y aceite. Postre: Flan.", kcal: 650, prot: 30 }
      ],
      meriendas: [
        { desc: "Mate cocido con leche entera + tostada con queso crema y miel.", kcal: 340, prot: 12 },
        { desc: "Café con leche entera + 2 galletitas con queso crema y dulce.", kcal: 330, prot: 11 },
        { desc: "Infusión con leche entera + 1 panqueque pequeño con dulce de leche o queso crema.", kcal: 350, prot: 12 },
        { desc: "Mate cocido con leche + medio tostado de jamón y queso.", kcal: 340, prot: 16 },
        { desc: "Licuado cremoso de leche entera, fruta y crema/leche en polvo.", kcal: 320, prot: 12 },
        { desc: "Té con leche entera + porción de budín casero o vainillas remojadas.", kcal: 330, prot: 11 },
        { desc: "Mate cocido con leche entera + 2 galletitas con manteca y queso crema.", kcal: 340, prot: 12 }
      ],
      colaciones: [
        { desc: "Serenito o flan cremoso (150 g) enriquecido con 1 cda de leche en polvo.", kcal: 230, prot: 9 },
        { desc: "Compota de fruta + ricota (50 g) + miel.", kcal: 215, prot: 10 },
        { desc: "Arroz con leche (150 g).", kcal: 240, prot: 8 },
        { desc: "Yogur entero (150 g) + 1 cda de leche en polvo.", kcal: 210, prot: 10 },
        { desc: "Flan casero con crema o dulce de leche.", kcal: 245, prot: 8 },
        { desc: "Mousse o postre cremoso (120 g).", kcal: 220, prot: 7 },
        { desc: "Queso fresco (40 g) con dulce de membrillo/batata.", kcal: 230, prot: 10 }
      ],
      cenas: [
        { desc: "Tarta de zapallito, ricota y huevo (2 porciones) con queso gratinado. Postre: Ensalada de frutas con crema.", kcal: 610, prot: 31 },
        { desc: "Costeleta de cerdo magra tierna (o pollo) + puré de batata con manteca y queso. Postre: Postre cremoso o bocadito dulce.", kcal: 640, prot: 36 },
        { desc: "Tortilla de papa, huevo (2 u) y queso + calabaza gratinada con queso crema. Postre: Merengues con dulce de leche.", kcal: 620, prot: 28 },
        { desc: "Canelones de ricota y espinaca con salsa blanca y queso rallado. Postre: Flan.", kcal: 630, prot: 29 },
        { desc: "Omelette de 2 huevos, queso y jamón + calabaza gratinada con aceite y queso. Postre: Postre cremoso.", kcal: 590, prot: 33 },
        { desc: "Ravioles caseros de ricota y espinaca con salsa suave, crema y queso rallado. Postre: Flan.", kcal: 650, prot: 28 },
        { desc: "Polenta cremosa con leche entera, carne picada magra, queso blando y queso rallado. Postre: Compota con crema.", kcal: 640, prot: 33 }
      ]
    },

    semisolido: {
      id: "semisolido",
      nombre: "Semisólido / Procesado",
      subtitulo: "DIETA SEMISÓLIDA COMPLETA · TEXTURA HOMOGÉNEA Y HÚMEDA",
      fuente: "Base: Plan_Cappelletti_1600_kcal_actualizado.pdf (Ref. Hospital Italiano + Recetario Fortisip)",
      kcalKg: [25, 30],
      protKg: [1.2, 1.5],
      fraccionamiento: "6 comidas pequeñas de textura uniforme",
      criterio: "Alimentación fraccionada adaptada a consistencia semisólida, húmeda y homogénea (purés, cremas, papillas, flanes, Vitina, maicena, polenta blanda), enriquecida con leche en polvo, quesos, huevo, crema y aceites para sostener el aporte calórico-proteico de forma segura.",
      evidencia: "Guías ESPEN / IDDSI (Nivel 4 Puré / Nivel 5 Picado y Húmedo): alimentos cohesivos, húmedos y libres de dobles texturas, fibras duras o partículas secas. Se recomienda enriquecimiento calórico-proteico por la frecuente reducción de volumen ingerido.",
      recomendaciones: [
        "Realizar 6 tomas pequeñas: desayuno, media mañana, almuerzo, merienda, colación de tarde y cena.",
        "Ofrecer alimentos bien cocidos, tiernos, húmedos y procesados hasta lograr textura uniforme; retirar cáscaras, semillas, pieles y fibras duras.",
        "Para enriquecer preparaciones saladas usar queso rallado, queso untable, ricota, leche, crema o aceite según tolerancia.",
        "Preparar Vitina, polenta y maicena con leche entera; cocinar completamente y evitar grumos.",
        "Servir siempre al paciente sentado, en posición erguida (90°), con ritmo tranquilo y sin apurar la ingesta.",
        "Si utiliza suplemento en polvo (ej. Fortisip Max), retirar la preparación del fuego y entibiar antes de incorporarlo; no hervir."
      ],
      evitar: [
        "Dobles texturas (ej. sopa con fideos o trozos sueltos, leche con cereales enteros sin hidratar).",
        "Alimentos secos, quebradizos o que se desmenucen (galletitas secas, tostadas, arroz suelto, carnes fibrosas sin procesar).",
        "Cáscaras, semillas, legumbres enteras, vegetales crudos o frutas fibrosas."
      ],
      desayunos: [
        { desc: "Vitina cremosa: leche entera 200 ml, Vitina 25 g, leche en polvo 10 g y azúcar 5 g. Cocinar sin grumos.", kcal: 260, prot: 12 },
        { desc: "Maicena con leche: leche entera 200 ml, maicena 20 g, leche en polvo 10 g y azúcar 5 g. Textura lisa.", kcal: 260, prot: 12 },
        { desc: "Vitina cremosa con leche entera 200 ml, leche en polvo 10 g y esencia de vainilla.", kcal: 255, prot: 12 },
        { desc: "Maicena tibia con leche entera 200 ml, leche en polvo 10 g y 1 cdita de dulce de leche suave.", kcal: 270, prot: 12 },
        { desc: "Sémola o avena extrafina bien cocida y procesada con leche entera 200 ml y leche en polvo 10 g.", kcal: 265, prot: 13 },
        { desc: "Maicena con leche entera 200 ml, cacao suave, leche en polvo 10 g y azúcar 5 g.", kcal: 260, prot: 12 },
        { desc: "Vitina cremosa con leche entera 200 ml, leche en polvo 10 g y miel/azúcar.", kcal: 260, prot: 12 }
      ],
      mediaManana: [
        { desc: "Yogur entero natural (150 g) con banana madura bien pisada (70 g).", kcal: 165, prot: 7 },
        { desc: "Yogur entero (150 g) con compota de pera procesada (100 g).", kcal: 160, prot: 6 },
        { desc: "Yogur entero (150 g) con puré liso de durazno pelado (100 g).", kcal: 160, prot: 6 },
        { desc: "Yogur entero (170 g) con banana madura pisada (50 g).", kcal: 170, prot: 7 },
        { desc: "Yogur entero (150 g) con compota de manzana procesada (100 g).", kcal: 170, prot: 7 },
        { desc: "Licuado/crema tibia de leche 150 ml, café suave y leche en polvo (o suplemento vainilla).", kcal: 205, prot: 11 },
        { desc: "Yogur natural entero (150 g) con compota de durazno procesada (100 g).", kcal: 160, prot: 6 }
      ],
      almuerzos: [
        { desc: "Puré de papa (150 g) y calabaza (100 g) + pollo cocido procesado (80 g) + aceite 8 ml y queso rallado 10 g. Humedecer con caldo/leche.", kcal: 390, prot: 26 },
        { desc: "Crema de vegetales (200 g calabaza/espinaca o remolacha) + crema de leche 30 ml + 1 clara cocida y queso untable (o suplemento neutro).", kcal: 420, prot: 20 },
        { desc: "Pastel de papas semisólido: carne vacuna bien cocida y procesada (100 g) + puré de papa (150 g) con manteca 5 g y leche.", kcal: 470, prot: 26 },
        { desc: "Estofado de carne procesado: carne vacuna (100 g), cebolla, zanahoria y puré de tomate (200 g), procesado hasta textura uniforme.", kcal: 430, prot: 29 },
        { desc: "Crema de verduras con pollo: calabaza 150 g, zanahoria 80 g, pollo cocido 80 g, queso untable 30 g y aceite 5 ml. Procesar.", kcal: 380, prot: 23 },
        { desc: "Sopa crema de pollo y vegetales: pollo cocido 90 g, papa 100 g, calabaza 100 g, queso rallado 10 g y aceite 5 ml. Procesar.", kcal: 400, prot: 25 },
        { desc: "Pescado sin espinas procesado (100 g) con puré cremoso de papa y calabaza (200 g), aceite 8 ml y queso crema 20 g.", kcal: 410, prot: 26 }
      ],
      meriendas: [
        { desc: "Banana pudding cremoso: leche 150 ml, banana 100 g, ½ sobre gelatina sin sabor y leche en polvo (o suplemento).", kcal: 310, prot: 14 },
        { desc: "Flan cremoso homogéneo (150 g) enriquecido con 1 cda de leche en polvo.", kcal: 190, prot: 8 },
        { desc: "Flan de vainilla homogéneo (120 g) + yogur natural (80 g).", kcal: 195, prot: 8 },
        { desc: "Licuado espeso de leche entera (200 ml) con banana (80 g) y leche en polvo.", kcal: 270, prot: 12 },
        { desc: "Banana pisada (150 g) con yogur natural (80 g) y 1 cda de leche en polvo.", kcal: 240, prot: 10 },
        { desc: "Licuado multifruta espeso: fruta madura (150 g) + leche (150 ml) + leche en polvo.", kcal: 235, prot: 10 },
        { desc: "Flan de vainilla textura lisa (150 g) con 1 cdita de dulce de leche suave.", kcal: 185, prot: 6 }
      ],
      colaciones: [
        { desc: "Flan casero o comercial homogéneo (120 g).", kcal: 135, prot: 5 },
        { desc: "Compota de durazno pelado (100 g) mezclada con yogur natural (100 g).", kcal: 150, prot: 5 },
        { desc: "Compota de manzana procesada (100 g) con yogur natural (80 g).", kcal: 140, prot: 4 },
        { desc: "Postre de vainilla tipo Royal textura lisa (120 g).", kcal: 145, prot: 5 },
        { desc: "Flan homogéneo (120 g).", kcal: 135, prot: 5 },
        { desc: "Ricota procesada (50 g) con compota de pera (100 g).", kcal: 165, prot: 8 },
        { desc: "Compota de pera (100 g) con yogur natural (100 g).", kcal: 150, prot: 5 }
      ],
      cenas: [
        { desc: "Crema de zanahoria (180 g) con ricota (60 g), 2 claras bien cocidas y aceite 5 ml. Procesar hasta homogeneizar.", kcal: 260, prot: 18 },
        { desc: "Polenta blanda preparada con leche (200 g cocida) + carne picada magra procesada (50 g), queso blando 20 g y salsa de tomate suave.", kcal: 429, prot: 25 },
        { desc: "Crema de zapallo (150 g) y papa (100 g) con pollo cocido (80 g), ricota (40 g) y aceite 5 ml. Procesar.", kcal: 340, prot: 24 },
        { desc: "Puré mixto de papa (150 g) y calabaza (150 g) con ricota (70 g), 1 clara cocida y aceite 5 ml.", kcal: 357, prot: 18 },
        { desc: "Crema de papa (150 g) y zapallito pelado (100 g) con ricota (80 g), queso rallado 10 g y aceite 5 ml.", kcal: 320, prot: 18 },
        { desc: "Puré de calabaza (180 g) con carne magra cocida procesada (70 g), queso untable 25 g y aceite 5 ml.", kcal: 372, prot: 20 },
        { desc: "Puré de papa (150 g) y calabaza (150 g) con 1 huevo bien cocido, ricota (50 g) y aceite 5 ml. Procesar.", kcal: 410, prot: 21 }
      ]
    },

    semiliquido: {
      id: "semiliquido",
      nombre: "Líquido / Semilíquido Completo",
      subtitulo: "PLAN HIPERCALÓRICO HIPERPROTEICO · DIETA LÍQUIDA / SEMILÍQUIDA COMPLETA",
      fuente: "Base: Plan Semiliquido.doc + Guías Dietoterapia Clínica",
      kcalKg: [25, 32],
      protKg: [1.2, 1.5],
      fraccionamiento: "6 tomas líquidas/licuadas homogéneas",
      criterio: "Dieta líquida/semilíquida completa basada en alimentos bien cocidos, licuados y colados (si se requiere) para consumir con cuchara, taza o sorbete según tolerancia. Se combinan bases líquidas nutritivas (leche, caldos, jugos) con agregados calórico-proteicos (carnes procesadas, huevo, quesos, crema, aceite, leche en polvo).",
      evidencia: "Dietoterapia Clínica (Dieta Líquida Completa): permite cubrir requerimientos nutricionales durante períodos de dificultad masticatoria, postoperatorios digestivos/orofaríngeos o hiporexia severa. Requiere enriquecimiento sistemático para superar 1500–1800 kcal/día.",
      recomendaciones: [
        "Licuar y homogeneizar completamente todos los alimentos; colar en caso de requerir paso por sorbete o jeringa.",
        "Evitar temperaturas extremas (servir tibio o fresco, nunca hirviendo ni helado).",
        "Mantener al paciente en posición sentada o semi-sentada durante y al menos 30 minutos después de cada toma.",
        "Usar siempre leche entera en lugar de agua para licuados, polenta fluida, maicena y sopas crema; sumar 2 cditas de leche en polvo.",
        "Enriquecer cada sopa licuada con 2 cdas soperas de aceite, 2 cdas de queso rallado o untable, y huevo cocido o pollo procesado.",
        "Aumentar progresivamente los volúmenes hasta lograr cubrir más del 75% del requerimiento indicado."
      ],
      evitar: [
        "Alimentos sólidos sin licuar, grumos, fibras vegetales duras, hollejos o semillas.",
        "Bebidas gaseosas o temperaturas extremas.",
        "Infusiones con agua sola sin agregado nutricional como reemplazo de tomas."
      ],
      desayunos: [
        { desc: "Infusión (té/mate cocido/café) preparada en leche entera (250 ml) + azúcar + 2 cditas de leche en polvo + 2 vainillas bien remojadas/licuadas.", kcal: 320, prot: 13 },
        { desc: "Licuado de leche entera (250 ml) con ½ banana, azúcar y 2 cditas de leche en polvo.", kcal: 310, prot: 12 },
        { desc: "Yogur bebible entero (250 ml) enriquecido con 1 cda sopera de leche en polvo y miel.", kcal: 290, prot: 13 },
        { desc: "Maicena fluida preparada con leche entera (250 ml), leche en polvo y vainilla.", kcal: 295, prot: 12 },
        { desc: "Cacao en leche entera (250 ml) enriquecido con leche en polvo + galletita tipo Bay Biscuit licuada.", kcal: 330, prot: 13 },
        { desc: "Licuado de durazno al natural con leche entera (250 ml) y 1 cda de leche en polvo.", kcal: 300, prot: 12 },
        { desc: "Infusión en leche entera (250 ml) con azúcar, 2 cditas de leche en polvo y 1 cda de crema de leche.", kcal: 315, prot: 11 }
      ],
      mediaManana: [
        { desc: "Yogur bebible entero (200 ml) o Actimel + 1 cda de leche en polvo.", kcal: 200, prot: 9 },
        { desc: "Licuado de fruta (manzana/pera cocida) con leche entera (200 ml).", kcal: 210, prot: 8 },
        { desc: "Flan o postrecito cremoso bien batido (150 g) con 1 cda de crema.", kcal: 220, prot: 7 },
        { desc: "Vaso de leche entera tibia con maicena fluida y esencia de vainilla.", kcal: 220, prot: 9 },
        { desc: "Yogur bebible entero con frutas licuadas (200 ml).", kcal: 195, prot: 8 },
        { desc: "Licuado de durazno con leche entera y 1 cdita de miel.", kcal: 215, prot: 8 },
        { desc: "Postre de vainilla semilíquido (150 g) con leche en polvo.", kcal: 205, prot: 8 }
      ],
      almuerzos: [
        { desc: "Sopa crema licuada con pollo cocido (60 g), verduras (zapallo, papa, zanahoria 100 g), 2 cdas aceite, 2 cdas queso rallado y caldo. Postre: Puré líquido de manzana con miel.", kcal: 490, prot: 25 },
        { desc: "Puré fluido de vegetales (papa, zapallo, zapallito) licuado con caldo/leche, 1 huevo cocido, 2 cdas aceite y 2 cdas queso untable. Postre: Flan licuado con crema.", kcal: 470, prot: 20 },
        { desc: "Polenta fluida preparada con leche, salsa de tomate colada, carne picada cocida licuada (60 g), queso blando (30 g) y aceite. Postre: Mousse de vainilla.", kcal: 540, prot: 28 },
        { desc: "Sopa crema licuada de merluza sin espinas (80 g), papa y zanahoria con salsa blanca y 2 cdas aceite. Postre: Compota licuada de pera con crema.", kcal: 480, prot: 26 },
        { desc: "Papilla fluida de calabaza y papa con carne magra licuada (70 g), 2 cdas queso rallado y 2 cdas aceite. Postre: Helado de crema derretido suave (si tolera frío) o flan.", kcal: 510, prot: 27 },
        { desc: "Sopa crema de pollo (70 g), zapallito pelado y papa con 2 cdas crema de leche y queso untable. Postre: Puré fluido de durazno.", kcal: 495, prot: 25 },
        { desc: "Papilla fluida de verduras cocidas con ricota licuada (70 g), 1 clara cocida, 2 cdas aceite y queso rallado. Postre: Mousse de dulce de leche.", kcal: 470, prot: 22 }
      ],
      meriendas: [
        { desc: "Licuado con leche entera (250 ml), banana madura, azúcar y 2 cditas de leche en polvo.", kcal: 320, prot: 12 },
        { desc: "Yogur bebible entero (250 ml) enriquecido con leche en polvo.", kcal: 260, prot: 12 },
        { desc: "Infusión con leche entera (250 ml), azúcar, leche en polvo y vainillas remojadas/licuadas.", kcal: 310, prot: 12 },
        { desc: "Postrecito cremoso (tipo Serenito/Danette) batido con leche entera.", kcal: 270, prot: 9 },
        { desc: "Licuado de pera en compota con leche entera y 1 cda de crema de leche.", kcal: 295, prot: 10 },
        { desc: "Maicena fluida con leche entera y cacao suave.", kcal: 285, prot: 11 },
        { desc: "Licuado multifruta colado con leche entera y leche en polvo.", kcal: 290, prot: 11 }
      ],
      colaciones: [
        { desc: "Flan homogéneo batido con 1 cda de crema de leche.", kcal: 195, prot: 6 },
        { desc: "Yogur bebible entero (150 ml).", kcal: 145, prot: 6 },
        { desc: "Licuado chico de leche entera y manzana cocida (150 ml).", kcal: 165, prot: 6 },
        { desc: "Postre de vainilla fluido (120 g).", kcal: 155, prot: 5 },
        { desc: "Mousse suave de dulce de leche o limón (100 g).", kcal: 190, prot: 5 },
        { desc: "Compota licuada de durazno con 1 cda de crema.", kcal: 170, prot: 3 },
        { desc: "Vaso chico de leche entera con 1 cda de leche en polvo y vainilla.", kcal: 180, prot: 9 }
      ],
      cenas: [
        { desc: "Sopa crema licuada de zapallo y zanahoria con 2 claras bien cocidas, ricota (60 g) y 2 cdas aceite. Postre: Flan.", kcal: 420, prot: 22 },
        { desc: "Sopa crema licuada de pollo (60 g), papa y calabaza con 2 cdas queso rallado y aceite. Postre: Puré fluido de manzana.", kcal: 460, prot: 25 },
        { desc: "Polenta muy blanda/fluida con leche, queso untable (2 cdas), 1 huevo cocido licuado y aceite. Postre: Postre cremoso.", kcal: 480, prot: 21 },
        { desc: "Crema licuada de zapallito pelado y papa con carne magra procesada (60 g) y salsa blanca. Postre: Compota licuada de pera.", kcal: 455, prot: 24 },
        { desc: "Sopa crema licuada de merluza (70 g), calabaza y papa con 2 cdas aceite y queso crema. Postre: Flan.", kcal: 450, prot: 25 },
        { desc: "Papilla fluida de verduras con ricota (70 g), yema/clara cocida, queso rallado y aceite. Postre: Mousse suave.", kcal: 440, prot: 22 },
        { desc: "Sopa crema licuada de pollo (60 g) y vegetales con crema de leche y queso rallado. Postre: Puré fluido de durazno.", kcal: 465, prot: 24 }
      ]
    },

    blando_bajo_residuos: {
      id: "blando_bajo_residuos",
      nombre: "Blando / Bajo en Residuos",
      subtitulo: "PLAN ALIMENTARIO BLANDO · BAJO EN RESIDUOS Y DE FÁCIL DIGESTIÓN",
      fuente: "Base: Plan_alimentario_Santomero_Miguel_Angel_PLAN_FINAL.docx",
      kcalKg: [25, 30],
      protKg: [1.2, 1.5],
      fraccionamiento: "6 tomas pequeñas cada 2–3 horas",
      criterio: "Alimentación fraccionada con preparaciones sencillas, blandas, húmedas, de poco volumen y bajo contenido en fibra insoluble/residuos, priorizando proteínas simples de fácil digestión y buena tolerancia gastrointestinal.",
      evidencia: "Guías de Nutrición en Patología Digestiva / Estenosis / Postoperatorio GI (ESPEN): restricción de fibra insoluble (cáscaras, semillas, vegetales crudos, integrales) y grasas de difícil digestión, con fraccionamiento en 6 tomas pequeñas para evitar distensión, dolor abdominal u obstrucción.",
      recomendaciones: [
        "Realizar 6 tomas pequeñas durante el día, cada 2 a 3 horas; evitar porciones grandes.",
        "Elegir alimentos bien cocidos, tiernos, húmedos y de textura uniforme. Comer despacio y masticar bien.",
        "Priorizar proteínas simples: huevo bien cocido, pollo tierno desmenuzado, pescado sin espinas y carne magra picada fina, siempre húmedos.",
        "Ofrecer frutas siempre peladas, sin semillas ni carozo, cocidas en compota o trituradas (durazno, manzana, pera, banana madura).",
        "Incorporar alimentos nuevos de a uno y suspender cualquier preparación que genere dolor, distensión o molestias.",
        "No incorporar por cuenta propia suplementos de fibra, salvado ni laxantes sin consultar al equipo tratante."
      ],
      evitar: [
        "Ensaladas y vegetales crudos, cáscaras, semillas, frutos secos, coco, granola, salvado y productos integrales.",
        "Legumbres enteras, choclo, frutas desecadas y vegetales fibrosos (apio, pencas, repollo, brócoli).",
        "Frituras, masas elaboradas, tartas con masa pesada, salsas picantes o muy grasas y postres muy azucarados."
      ],
      desayunos: [
        { desc: "Mate cocido con leche + pan francés tierno (sin corteza dura) con queso untable.", kcal: 270, prot: 12 },
        { desc: "Café suave con leche + pan lactal blanco con queso untable.", kcal: 265, prot: 12 },
        { desc: "Té con leche + galletitas tipo Bay Biscuit humedecidas en leche.", kcal: 260, prot: 10 },
        { desc: "Mate cocido con leche + pan lactal blanco con pequeña cantidad de mermelada (sin semillas).", kcal: 260, prot: 10 },
        { desc: "Café suave con leche + pan francés tierno con pequeña cantidad de queso crema.", kcal: 270, prot: 11 },
        { desc: "Té con leche + vainillas humedecidas según tolerancia.", kcal: 255, prot: 9 },
        { desc: "Mate cocido con leche + pan lactal blanco con queso untable.", kcal: 265, prot: 12 }
      ],
      mediaManana: [
        { desc: "Suplemento oral indicado (o yogur suave en pequeña porción según tolerancia).", kcal: 220, prot: 12 },
        { desc: "Compota de durazno pelado cocido y triturado (porción pequeña) + yogur suave.", kcal: 175, prot: 6 },
        { desc: "Suplemento oral indicado (o puré fino de manzana cocida con 1 cda de ricota).", kcal: 200, prot: 10 },
        { desc: "Yogur natural o descremado suave en pequeña porción.", kcal: 140, prot: 7 },
        { desc: "Suplemento oral indicado (o compota de pera pelada).", kcal: 210, prot: 11 },
        { desc: "Queso untable en pequeña cantidad con 1 vainilla humedecida.", kcal: 170, prot: 7 },
        { desc: "Suplemento oral indicado (o puré fino de banana madura en porción pequeña).", kcal: 210, prot: 11 }
      ],
      almuerzos: [
        { desc: "Pollo bien cocido, desmenuzado fino y humedecido (70–90 g) + puré de calabaza bien cocida (½ taza) con aceite suave.", kcal: 360, prot: 25 },
        { desc: "Carne magra picada fina (70–90 g) bien cocida y humedecida con salsa suave + calabaza cocida (½ taza).", kcal: 380, prot: 26 },
        { desc: "Merluza sin espinas bien cocida y desmenuzada (90 g) + puré de papa sin piel (½ taza) con aceite.", kcal: 350, prot: 24 },
        { desc: "Anquito pelado sin semillas bien cocido relleno con carne magra picada fina (80 g), húmedo.", kcal: 370, prot: 25 },
        { desc: "Pollo tierno desmenuzado (80 g) + puré de zanahoria bien cocida (½ taza) con aceite.", kcal: 350, prot: 25 },
        { desc: "Pescado sin espinas bien cocido (90 g) + puré de calabaza (½ taza) con queso crema suave.", kcal: 360, prot: 25 },
        { desc: "Carne magra picada fina (80 g) con salsa suave + puré de papa y calabaza (½ taza).", kcal: 375, prot: 26 }
      ],
      meriendas: [
        { desc: "Té con leche + vainillas humedecidas.", kcal: 240, prot: 9 },
        { desc: "Yogur suave (si tolera) o infusión con leche + pan lactal blanco.", kcal: 230, prot: 10 },
        { desc: "Mate cocido con leche + pan francés tierno con queso untable.", kcal: 260, prot: 11 },
        { desc: "Café suave con leche + vainillas.", kcal: 240, prot: 9 },
        { desc: "Té con leche + pan lactal blanco con queso untable.", kcal: 255, prot: 11 },
        { desc: "Té o café con leche + medio tostado blando de jamón cocido y queso en pan lactal blanco.", kcal: 280, prot: 15 },
        { desc: "Café con leche + pan francés tierno con pequeña cantidad de queso crema o dulce de leche.", kcal: 265, prot: 10 }
      ],
      colaciones: [
        { desc: "Puré fino de durazno maduro pelado y sin carozo (porción pequeña).", kcal: 110, prot: 2 },
        { desc: "Compota de durazno pelado cocido y triturado.", kcal: 115, prot: 2 },
        { desc: "Puré de banana madura bien triturada (porción pequeña).", kcal: 120, prot: 2 },
        { desc: "Compota de manzana pelada sin semillas.", kcal: 110, prot: 1 },
        { desc: "Compota de durazno o pera cocida triturada.", kcal: 115, prot: 2 },
        { desc: "Yogur natural en pequeña porción (si tolera).", kcal: 130, prot: 6 },
        { desc: "Compota de pera pelada triturada.", kcal: 110, prot: 1 }
      ],
      cenas: [
        { desc: "Pescado sin espinas bien cocido (80–90 g) + puré de papa sin piel (½ taza) con aceite.", kcal: 350, prot: 24 },
        { desc: "Omelette bien cocido y húmedo (2 huevos) con queso + puré de zanahoria bien cocida (½ taza).", kcal: 370, prot: 21 },
        { desc: "Pollo desmenuzado fino (80 g) con zapallito pelado sin semillas bien cocido (½ taza).", kcal: 330, prot: 25 },
        { desc: "Huevo bien cocido y húmedo (2 u) + puré de calabaza bien cocida con queso untable.", kcal: 350, prot: 19 },
        { desc: "Carne magra picada fina (80 g) con salsa suave + papa bien cocida sin piel (½ taza).", kcal: 370, prot: 25 },
        { desc: "Pollo desmenuzado fino (80 g) con zapallito pelado y calabaza bien cocidos.", kcal: 335, prot: 25 },
        { desc: "Pescado sin espinas (90 g) + puré de zanahoria y papa bien cocidas (½ taza).", kcal: 350, prot: 24 }
      ]
    },

    diabetico: {
      id: "diabetico",
      nombre: "Control Glucémico (Diabetes)",
      subtitulo: "PLAN ALIMENTARIO PARA CONTROL GLUCÉMICO · CARBOHIDRATOS COMPLEJOS",
      fuente: "Guías ADA / SAD / ESPEN + Estilo Dietoterápico Lic. Javier Verde",
      kcalKg: [22, 27],
      protKg: [1.0, 1.3],
      fraccionamiento: "4 comidas principales + 1–2 colaciones si corresponde",
      criterio: "Distribución armónica de hidratos de carbono complejos de bajo/moderado índice glucémico combinados con fibra soluble y proteínas magras en cada comida, evitando azúcares simples para estabilizar la glucemia posprandial.",
      evidencia: "Guías ADA (Standards of Care) & SAD: priorizar carbohidratos ricos en fibra (vegetales no amiláceos, legumbres, granos integrales), proteínas magras y grasas insaturadas (aceite de oliva, palta, frutos secos). Eliminar azúcares añadidos y jugos colados.",
      recomendaciones: [
        "Respetar horarios regulares de comidas para evitar picos glucémicos o hipoglucemias (especialmente si utiliza insulina o sulfonilureas).",
        "Combinar siempre los hidratos de carbono (pan integral, arroz integral, papa fría/al dente, legumbres) con vegetales y una fuente proteica.",
        "Utilizar edulcorantes no calóricos en infusiones y postres; evitar azúcar, miel, mermeladas comunes y bebidas azucaradas.",
        "Consumir la fruta entera, con cáscara (si la tolerancia digestiva lo permite) y preferentemente como postre o acompañada de yogur/frutos secos.",
        "Preferir aceite crudo (oliva/girasol alto oleico) como condimento y cocciones al horno, plancha, vapor o cacerola."
      ],
      evitar: [
        "Azúcar común, miel, dulce de leche tradicional, golosinas, facturas y panificados refinados.",
        "Jugos de frutas exprimidos o comerciales, gaseosas comunes y aguas saborizadas con azúcar.",
        "Puré de papa instantáneo o preparaciones muy sobrecocidas de alto índice glucémico sin acompañamiento proteico."
      ],
      desayunos: [
        { desc: "Infusión con leche descremada (o vegetal sin azúcar) + 2 rodajas de pan integral con queso untable descremado.", kcal: 270, prot: 14 },
        { desc: "Yogur natural sin azúcar (200 g) + 2 cdas de avena + 1 cda de semillas de chía o nueces.", kcal: 280, prot: 13 },
        { desc: "Infusión con leche descremada + tostada integral con huevo revuelto (1 u) y queso fresco magro.", kcal: 290, prot: 18 },
        { desc: "Mate cocido con leche descremada + 2 tostadas integrales con queso crema light y mermelada sin azúcar.", kcal: 265, prot: 13 },
        { desc: "Café con leche descremada + 2 rodajas de pan integral con palta pisada y tomate.", kcal: 280, prot: 11 },
        { desc: "Infusión con leche descremada + panqueque de avena y 1 huevo con queso untable light.", kcal: 295, prot: 16 },
        { desc: "Té con leche descremada + medio tostado de jamón magro y queso port salut light en pan integral.", kcal: 285, prot: 17 }
      ],
      mediaManana: [
        { desc: "1 manzana o pera entera + 6 almendras o 3 nueces.", kcal: 140, prot: 4 },
        { desc: "Yogur natural sin azúcar (150 g) con canela.", kcal: 110, prot: 7 },
        { desc: "Porción de queso magro (30 g) + 1 mandarina.", kcal: 130, prot: 8 },
        { desc: "1 huevo duro + tomatitos cherry.", kcal: 100, prot: 7 },
        { desc: "Yogur firme sin azúcar (150 g) con frutos rojos.", kcal: 120, prot: 7 },
        { desc: "1 durazno o ciruela + 1 puñado chico de maní sin sal.", kcal: 145, prot: 5 },
        { desc: "Gelatina sin azúcar con 2 cdas de ricota magra.", kcal: 105, prot: 7 }
      ],
      almuerzos: [
        { desc: "Pechuga de pollo a la plancha (130 g) + ensalada abundante de hojas verdes, tomate y zanahoria rallada + ½ taza de arroz integral con aceite de oliva. Postre: 1 naranja.", kcal: 470, prot: 36 },
        { desc: "Filete de merluza al horno (150 g) con vegetales asados (zapallito, berenjena, pimiento) + 1 papa chica cocida con cáscara. Postre: 1 manzana.", kcal: 440, prot: 34 },
        { desc: "Bife magro a la plancha (120 g) + ensalada de lentejas (½ taza cocida), tomate, cebolla y perejil con aceite de oliva. Postre: Gelatina sin azúcar.", kcal: 480, prot: 36 },
        { desc: "Tarta de espinaca, ricota magra y huevo (con 1 sola tapa integral) + ensalada de rúcula y tomate. Postre: 1 pera.", kcal: 450, prot: 27 },
        { desc: "Wok de pollo (120 g) con brócoli, zanahoria, zapallito y ½ taza de fideos integrales al dente. Postre: 1 mandarina.", kcal: 465, prot: 34 },
        { desc: "Carne al horno magra (120 g) + puré de calabaza y coliflor + ensalada verde. Postre: Compota de manzana sin azúcar.", kcal: 445, prot: 33 },
        { desc: "Hamburguesa casera magra (120 g) + ensalada completa de vegetales crudos y cocidos + 3 cdas de quinoa o arroz yamaní. Postre: Frutillas o kiwi.", kcal: 470, prot: 34 }
      ],
      meriendas: [
        { desc: "Mate cocido con leche descremada + 2 tostadas integrales con queso untable descremado.", kcal: 250, prot: 13 },
        { desc: "Yogur natural sin azúcar + 1 fruta chica + semillas.", kcal: 210, prot: 9 },
        { desc: "Infusión con leche descremada + 1 rodaja de pan integral con queso port salut light.", kcal: 245, prot: 14 },
        { desc: "Café con leche descremada + 2 galletitas de arroz integral con queso crema light y tomate.", kcal: 220, prot: 10 },
        { desc: "Té con leche descremada + 1 tostada integral con palta y 1 huevo cocido.", kcal: 275, prot: 14 },
        { desc: "Infusión con leche descremada + budín casero sin azúcar (1 rebanada chica).", kcal: 230, prot: 9 },
        { desc: "Mate cocido con leche descremada + 2 tostadas integrales con ricota condimentada.", kcal: 245, prot: 14 }
      ],
      colaciones: [
        { desc: "Gelatina sin azúcar (1 porción).", kcal: 20, prot: 2 },
        { desc: "1 puñado chico de frutos secos sin sal (15 g).", kcal: 95, prot: 3 },
        { desc: "Yogur descremado sin azúcar (120 g).", kcal: 85, prot: 5 },
        { desc: "Bastones de zanahoria/apio con 1 cda de queso crema light.", kcal: 75, prot: 3 },
        { desc: "1 fruta chica con cáscara (si requiere colación por medicación).", kcal: 80, prot: 1 },
        { desc: "Flan casero dietético sin azúcar (100 g).", kcal: 95, prot: 5 },
        { desc: "Porción chica de queso magro (25 g).", kcal: 80, prot: 6 }
      ],
      cenas: [
        { desc: "Omelette de 2 huevos y claras con queso port salut light y espinaca + ensalada de tomate y lechuga. Postre: Gelatina sin azúcar.", kcal: 390, prot: 27 },
        { desc: "Pescado al horno (140 g) con zapallitos rellenos con ricota y verduras. Postre: 1 manzana asada sin azúcar.", kcal: 400, prot: 34 },
        { desc: "Pollo al horno sin piel (120 g) + calabaza asada (150 g) + ensalada de repollo y zanahoria. Postre: 1 kiwi.", kcal: 410, prot: 33 },
        { desc: "Tortilla al horno de zapallito, cebolla y huevo (2 u) con queso magro + ensalada verde. Postre: Compota sin azúcar.", kcal: 380, prot: 24 },
        { desc: "Budín de brócoli/acelga con ricota y huevo + 1 filet de pollo chico. Postre: Gelatina sin azúcar.", kcal: 405, prot: 33 },
        { desc: "Bife de cuadril magro (110 g) + ensalada tibia de berenjena, pimiento y chauchas con oliva. Postre: 1 mandarina.", kcal: 415, prot: 31 },
        { desc: "Revuelto de zapallito, tomate, cebolla y 2 huevos + 1 rodaja de calabaza al horno. Postre: Yogur sin azúcar.", kcal: 385, prot: 23 }
      ]
    },

    hiposodico: {
      id: "hiposodico",
      nombre: "Hiposódico / Cardioprotector",
      subtitulo: "PLAN ALIMENTARIO HIPOSÓDICO · ESTILO DASH CARDIOPROTECTOR",
      fuente: "Guías AHA / DASH / SAC + Estilo Dietoterápico Lic. Javier Verde",
      kcalKg: [24, 28],
      protKg: [1.0, 1.3],
      fraccionamiento: "4 a 5 comidas diarias sin sal agregada",
      criterio: "Alimentación controlada en sodio (< 2000 mg Na/día), rica en potasio, magnesio, fibra y grasas cardio-saludables (estilo DASH/Mediterráneo), cocinando sin sal agregada y realzando el sabor con hierbas aromáticas, limón, ajo y especias naturales.",
      evidencia: "Guías AHA/ACC & Dieta DASH: reducir el sodio dietario por debajo de 2 g/día (equiv. a < 5 g de sal), eliminar ultraprocesados, fiambres y caldos comerciales, y aumentar el consumo de vegetales, frutas, legumbres y pescados.",
      recomendaciones: [
        "Cocinar todas las preparaciones SIN sal agregada y no llevar el salero a la mesa.",
        "Realzar el sabor con condimentos naturales: orégano, albahaca, tomillo, romero, laurel, ajo, cebolla, pimentón, cúrcuma, nuez moscada, pimienta y jugo de limón.",
        "Elegir quesos sin sal agregada (ricota sin sal, queso untable sin sal, queso fresco sin sal) y pan sin sal.",
        "Leer rótulos nutricionales: evitar productos con más de 140 mg de sodio por porción.",
        "Priorizar alimentos frescos y caseros; incluir pescado al menos 2 veces por semana y aceite de oliva crudo."
      ],
      evitar: [
        "Fiambres, embutidos, salchichas, hamburguesas comerciales, quesos duros/rallados comunes y manteca con sal.",
        "Caldos en cubitos, sopas de sobre, aderezos industriales (mayonesa, salsa de soja, ketchup), snacks salados y enlatados en salmuera.",
        "Panificados industriales, galletitas saladas y aguas minerales con alto contenido de sodio."
      ],
      desayunos: [
        { desc: "Infusión con leche descremada/entera + 2 rodajas de pan sin sal con queso untable sin sal y mermelada.", kcal: 290, prot: 12 },
        { desc: "Yogur natural (200 g) con avena, banana en rodajas y nueces sin sal.", kcal: 310, prot: 12 },
        { desc: "Mate cocido con leche + 2 tostadas de pan sin sal con ricota sin sal y miel.", kcal: 295, prot: 13 },
        { desc: "Café con leche + 2 rodajas de pan sin sal con palta pisada y limón.", kcal: 300, prot: 10 },
        { desc: "Té con leche + budín casero preparado sin sal ni polvo de hornear con sodio.", kcal: 285, prot: 9 },
        { desc: "Infusión con leche + tostadas de pan sin sal con queso fresco sin sal y tomate.", kcal: 290, prot: 13 },
        { desc: "Licuado de banana y frutilla con leche + 1 tostada sin sal con queso crema sin sal.", kcal: 305, prot: 11 }
      ],
      mediaManana: [
        { desc: "1 banana o naranja + 1 puñado chico de almendras sin sal.", kcal: 165, prot: 4 },
        { desc: "Yogur natural (150 g) con fruta fresca picada.", kcal: 150, prot: 7 },
        { desc: "Compota casera de manzana con canela.", kcal: 120, prot: 1 },
        { desc: "1 pera o durazno + 4 nueces sin sal.", kcal: 160, prot: 3 },
        { desc: "Licuado natural de fruta con agua o leche.", kcal: 145, prot: 5 },
        { desc: "Ensalada de frutas frescas (1 compotera).", kcal: 130, prot: 2 },
        { desc: "Yogur natural con semillas de chía.", kcal: 140, prot: 6 }
      ],
      almuerzos: [
        { desc: "Pollo al horno con limón, romero y ajo (130 g) + puré casero de papa y calabaza sin sal con aceite de oliva. Postre: Ensalada de frutas.", kcal: 490, prot: 34 },
        { desc: "Merluza al horno con hierbas, tomate y cebolla (150 g) + arroz aromático con cúrcuma y arvejas. Postre: 1 naranja.", kcal: 470, prot: 33 },
        { desc: "Bife magro a la plancha con orégano y pimienta (120 g) + ensalada de hojas verdes, tomate, zanahoria y lentejas con aceite de oliva. Postre: 1 manzana.", kcal: 500, prot: 36 },
        { desc: "Fideos caseros o secos cocidos sin sal con salsa fileto casera (tomate natural, albahaca, ajo) y pollo picado. Postre: Pera.", kcal: 510, prot: 31 },
        { desc: "Pastel de calabaza y papa sin sal con carne magra picada condimentada con comino y pimentón. Postre: Compota de durazno.", kcal: 520, prot: 33 },
        { desc: "Pescado a la plancha (140 g) + vegetales asados (berenjena, zapallito, batata) con oliva y tomillo. Postre: Ensalada de frutas.", kcal: 480, prot: 32 },
        { desc: "Guiso liviano casero sin sal de pollo, calabaza, zanahoria, papa y arroz con laurel y pimentón. Postre: Mandarina.", kcal: 505, prot: 33 }
      ],
      meriendas: [
        { desc: "Mate cocido con leche + 2 tostadas de pan sin sal con queso untable sin sal.", kcal: 260, prot: 11 },
        { desc: "Yogur natural con fruta fresca.", kcal: 180, prot: 7 },
        { desc: "Té con leche + 2 rodajas de pan sin sal con mermelada casera.", kcal: 250, prot: 9 },
        { desc: "Café con leche + tostada sin sal con ricota sin sal y canela.", kcal: 260, prot: 12 },
        { desc: "Licuado de fruta con leche (200 ml).", kcal: 210, prot: 8 },
        { desc: "Infusión con leche + 1 porción de budín casero sin sal.", kcal: 260, prot: 8 },
        { desc: "Mate cocido con leche + tostadas sin sal con palta o queso fresco sin sal.", kcal: 270, prot: 11 }
      ],
      colaciones: [
        { desc: "1 fruta fresca de estación.", kcal: 85, prot: 1 },
        { desc: "Puñado chico de nueces o almendras sin sal (15 g).", kcal: 95, prot: 3 },
        { desc: "Yogur natural chico (120 g).", kcal: 100, prot: 5 },
        { desc: "Flan casero (120 g).", kcal: 140, prot: 5 },
        { desc: "Compota de manzana o pera.", kcal: 110, prot: 1 },
        { desc: "Ensalada de frutas.", kcal: 115, prot: 2 },
        { desc: "Gelatina con trozos de fruta.", kcal: 90, prot: 2 }
      ],
      cenas: [
        { desc: "Tortilla al horno sin sal de papa, cebolla y huevo (2 u) + ensalada de tomate y albahaca con oliva. Postre: 1 manzana.", kcal: 440, prot: 20 },
        { desc: "Pollo desmenuzado con vegetales salteados al wok sin sal (zapallito, zanahoria, pimiento) + batata al horno. Postre: Pera.", kcal: 450, prot: 33 },
        { desc: "Budín casero de espinaca, ricota sin sal y huevo + ensalada fresca. Postre: Flan casero.", kcal: 420, prot: 25 },
        { desc: "Filete de pescado al papillote con limón y perejil + puré de calabaza sin sal con oliva. Postre: Durazno.", kcal: 430, prot: 31 },
        { desc: "Polenta cocida sin sal con leche, salsa de tomate natural y queso fresco sin sal. Postre: Compota.", kcal: 460, prot: 20 },
        { desc: "Omelette de 2 huevos con champiñones/zapallito y queso sin sal + ensalada verde. Postre: Banana.", kcal: 410, prot: 22 },
        { desc: "Zapallitos rellenos con carne magra, cebolla, pimiento y ricota sin sal gratinados. Postre: Ensalada de frutas.", kcal: 445, prot: 30 }
      ]
    }
  },

  // Condiciones / alertas de anamnesis que personalizan automáticamente recomendaciones y precauciones
  condicionesAnamnesis: [
    {
      id: "disfagia",
      label: "Disfagia / Dificultad deglutoria",
      notaClinica: "Importante (Deglución): el plan es orientativo y no reemplaza la valoración fonoaudiológica/deglutoria. Servir siempre al paciente sentado (90°), ritmo lento, evitar dobles texturas y suspender ante tos, voz húmeda, carraspeo o fatiga.",
      ajusteComida: "Procesar/homogeneizar preparaciones y evitar líquidos finos sin espesante si fue indicado."
    },
    {
      id: "intolerancia_lactosa",
      label: "Intolerancia a la lactosa",
      notaClinica: "Lácteos: utilizar leche y yogures deslactosados (reducidos en lactosa) o bebidas vegetales fortificadas; priorizar quesos maduros/untables sin lactosa según tolerancia individual.",
      ajusteComida: "Reemplazar leche y yogur comunes por versión deslactosada."
    },
    {
      id: "diabetes",
      label: "Diabetes / Hiperglucemia",
      notaClinica: "Control glucémico: reemplazar azúcar y miel por edulcorante no calórico, evitar postres azucarados y priorizar hidratos complejos combinados con proteína y fibra.",
      ajusteComida: "Sin azúcar agregada; sustituir dulces/miel por edulcorante."
    },
    {
      id: "hta",
      label: "Hipertensión arterial (HTA)",
      notaClinica: "Control de sodio: cocinar sin sal agregada, evitar fiambres, quesos duros salados y caldos en cubitos; utilizar hierbas aromáticas, limón y quesos sin sal.",
      ajusteComida: "Preparar sin sal agregada y usar quesos sin sal."
    },
    {
      id: "parkinson",
      label: "Parkinson / Levodopa",
      notaClinica: "Interacción Levodopa–Proteínas: coordinar con el equipo tratante el horario de las comidas con mayor aporte proteico respecto de las tomas de levodopa (idealmente separar 30–60 min o redistribuir proteínas hacia la tarde/noche según indicación neurológica). No modificar dosis farmacológicas.",
      ajusteComida: "Separar tomas proteicas de la medicación levodopa según indicación médica."
    },
    {
      id: "estenosis",
      label: "Estenosis / Riesgo obstructivo GI",
      notaClinica: "Alerta digestiva (Estenosis): evitar fibras insolubles, cáscaras, semillas y vegetales crudos. Ante dolor abdominal creciente, distensión marcada, vómitos o ausencia de eliminación de gases, solicitar evaluación médica urgente.",
      ajusteComida: "Textura tierna, sin cáscaras ni semillas, porciones pequeñas."
    },
    {
      id: "renal",
      label: "Enfermedad Renal Crónica (ERC)",
      notaClinica: "Consideración renal: ajustar el aporte proteico, de sodio, potasio y fósforo según estadio de ERC y laboratorio reciente (urea, creatinina, K+, P). Aplicar técnica de doble cocción/remojo en vegetales y tubérculos si existe hiperkalemia.",
      ajusteComida: "Controlar porciones proteicas y aplicar remojo/doble cocción si K+ elevado."
    },
    {
      id: "suplemento_fortisip",
      label: "Enriquecer con Fortisip Max",
      notaClinica: "Suplementación con Fortisip Max: 10 medidas equivalen a 63 g (~280 kcal / 12–13 g prot según presentación); 5 medidas equivalen a 31,5 g. Incorporar SIEMPRE fuera del fuego en preparaciones tibias o frías (purés, cremas, yogur, licuados, flan); no hervir ni agregar al mate cocido caliente.",
      ajusteComida: "Incorporar Fortisip Max fuera del fuego en preparaciones tibias/frías."
    },
    {
      id: "suplemento_fresubin",
      label: "Suplementar con Fresubin / Supportan",
      notaClinica: "Suplementación oral líquida (Fresubin 2kcal / Supportan): administrar preferentemente bien fresco en colaciones de media mañana o media tarde (a sorbos lentos) para no desplazar el apetito en almuerzo y cena.",
      ajusteComida: "Mantener suplemento líquido en colación entre comidas principales."
    },
    {
      id: "suplemento_secalbum",
      label: "Módulo proteico (Secalbum / Caseinato)",
      notaClinica: "Módulo proteico en polvo (Secalbum / Caseinato): disolver primero en un poco de líquido frío/tibio para evitar grumos e incorporar a sopas, purés, yogur, postres o licuados (1–2 cucharadas por toma según objetivo proteico).",
      ajusteComida: "Sumar módulo proteico en purés, sopas o lácteos."
    }
  ]
};
