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
    },

    adecuada_gi: {
      id: "adecuada_gi",
      nombre: "Adecuada Gastrointestinal (Alta)",
      subtitulo: "SELECCIÓN ALIMENTARIA DE ALTA · ADECUADA GASTROINTESTINAL",
      fuente: "Base Drive: Adecuada Gastrointestinal.docx",
      kcalKg: [24, 28],
      protKg: [1.0, 1.3],
      fraccionamiento: "6 comidas pequeñas y fraccionadas",
      criterio: "Alimentación de fácil digestibilidad y protección de la mucosa gástrica, priorizando carnes blancas/magras sin costra de tostación, vegetales cocidos sin fibras irritantes, aceites puros en crudo e infusiones suaves a temperatura templada.",
      evidencia: "Dietoterapia Gastrointestinal Clínica: fraccionamiento en 6 tomas pequeñas, evitar grasas cocidas/frituras, estimulantes gástricos (café, mate cebado, alcohol, picantes, chocolate, menta) y temperaturas extremas.",
      recomendaciones: [
        "Realizar 6 comidas pequeñas durante el día en un ambiente relajado, masticando correctamente cada bocado.",
        "No acostarse inmediatamente después de comer: esperar al menos 30 minutos.",
        "Elegir cocciones al vapor, hervidas, al horno o a la plancha SIN formar costra ni tostación; usar aceite puro SIEMPRE en crudo.",
        "Condimentar con hierbas aromáticas suaves (orégano, laurel, tomillo, salvia, jengibre) y evitar temperaturas extremas.",
        "Beber agua natural como bebida principal; las infusiones (té/mate cocido) claras y preferentemente cortadas con leche tibia."
      ],
      evitar: [
        "Frituras, salteados, comidas copiosas, embutidos, fiambres, chacinados y vísceras.",
        "Coles, repollo, cebolla cruda, choclo y vegetales crudos flatulentos.",
        "Café, mate cebado, gaseosas, bebidas cola, alcohol, chocolate, menta y condimentos picantes/fuertes."
      ],
      desayunos: [
        { desc: "Infusión clara de té o mate cocido cortada con leche tibia + 2 tostadas de pan blanco con queso port salut/senda.", kcal: 270, prot: 12 },
        { desc: "Leche tibia con infusión suave + galletitas de agua con queso untable y mermelada suave.", kcal: 265, prot: 10 },
        { desc: "Yogur firme (según tolerancia) + galletitas tipo vainillas o Bay Biscuit.", kcal: 250, prot: 9 },
        { desc: "Té claro con leche tibia + 2 rodajas de pan con queso barra/port salut.", kcal: 275, prot: 12 },
        { desc: "Mate cocido claro con leche tibia + galletitas tipo maná o porteñitas con queso untable.", kcal: 265, prot: 10 },
        { desc: "Leche tibia con infusión suave + tostadas con queso untable y mermelada de durazno.", kcal: 260, prot: 10 },
        { desc: "Yogur firme + 2 tostadas de pan blanco con queso senda.", kcal: 270, prot: 12 }
      ],
      mediaManana: [
        { desc: "1 manzana al horno o en compota.", kcal: 105, prot: 1 },
        { desc: "Yogur firme (150 g) según tolerancia.", kcal: 130, prot: 6 },
        { desc: "1 banana madura pisada o entera.", kcal: 110, prot: 1 },
        { desc: "Durazno al natural (2 mitades).", kcal: 100, prot: 1 },
        { desc: "Galletitas de agua (4 u) con queso untable.", kcal: 150, prot: 5 },
        { desc: "Pera al natural o en compota.", kcal: 100, prot: 1 },
        { desc: "Gelatina con compota de manzana.", kcal: 95, prot: 2 }
      ],
      almuerzos: [
        { desc: "Pechuga de pollo hervida o al horno sin costra (120 g) + puré de calabaza y zanahoria con aceite crudo. Postre: Manzana cocida.", kcal: 440, prot: 32 },
        { desc: "Filete de merluza al vapor o al horno suave (140 g) + arroz blanco bien cocido con queso port salut y aceite crudo. Postre: Durazno al natural.", kcal: 460, prot: 31 },
        { desc: "Fideos secos de harina fina bien cocidos con queso untable y pollo desmenuzado tierno. Postre: Pera al natural.", kcal: 470, prot: 28 },
        { desc: "Carne vacuna magra a la cacerola/vapor (110 g) + puré de anquito y papa chica con aceite crudo. Postre: Banana madura.", kcal: 455, prot: 30 },
        { desc: "Soufflé suave de zapallito pelado y zanahoria con huevo (1 u) y queso + arroz blanco. Postre: Compota de manzana.", kcal: 430, prot: 22 },
        { desc: "Pollo sin piel al horno suave (120 g) + polenta blanda con queso port salut y aceite crudo. Postre: Durazno al natural.", kcal: 465, prot: 32 },
        { desc: "Pescado al horno sin costra (140 g) + puré mixto de zapallo y batata chica con aceite crudo. Postre: Pera al natural.", kcal: 445, prot: 30 }
      ],
      meriendas: [
        { desc: "Té claro con leche tibia + galletitas de agua con queso untable.", kcal: 240, prot: 9 },
        { desc: "Mate cocido claro con leche tibia + pan con queso port salut.", kcal: 260, prot: 11 },
        { desc: "Yogur firme (según tolerancia) + vainillas.", kcal: 235, prot: 9 },
        { desc: "Infusión clara con leche tibia + tostadas con mermelada suave.", kcal: 240, prot: 8 },
        { desc: "Leche tibia + galletitas tipo Bay Biscuit.", kcal: 245, prot: 9 },
        { desc: "Té claro con leche tibia + pan con queso untable y mermelada.", kcal: 250, prot: 9 },
        { desc: "Yogur firme + 3 galletitas de agua con queso.", kcal: 245, prot: 10 }
      ],
      colaciones: [
        { desc: "Compota de manzana o pera.", kcal: 95, prot: 1 },
        { desc: "Gelatina suave.", kcal: 50, prot: 2 },
        { desc: "Durazno al natural (2 mitades).", kcal: 95, prot: 1 },
        { desc: "1 banana madura chica.", kcal: 95, prot: 1 },
        { desc: "Flan casero suave (100 g).", kcal: 120, prot: 4 },
        { desc: "Manzana asada sin piel.", kcal: 100, prot: 1 },
        { desc: "Pera al natural.", kcal: 95, prot: 1 }
      ],
      cenas: [
        { desc: "Omelette suave (sin freír) de 1 huevo y 1 clara con queso port salut + puré de calabaza. Postre: Pera al natural.", kcal: 390, prot: 22 },
        { desc: "Pollo tierno al vapor/horno sin costra (110 g) + zapallito pelado y zanahoria cocidos con aceite crudo. Postre: Manzana cocida.", kcal: 380, prot: 29 },
        { desc: "Sémola o fideos finos bien cocidos con queso untable + soufflé de zanahoria. Postre: Gelatina.", kcal: 410, prot: 18 },
        { desc: "Merluza al horno suave (130 g) + puré de zapallo y papa chica con aceite crudo. Postre: Durazno al natural.", kcal: 400, prot: 29 },
        { desc: "Budín suave de zapallo, zanahoria, huevo y queso + 1 porción chica de pollo. Postre: Compota de pera.", kcal: 415, prot: 27 },
        { desc: "Carne magra picada bien cocida (100 g) + arroz blanco con queso untable. Postre: Manzana asada.", kcal: 430, prot: 28 },
        { desc: "Pollo al horno sin piel ni costra (110 g) + puré de anquito y zapallito pelado con aceite crudo. Postre: Banana.", kcal: 395, prot: 29 }
      ]
    },

    diverticulitis: {
      id: "diverticulitis",
      nombre: "Diverticulitis (1° Etapa · Alta)",
      subtitulo: "SELECCIÓN ALIMENTARIA DE ALTA · 1° ETAPA DIVERTICULITIS",
      fuente: "Base Drive: Diverticulitis.doc",
      kcalKg: [24, 28],
      protKg: [1.0, 1.3],
      fraccionamiento: "5 a 6 comidas diarias · Sin semillas ni cáscaras",
      criterio: "Plan de 1° etapa post-diverticulitis con lácteos deslactosados/descremados, carnes magras sin costra, vegetales y frutas seleccionados estrictamente SIN piel ni semillas, cereales suaves y abundante hidratación.",
      evidencia: "Guías de Gastroenterología / Nutrición Clínica (1° Etapa Post-Diverticulitis): dieta baja en fibra insoluble y libre de semillas enteras, cáscaras, irritantes mucosos y frituras hasta resolución inflamatoria; luego progresión gradual de fibra según control.",
      recomendaciones: [
        "Utilizar leche deslactosada (mejor tolerada) y yogur/quesos descremados (port salut light, queso untable descremado).",
        "Consumir vegetales y frutas estrictamente pelados y SIN semillas (anquito, calabaza, pulpa de zapallito verde sin piel ni semillas, zanahoria, tomate sin piel ni semillas).",
        "Consumir 1 porción de carne magra del tamaño de la palma por día, evitando formación de costra.",
        "Usar 2 cucharadas medianas de aceite puro en crudo al día; evitar frituras y salteados.",
        "Consumir abundante líquido (agua como bebida principal; líquidos frescos en ayunas ayudan a regular el tránsito)."
      ],
      evitar: [
        "Semillas enteras (chía, lino, sésamo, tomate con semillas, zapallito con semillas, panificados con semillas enteras).",
        "Condimentos irritantes: pimentón, pimienta, mostaza, ajo, nuez moscada, hinojo y picantes.",
        "Café, mate cebado, gaseosas, bebidas cola, alcohol, chocolate, menta y frituras."
      ],
      desayunos: [
        { desc: "Infusión (té o mate cocido) con leche deslactosada + galletas de arroz con queso untable descremado y mermelada permitida.", kcal: 255, prot: 10 },
        { desc: "Yogur descremado firme + 2 rodajas de pan sin semillas enteras con queso port salut light.", kcal: 265, prot: 13 },
        { desc: "Té o malta con leche deslactosada + tostadas con queso untable descremado.", kcal: 250, prot: 10 },
        { desc: "Mate cocido con leche deslactosada + galletas de arroz con queso port salut light y mermelada de durazno.", kcal: 260, prot: 11 },
        { desc: "Yogur descremado fluido + pan sin semillas con queso untable descremado.", kcal: 255, prot: 11 },
        { desc: "Té con leche deslactosada + galletitas sin semillas con queso port salut light.", kcal: 260, prot: 11 },
        { desc: "Leche deslactosada con malta + tostadas con queso untable descremado y mermelada de manzana.", kcal: 255, prot: 10 }
      ],
      mediaManana: [
        { desc: "1 manzana pelada (cocida o rallada) + gelatina light.", kcal: 95, prot: 2 },
        { desc: "Yogur descremado (150 g).", kcal: 105, prot: 6 },
        { desc: "1 banana madura.", kcal: 105, prot: 1 },
        { desc: "1 pera pelada madura.", kcal: 95, prot: 1 },
        { desc: "Durazno al natural sin azúcar (2 mitades).", kcal: 90, prot: 1 },
        { desc: "Galletas de arroz (2 u) con queso untable descremado.", kcal: 120, prot: 4 },
        { desc: "Compota de manzana y pera peladas sin azúcar.", kcal: 95, prot: 1 }
      ],
      almuerzos: [
        { desc: "Pollo sin piel al horno suave sin costra (palma de mano) + puré de anquito y zanahoria con aceite crudo. Postre: Durazno al natural sin azúcar.", kcal: 420, prot: 30 },
        { desc: "Filete de merluza a la plancha suave (sin costra) + arroz blanco (plato postre) con queso untable descremado y zapallito pelado sin semillas. Postre: Manzana pelada.", kcal: 440, prot: 30 },
        { desc: "Hamburguesa casera magra al horno suave + terrina de calabaza y zanahoria con aceite crudo. Postre: Gelatina light.", kcal: 410, prot: 28 },
        { desc: "Fideos de arroz o secos (plato postre) con queso port salut light y pollo desmenuzado + pulpa de zapallito cocida. Postre: Pera pelada.", kcal: 450, prot: 29 },
        { desc: "Carne roja magra a la cacerola (sin grasa visible) + puré de calabaza con aceite crudo y tomate pelado sin semillas. Postre: Banana.", kcal: 435, prot: 30 },
        { desc: "Pescado al horno suave + polenta blanda (plato postre) con queso untable descremado y zanahoria cocida. Postre: Durazno al natural.", kcal: 440, prot: 29 },
        { desc: "Pollo a la cacerola sin piel + soufflé de zapallito pelado sin semillas y calabaza. Postre: Compota de manzana.", kcal: 415, prot: 30 }
      ],
      meriendas: [
        { desc: "Té con leche deslactosada + galletas de arroz con queso untable descremado.", kcal: 225, prot: 9 },
        { desc: "Yogur descremado + fruta permitida pelada.", kcal: 195, prot: 7 },
        { desc: "Mate cocido con leche deslactosada + pan sin semillas con queso port salut light.", kcal: 245, prot: 11 },
        { desc: "Malta con leche deslactosada + galletas de arroz con mermelada.", kcal: 220, prot: 8 },
        { desc: "Té con leche deslactosada + tostada con queso untable descremado.", kcal: 230, prot: 9 },
        { desc: "Yogur descremado + 2 galletas de arroz.", kcal: 190, prot: 7 },
        { desc: "Infusión con leche deslactosada + pan sin semillas con queso port salut light.", kcal: 245, prot: 11 }
      ],
      colaciones: [
        { desc: "Gelatina light a gusto.", kcal: 20, prot: 2 },
        { desc: "Compota de pera pelada.", kcal: 85, prot: 1 },
        { desc: "Yogur descremado chico (120 g).", kcal: 85, prot: 5 },
        { desc: "Durazno al natural sin azúcar.", kcal: 85, prot: 1 },
        { desc: "Manzana asada sin piel.", kcal: 90, prot: 1 },
        { desc: "Gelatina light con puré de pera.", kcal: 80, prot: 2 },
        { desc: "1 banana chica madura.", kcal: 95, prot: 1 }
      ],
      cenas: [
        { desc: "Omelette suave (sin freír, 2-3 huevos/semana) con queso port salut light + puré de calabaza. Postre: Gelatina light.", kcal: 360, prot: 20 },
        { desc: "Pollo sin piel al vapor/horno suave + zanahoria y zapallito pelado sin semillas cocidos con aceite crudo. Postre: Pera pelada.", kcal: 370, prot: 28 },
        { desc: "Soufflé de anquito y zanahoria con queso untable descremado + 1 porción chica de pescado. Postre: Manzana cocida.", kcal: 385, prot: 26 },
        { desc: "Arroz blanco o avena cocida (plato postre) con pulpa de zapallito sin semillas y queso port salut light. Postre: Durazno al natural.", kcal: 390, prot: 17 },
        { desc: "Carne magra a la plancha suave (sin costra) + puré de calabaza y tomate sin piel ni semillas. Postre: Gelatina light.", kcal: 385, prot: 28 },
        { desc: "Merluza al horno suave + terrina de zanahoria y anquito con aceite crudo. Postre: Compota de manzana.", kcal: 375, prot: 28 },
        { desc: "Pollo desmenuzado tierno + puré de zapallito pelado sin semillas y calabaza con queso untable descremado. Postre: Banana.", kcal: 380, prot: 29 }
      ]
    },

    renal_alta: {
      id: "renal_alta",
      nombre: "Insuficiencia Renal (Alta)",
      subtitulo: "SELECCIÓN ALIMENTARIA DE ALTA · INSUFICIENCIA RENAL",
      fuente: "Base Drive: Insuficiencia Renal.doc",
      kcalKg: [25, 30],
      protKg: [0.8, 1.0],
      fraccionamiento: "4 a 5 comidas · Control de Sodio, Potasio y Proteínas",
      criterio: "Selección alimentaria renal con control de sodio (quesos, panes y masas sin sal), moderación proteica (1 porción de carne tamaño palma/día, 3 huevos/semana) y técnica de remojo + hervido para reducir potasio y sodio en vegetales.",
      evidencia: "Guías KDOQI / ESPEN (Enfermedad Renal Crónica): ajuste de sodio (<2 g/día), control de potasio mediante selección de frutas/vegetales y remojo + doble cocción en tubérculos y verduras de mayor K+, con aporte energético suficiente para evitar desgaste proteico-energético.",
      recomendaciones: [
        "Usar SIEMPRE quesos untables sin sal, galletitas sin sal y masas/panes sin sal; realzar sabor con hierbas (perejil, romero, laurel, salvia, cilantro, orégano, albahaca, comino, azafrán).",
        "Consumir 1 taza diaria de leche descremada (o 1 pote de yogur en su reemplazo), 1 porción de carne magra tamaño palma/día y hasta 3 huevos por semana.",
        "Vegetales de menor potasio diarios (1 plato hondo): berenjena sin piel, repollo blanco, coliflor, lechuga, pepino, cebolla, zapallito verde, zucchini, calabaza, tomate sin piel ni semillas.",
        "Papa, batata, zanahoria, remolacha, espinaca y brócoli (<4 veces/semana): aplicar SIEMPRE remojo previo en heladera cambiando el agua y hervido abundante.",
        "Preferir frutas bajas en potasio (3/día): manzana, pera, mandarina, sandía, ananá al natural sin almíbar, frutilla, ciruela. Limitar banana, naranja, kiwi y durazno (<3 veces/semana)."
      ],
      evitar: [
        "Sal de mesa, fiambres, embutidos, quesos duros/salados, caldos en cubo, enlatados y panificados con sal.",
        "Sales dietéticas con cloruro de potasio (sal de potasio).",
        "Exceso de frutas/vegetales ricos en potasio sin técnica de remojo y hervido, y bebidas cola o ricas en fósforo/sodio."
      ],
      desayunos: [
        { desc: "1 taza de leche descremada con té o mate cocido (edulcorante/stevia) + 2 rodajas de pan sin sal con queso untable descremado sin sal.", kcal: 265, prot: 11 },
        { desc: "Yogur descremado (1 pote, en reemplazo de leche) + 2 galletitas sin sal con queso untable sin sal.", kcal: 245, prot: 10 },
        { desc: "Leche descremada con malta + 1 rebanada de pan lactal sin sal con queso untable sin sal y mermelada.", kcal: 260, prot: 10 },
        { desc: "Té con leche descremada + 4 grisines sin sal con queso untable descremado sin sal.", kcal: 255, prot: 10 },
        { desc: "Mate cocido con leche descremada + 2 rodajas de pan francés sin sal con queso untable sin sal.", kcal: 265, prot: 11 },
        { desc: "Yogur descremado + 2 galletitas sin sal.", kcal: 230, prot: 9 },
        { desc: "Leche descremada con infusión + 2 tostadas de pan sin sal con queso untable sin sal.", kcal: 260, prot: 11 }
      ],
      mediaManana: [
        { desc: "1 manzana mediana.", kcal: 85, prot: 0 },
        { desc: "1 pera mediana.", kcal: 85, prot: 0 },
        { desc: "1 mandarina.", kcal: 70, prot: 1 },
        { desc: "1 porción de sandía o ananá al natural sin almíbar.", kcal: 75, prot: 1 },
        { desc: "Frutillas frescas (1 compotera).", kcal: 65, prot: 1 },
        { desc: "2 ciruelas medianas.", kcal: 75, prot: 1 },
        { desc: "Gelatina light con trozos de manzana.", kcal: 70, prot: 2 }
      ],
      almuerzos: [
        { desc: "Carne magra al horno sin sal (palma de mano, 100 g) + arroz blanco (½ plato) con 1 cda queso untable sin sal + ensalada de lechuga, pepino y tomate sin piel ni semillas con aceite crudo. Postre: Manzana.", kcal: 510, prot: 28 },
        { desc: "Pollo sin piel a la plancha con romero y laurel (100 g) + polenta sin sal (½ plato) + berenjena sin piel y zapallito hervidos con aceite crudo. Postre: Pera.", kcal: 495, prot: 28 },
        { desc: "Milanesa al horno sin sal (100 g) + puré de calabaza hervida con aceite crudo + repollo blanco y cebolla. Postre: Mandarina.", kcal: 505, prot: 27 },
        { desc: "Tallarines sin sal (½ plato) con salsa liviana de tomate sin piel ni semillas, albahaca y 1 cda queso untable sin sal + zucchini al vapor. Postre: Ananá sin almíbar.", kcal: 460, prot: 14 },
        { desc: "Hamburguesa casera magra sin sal (100 g) + papa remojada y hervida (½ plato) + coliflor hervido con aceite crudo. Postre: Manzana.", kcal: 500, prot: 27 },
        { desc: "Pescado al horno con perejil y limón (100 g) + arroz blanco (½ plato) + zapallito verde y calabaza hervidos con aceite crudo. Postre: Frutillas.", kcal: 485, prot: 26 },
        { desc: "Albóndigas magras caseras sin sal (100 g) + ñoquis o ravioles sin sal (½ plato) con salsa suave sin sal. Postre: Pera.", kcal: 515, prot: 27 }
      ],
      meriendas: [
        { desc: "Té o mate cocido con 2 rodajas de pan sin sal y queso untable descremado sin sal.", kcal: 215, prot: 6 },
        { desc: "Infusión con 2 galletitas sin sal y mermelada.", kcal: 190, prot: 3 },
        { desc: "Mate cocido con 4 grisines sin sal y queso untable sin sal.", kcal: 210, prot: 6 },
        { desc: "Té con 1 rebanada de pan sin sal y queso untable sin sal.", kcal: 205, prot: 6 },
        { desc: "Infusión con stevia + 2 galletitas sin sal + 1 manzana.", kcal: 210, prot: 3 },
        { desc: "Mate cocido + 2 tostadas sin sal con queso untable sin sal.", kcal: 215, prot: 6 },
        { desc: "Té + 2 galletitas sin sal con queso untable sin sal.", kcal: 200, prot: 6 }
      ],
      colaciones: [
        { desc: "Gelatina light.", kcal: 20, prot: 2 },
        { desc: "1 manzana o pera.", kcal: 85, prot: 0 },
        { desc: "1 mandarina.", kcal: 70, prot: 1 },
        { desc: "Compota de manzana sin azúcar.", kcal: 80, prot: 0 },
        { desc: "Gelatina light.", kcal: 20, prot: 2 },
        { desc: "Frutillas o ciruelas.", kcal: 70, prot: 1 },
        { desc: "Ananá al natural sin almíbar.", kcal: 75, prot: 1 }
      ],
      cenas: [
        { desc: "Omelette sin sal de 1 huevo con zapallito verde y cebolla + ensalada de lechuga y pepino con aceite crudo. Postre: Pera.", kcal: 370, prot: 13 },
        { desc: "Canelones o fideos sin sal (½ plato) con relleno de calabaza y 1 cda queso untable sin sal + coliflor hervido. Postre: Manzana.", kcal: 410, prot: 13 },
        { desc: "Terrina sin sal de berenjena sin piel, calabaza y 1 huevo + arroz blanco (½ plato) con aceite crudo. Postre: Mandarina.", kcal: 400, prot: 14 },
        { desc: "2 empanadas caseras con masa sin sal de verduras permitidas (zapallito, cebolla, calabaza) + ensalada de lechuga y pepino. Postre: Gelatina light.", kcal: 420, prot: 12 },
        { desc: "Tortilla al horno sin sal de 1 huevo y zucchini + puré de calabaza hervida con aceite crudo. Postre: Manzana.", kcal: 380, prot: 13 },
        { desc: "Polenta sin sal (½ plato) con salsa liviana de tomate sin piel ni semillas y queso untable sin sal + ensalada verde. Postre: Pera.", kcal: 405, prot: 12 },
        { desc: "Arroz blanco (½ plato) salteado con berenjena sin piel, zapallito y puerro hervidos + aceite crudo y hierbas. Postre: Compota de manzana.", kcal: 395, prot: 10 }
      ]
    },

    pancreatitis_leve: {
      id: "pancreatitis_leve",
      nombre: "Pancreatitis Leve (Plan Transitorio)",
      subtitulo: "PLAN DE ALIMENTACIÓN TRANSITORIO · PANCREATITIS LEVE (HIPOGRASO)",
      fuente: "Base Drive: PANCRATITIS LEVE.docx",
      kcalKg: [22, 26],
      protKg: [1.1, 1.4],
      fraccionamiento: "5 comidas livianas · Muy bajo en grasas",
      criterio: "Plan transitorio estrictamente hipograso para reposo pancreático: lácteos descremados, solo pechuga de pollo sin piel (luego carne vacuna magra), SOLO clara de huevo (sin yema), vegetales cocidos seleccionados y aceite mínimo solo en crudo.",
      evidencia: "Guías ESPEN (Pancreatitis Aguda Leve): realimentación oral precoz con dieta blanda baja en grasas (<30% o <40–50 g/día en fase transitoria), evitando grasas saturadas, yema, frituras, alcohol y estimulantes pancreáticos.",
      recomendaciones: [
        "Respetar estrictamente la selección hipograsa: usar SIEMPRE leche, yogur y queso untable DESCREMADOS.",
        "Utilizar únicamente la CLARA del huevo (evitar la yema en esta etapa).",
        "Priorizar pechuga de pollo sin piel (hervida, al horno, plancha o tipo Essen); luego probar tolerancia con carne vacuna magra.",
        "Usar aceite de maíz o girasol solo en mínima cantidad para condimentar en crudo (NUNCA exponerlo al fuego).",
        "Condimentar con hierbas suaves (salvia, laurel, orégano, perejil) y beber agua natural o jugos de compotas."
      ],
      evitar: [
        "Leche entera, yogur entero, crema de leche, manteca, margarina, quesos cremosos o de pasta dura y YEMA de huevo.",
        "Frituras, verduras y frutas crudas, legumbres, vísceras, fiambres, embutidos, picantes y caldos en cubo.",
        "Alcohol (estrictamente prohibido), bebidas gasificadas, chocolates, cereales integrales y facturas/panificados grasos."
      ],
      desayunos: [
        { desc: "Taza de té liviano (saquito) con leche descremada + 2–3 tostadas de pan blanco desecado al horno con queso untable descremado y mermelada.", kcal: 245, prot: 9 },
        { desc: "Té liviano con leche descremada + galletitas marineras o de agua con queso untable descremado.", kcal: 240, prot: 9 },
        { desc: "Yogur descremado (probar tolerancia) + 2 tostadas de pan blanco desecado con mermelada.", kcal: 235, prot: 9 },
        { desc: "Té liviano con leche descremada + galletitas de agua con queso untable descremado y mermelada de frutas.", kcal: 245, prot: 9 },
        { desc: "Té liviano con leche descremada + 2 tostadas de pan blanco del día anterior con queso untable descremado.", kcal: 235, prot: 9 },
        { desc: "Yogur descremado + 3 galletitas marineras con queso untable descremado.", kcal: 240, prot: 10 },
        { desc: "Té liviano con leche descremada + 2 tostadas de pan blanco desecado con queso untable descremado y mermelada.", kcal: 245, prot: 9 }
      ],
      mediaManana: [
        { desc: "1 manzana al horno sin piel + 1 tostada con queso untable descremado.", kcal: 155, prot: 4 },
        { desc: "Compota de manzana sin piel + gelatina.", kcal: 110, prot: 2 },
        { desc: "Compota de pera + 1 tostada con queso untable descremado.", kcal: 155, prot: 4 },
        { desc: "Gelatina + 1 manzana al horno sin piel.", kcal: 115, prot: 2 },
        { desc: "Compota de manzana + 2 galletitas de agua con queso untable descremado.", kcal: 150, prot: 4 },
        { desc: "1 pera en compota + gelatina.", kcal: 105, prot: 2 },
        { desc: "1 manzana al horno sin piel + 1 tostada con queso untable descremado.", kcal: 155, prot: 4 }
      ],
      almuerzos: [
        { desc: "Pechuga de pollo sin piel hervida o al horno (120 g) + puré de zapallo y papa con queso untable descremado y 1 cdita aceite crudo. Postre: Compota de manzana.", kcal: 410, prot: 31 },
        { desc: "Pechuga de pollo a la plancha suave (120 g) + arroz blanco con zanahoria y zapallito cocidos al vapor. Postre: Manzana asada sin piel.", kcal: 420, prot: 31 },
        { desc: "Pechuga de pollo al horno (120 g) + revuelto de zapallito verde con SOLO claras de huevo (2 claras) y queso untable descremado + puré de calabaza. Postre: Gelatina.", kcal: 390, prot: 35 },
        { desc: "Fideos secos tirabuzón con calabaza y zanahoria cocidas + pollo desmenuzado sin piel (100 g) y queso untable descremado. Postre: Durazno al natural.", kcal: 430, prot: 29 },
        { desc: "Pechuga de pollo en olla tipo Essen (120 g) + puré mixto de anco y papa con aceite crudo mínimo. Postre: Compota de pera.", kcal: 410, prot: 31 },
        { desc: "Carne vacuna magra (probar tolerancia, 100 g) al horno suave + puré de calabaza y zanahoria. Postre: Manzana asada.", kcal: 405, prot: 28 },
        { desc: "Pechuga de pollo hervida (120 g) + arroz blanco con zapallito pelado al vapor y queso untable descremado. Postre: Gelatina.", kcal: 400, prot: 31 }
      ],
      meriendas: [
        { desc: "Té liviano con leche descremada + 2 tostadas de pan blanco desecado con queso untable descremado y mermelada.", kcal: 240, prot: 9 },
        { desc: "Té liviano con leche descremada + galletitas marineras con queso untable descremado.", kcal: 235, prot: 9 },
        { desc: "Yogur descremado + 2 tostadas de pan blanco desecado.", kcal: 225, prot: 9 },
        { desc: "Té liviano con leche descremada + galletitas de agua con mermelada.", kcal: 230, prot: 7 },
        { desc: "Té liviano con leche descremada + 2 tostadas con queso untable descremado.", kcal: 230, prot: 9 },
        { desc: "Yogur descremado + galletitas marineras.", kcal: 220, prot: 9 },
        { desc: "Té liviano con leche descremada + 2 tostadas de pan blanco desecado con queso untable descremado.", kcal: 235, prot: 9 }
      ],
      colaciones: [
        { desc: "Gelatina.", kcal: 40, prot: 2 },
        { desc: "Compota de manzana sin piel.", kcal: 85, prot: 0 },
        { desc: "Durazno al natural (2 mitades).", kcal: 85, prot: 1 },
        { desc: "Compota de pera.", kcal: 85, prot: 0 },
        { desc: "Gelatina.", kcal: 40, prot: 2 },
        { desc: "Manzana asada sin piel.", kcal: 90, prot: 0 },
        { desc: "Jugo de compota + gelatina.", kcal: 65, prot: 2 }
      ],
      cenas: [
        { desc: "Porción chica de pechuga de pollo (90 g) + arroz blanco con calabaza cocida, queso untable descremado y 1 cdita aceite crudo. Postre: Compota de manzana.", kcal: 385, prot: 26 },
        { desc: "Pechuga de pollo (90 g) + fideos secos tirabuzón con zanahoria y zapallito cocidos. Postre: Gelatina.", kcal: 390, prot: 26 },
        { desc: "Polenta blanda preparada con agua/caldo casero y queso untable descremado + pechuga desmenuzada (90 g) y puré de zapallo. Postre: Durazno al natural.", kcal: 395, prot: 26 },
        { desc: "Revuelto de zapallito y zanahoria cocida con 3 claras de huevo + arroz blanco con aceite crudo mínimo. Postre: Manzana asada.", kcal: 360, prot: 21 },
        { desc: "Pechuga de pollo (90 g) + puré mixto de papa y anco con queso untable descremado. Postre: Compota de pera.", kcal: 380, prot: 26 },
        { desc: "Fideos tirabuzón con zapallito pelado y calabaza cocidos + pechuga de pollo (90 g). Postre: Gelatina.", kcal: 385, prot: 26 },
        { desc: "Pechuga de pollo (90 g) + polenta blanda con queso untable descremado y zanahoria al vapor. Postre: Compota de manzana.", kcal: 390, prot: 26 }
      ]
    },

    post_apendicectomia: {
      id: "post_apendicectomia",
      nombre: "Post Apendicectomía (Alta)",
      subtitulo: "SELECCIÓN ALIMENTARIA DE ALTA · POST APENDICECTOMÍA",
      fuente: "Base Drive: Post Apendicectomia.doc",
      kcalKg: [24, 28],
      protKg: [1.1, 1.3],
      fraccionamiento: "5 a 6 comidas livianas · Progresión digestiva",
      criterio: "Plan de alta post apendicectomía con progresión suave de lácteos descremados, uso momentáneo de solo claras de huevo, pollo sin piel y pescado (luego carne vacuna magra), vegetales cocidos pelados sin semillas, frutas en compota/puré y sin salsas rojas.",
      evidencia: "Recuperación Postquirúrgica Digestiva (ERAS / Dietoterapia): reintroducción progresiva de alimentos blandos, bajos en grasa y fibra insoluble, priorizando hidratación, proteínas magras para cicatrización y evitando salsas ácidas/grasas o alimentos flatulentos.",
      recomendaciones: [
        "Comenzar probando tolerancia con ½ taza de leche descremada (o reemplazar por yogur descremado) y quesos descremados (untable o port salut light).",
        "Utilizar momentáneamente SOLO la clara de huevo en preparaciones (soufflés, rellenos, omelettes).",
        "Priorizar pollo sin piel en pequeñas cantidades y pescado; luego incorporar carnes rojas magras sin grasa visible.",
        "Consumir vegetales cocidos seleccionados (anquito, calabaza, pulpa de zapallito sin piel ni semillas, zanahoria, poca papa/batata) y 3 frutas/día en compota o puré.",
        "Acompañar pastas/cereales con 1 cda sopera de queso untable descremado; evitar salsas rojas momentáneamente. Usar 2 cdas medianas de aceite en crudo/día."
      ],
      evitar: [
        "Salsas rojas / de tomate, frituras, salteados y comidas muy grasas.",
        "Vegetales crudos, cáscaras, semillas, legumbres y verduras flatulentas (repollo, coliflor, brócoli, cebolla cruda).",
        "Bebidas con gas, alcohol y panificados ricos en grasa."
      ],
      desayunos: [
        { desc: "Té o mate cocido con ½ taza de leche descremada (probar tolerancia) + pan blanco desecado con queso untable descremado y mermelada.", kcal: 245, prot: 9 },
        { desc: "Yogur descremado + 3 galletitas de agua con queso port salut light.", kcal: 235, prot: 10 },
        { desc: "Infusión con leche descremada + 4 grisines con queso untable descremado.", kcal: 240, prot: 9 },
        { desc: "Té con leche descremada + 2 tostadas con queso port salut light y mermelada de durazno.", kcal: 250, prot: 10 },
        { desc: "Yogur descremado + pan fresco o desecado con queso untable descremado.", kcal: 245, prot: 10 },
        { desc: "Mate cocido con leche descremada + galletitas de agua con queso untable descremado.", kcal: 235, prot: 9 },
        { desc: "Té con leche descremada + tostadas con queso port salut light y mermelada.", kcal: 250, prot: 10 }
      ],
      mediaManana: [
        { desc: "Compota de manzana pelada.", kcal: 90, prot: 0 },
        { desc: "Compota de pera pelada + gelatina.", kcal: 105, prot: 2 },
        { desc: "Puré de banana madura chica.", kcal: 95, prot: 1 },
        { desc: "Durazno pelado en compota o licuado.", kcal: 90, prot: 1 },
        { desc: "Yogur descremado chico.", kcal: 95, prot: 5 },
        { desc: "Compota de damasco o manzana.", kcal: 90, prot: 1 },
        { desc: "Gelatina + pera en compota.", kcal: 100, prot: 2 }
      ],
      almuerzos: [
        { desc: "Pollo sin piel al horno suave (porción chica, 100 g) + puré de anquito y zanahoria con aceite crudo. Postre: Compota de manzana.", kcal: 400, prot: 27 },
        { desc: "Filete de merluza al vapor/horno (120 g) + arroz blanco con 1 cda queso untable descremado y aceite crudo. Postre: Compota de pera.", kcal: 420, prot: 27 },
        { desc: "Tallarines o ravioles de ricota/pollo (SIN salsa roja) con 1 cda queso untable descremado + zapallito pelado sin semillas cocido. Postre: Gelatina.", kcal: 440, prot: 22 },
        { desc: "Pollo desmenuzado tierno (100 g) + polenta blanda con queso port salut light y puré de calabaza. Postre: Durazno en compota.", kcal: 425, prot: 28 },
        { desc: "Soufflé de zapallito pelado y zanahoria con claras de huevo (2 claras) y queso descremado + arroz blanco. Postre: Puré de manzana.", kcal: 390, prot: 20 },
        { desc: "Carne vacuna magra (si tolera bien, 100 g) al horno suave + puré de calabaza y poca papa con aceite crudo. Postre: Compota de pera.", kcal: 415, prot: 27 },
        { desc: "Pescado al horno suave (120 g) + avena o arroz blanco con queso untable descremado y zanahoria cocida. Postre: Banana pisada.", kcal: 420, prot: 27 }
      ],
      meriendas: [
        { desc: "Té con leche descremada + galletitas de agua con queso untable descremado.", kcal: 225, prot: 8 },
        { desc: "Yogur descremado + 2 tostadas con mermelada.", kcal: 225, prot: 8 },
        { desc: "Mate cocido con leche descremada + 4 grisines con queso port salut light.", kcal: 240, prot: 10 },
        { desc: "Flan light casero + 1 tostada.", kcal: 195, prot: 7 },
        { desc: "Té con leche descremada + pan desecado con queso untable descremado.", kcal: 230, prot: 9 },
        { desc: "Yogur descremado + galletitas de agua.", kcal: 215, prot: 8 },
        { desc: "Infusión con leche descremada + tostadas con queso port salut light.", kcal: 240, prot: 10 }
      ],
      colaciones: [
        { desc: "Gelatina a gusto.", kcal: 35, prot: 2 },
        { desc: "Compota de pera.", kcal: 85, prot: 0 },
        { desc: "Compota de manzana.", kcal: 85, prot: 0 },
        { desc: "Flan light.", kcal: 100, prot: 4 },
        { desc: "Durazno en compota.", kcal: 85, prot: 1 },
        { desc: "Gelatina.", kcal: 35, prot: 2 },
        { desc: "Puré de manzana o pera.", kcal: 85, prot: 0 }
      ],
      cenas: [
        { desc: "Omelette de 2–3 claras de huevo con queso port salut light + puré de calabaza y zapallito pelado. Postre: Compota de manzana.", kcal: 345, prot: 22 },
        { desc: "Pollo sin piel al vapor (100 g) + arroz blanco con 1 cda queso untable descremado y aceite crudo. Postre: Gelatina.", kcal: 390, prot: 27 },
        { desc: "Canelones suaves de pollo/calabaza con salsa blanca light (sin salsa roja) + puré de zanahoria. Postre: Compota de pera.", kcal: 410, prot: 24 },
        { desc: "Merluza al horno suave (120 g) + puré de anquito y poca batata con aceite crudo. Postre: Durazno en compota.", kcal: 385, prot: 27 },
        { desc: "Polenta blanda con queso untable descremado + soufflé de zanahoria con claras de huevo. Postre: Flan light.", kcal: 380, prot: 19 },
        { desc: "Pollo tierno desmenuzado (100 g) + zapallito pelado sin semillas y calabaza al horno con aceite crudo. Postre: Compota de manzana.", kcal: 365, prot: 27 },
        { desc: "Pescado al vapor (120 g) + fideos finos con queso untable descremado (sin salsa roja). Postre: Gelatina.", kcal: 405, prot: 27 }
      ]
    },

    rica_en_fibras: {
      id: "rica_en_fibras",
      nombre: "Rica en Fibras (Constipación / Hemorroidectomía)",
      subtitulo: "SELECCIÓN ALIMENTARIA DE ALTA · RICA EN FIBRAS",
      fuente: "Base Drive: Rica en Fibras (hemorroidectomía, fisura, constipación)",
      kcalKg: [24, 28],
      protKg: [1.0, 1.3],
      fraccionamiento: "6 comidas diarias + ~3 litros de líquido",
      criterio: "Alimentación rica en fibra soluble e insoluble (vegetales crudos y cocidos con cáscara, frutas enteras con cáscara, cereales integrales, salvado, avena y semillas remojadas) acompañada de alta hidratación (~3 L/día) para estimular el tránsito intestinal y lograr deposiciones blandas.",
      evidencia: "Dietoterapia en Constipación / Post-Hemorroidectomía / Fisura Anal: aporte de 25–35 g/día de fibra alimentaria con ingesta hídrica abundante (2,5–3 L/día) y fraccionamiento en 6 tomas para activar el reflejo gastrocólico y evitar esfuerzo evacuatorio.",
      recomendaciones: [
        "Realizar 6 comidas bien fraccionadas durante el día para estimular el tránsito intestinal.",
        "Consumir abundante líquido (aproximadamente 3 litros diarios: agua, jugos de fruta sin colar, caldos caseros) para mantener la hidratación del bolo fecal.",
        "Consumir frutas (3/día: ciruelas, kiwi, mandarina, naranja, pomelo, manzana con cáscara, uvas, frutillas, higos) y verduras con cáscara y crudas siempre que sea posible.",
        "Elegir panes, galletitas y cereales integrales/de salvado; incorporar avena y semillas (chía, sésamo, salvado) previamente remojadas, y frutas desecadas hidratadas.",
        "Tomar jugos de frutas sin colar y fríos en ayunas como estímulo natural del intestino. Usar 1 cda sopera de aceite crudo en almuerzo y otra en cena."
      ],
      evitar: [
        "Quesos duros o secos y exceso de alimentos astringentes (banana verde, manzana sin cáscara, arroz blanco refinado).",
        "Panificados y cereales refinados, frituras y legumbres por el momento (según tolerancia a gases).",
        "Alcohol, gaseosas, jugos artificiales y café solo."
      ],
      desayunos: [
        { desc: "Jugo de naranja exprimido sin colar frío + 1 taza de leche entera con mate cocido + 2 rodajas de pan integral/salvado con semillas remojadas y queso untable.", kcal: 360, prot: 13 },
        { desc: "Yogur entero (200 g) con 3 cdas de avena, ciruelas hidratadas y 1 cda de semillas de chía remojadas + 1 tostada de salvado.", kcal: 380, prot: 13 },
        { desc: "Mate cocido con leche entera + galletitas de salvado con queso untable y mermelada + 1 kiwi con pulpa.", kcal: 345, prot: 11 },
        { desc: "Licuado sin colar de naranja y frutillas + pan integral con queso semiblando y semillas de sésamo remojadas.", kcal: 350, prot: 12 },
        { desc: "Leche entera con mate cocido + 2 tostadas de pan de salvado con queso untable + 2 ciruelas frescas.", kcal: 355, prot: 12 },
        { desc: "Yogur entero con avena, manzana con cáscara picada y semillas remojadas.", kcal: 340, prot: 11 },
        { desc: "Mate cocido con leche entera + pan integral con queso untable y mermelada + 1 mandarina entera.", kcal: 350, prot: 11 }
      ],
      mediaManana: [
        { desc: "1 kiwi o 2 ciruelas frescas + vaso grande de agua.", kcal: 95, prot: 1 },
        { desc: "Yogur entero con 2 cdas de avena y fruta con cáscara.", kcal: 210, prot: 8 },
        { desc: "1 naranja o pomelo entero (con hollejos).", kcal: 85, prot: 1 },
        { desc: "Ciruelas pasas hidratadas (4 u) con su agua de remojo.", kcal: 110, prot: 1 },
        { desc: "1 manzana entera CON cáscara.", kcal: 90, prot: 0 },
        { desc: "Frutillas o uvas con piel (1 compotera).", kcal: 95, prot: 1 },
        { desc: "Yogur bebible entero con 1 cda de chía remojada.", kcal: 195, prot: 8 }
      ],
      almuerzos: [
        { desc: "Pollo sin piel al horno (130 g) + ensalada cruda de lechuga, tomate con cáscara y zanahoria rallada + ½ plato de arroz integral con 1 cda sopera de aceite crudo. Postre: 2 ciruelas.", kcal: 540, prot: 36 },
        { desc: "Merluza al horno (140 g) + acelga y zapallito verde con cáscara al vapor + ensalada de remolacha rallada con aceite crudo. Postre: 1 naranja.", kcal: 480, prot: 34 },
        { desc: "Tarta integral de espinaca, ricota/queso untable y huevo + ensalada cruda de hojas verdes y tomate con aceite crudo. Postre: 1 kiwi.", kcal: 510, prot: 25 },
        { desc: "Carne vacuna magra a la parrilla/horno (120 g) + ½ plato de fideos integrales con salsa natural de tomate y verduras + aceite crudo. Postre: Frutillas.", kcal: 550, prot: 35 },
        { desc: "Pollo estofado suave con calabaza, zanahoria y zucchini con cáscara + ensalada de lechuga y tomate con aceite crudo. Postre: Mandarina.", kcal: 500, prot: 34 },
        { desc: "Atún al natural (1 lata) en ensalada completa de arroz integral, tomate, zanahoria, lechuga y semillas remojadas con aceite crudo. Postre: Manzana con cáscara.", kcal: 520, prot: 32 },
        { desc: "Empanadas integrales de pollo y verduras (2 u) + ensalada abundante cruda de espinaca, remolacha y tomate con aceite crudo. Postre: Uvas.", kcal: 530, prot: 28 }
      ],
      meriendas: [
        { desc: "Mate cocido con leche entera + 2 tostadas de pan integral/salvado con queso untable.", kcal: 280, prot: 11 },
        { desc: "Yogur entero con avena y frutillas.", kcal: 260, prot: 9 },
        { desc: "Licuado de frutas sin colar + galletitas de salvado con queso untable.", kcal: 290, prot: 8 },
        { desc: "Mate cocido con leche entera + pan de salvado con mermelada y semillas remojadas.", kcal: 275, prot: 10 },
        { desc: "Yogur firme entero + 1 manzana con cáscara + 2 galletitas de salvado.", kcal: 285, prot: 9 },
        { desc: "Infusión con leche entera + pan integral con queso semiblando.", kcal: 280, prot: 12 },
        { desc: "Mate cocido con leche + tostadas integrales con queso untable y ciruelas hidratadas.", kcal: 290, prot: 11 }
      ],
      colaciones: [
        { desc: "1 mandarina o naranja entera.", kcal: 80, prot: 1 },
        { desc: "Compota de ciruelas desecadas hidratadas con su jugo.", kcal: 115, prot: 1 },
        { desc: "1 kiwi.", kcal: 65, prot: 1 },
        { desc: "Manzana con cáscara.", kcal: 90, prot: 0 },
        { desc: "Yogur chico con 1 cda de salvado remojado.", kcal: 135, prot: 6 },
        { desc: "Uvas o frutillas.", kcal: 90, prot: 1 },
        { desc: "2 higos o ciruelas frescas.", kcal: 95, prot: 1 }
      ],
      cenas: [
        { desc: "Omelette de 1 huevo y 2 claras con espinaca y queso untable + berenjena y calabaza asadas con cáscara y 1 cda aceite crudo. Postre: 1 kiwi.", kcal: 440, prot: 24 },
        { desc: "Pollo al vapor/horno (120 g) + ensalada cruda de lechuga, tomate y zanahoria + polenta (½ plato) con aceite crudo. Postre: 2 ciruelas.", kcal: 490, prot: 34 },
        { desc: "Terrina de acelga, zapallito y remolacha con huevo y queso semiblando + ensalada verde con aceite crudo. Postre: Mandarina.", kcal: 430, prot: 21 },
        { desc: "Merluza al horno (130 g) + verduras asadas con cáscara (zucchini, berenjena, zanahoria, calabaza) con aceite crudo. Postre: Manzana con cáscara.", kcal: 450, prot: 32 },
        { desc: "Carne magra al horno (110 g) + ensalada completa cruda y cocida con semillas remojadas y aceite crudo. Postre: Frutillas.", kcal: 470, prot: 32 },
        { desc: "Soufflé de espinaca y zanahoria con huevo y queso untable + 1 porción chica de pollo. Postre: Naranja.", kcal: 455, prot: 31 },
        { desc: "Tallarines integrales (½ plato) con vegetales salteados al vapor (zapallito, tomate, berenjena) y queso untable + aceite crudo. Postre: Ciruelas hidratadas.", kcal: 465, prot: 18 }
      ]
    },

    gastrostomia_licuado: {
      id: "gastrostomia_licuado",
      nombre: "Gastrostomía · Licuado Artesanal (2000 kcal)",
      subtitulo: "LICUADO PARA ALIMENTACIÓN POR GASTROSTOMÍA · 6 TOMAS",
      fuente: "Base Drive: gastrostomia 2000.docx",
      kcalKg: [28, 32],
      protKg: [1.2, 1.5],
      fraccionamiento: "6 tomas de ~250 cc por jeringa de 60 cc (8, 10, 13, 16, 18 y 22 hs)",
      criterio: "Plan de alimentación artesanal licuada para pasaje por gastrostomía (GTT), organizada en 2 preparaciones diarias (Licuado de Frutas con leche y suplemento en polvo dividido en 4 tomas + Licuado de Carne y verduras dividido en 2 tomas), garantizando textura fluida homogénea e higiene estricta.",
      evidencia: "Soporte Nutricional Domiciliario por Gastrostomía: administración en bolos lentos con jeringa de 60 cc, posición semisentada a 45° durante y 40 min posteriores, lavado de sonda con 20 cc de agua hervida tibia antes y después de cada toma, y descarte diario para seguridad microbiológica.",
      recomendaciones: [
        "Realizar las 2 preparaciones una vez al día: entibiar la leche/caldo, licuar hasta textura completamente líquida y colar si hace falta.",
        "Pasar lentamente con jeringa de 60 cc. Levantar SIEMPRE la cabecera de la cama a 45° durante la administración y hasta 40 minutos después.",
        "Antes y después de cada toma, pasar 20 cc de agua hervida tibia para mantener la sonda permeable.",
        "Lavar la jeringa luego de cada uso, hervirla 3 a 5 minutos y guardarla tapada en heladera. Conservar el licuado en heladera tapado y entibiar solo la porción a pasar a baño maría.",
        "NO usar preparaciones del día anterior. Pasar diariamente jugo de 1 naranja exprimida colada y agua a demanda (lejos de las comidas); si se constipa, pasar licuado colado de ciruelas desecadas bien hervidas."
      ],
      evitar: [
        "Administrar con el paciente acostado (siempre cabecera a 45°).",
        "Pasar preparaciones con grumos, fibras sin colar, muy frías o muy calientes.",
        "Reutilizar licuados preparados el día anterior o mezclar medicación sin indicación médica."
      ],
      desayunos: Array(7).fill({ desc: "08:00 hs · Toma 1 (250 cc) del Licuado de Frutas [Base diaria para 4 tomas: leche entera/yogur bebible 600 cc + agua hervida tibia 100 cc + banana 300 g + manzana cocida/pera/durazno 300 g + 2 cdas aceite + 3 medidas Ensure/suplemento en polvo]. Lavar sonda con 20 cc agua antes y después.", kcal: 300, prot: 11 }),
      mediaManana: Array(7).fill({ desc: "10:00 hs · Toma 2 (250 cc) del Licuado de Frutas entibiado a baño maría + 20 cc agua hervida tibia antes y después. (Lejos de comidas: jugo colado de 1 naranja exprimida).", kcal: 300, prot: 11 }),
      almuerzos: Array(7).fill({ desc: "13:00 hs · Toma 1 (250 cc) del Licuado de Carne y Verduras [Base diaria para 2 tomas: caldo de verduras 600 cc + carne cocida bien molida (pollo/vaca/pescado) 300 g + verduras cocidas (calabacín, zanahoria, zapallito, espinaca/remolacha) 500 g + 2 tazas arroz/puré/cabello de ángel + 2 cdas queso rallado + 3 cdas aceite]. Lavar con 20 cc agua.", kcal: 420, prot: 34 }),
      meriendas: Array(7).fill({ desc: "16:00 hs · Toma 3 (250 cc) del Licuado de Frutas entibiado a baño maría + 20 cc agua hervida tibia antes y después.", kcal: 300, prot: 11 }),
      colaciones: Array(7).fill({ desc: "18:00 hs · Toma 4 (250 cc) del Licuado de Frutas entibiado a baño maría + hidratación con agua hervida tibia a demanda.", kcal: 300, prot: 11 }),
      cenas: Array(7).fill({ desc: "22:00 hs · Toma 2 (250 cc) del Licuado de Carne y Verduras entibiado a baño maría + 20 cc agua hervida tibia antes y después. Descartar sobrantes al final del día.", kcal: 420, prot: 34 })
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
