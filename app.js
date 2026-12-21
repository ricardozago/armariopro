(() => {
  "use strict";

  const STORAGE_KEY = "armariopro_project_v1";
  const LANG_STORAGE_KEY = "armariopro_lang_v1";

  const I18N = {
    pt: {
      docTitle: "ArmárioPro — Projetista de Cozinha Planejada",
      subtitle: "Projetista de Cozinha Planejada",
      presetLabel: "Modelo:",
      presetLClassic: "Cozinha em L Clássica (300×220 cm)",
      presetLinearCompact: "Linear Compacta (240 cm)",
      presetLinearFull: "Linear Completa (340 cm)",
      presetEmptyL: "Em L Vazia",
      presetEmptyLinear: "Linear Vazia",
      layoutLinear: "Linear (Normal)",
      layoutL: "Em L (Canto)",
      view3d: "3D Interativo",
      viewPlan: "Planta Baixa",
      viewFront: "Elevação Frontal",
      btnExport: "Exportar",
      btnExportTitle: "Baixar projeto em JSON",
      btnImport: "Importar",
      btnImportTitle: "Carregar projeto JSON",
      btnPrint: "Imprimir / PDF",
      btnPrintTitle: "Imprimir ficha técnica",
      tabCatalog: "Componentes",
      tabDimensions: "Medidas & Cores",
      addTo: "Adicionar na:",
      wallAMain: "Parede A (Principal)",
      wallBReturn: "Parede B (Retorno)",
      wallBLReturn: "Parede B (Retorno em L)",
      wallA: "Parede A",
      wallB: "Parede B",
      catBase: "Balcões Inferiores",
      catUpper: "Armários Aéreos",
      catTall: "Colunas & Eletros",
      catOpenings: "Aberturas (Sem Armário)",
      mod_base_doors: "Balcão Portas",
      mod_base_drawers: "Gaveteiro (4G)",
      mod_base_sink: "Balcão Pia / Cuba",
      mod_base_cooktop: "Balcão Cooktop",
      mod_base_corner: "Canto em L",
      mod_base_spice: "Porta-Temperos",
      mod_base_towel: "Porta-Pano de Prato",
      mod_base_cooktop_combo: "Cooktop 2 Gavetas (Fruteira)",
      mod_upper_doors: "Aéreo Portas",
      mod_upper_flip: "Aéreo Basculante",
      mod_upper_hood: "Depurador / Coifa",
      mod_upper_fridge: "Aéreo Geladeira",
      mod_upper_shelves: "Prateleiras (3 Níveis)",
      mod_upper_microwave: "Aéreo Micro-ondas",
      mod_tall_oven: "Torre Quente",
      mod_tall_pantry: "Paneleiro Alto",
      mod_appliance_fridge: "Espaço Geladeira",
      mod_tall_broom: "Vassoureiro Deslizante",
      mod_wall_window: "Janela",
      helperTip: "<strong>Dica:</strong> Clique em qualquer módulo no desenho para editar suas medidas, ou use o botão \"Alinhar em sequência\" no inspetor.",
      secWallDims: "Dimensões das Paredes (cm)",
      ceilingHeight: "Altura do Teto / Pé-direito (cm)",
      secCabinetStd: "Padrões de Marcenaria (cm)",
      baseHeight: "Altura Bancada (c/ tampo)",
      baseDepth: "Profundidade Balcão",
      toeKick: "Rodapé / Sóculo",
      backsplashGap: "Vão Bancada → Aéreo",
      upperDepth: "Profundidade Aéreo",
      secFinishes: "Acabamentos",
      finishCabinet: "Cor do MDF (Portas)",
      finishCounter: "Bancada / Tampo",
      finishHandle: "Puxadores",
      fin_cab_branco: "Branco TX",
      fin_cab_freijo: "Freijó Natural",
      fin_cab_grafite: "Grafite Fosco",
      fin_cab_salvia: "Verde Sálvia",
      fin_cab_petroleo: "Azul Petróleo",
      fin_cnt_sao_gabriel: "Granito São Gabriel",
      fin_cnt_quartzo_branco: "Quartzo Branco",
      fin_cnt_cinza_urbano: "Cinza Urbano",
      fin_cnt_calacata: "Mármore Calacata",
      fin_hdl_perfil_alu: "Perfil Alumínio",
      fin_hdl_preto: "Alça Preto Fosco",
      fin_hdl_dourado: "Alça Dourado",
      fin_hdl_cava: "Cava / Sem Puxador",
      dimsToggle: "Cotas (cm)",
      openDoorsToggle: "Abrir Portas",
      zoomOutTitle: "Diminuir zoom",
      zoomInTitle: "Aumentar zoom",
      btnCenter: "Centralizar",
      selectedModule: "Módulo Selecionado",
      btnAutoPack: "Alinhar fila",
      btnAutoPackTitle: "Organizar módulos lado a lado sem sobreposição",
      inspectorEmpty: "Clique em um armário no projeto ou adicione um novo componente à esquerda para editar suas medidas.",
      modName: "Nome / Descrição",
      modWall: "Parede",
      modX: "Posição X (cm)",
      modWidth: "Largura",
      modHeight: "Altura",
      modDepth: "Profund.",
      modDivisions: "Portas / Gavetas",
      modElevation: "Elevação Y (cm)",
      modCornerReturn: "Largura em L — Parede B (cm)",
      modFlipLabel: "Inverter lado interno (Esq. ↔ Dir.)",
      btnSnapLeft: "Encostar à Esq.",
      btnDuplicate: "Duplicar",
      btnDelete: "Excluir",
      bomTitle: "Lista de Componentes",
      colModule: "Módulo",
      colWall: "Par.",
      colPos: "Pos. X / Y",
      colDims: "L×A×P (cm)",
      navCanvas: "Desenho",
      navCatalog: "Componentes",
      navInspector: "Inspetor",
      hint3d: "Arraste para girar o 3D • Pinça/roda para zoom • Toque em um módulo para editar",
      hintPlan: "Planta Baixa (2D) • Arraste para mover • Toque em um módulo para editar",
      hintFront: "Elevação Frontal • Arraste para mover • Toque em um módulo para editar",
      itemSingle: "item",
      itemPlural: "itens",
      free: "sobra",
      over: "excede",
      warnOverflow: "Parede {wall}: itens ocupam {used} cm, excedendo os {limit} cm disponíveis.",
      warnWindow: "Janela na Parede {wall}: \"{name}\" não pode ficar na área da janela.",
      warnOverlap: "Sobreposição na Parede {wall}: \"{a}\" e \"{b}\".",
      estMdf: "Área estimada de MDF:",
      finishLabel: "Acabamento:",
      specTitle: "Ficha Técnica — Projeto de Cozinha ({format})",
      specLine2: "{walls} | Pé-direito: {ceil} cm | Bancada: {baseH} cm | Rodapé: {toe} cm | Vão aéreo: {gap} cm",
      specLine3: "MDF: {cab} | Bancada: {cnt} | Puxadores: {hdl} | MDF estimado: ~{mdf} m²",
      ceilingLabel: "Pé-direito",
      invalidJson: "Arquivo JSON inválido.",
      invalidProject: "Estrutura de projeto JSON inválida.",
      exportPrefix: "projeto-cozinha",
      printOv1: "Vista 3D — Perspectiva Principal",
      printOv2: "Vista 3D — Ângulo Direito",
      printOv3: "Vista 3D — Isométrica Superior",
      printOv4: "Corte Superior — Planta Baixa (2D)",
      printOvFrontA: "Corte Frontal — Parede A (2D)",
      printOvFrontB: "Corte Frontal — Parede B (2D)",
      printMod1: "Vista 3D Isolada — Frente / Esquerda",
      printMod2: "Vista 3D Isolada — Frente / Direita",
      printMod3: "Vista 3D Isolada — Superior / Detalhe",
      printMod4: "Posição no Projeto (Destaque em Azul)",
      itemOf: "Item {idx} de {total}",
      dimLabel: "Dimensões (L×A×P)",
      wallPosLabel: "Posição na Parede",
      elevLabel: "Elevação Y",
      divPanels: "Folhas",
      divDrawers: "Gavetas",
      divDoors: "Portas / Div.",
      glassFrame: "Vidro / Esquadria"
    },
    en: {
      docTitle: "ArmárioPro — Kitchen Cabinet Planner",
      subtitle: "Kitchen Cabinet Planner",
      presetLabel: "Preset:",
      presetLClassic: "Classic L-Shaped (300×220 cm)",
      presetLinearCompact: "Compact Linear (240 cm)",
      presetLinearFull: "Full Linear (340 cm)",
      presetEmptyL: "Empty L-Shaped",
      presetEmptyLinear: "Empty Linear",
      layoutLinear: "Linear (Straight)",
      layoutL: "L-Shaped (Corner)",
      view3d: "Interactive 3D",
      viewPlan: "Floor Plan",
      viewFront: "Front Elevation",
      btnExport: "Export",
      btnExportTitle: "Download project JSON",
      btnImport: "Import",
      btnImportTitle: "Load project JSON",
      btnPrint: "Print / PDF",
      btnPrintTitle: "Print technical sheet",
      tabCatalog: "Components",
      tabDimensions: "Sizes & Colors",
      addTo: "Add to:",
      wallAMain: "Wall A (Main)",
      wallBReturn: "Wall B (Return)",
      wallBLReturn: "Wall B (L-Return)",
      wallA: "Wall A",
      wallB: "Wall B",
      catBase: "Base Cabinets",
      catUpper: "Wall Cabinets",
      catTall: "Tall & Appliances",
      catOpenings: "Openings (No Cabinets)",
      mod_base_doors: "Base Doors",
      mod_base_drawers: "Drawer Bank (4D)",
      mod_base_sink: "Sink Base",
      mod_base_cooktop: "Cooktop Base",
      mod_base_corner: "L-Corner Base",
      mod_base_spice: "Pull-Out Spice Rack",
      mod_base_towel: "Dish Towel Rack",
      mod_base_cooktop_combo: "Cooktop 2 Drawers (Fruit)",
      mod_upper_doors: "Wall Doors",
      mod_upper_flip: "Lift-Up Wall",
      mod_upper_hood: "Range Hood",
      mod_upper_fridge: "Over-Fridge",
      mod_upper_shelves: "Open Shelves (3-Tier)",
      mod_upper_microwave: "Built-In Microwave",
      mod_tall_oven: "Oven Tower",
      mod_tall_pantry: "Tall Pantry",
      mod_appliance_fridge: "Fridge Space",
      mod_tall_broom: "Pull-Out Broom Tower",
      mod_wall_window: "Window",
      helperTip: "<strong>Tip:</strong> Tap or click any module in the drawing to edit its dimensions, or use \"Auto-pack\" in the inspector.",
      secWallDims: "Wall Dimensions (cm)",
      ceilingHeight: "Ceiling Height (cm)",
      secCabinetStd: "Cabinetry Standards (cm)",
      baseHeight: "Counter Height (w/ top)",
      baseDepth: "Base Depth",
      toeKick: "Toe Kick",
      backsplashGap: "Backsplash Gap",
      upperDepth: "Wall Cabinet Depth",
      secFinishes: "Finishes",
      finishCabinet: "Door Finish (MDF)",
      finishCounter: "Countertop",
      finishHandle: "Handles",
      fin_cab_branco: "Matte White",
      fin_cab_freijo: "Natural Freijó Oak",
      fin_cab_grafite: "Matte Graphite",
      fin_cab_salvia: "Sage Green",
      fin_cab_petroleo: "Petrol Blue",
      fin_cnt_sao_gabriel: "Black Granite",
      fin_cnt_quartzo_branco: "White Quartz",
      fin_cnt_cinza_urbano: "Urban Gray",
      fin_cnt_calacata: "Calacatta Marble",
      fin_hdl_perfil_alu: "Aluminum Profile",
      fin_hdl_preto: "Matte Black Pull",
      fin_hdl_dourado: "Brushed Gold Pull",
      fin_hdl_cava: "Handleless / J-Pull",
      dimsToggle: "Dims (cm)",
      openDoorsToggle: "Open Doors",
      zoomOutTitle: "Zoom out",
      zoomInTitle: "Zoom in",
      btnCenter: "Center",
      selectedModule: "Selected Module",
      btnAutoPack: "Auto-pack",
      btnAutoPackTitle: "Align modules side by side without overlap",
      inspectorEmpty: "Click a cabinet in the drawing or add a new component on the left to edit its dimensions.",
      modName: "Name / Label",
      modWall: "Wall",
      modX: "Position X (cm)",
      modWidth: "Width",
      modHeight: "Height",
      modDepth: "Depth",
      modDivisions: "Doors / Drawers",
      modElevation: "Elevation Y (cm)",
      modCornerReturn: "L-Return — Wall B (cm)",
      modFlipLabel: "Flip inner side (Left ↔ Right)",
      btnSnapLeft: "Snap Left",
      btnDuplicate: "Duplicate",
      btnDelete: "Delete",
      bomTitle: "Bill of Materials",
      colModule: "Module",
      colWall: "Wall",
      colPos: "Pos. X / Y",
      colDims: "W×H×D (cm)",
      navCanvas: "Drawing",
      navCatalog: "Catalog",
      navInspector: "Inspector",
      hint3d: "Drag to orbit 3D • Pinch/scroll to zoom • Tap a module to edit",
      hintPlan: "Floor Plan (2D) • Drag to pan • Tap a module to edit",
      hintFront: "Front Elevation • Drag to pan • Tap a module to edit",
      itemSingle: "item",
      itemPlural: "items",
      free: "free",
      over: "over",
      warnOverflow: "Wall {wall}: items use {used} cm, exceeding {limit} cm available.",
      warnWindow: "Window on Wall {wall}: \"{name}\" cannot overlap the window area.",
      warnOverlap: "Overlap on Wall {wall}: \"{a}\" and \"{b}\".",
      estMdf: "Estimated MDF area:",
      finishLabel: "Finish:",
      specTitle: "Technical Sheet — Kitchen Project ({format})",
      specLine2: "{walls} | Ceiling: {ceil} cm | Counter: {baseH} cm | Toe kick: {toe} cm | Gap: {gap} cm",
      specLine3: "MDF: {cab} | Countertop: {cnt} | Handles: {hdl} | Est. MDF: ~{mdf} m²",
      ceilingLabel: "Ceiling",
      invalidJson: "Invalid JSON file.",
      invalidProject: "Invalid project JSON structure.",
      exportPrefix: "kitchen-project",
      printOv1: "3D View — Main Perspective",
      printOv2: "3D View — Right Angle",
      printOv3: "3D View — Top Isometric",
      printOv4: "Top Section — Floor Plan (2D)",
      printOvFrontA: "Front Elevation — Wall A (2D)",
      printOvFrontB: "Front Elevation — Wall B (2D)",
      printMod1: "Isolated 3D — Front / Left",
      printMod2: "Isolated 3D — Front / Right",
      printMod3: "Isolated 3D — Top / Detail",
      printMod4: "Project Position (Highlighted in Blue)",
      itemOf: "Item {idx} of {total}",
      dimLabel: "Dimensions (W×H×D)",
      wallPosLabel: "Wall Position",
      elevLabel: "Elevation Y",
      divPanels: "Panels",
      divDrawers: "Drawers",
      divDoors: "Doors / Div.",
      glassFrame: "Glass / Frame"
    }
  };

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.pt;
    let str = dict[key] !== undefined ? dict[key] : I18N.pt[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function displayModName(m) {
    const tpl = MODULE_TEMPLATES[m.type];
    if (!tpl) return m.name;
    if (m.name === tpl.name || m.name === tpl.nameEn) {
      return state.lang === "en" ? tpl.nameEn : tpl.name;
    }
    return m.name;
  }

  const CABINET_FINISHES = {
    branco: { key: "fin_cab_branco", front: "#f8fafc", body: "#e2e8f0", border: "#94a3b8" },
    freijo: { key: "fin_cab_freijo", front: "#c89b6e", body: "#b08256", border: "#785333" },
    grafite: { key: "fin_cab_grafite", front: "#475569", body: "#334155", border: "#1e293b" },
    salvia: { key: "fin_cab_salvia", front: "#8fa893", body: "#748f78", border: "#4a634e" },
    petroleo: { key: "fin_cab_petroleo", front: "#2d5a6b", body: "#1e4352", border: "#0f2933" }
  };

  const COUNTER_FINISHES = {
    sao_gabriel: { key: "fin_cnt_sao_gabriel", color: "#27272a", edge: "#18181b" },
    quartzo_branco: { key: "fin_cnt_quartzo_branco", color: "#f1f5f9", edge: "#cbd5e1" },
    cinza_urbano: { key: "fin_cnt_cinza_urbano", color: "#94a3b8", edge: "#64748b" },
    calacata: { key: "fin_cnt_calacata", color: "#e7e5e4", edge: "#a8a29e" }
  };

  const HANDLE_FINISHES = {
    perfil_alu: { key: "fin_hdl_perfil_alu", color: "#cbd5e1", style: "bar" },
    preto: { key: "fin_hdl_preto", color: "#1e293b", style: "bar" },
    dourado: { key: "fin_hdl_dourado", color: "#d97706", style: "bar" },
    cava: { key: "fin_hdl_cava", color: "#64748b", style: "cava" }
  };

  const MODULE_TEMPLATES = {
    base_doors: {
      name: "Balcão Portas",
      nameEn: "Base Doors",
      tier: "base",
      width: 80,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: true
    },
    base_drawers: {
      name: "Gaveteiro",
      nameEn: "Drawer Bank",
      tier: "base",
      width: 60,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 4,
      hasCounter: true
    },
    base_sink: {
      name: "Balcão Pia / Cuba",
      nameEn: "Sink Base",
      tier: "base",
      width: 120,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: true
    },
    base_cooktop: {
      name: "Balcão Cooktop",
      nameEn: "Cooktop Base",
      tier: "base",
      width: 80,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: true
    },
    base_corner: {
      name: "Canto em L",
      nameEn: "L-Corner Base",
      tier: "base",
      width: 90,
      cornerReturn: 90,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: true
    },
    base_spice: {
      name: "Porta-Temperos",
      nameEn: "Pull-Out Spice Rack",
      tier: "base",
      width: 20,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 1,
      hasCounter: true
    },
    base_towel: {
      name: "Porta-Pano de Prato",
      nameEn: "Dish Towel Rack",
      tier: "base",
      width: 15,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 1,
      hasCounter: true
    },
    base_cooktop_combo: {
      name: "Cooktop 2 Gavetas (Fruteira)",
      nameEn: "Cooktop 2 Drawers (Fruit)",
      tier: "base",
      width: 80,
      height: 86,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: true
    },
    upper_doors: {
      name: "Aéreo Portas",
      nameEn: "Wall Doors",
      tier: "upper",
      width: 80,
      height: 70,
      depth: 35,
      elevation: 150,
      divisions: 2,
      hasCounter: false
    },
    upper_flip: {
      name: "Aéreo Basculante",
      nameEn: "Lift-Up Wall",
      tier: "upper",
      width: 80,
      height: 45,
      depth: 35,
      elevation: 155,
      divisions: 1,
      hasCounter: false
    },
    upper_hood: {
      name: "Depurador / Coifa",
      nameEn: "Range Hood",
      tier: "upper",
      width: 80,
      height: 40,
      depth: 45,
      elevation: 160,
      divisions: 1,
      hasCounter: false
    },
    upper_fridge: {
      name: "Aéreo Geladeira",
      nameEn: "Over-Fridge",
      tier: "upper",
      width: 75,
      height: 35,
      depth: 55,
      elevation: 185,
      divisions: 2,
      hasCounter: false
    },
    upper_shelves: {
      name: "Prateleiras (3 Níveis)",
      nameEn: "Open Shelves (3-Tier)",
      tier: "upper",
      width: 80,
      height: 70,
      depth: 28,
      elevation: 150,
      divisions: 3,
      hasCounter: false
    },
    upper_microwave: {
      name: "Aéreo Micro-ondas",
      nameEn: "Built-In Microwave",
      tier: "upper",
      width: 65,
      height: 85,
      depth: 42,
      elevation: 140,
      divisions: 2,
      hasCounter: false
    },
    tall_oven: {
      name: "Torre Quente",
      nameEn: "Oven Tower",
      tier: "tall",
      width: 70,
      height: 220,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: false
    },
    tall_pantry: {
      name: "Paneleiro Alto",
      nameEn: "Tall Pantry",
      tier: "tall",
      width: 50,
      height: 220,
      depth: 60,
      elevation: 0,
      divisions: 2,
      hasCounter: false
    },
    tall_broom: {
      name: "Vassoureiro Deslizante",
      nameEn: "Pull-Out Broom Tower",
      tier: "tall",
      width: 25,
      height: 220,
      depth: 60,
      elevation: 0,
      divisions: 1,
      hasCounter: false
    },
    appliance_fridge: {
      name: "Geladeira",
      nameEn: "Fridge Space",
      tier: "tall",
      width: 75,
      height: 180,
      depth: 70,
      elevation: 0,
      divisions: 2,
      hasCounter: false
    },
    wall_window: {
      name: "Janela",
      nameEn: "Window",
      tier: "window",
      width: 120,
      height: 100,
      depth: 12,
      elevation: 110,
      divisions: 2,
      hasCounter: false
    }
  };

  function createPreset(key) {
    const baseSettings = {
      wallALength: 300,
      wallBLength: 220,
      ceilingHeight: 260,
      baseHeight: 90,
      baseDepth: 60,
      toeKick: 15,
      backsplashGap: 60,
      upperDepth: 35,
      finishCabinet: "freijo",
      finishCounter: "sao_gabriel",
      finishHandle: "preto"
    };

    if (key === "linear_compact") {
      return {
        layout: "linear",
        settings: { ...baseSettings, wallALength: 240, finishCabinet: "branco" },
        modules: [
          makeMod("appliance_fridge", "A", 0, { width: 70 }),
          makeMod("upper_fridge", "A", 0, { width: 70 }),
          makeMod("base_sink", "A", 70, { width: 100 }),
          makeMod("upper_doors", "A", 70, { width: 100 }),
          makeMod("base_cooktop", "A", 170, { width: 70 }),
          makeMod("upper_hood", "A", 170, { width: 70 })
        ]
      };
    }

    if (key === "linear_full") {
      return {
        layout: "linear",
        settings: { ...baseSettings, wallALength: 340, finishCabinet: "grafite", finishCounter: "quartzo_branco" },
        modules: [
          makeMod("appliance_fridge", "A", 0, { width: 75 }),
          makeMod("upper_fridge", "A", 0, { width: 75 }),
          makeMod("tall_oven", "A", 75, { width: 65 }),
          makeMod("base_drawers", "A", 140, { width: 60 }),
          makeMod("upper_flip", "A", 140, { width: 60 }),
          makeMod("base_sink", "A", 200, { width: 140 }),
          makeMod("upper_doors", "A", 200, { width: 140, divisions: 3 })
        ]
      };
    }

    if (key === "empty_l") {
      return { layout: "L", settings: { ...baseSettings }, modules: [] };
    }

    if (key === "empty_linear") {
      return { layout: "linear", settings: { ...baseSettings }, modules: [] };
    }

    // Default: l_classic
    return {
      layout: "L",
      settings: { ...baseSettings },
      modules: [
        makeMod("base_corner", "A", 0, { width: 90, cornerReturn: 60 }),
        makeMod("base_sink", "A", 90, { width: 120 }),
        makeMod("base_drawers", "A", 210, { width: 60 }),
        makeMod("upper_doors", "A", 0, { width: 90 }),
        makeMod("upper_doors", "A", 90, { width: 120, divisions: 3 }),
        makeMod("upper_flip", "A", 210, { width: 60 }),
        makeMod("base_cooktop", "B", 60, { width: 85 }),
        makeMod("upper_hood", "B", 60, { width: 85 }),
        makeMod("appliance_fridge", "B", 145, { width: 75 }),
        makeMod("upper_fridge", "B", 145, { width: 75 })
      ]
    };
  }

  let nextId = 1;
  function makeMod(type, wall, x, overrides = {}) {
    const tpl = MODULE_TEMPLATES[type];
    return {
      id: "m_" + nextId++,
      type,
      name: tpl.name,
      tier: tpl.tier,
      wall,
      x,
      width: tpl.width,
      height: tpl.height,
      depth: tpl.depth,
      elevation: tpl.elevation,
      divisions: tpl.divisions,
      hasCounter: tpl.hasCounter,
      ...(tpl.cornerReturn !== undefined ? { cornerReturn: tpl.cornerReturn } : {}),
      ...overrides
    };
  }

  // Application State
  let state = {
    lang: "pt",
    layout: "L",
    viewMode: "3d", // "3d" | "plan" | "front"
    frontWall: "A",
    targetWall: "A",
    showDimensions: true,
    openDoors: false,
    selectedId: null,
    settings: {},
    modules: []
  };

  // Camera State
  const camera = {
    yaw: 0.52,
    pitch: 0.36,
    zoom: 1.0,
    panX: 0,
    panY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
    moved: false
  };

  let hitRegions = []; // { id, poly: [{x,y}...] } or { id, rect: {x,y,w,h} }

  // DOM References
  const canvas = document.getElementById("mainCanvas");
  let ctx = canvas.getContext("2d");

  function init() {
    loadLanguage();
    loadInitialState();
    bindUIEvents();
    syncSettingsToInputs();
    applyTranslations();
    updateLayoutUI();
    renderAll();
  }

  function loadLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "pt" || saved === "en") {
        state.lang = saved;
      }
    } catch (_) {
      // ignore
    }
  }

  function setLanguage(lang) {
    state.lang = lang === "en" ? "en" : "pt";
    try {
      localStorage.setItem(LANG_STORAGE_KEY, state.lang);
    } catch (_) {
      // ignore
    }
    applyTranslations();
    updateLayoutUI();
    renderAll();
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang === "en" ? "en" : "pt-BR";
    document.title = t("docTitle");
    const btnPt = document.getElementById("btnLangPt");
    const btnEn = document.getElementById("btnLangEn");
    if (btnPt) btnPt.classList.toggle("active", state.lang === "pt");
    if (btnEn) btnEn.classList.toggle("active", state.lang === "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
  }

  function syncNextId() {
    const maxNum = state.modules.reduce((acc, m) => {
      const n = parseInt(String(m.id).replace("m_", ""), 10);
      return Number.isFinite(n) ? Math.max(acc, n) : acc;
    }, 0);
    nextId = maxNum + 1;
  }

  function getFinishes() {
    return {
      cab: CABINET_FINISHES[state.settings.finishCabinet] || CABINET_FINISHES.freijo,
      cnt: COUNTER_FINISHES[state.settings.finishCounter] || COUNTER_FINISHES.sao_gabriel,
      hdl: HANDLE_FINISHES[state.settings.finishHandle] || HANDLE_FINISHES.preto
    };
  }

  function loadInitialState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.settings && Array.isArray(parsed.modules)) {
          state.layout = parsed.layout || "L";
          state.settings = parsed.settings;
          state.modules = parsed.modules;
          syncNextId();
          return;
        }
      }
    } catch (_) {
      // ignore storage errors
    }
    applyPreset("l_classic");
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          layout: state.layout,
          settings: state.settings,
          modules: state.modules
        })
      );
    } catch (_) {
      // ignore
    }
  }

  function applyPreset(key) {
    const preset = createPreset(key);
    state.layout = preset.layout;
    state.settings = preset.settings;
    state.modules = preset.modules;
    state.selectedId = state.modules[0] ? state.modules[0].id : null;
    if (state.layout === "linear") {
      state.targetWall = "A";
      state.frontWall = "A";
    }
    saveState();
  }

  function bindUIEvents() {
    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
      });
    });

    // Language toggle
    document.getElementById("btnLangPt").addEventListener("click", () => setLanguage("pt"));
    document.getElementById("btnLangEn").addEventListener("click", () => setLanguage("en"));

    // Preset selector
    document.getElementById("presetSelect").addEventListener("change", (e) => {
      applyPreset(e.target.value);
      syncSettingsToInputs();
      updateLayoutUI();
      resetCamera();
      renderAll();
    });

    // Layout toggle
    document.getElementById("btnLayoutLinear").addEventListener("click", () => setLayout("linear"));
    document.getElementById("btnLayoutL").addEventListener("click", () => setLayout("L"));

    // View mode toggle
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        updateLayoutUI();
        renderCanvas();
      });
    });

    // Front wall selector
    document.querySelectorAll("[data-front-wall]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.frontWall = btn.dataset.frontWall;
        document.querySelectorAll("[data-front-wall]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCanvas();
      });
    });

    // Target wall selector
    document.getElementById("targetWallA").addEventListener("click", () => setTargetWall("A"));
    document.getElementById("targetWallB").addEventListener("click", () => setTargetWall("B"));

    // Catalog buttons
    document.querySelectorAll(".cat-item").forEach((btn) => {
      btn.addEventListener("click", () => addModuleFromCatalog(btn.dataset.type));
    });

    // Global settings inputs
    const settingIds = [
      "wallALength",
      "wallBLength",
      "ceilingHeight",
      "baseHeight",
      "baseDepth",
      "toeKick",
      "backsplashGap",
      "upperDepth",
      "finishCabinet",
      "finishCounter",
      "finishHandle"
    ];
    settingIds.forEach((id) => {
      document.getElementById(id).addEventListener("input", (e) => {
        const val = e.target.tagName === "SELECT" ? e.target.value : Number(e.target.value);
        if (e.target.tagName !== "SELECT" && (!Number.isFinite(val) || val <= 0)) return;
        state.settings[id] = val;
        if (id === "baseHeight" || id === "backsplashGap") {
          realignStandardHeights();
        }
        saveState();
        renderAll();
      });
    });

    // Dimensions toggle & camera controls
    document.getElementById("toggleDimensions").addEventListener("change", (e) => {
      state.showDimensions = e.target.checked;
      renderCanvas();
    });
    document.getElementById("toggleOpenDoors").addEventListener("change", (e) => {
      state.openDoors = e.target.checked;
      renderCanvas();
    });
    document.getElementById("btnZoomIn").addEventListener("click", () => {
      camera.zoom = Math.min(2.6, camera.zoom * 1.15);
      renderCanvas();
    });
    document.getElementById("btnZoomOut").addEventListener("click", () => {
      camera.zoom = Math.max(0.45, camera.zoom / 1.15);
      renderCanvas();
    });
    document.getElementById("btnResetCamera").addEventListener("click", () => {
      resetCamera();
      renderCanvas();
    });

    // Inspector inputs
    const inspMap = [
      ["modName", "name", "text"],
      ["modWall", "wall", "text"],
      ["modX", "x", "num"],
      ["modWidth", "width", "num"],
      ["modHeight", "height", "num"],
      ["modDepth", "depth", "num"],
      ["modDivisions", "divisions", "num"],
      ["modElevation", "elevation", "num"],
      ["modCornerReturn", "cornerReturn", "num"]
    ];
    inspMap.forEach(([elId, prop, kind]) => {
      document.getElementById(elId).addEventListener("input", (e) => {
        const mod = getSelectedModule();
        if (!mod) return;
        if (kind === "num") {
          if (e.target.value.trim() === "") return;
          const n = Number(e.target.value);
          if (!Number.isFinite(n)) return;
          mod[prop] = Math.max(0, n);
        } else {
          mod[prop] = e.target.value;
        }
        saveState();
        renderAll();
      });
    });

    document.getElementById("modFlip").addEventListener("change", (e) => {
      const mod = getSelectedModule();
      if (!mod) return;
      mod.flip = e.target.checked;
      saveState();
      renderAll();
    });

    document.getElementById("btnDeleteMod").addEventListener("click", () => {
      if (!state.selectedId) return;
      state.modules = state.modules.filter((m) => m.id !== state.selectedId);
      state.selectedId = null;
      saveState();
      renderAll();
    });

    document.getElementById("btnDuplicateMod").addEventListener("click", () => {
      const mod = getSelectedModule();
      if (!mod) return;
      const copy = {
        ...mod,
        id: "m_" + nextId++,
        x: findNextAvailableX(mod.wall, mod.tier, mod.width)
      };
      state.modules.push(copy);
      state.selectedId = copy.id;
      saveState();
      renderAll();
    });

    document.getElementById("btnSnapNext").addEventListener("click", () => {
      const mod = getSelectedModule();
      if (!mod) return;
      const sameTier = state.modules
        .filter((m) => m.id !== mod.id && m.wall === mod.wall && sharesVerticalSpace(m, mod))
        .sort((a, b) => a.x - b.x);
      let cursor = mod.wall === "B" && state.layout === "L" && mod.tier !== "window" ? state.settings.baseDepth : 0;
      for (const other of sameTier) {
        if (other.x + other.width <= mod.x + 5) {
          cursor = Math.max(cursor, other.x + other.width);
        }
      }
      mod.x = cursor;
      saveState();
      renderAll();
    });

    document.getElementById("btnAutoPack").addEventListener("click", autoPackAll);

    // Export / Import / Print
    document.getElementById("btnExportJson").addEventListener("click", exportJson);
    document.getElementById("inputImportJson").addEventListener("change", importJson);
    document.getElementById("btnPrint").addEventListener("click", () => {
      buildPrintDocument();
      window.print();
    });
    window.addEventListener("beforeprint", buildPrintDocument);
    window.addEventListener("afterprint", clearPrintDocument);

    // Canvas pointer (mouse + touch + pinch) interactions
    canvas.addEventListener("pointerdown", onCanvasPointerDown);
    window.addEventListener("pointermove", onCanvasPointerMove);
    window.addEventListener("pointerup", onCanvasPointerUp);
    window.addEventListener("pointercancel", onCanvasPointerCancel);
    canvas.addEventListener("wheel", onCanvasWheel, { passive: false });
    window.addEventListener("resize", renderCanvas);
    window.addEventListener("orientationchange", () => setTimeout(renderCanvas, 120));

    // Mobile bottom navigation
    document.querySelectorAll(".mobile-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pane = btn.dataset.mobilePane;
        document.querySelectorAll(".mobile-nav-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const map = {
          viewport: document.querySelector(".viewport-area"),
          left: document.querySelector(".sidebar-left"),
          right: document.querySelector(".sidebar-right")
        };
        Object.values(map).forEach((el) => el && el.classList.remove("mobile-active"));
        if (map[pane]) map[pane].classList.add("mobile-active");
        if (pane === "viewport") {
          requestAnimationFrame(renderCanvas);
        }
      });
    });
  }

  function realignStandardHeights() {
    const counterThickness = 4;
    const baseBoxH = Math.max(50, state.settings.baseHeight - counterThickness);
    const upperElev = state.settings.baseHeight + state.settings.backsplashGap;
    for (const m of state.modules) {
      if (m.tier === "base") {
        m.height = baseBoxH;
      } else if (m.tier === "upper" && m.type !== "upper_fridge") {
        m.elevation = upperElev;
      }
    }
  }

  function setLayout(layout) {
    state.layout = layout;
    if (layout === "linear") {
      state.targetWall = "A";
      state.frontWall = "A";
    }
    saveState();
    updateLayoutUI();
    renderAll();
  }

  function setTargetWall(wall) {
    if (state.layout === "linear" && wall === "B") return;
    state.targetWall = wall;
    document.getElementById("targetWallA").classList.toggle("active", wall === "A");
    document.getElementById("targetWallB").classList.toggle("active", wall === "B");
  }

  function updateLayoutUI() {
    const isL = state.layout === "L";
    document.getElementById("btnLayoutLinear").classList.toggle("active", !isL);
    document.getElementById("btnLayoutL").classList.toggle("active", isL);
    document.getElementById("wallBFieldRow").classList.toggle("hidden", !isL);
    document.getElementById("targetWallB").disabled = !isL;
    document.getElementById("btnAddCorner").disabled = !isL;
    const modWallOptB = document.querySelector('#modWall option[value="B"]');
    if (modWallOptB) modWallOptB.disabled = !isL;
    if (!isL) setTargetWall("A");

    const isFront = state.viewMode === "front";
    document.getElementById("frontWallSelector").classList.toggle("hidden", !isFront || !isL);

    const hint = document.getElementById("canvasHint");
    if (state.viewMode === "3d") {
      hint.textContent = t("hint3d");
    } else if (state.viewMode === "plan") {
      hint.textContent = t("hintPlan");
    } else {
      hint.textContent = t("hintFront");
    }
  }

  function syncSettingsToInputs() {
    Object.entries(state.settings).forEach(([k, v]) => {
      const el = document.getElementById(k);
      if (el) el.value = v;
    });
  }

  function sharesVerticalSpace(a, b) {
    const a0 = a.elevation;
    const a1 = a.elevation + a.height;
    const b0 = b.elevation;
    const b1 = b.elevation + b.height;
    return Math.min(a1, b1) - Math.max(a0, b0) > 2;
  }

  function findNextAvailableX(wall, tier, width) {
    const tpl = {
      tier,
      elevation: tier === "upper" ? state.settings.baseHeight + state.settings.backsplashGap : tier === "window" ? 110 : 0,
      height: tier === "upper" ? 70 : tier === "tall" ? 220 : tier === "window" ? 100 : 86
    };
    let cursor = wall === "B" && state.layout === "L" && tier !== "window" ? state.settings.baseDepth : 0;
    if (wall === "B" && state.layout === "L" && tier !== "window") {
      for (const m of state.modules) {
        if (m.type === "base_corner" && m.wall === "A" && m.x < state.settings.baseDepth && sharesVerticalSpace(m, tpl)) {
          cursor = Math.max(cursor, m.cornerReturn || m.depth);
        }
      }
    }
    const relevant = state.modules
      .filter((m) => m.wall === wall && sharesVerticalSpace(m, tpl))
      .sort((a, b) => a.x - b.x);
    for (const m of relevant) {
      if (cursor + width <= m.x) return cursor;
      cursor = Math.max(cursor, m.x + m.width);
    }
    return cursor;
  }

  function addModuleFromCatalog(type) {
    const wall = state.layout === "linear" ? "A" : state.targetWall;
    const tpl = MODULE_TEMPLATES[type];
    const x = findNextAvailableX(wall, tpl.tier, tpl.width);
    const overrides = {};
    if (tpl.tier === "base") {
      overrides.height = Math.max(50, state.settings.baseHeight - 4);
      overrides.depth = state.settings.baseDepth;
    } else if (tpl.tier === "upper" && type !== "upper_fridge" && type !== "upper_microwave") {
      overrides.elevation = state.settings.baseHeight + state.settings.backsplashGap;
      overrides.depth = state.settings.upperDepth;
    }
    const mod = makeMod(type, wall, x, overrides);
    state.modules.push(mod);
    state.selectedId = mod.id;
    saveState();
    renderAll();
  }

  function autoPackAll() {
    for (const wall of ["A", "B"]) {
      const windows = state.modules.filter((m) => m.wall === wall && m.tier === "window").sort((a, b) => a.x - b.x);
      for (const tierGroup of ["base", "upper"]) {
        const list = state.modules
          .filter((m) => m.wall === wall && (m.tier === tierGroup || m.tier === "tall"))
          .sort((a, b) => a.x - b.x);
        let cursor = wall === "B" && state.layout === "L" ? state.settings.baseDepth : 0;
        for (const m of list) {
          if (m.tier === "tall" && tierGroup === "upper") continue;
          for (const win of windows) {
            if (sharesVerticalSpace(m, win) && cursor < win.x + win.width && cursor + m.width > win.x) {
              cursor = win.x + win.width;
            }
          }
          m.x = cursor;
          cursor += m.width;
        }
      }
    }
    saveState();
    renderAll();
  }

  function getSelectedModule() {
    return state.modules.find((m) => m.id === state.selectedId) || null;
  }

  function resetCamera() {
    camera.yaw = 0.52;
    camera.pitch = 0.36;
    camera.zoom = 1.0;
    camera.panX = 0;
    camera.panY = 0;
  }

  // Validation & Analysis
  function analyzeProject() {
    const warnings = [];
    const conflictIds = new Set();
    const activeModules = state.modules.filter((m) => state.layout === "L" || m.wall === "A");

    const wallUsage = { A: 0, B: 0 };
    for (const wall of state.layout === "L" ? ["A", "B"] : ["A"]) {
      const limit = wall === "A" ? state.settings.wallALength : state.settings.wallBLength;
      const mods = activeModules.filter((m) => m.wall === wall);
      let maxEnd = 0;
      for (const m of mods) {
        maxEnd = Math.max(maxEnd, m.x + m.width);
      }
      wallUsage[wall] = maxEnd;
      if (maxEnd > limit) {
        warnings.push(t("warnOverflow", { wall, used: maxEnd, limit }));
      }

      // Check overlaps on same wall (including window conflicts)
      for (let i = 0; i < mods.length; i++) {
        for (let j = i + 1; j < mods.length; j++) {
          const a = mods[i];
          const b = mods[j];
          const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
          if (overlapX > 1 && sharesVerticalSpace(a, b)) {
            if (a.tier === "window" || b.tier === "window") {
              const cab = a.tier === "window" ? b : a;
              conflictIds.add(cab.id);
              warnings.push(t("warnWindow", { wall, name: displayModName(cab) }));
            } else {
              warnings.push(t("warnOverlap", { wall, a: displayModName(a), b: displayModName(b) }));
            }
          }
        }
      }
    }

    // Estimate MDF area (m²)
    let totalMdfSqM = 0;
    for (const m of activeModules) {
      if (m.type === "appliance_fridge" || m.type === "upper_hood" || m.tier === "window") continue;
      const w = m.width / 100;
      const h = m.height / 100;
      const d = m.depth / 100;
      const carcass = 2 * (h * d) + 2 * (w * d) + w * h;
      const front = w * h;
      const shelves = w * d * (m.tier === "tall" ? 3 : 1);
      totalMdfSqM += carcass + front + shelves;
    }

    return { warnings, conflictIds, wallUsage, totalMdfSqM, activeModules };
  }

  function renderAll() {
    renderInspector();
    renderBOM();
    renderCanvas();
  }

  function renderInspector() {
    const mod = getSelectedModule();
    const empty = document.getElementById("inspectorEmpty");
    const form = document.getElementById("inspectorForm");
    const mobileBadge = document.getElementById("mobileSelBadge");

    if (!mod) {
      empty.classList.remove("hidden");
      form.classList.add("hidden");
      if (mobileBadge) mobileBadge.classList.add("hidden");
      return;
    }

    empty.classList.add("hidden");
    form.classList.remove("hidden");
    if (mobileBadge) mobileBadge.classList.remove("hidden");

    const setInputIfIdle = (id, val) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = val;
    };

    setInputIfIdle("modName", displayModName(mod));
    setInputIfIdle("modWall", mod.wall);
    setInputIfIdle("modX", mod.x);
    setInputIfIdle("modWidth", mod.width);
    setInputIfIdle("modHeight", mod.height);
    setInputIfIdle("modDepth", mod.depth);
    setInputIfIdle("modDivisions", mod.divisions);
    setInputIfIdle("modElevation", mod.elevation);
    document.getElementById("modWall").disabled = state.layout === "linear";
    const cornerRow = document.getElementById("modCornerRow");
    if (cornerRow) {
      const isCorner = mod.type === "base_corner";
      cornerRow.classList.toggle("hidden", !isCorner);
      if (isCorner) {
        setInputIfIdle("modCornerReturn", mod.cornerReturn ?? mod.depth);
      }
    }
    const flipRow = document.getElementById("modFlipRow");
    if (flipRow) {
      const isBroom = mod.type === "tall_broom";
      flipRow.classList.toggle("hidden", !isBroom);
      if (isBroom) {
        document.getElementById("modFlip").checked = Boolean(mod.flip);
      }
    }
  }

  function renderBOM() {
    const { warnings, wallUsage, totalMdfSqM, activeModules } = analyzeProject();
    document.getElementById("bomSummaryBadge").textContent = `${activeModules.length} ${activeModules.length === 1 ? t("itemSingle") : t("itemPlural")}`;

    // Status pills in viewport toolbar
    const pillsEl = document.getElementById("wallStatusPills");
    const remA = state.settings.wallALength - wallUsage.A;
    let pillsHtml = `<span class="status-pill ${remA < 0 ? "warn" : "ok"}">${t("wallA")}: ${wallUsage.A}/${state.settings.wallALength} cm (${remA >= 0 ? `${t("free")} ${remA} cm` : `${t("over")} ${-remA} cm`})</span>`;
    if (state.layout === "L") {
      const remB = state.settings.wallBLength - wallUsage.B;
      pillsHtml += `<span class="status-pill ${remB < 0 ? "warn" : "ok"}">${t("wallB")}: ${wallUsage.B}/${state.settings.wallBLength} cm (${remB >= 0 ? `${t("free")} ${remB} cm` : `${t("over")} ${-remB} cm`})</span>`;
    }
    pillsEl.innerHTML = pillsHtml;

    // Warnings
    const warnBox = document.getElementById("bomWarnings");
    if (warnings.length > 0) {
      warnBox.classList.remove("hidden");
      warnBox.innerHTML = warnings.map((w) => `• ${escapeHtml(w)}`).join("<br>");
    } else {
      warnBox.classList.add("hidden");
    }

    // Table
    const tbody = document.getElementById("bomTableBody");
    const sorted = [...activeModules].sort((a, b) => a.wall.localeCompare(b.wall) || a.x - b.x || a.elevation - b.elevation);
    tbody.innerHTML = "";
    for (const m of sorted) {
      const tr = document.createElement("tr");
      if (m.id === state.selectedId) tr.classList.add("selected");
      tr.innerHTML = `
        <td>${escapeHtml(displayModName(m))}</td>
        <td>${m.wall}</td>
        <td class="print-col">X:${m.x} / Y:${m.elevation}</td>
        <td>${m.width}×${m.height}×${m.depth}</td>
      `;
      tr.addEventListener("click", () => {
        state.selectedId = m.id;
        renderAll();
      });
      tbody.appendChild(tr);
    }

    const footer = document.getElementById("bomFooter");
    const { cab, cnt, hdl } = getFinishes();
    const finishName = t(cab.key);
    const counterName = t(cnt.key);
    const handleName = t(hdl.key);
    footer.innerHTML = `
      <div><strong>${t("estMdf")}</strong> ~${totalMdfSqM.toFixed(1)} m²</div>
      <div><strong>${t("finishLabel")}</strong> ${finishName} • ${counterName}</div>
    `;

    const printHeader = document.getElementById("printSummaryHeader");
    if (printHeader) {
      const formato = state.layout === "L" ? t("layoutL") : t("layoutLinear");
      const paredes = state.layout === "L"
        ? `${t("wallA")}: ${state.settings.wallALength} cm | ${t("wallB")}: ${state.settings.wallBLength} cm`
        : `${t("wallA")}: ${state.settings.wallALength} cm`;
      printHeader.innerHTML = `
        <div><strong>${t("specTitle", { format: formato })}</strong></div>
        <div>${t("specLine2", {
          walls: paredes,
          ceil: state.settings.ceilingHeight,
          baseH: state.settings.baseHeight,
          toe: state.settings.toeKick,
          gap: state.settings.backsplashGap
        })}</div>
        <div>${t("specLine3", {
          cab: finishName,
          cnt: counterName,
          hdl: handleName,
          mdf: totalMdfSqM.toFixed(1)
        })}</div>
      `;
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // ==================== CANVAS RENDERING ====================

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w: rect.width, h: rect.height };
  }

  function renderCanvas() {
    const { w, h } = resizeCanvas();
    ctx.clearRect(0, 0, w, h);
    hitRegions = [];

    if (state.viewMode === "3d") {
      render3D(w, h);
    } else if (state.viewMode === "plan") {
      renderPlan2D(w, h);
    } else {
      renderFront2D(w, h);
    }
  }

  // --- 3D ENGINE ---
  function render3D(w, h, opts = {}) {
    const isL = state.layout === "L";
    const wallA = state.settings.wallALength;
    const wallB = isL ? state.settings.wallBLength : 100;
    const ceil = state.settings.ceilingHeight;

    const centerX = opts.center ? opts.center.x : wallA * 0.45;
    const centerY = opts.center ? opts.center.y : ceil * 0.42;
    const centerZ = opts.center ? opts.center.z : (isL ? wallB * 0.35 : 40);

    const yaw = opts.yaw !== undefined ? opts.yaw : camera.yaw;
    const pitch = opts.pitch !== undefined ? opts.pitch : camera.pitch;
    const zoom = opts.zoom !== undefined ? opts.zoom : camera.zoom;
    const panX = opts.panX !== undefined ? opts.panX : camera.panX;
    const panY = opts.panY !== undefined ? opts.panY : camera.panY;
    const showRoom = opts.showRoom !== undefined ? opts.showRoom : true;
    const showWallDims = opts.showWallDims !== undefined ? opts.showWallDims : true;
    const openDoors = opts.openDoors !== undefined ? opts.openDoors : state.openDoors;
    const collectHitRegions = opts.collectHitRegions !== undefined ? opts.collectHitRegions : true;
    const selectedId = opts.selectedId !== undefined ? opts.selectedId : state.selectedId;

    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const scale = (Math.min(w, h) / 430) * zoom;
    const fov = 950;

    function project(px, py, pz) {
      const dx = px - centerX;
      const dy = py - centerY;
      const dz = pz - centerZ;

      // Rotate around Y (yaw)
      const rx = dx * cosY - dz * sinY;
      const rz1 = dx * sinY + dz * cosY;

      // Rotate around X (pitch)
      const ry = dy * cosP - rz1 * sinP;
      const rz = dy * sinP + rz1 * cosP;

      const dist = fov - rz;
      if (dist < 40) return null;
      const factor = (fov / dist) * scale;
      return {
        x: w / 2 + panX + rx * factor,
        y: h / 2 + panY - ry * factor,
        z: rz
      };
    }

    const faces = [];

    function addQuad(pts3d, fill, stroke, moduleId = null, lineWidth = 1, sortZ = null) {
      const proj = pts3d.map((p) => project(p[0], p[1], p[2]));
      if (proj.some((p) => p === null)) return null;
      const avgZ = sortZ !== null ? sortZ : proj.reduce((s, p) => s + p.z, 0) / proj.length;
      const face = { proj, avgZ, fill, stroke, moduleId, lineWidth };
      faces.push(face);
      return face;
    }

    function addBox(x0, y0, z0, x1, y1, z1, colors, moduleId = null, sortZ = null) {
      // Back (-Z), Front (+Z), Left (-X), Right (+X), Bottom (-Y), Top (+Y)
      const cTop = colors.top || colors.front;
      const cFront = colors.front;
      const cSide = colors.side || colors.front;
      const stroke = colors.stroke || "rgba(15,23,42,0.22)";

      const top = addQuad([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cTop, stroke, moduleId, 1, sortZ);
      addQuad([[x0, y0, z0], [x0, y0, z1], [x1, y0, z1], [x1, y0, z0]], cSide, stroke, moduleId, 1, sortZ);
      const front = addQuad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cFront, stroke, moduleId, 1, sortZ);
      addQuad([[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]], cSide, stroke, moduleId, 1, sortZ);
      addQuad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], cSide, stroke, moduleId, 1, sortZ);
      const right = addQuad([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], cSide, stroke, moduleId, 1, sortZ);
      return { top, front, right };
    }

    // Room Floor & Walls (drawn first with back-face culling so walls never hide cabinets when orbiting)
    const drawRoomQuad = (pts3d, fill, stroke, lineWidth = 1) => {
      const proj = pts3d.map((p) => project(p[0], p[1], p[2]));
      if (proj.some((p) => p === null)) return;
      ctx.beginPath();
      ctx.moveTo(proj[0].x, proj[0].y);
      for (let i = 1; i < proj.length; i++) ctx.lineTo(proj[i].x, proj[i].y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    if (showRoom) {
      const camX = cosP * sinY;
      const camY = sinP;
      const camZ = cosP * cosY;

      const floorW = wallA + 40;
      const floorD = (isL ? wallB : 160) + 40;
      if (camY >= -0.02) {
        drawRoomQuad(
          [[-10, 0, -10], [floorW, 0, -10], [floorW, 0, floorD], [-10, 0, floorD]],
          "#e2e8f0",
          "#cbd5e1"
        );
      }

      // Wall A (back wall at Z=0, interior faces +Z)
      if (camZ >= -0.02) {
        drawRoomQuad(
          [[0, 0, -1], [wallA, 0, -1], [wallA, ceil, -1], [0, ceil, -1]],
          "#f8fafc",
          "#94a3b8",
          1.5
        );
      }

      // Wall B (left wall at X=0 when L, interior faces +X)
      if (isL && camX >= -0.02) {
        drawRoomQuad(
          [[-1, 0, 0], [-1, 0, wallB], [-1, ceil, wallB], [-1, ceil, 0]],
          "#f1f5f9",
          "#94a3b8",
          1.5
        );
      }
    }

    const { cab: cabFinish, cnt: cntFinish, hdl: hdlFinish } = getFinishes();

    const { conflictIds } = analyzeProject();
    const activeModules = opts.modules || state.modules.filter((m) => isL || m.wall === "A");
    for (const m of activeModules) {
      const isSelected = m.id === selectedId;
      const isConflict = conflictIds.has(m.id);
      const strokeColor = isConflict ? "#dc2626" : isSelected ? "#2563eb" : cabFinish.border;
      const toe = m.tier === "base" ? state.settings.toeKick : 0;

      // Bounding box in 3D room coordinates
      let x0, x1, z0, z1;
      if (m.wall === "A") {
        x0 = m.x;
        x1 = m.x + m.width;
        z0 = 0;
        z1 = m.depth;
      } else {
        x0 = 0;
        x1 = m.depth;
        z0 = m.x;
        z1 = m.x + m.width;
      }
      const y0 = m.elevation;
      const y1 = m.elevation + m.height;

      if (m.tier === "window") {
        const frameStroke = isConflict ? "#dc2626" : isSelected ? "#2563eb" : "#0284c7";
        if (m.wall === "A") {
          // Outer frame on wall
          addBox(x0, y0, -0.5, x1, y1, 2.5, {
            top: "#e2e8f0",
            front: "#f8fafc",
            side: "#cbd5e1",
            stroke: frameStroke
          }, m.id);
          // Glass pane
          addQuad(
            [[x0 + 3, y0 + 3, 2.8], [x1 - 3, y0 + 3, 2.8], [x1 - 3, y1 - 3, 2.8], [x0 + 3, y1 - 3, 2.8]],
            "rgba(125, 211, 252, 0.78)",
            frameStroke,
            m.id
          );
          // Center mullion
          const mx = (x0 + x1) / 2;
          addQuad(
            [[mx - 1, y0 + 3, 3.0], [mx + 1, y0 + 3, 3.0], [mx + 1, y1 - 3, 3.0], [mx - 1, y1 - 3, 3.0]],
            "#f8fafc",
            frameStroke,
            m.id
          );
        } else {
          addBox(-0.5, y0, z0, 2.5, y1, z1, {
            top: "#e2e8f0",
            front: "#f8fafc",
            side: "#cbd5e1",
            stroke: frameStroke
          }, m.id);
          addQuad(
            [[2.8, y0 + 3, z0 + 3], [2.8, y0 + 3, z1 - 3], [2.8, y1 - 3, z1 - 3], [2.8, y1 - 3, z0 + 3]],
            "rgba(125, 211, 252, 0.78)",
            frameStroke,
            m.id
          );
          const mz = (z0 + z1) / 2;
          addQuad(
            [[3.0, y0 + 3, mz - 1], [3.0, y0 + 3, mz + 1], [3.0, y1 - 3, mz + 1], [3.0, y1 - 3, mz - 1]],
            "#f8fafc",
            frameStroke,
            m.id
          );
        }
        continue;
      }

      if (m.type === "appliance_fridge") {
        addBox(x0, y0, z0, x1, y1, z1, {
          top: "#cbd5e1",
          front: "#e2e8f0",
          side: "#94a3b8",
          stroke: isSelected ? "#2563eb" : "#64748b"
        }, m.id);
        continue;
      }

      if (m.type === "upper_shelves") {
        const count = Math.max(1, m.divisions || 3);
        const plankT = 2.2;
        const span = Math.max(1, y1 - y0 - plankT);
        for (let i = 0; i < count; i++) {
          const sy = count === 1 ? y0 : y0 + (span * i) / (count - 1);
          if (m.wall === "A") {
            addBox(x0, sy, z0, x1, sy + plankT, z1, {
              top: cabFinish.front,
              front: cabFinish.front,
              side: cabFinish.body,
              stroke: strokeColor
            }, m.id);
            const b1x = x0 + (x1 - x0) * 0.18;
            const b2x = x0 + (x1 - x0) * 0.82;
            addBox(b1x - 0.8, sy - 5, z0, b1x + 0.8, sy, z0 + Math.min(18, m.depth * 0.65), { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
            addBox(b2x - 0.8, sy - 5, z0, b2x + 0.8, sy, z0 + Math.min(18, m.depth * 0.65), { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
          } else {
            addBox(x0, sy, z0, x1, sy + plankT, z1, {
              top: cabFinish.front,
              front: cabFinish.front,
              side: cabFinish.body,
              stroke: strokeColor
            }, m.id);
            const b1z = z0 + (z1 - z0) * 0.18;
            const b2z = z0 + (z1 - z0) * 0.82;
            addBox(x0, sy - 5, b1z - 0.8, x0 + Math.min(18, m.depth * 0.65), sy, b1z + 0.8, { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
            addBox(x0, sy - 5, b2z - 0.8, x0 + Math.min(18, m.depth * 0.65), sy, b2z + 0.8, { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
          }
        }
        continue;
      }

      if (m.type === "upper_hood") {
        addBox(x0, y0, z0, x1, y1, z1, {
          top: "#cbd5e1",
          front: "#94a3b8",
          side: "#64748b",
          stroke: isSelected ? "#2563eb" : "#475569"
        }, m.id);
        continue;
      }

      // Toe kick for base cabinets
      if (toe > 0) {
        const inset = 4;
        if (m.wall === "A") {
          addBox(x0, y0, z0, x1, y0 + toe, z1 - inset, {
            top: "#1e293b",
            front: "#334155",
            side: "#1e293b",
            stroke: "#0f172a"
          }, m.id);
          if (m.type === "base_corner" && isL && (m.cornerReturn || m.depth) > m.depth) {
            const cr = m.cornerReturn || m.depth;
            addBox(x0, y0, z1 - inset, x0 + m.depth - inset, y0 + toe, cr, {
              top: "#1e293b",
              front: "#334155",
              side: "#1e293b",
              stroke: "#0f172a"
            }, m.id);
          }
        } else {
          addBox(x0, y0, z0, x1 - inset, y0 + toe, z1, {
            top: "#1e293b",
            front: "#334155",
            side: "#1e293b",
            stroke: "#0f172a"
          }, m.id);
        }
      }

      // Cabinet Carcass (open niche for base_towel, closed box for others)
      let carcassBox = null;
      let cornerReturnBox = null;
      if (m.type === "base_towel") {
        const t = 2;
        if (m.wall === "A") {
          // Back, Left, Right, Bottom, Top panels
          addBox(x0, y0 + toe, z0, x1, y1, z0 + t, { top: cabFinish.body, front: cabFinish.body, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0, y0 + toe, z0 + t, x0 + t, y1, z1, { top: cabFinish.front, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x1 - t, y0 + toe, z0 + t, x1, y1, z1, { top: cabFinish.front, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0 + t, y0 + toe, z0 + t, x1 - t, y0 + toe + t, z1, { top: cabFinish.body, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0 + t, y1 - t, z0 + t, x1 - t, y1, z1, { top: cabFinish.front, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          // 2 Towel rods + hanging dish towel
          const rodY = y1 - 8;
          const r1x = x0 + (x1 - x0) * 0.35;
          const r2x = x0 + (x1 - x0) * 0.65;
          addBox(r1x - 0.6, rodY, z0 + t, r1x + 0.6, rodY + 1.2, z1 - 3, { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
          addBox(r2x - 0.6, rodY, z0 + t, r2x + 0.6, rodY + 1.2, z1 - 3, { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
          // Hanging towel on rod 1
          addBox(r1x - 1.2, y0 + toe + 12, z0 + 10, r1x + 1.2, rodY + 0.5, z1 - 8, { top: "#f8fafc", front: "#e0f2fe", side: "#f1f5f9", stroke: "#94a3b8" }, m.id);
        } else {
          addBox(x0, y0 + toe, z0, x0 + t, y1, z1, { top: cabFinish.body, front: cabFinish.body, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0 + t, y0 + toe, z0, x1, y1, z0 + t, { top: cabFinish.front, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0 + t, y0 + toe, z1 - t, x1, y1, z1, { top: cabFinish.front, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0 + t, y0 + toe, z0 + t, x1, y0 + toe + t, z1 - t, { top: cabFinish.body, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          addBox(x0 + t, y1 - t, z0 + t, x1, y1, z1 - t, { top: cabFinish.front, front: cabFinish.front, side: cabFinish.body, stroke: strokeColor }, m.id);
          const rodY = y1 - 8;
          const r1z = z0 + (z1 - z0) * 0.35;
          const r2z = z0 + (z1 - z0) * 0.65;
          addBox(x0 + t, rodY, r1z - 0.6, x1 - 3, rodY + 1.2, r1z + 0.6, { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
          addBox(x0 + t, rodY, r2z - 0.6, x1 - 3, rodY + 1.2, r2z + 0.6, { top: hdlFinish.color, front: hdlFinish.color, side: hdlFinish.color, stroke: "#475569" }, m.id);
          addBox(x0 + 10, y0 + toe + 12, r1z - 1.2, x1 - 8, rodY + 0.5, r1z + 1.2, { top: "#f8fafc", front: "#e0f2fe", side: "#f1f5f9", stroke: "#94a3b8" }, m.id);
        }
      } else if (openDoors) {
        const t = 2;
        const innerFill = { top: "#f1f5f9", front: "#e2e8f0", side: cabFinish.body, stroke: strokeColor };
        if (m.type === "upper_microwave") {
          const nicheH = Math.min(42, (y1 - y0) * 0.55);
          const midY = y0 + nicheH;
          if (m.wall === "A") {
            addBox(x0, y0, z0, x1, midY, z1, { top: cabFinish.front, front: cabFinish.body, side: cabFinish.body, stroke: strokeColor }, m.id);
            addBox(x0 + 3, y0 + 2, z0 + 2, x1 - 3, midY - 3, z1 + 0.5, { top: "#334155", front: "#1e293b", side: "#0f172a", stroke: "#0f172a" }, m.id);
            addQuad([[x0 + 5, y0 + 5, z1 + 0.8], [x1 - 14, y0 + 5, z1 + 0.8], [x1 - 14, midY - 6, z1 + 0.8], [x0 + 5, midY - 6, z1 + 0.8]], "#0f172a", "#475569", m.id);
            addQuad([[x1 - 12, y0 + 5, z1 + 0.8], [x1 - 5, y0 + 5, z1 + 0.8], [x1 - 5, midY - 6, z1 + 0.8], [x1 - 12, midY - 6, z1 + 0.8]], "#334155", "#64748b", m.id);
            addBox(x0, midY, z0, x1, y1, z0 + t, innerFill, m.id);
            addBox(x0, midY, z0 + t, x0 + t, y1, z1, innerFill, m.id);
            addBox(x1 - t, midY, z0 + t, x1, y1, z1, innerFill, m.id);
            addBox(x0 + t, y1 - t, z0 + t, x1 - t, y1, z1, innerFill, m.id);
            if (y1 - midY >= 38) {
              const sy = (midY + y1) / 2;
              addBox(x0 + t, sy - 0.8, z0 + t, x1 - t, sy + 0.8, z1 - 2, innerFill, m.id);
            }
          } else {
            addBox(x0, y0, z0, x1, midY, z1, { top: cabFinish.front, front: cabFinish.body, side: cabFinish.body, stroke: strokeColor }, m.id);
            addBox(x0 + 2, y0 + 2, z0 + 3, x1 + 0.5, midY - 3, z1 - 3, { top: "#334155", front: "#1e293b", side: "#0f172a", stroke: "#0f172a" }, m.id);
            addQuad([[x1 + 0.8, y0 + 5, z0 + 5], [x1 + 0.8, y0 + 5, z1 - 14], [x1 + 0.8, midY - 6, z1 - 14], [x1 + 0.8, midY - 6, z0 + 5]], "#0f172a", "#475569", m.id);
            addQuad([[x1 + 0.8, y0 + 5, z1 - 12], [x1 + 0.8, y0 + 5, z1 - 5], [x1 + 0.8, midY - 6, z1 - 5], [x1 + 0.8, midY - 6, z1 - 12]], "#334155", "#64748b", m.id);
            addBox(x0, midY, z0, x0 + t, y1, z1, innerFill, m.id);
            addBox(x0 + t, midY, z0, x1, y1, z0 + t, innerFill, m.id);
            addBox(x0 + t, midY, z1 - t, x1, y1, z1, innerFill, m.id);
            addBox(x0 + t, y1 - t, z0 + t, x1, y1, z1 - t, innerFill, m.id);
            if (y1 - midY >= 38) {
              const sy = (midY + y1) / 2;
              addBox(x0 + t, sy - 0.8, z0 + t, x1 - 2, sy + 0.8, z1 - t, innerFill, m.id);
            }
          }
        } else if (m.type === "base_corner" && isL && m.wall === "A") {
          const cr = m.cornerReturn || m.depth;
          // Back walls of L carcass
          addBox(x0, y0 + toe, z0, x1, y1, z0 + t, innerFill, m.id);
          addBox(x0, y0 + toe, z0 + t, x0 + t, y1, Math.max(z1, cr), innerFill, m.id);
          // Outer end panels
          addBox(x1 - t, y0 + toe, z0 + t, x1, y1, z1, innerFill, m.id);
          if (cr > m.depth) {
            addBox(x0 + t, y0 + toe, cr - t, x0 + m.depth, y1, cr, innerFill, m.id);
          }
          // Bottom & Top of L
          addBox(x0 + t, y0 + toe, z0 + t, x1 - t, y0 + toe + t, z1, innerFill, m.id);
          addBox(x0 + t, y1 - t, z0 + t, x1 - t, y1, z1, innerFill, m.id);
          if (cr > m.depth) {
            addBox(x0 + t, y0 + toe, z1, x0 + m.depth, y0 + toe + t, cr - t, innerFill, m.id);
            addBox(x0 + t, y1 - t, z1, x0 + m.depth, y1, cr - t, innerFill, m.id);
          }
          // Interior L-shelf at mid-height
          const midY = (y0 + toe + y1) / 2;
          addBox(x0 + t, midY - 0.8, z0 + t, x1 - t, midY + 0.8, z1 - 2, innerFill, m.id);
          if (cr > m.depth) {
            addBox(x0 + t, midY - 0.8, z1 - 2, x0 + m.depth - 2, midY + 0.8, cr - t, innerFill, m.id);
          }
        } else if (m.wall === "A") {
          addBox(x0, y0 + toe, z0, x1, y1, z0 + t, innerFill, m.id);
          addBox(x0, y0 + toe, z0 + t, x0 + t, y1, z1, innerFill, m.id);
          addBox(x1 - t, y0 + toe, z0 + t, x1, y1, z1, innerFill, m.id);
          addBox(x0 + t, y0 + toe, z0 + t, x1 - t, y0 + toe + t, z1, innerFill, m.id);
          addBox(x0 + t, y1 - t, z0 + t, x1 - t, y1, z1, innerFill, m.id);
          // Interior shelves
          if (m.type === "tall_broom") {
            if (m.height >= 195) {
              const topShelfY = Math.min(y1 - 25, y0 + 175);
              addBox(x0 + t, topShelfY - 0.8, z0 + t, x1 - t, topShelfY + 0.8, z1 - 2, innerFill, m.id);
            }
          } else if (m.type !== "base_drawers" && m.type !== "base_spice") {
            const shelfCount = m.tier === "tall" ? 3 : m.height >= 50 ? 1 : 0;
            for (let s = 1; s <= shelfCount; s++) {
              const sy = y0 + toe + ((y1 - (y0 + toe)) * s) / (shelfCount + 1);
              addBox(x0 + t, sy - 0.8, z0 + t, x1 - t, sy + 0.8, z1 - 2, innerFill, m.id);
            }
          }
        } else {
          addBox(x0, y0 + toe, z0, x0 + t, y1, z1, innerFill, m.id);
          addBox(x0 + t, y0 + toe, z0, x1, y1, z0 + t, innerFill, m.id);
          addBox(x0 + t, y0 + toe, z1 - t, x1, y1, z1, innerFill, m.id);
          addBox(x0 + t, y0 + toe, z0 + t, x1, y0 + toe + t, z1 - t, innerFill, m.id);
          addBox(x0 + t, y1 - t, z0 + t, x1, y1, z1 - t, innerFill, m.id);
          if (m.type === "tall_broom") {
            if (m.height >= 195) {
              const topShelfY = Math.min(y1 - 25, y0 + 175);
              addBox(x0 + t, topShelfY - 0.8, z0 + t, x1 - 2, topShelfY + 0.8, z1 - t, innerFill, m.id);
            }
          } else if (m.type !== "base_drawers" && m.type !== "base_spice") {
            const shelfCount = m.tier === "tall" ? 3 : m.height >= 50 ? 1 : 0;
            for (let s = 1; s <= shelfCount; s++) {
              const sy = y0 + toe + ((y1 - (y0 + toe)) * s) / (shelfCount + 1);
              addBox(x0 + t, sy - 0.8, z0 + t, x1 - 2, sy + 0.8, z1 - t, innerFill, m.id);
            }
          }
        }
      } else {
        carcassBox = addBox(x0, y0 + toe, z0, x1, y1, z1, {
          top: cabFinish.front,
          front: cabFinish.front,
          side: cabFinish.body,
          stroke: strokeColor
        }, m.id);
        if (m.type === "base_corner" && isL && m.wall === "A" && (m.cornerReturn || m.depth) > m.depth) {
          const cr = m.cornerReturn || m.depth;
          cornerReturnBox = addBox(x0, y0 + toe, z1, x0 + m.depth, y1, cr, {
            top: cabFinish.front,
            front: cabFinish.front,
            side: cabFinish.body,
            stroke: strokeColor
          }, m.id);
        }
      }

      // Countertop
      if (m.hasCounter) {
        const ctH = 4;
        const overhang = 2;
        if (m.wall === "A") {
          const ctBox = addBox(x0, y1, z0, x1, y1 + ctH, z1 + overhang, {
            top: cntFinish.color,
            front: cntFinish.edge,
            side: cntFinish.edge,
            stroke: isSelected ? "#2563eb" : "#0f172a"
          }, m.id);
          const ctTopZ = ctBox && ctBox.top ? ctBox.top.avgZ + 0.1 : null;
          if (m.type === "base_corner" && isL && (m.cornerReturn || m.depth) > m.depth) {
            const cr = m.cornerReturn || m.depth;
            addBox(x0, y1, z1 + overhang, x0 + m.depth + overhang, y1 + ctH, cr, {
              top: cntFinish.color,
              front: cntFinish.edge,
              side: cntFinish.edge,
              stroke: isSelected ? "#2563eb" : "#0f172a"
            }, m.id);
          }
          if (m.type === "base_sink") {
            const sx0 = x0 + Math.min(18, (x1 - x0) * 0.16);
            const sx1 = x1 - Math.min(18, (x1 - x0) * 0.16);
            const sz0 = z0 + 10;
            const sz1 = z1 - 8;
            const midX = (sx0 + sx1) / 2;
            const rimBox = addBox(sx0, y1 + ctH, sz0, sx1, y1 + ctH + 1, sz1, {
              top: "#cbd5e1",
              front: "#94a3b8",
              side: "#94a3b8",
              stroke: "#475569"
            }, m.id, ctTopZ);
            const rimZ = rimBox && rimBox.top ? rimBox.top.avgZ + 0.05 : ctTopZ;
            addQuad([[sx0 + 3, y1 + ctH + 1.1, sz0 + 3], [sx1 - 3, y1 + ctH + 1.1, sz0 + 3], [sx1 - 3, y1 + ctH + 1.1, sz1 - 3], [sx0 + 3, y1 + ctH + 1.1, sz1 - 3]], "#64748b", "#334155", m.id, 1, rimZ);
            // Faucet (torneira)
            addBox(midX - 1.5, y1 + ctH, z0 + 3, midX + 1.5, y1 + ctH + 22, z0 + 6, { top: "#e2e8f0", front: "#cbd5e1", side: "#94a3b8", stroke: "#475569" }, m.id);
            addBox(midX - 1.2, y1 + ctH + 19, z0 + 4, midX + 1.2, y1 + ctH + 22, z0 + 17, { top: "#e2e8f0", front: "#cbd5e1", side: "#94a3b8", stroke: "#475569" }, m.id);
            addBox(midX - 1, y1 + ctH + 14, z0 + 15, midX + 1, y1 + ctH + 19, z0 + 17, { top: "#e2e8f0", front: "#cbd5e1", side: "#94a3b8", stroke: "#475569" }, m.id);
          }
          if (m.type === "base_cooktop" || m.type === "base_cooktop_combo") {
            const is2Burner = m.type === "base_cooktop_combo";
            const midX = (x0 + x1) / 2;
            const halfW = Math.min(15, (x1 - x0) * 0.22);
            const cx0 = is2Burner ? midX - halfW : x0 + 12;
            const cx1 = is2Burner ? midX + halfW : x1 - 12;
            const cz0 = is2Burner ? z0 + 4 : z0 + 8;
            const cz1 = is2Burner ? z1 - 4 : z1 - 8;
            const cBox = addBox(cx0, y1 + ctH, cz0, cx1, y1 + ctH + 1.5, cz1, {
              top: "#111827",
              front: "#1f2937",
              side: "#111827",
              stroke: "#000"
            }, m.id, ctTopZ);
            const cTopZ = cBox && cBox.top ? cBox.top.avgZ + 0.05 : ctTopZ;
            const burners = is2Burner
              ? [[0.5, 0.3], [0.5, 0.7]]
              : [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]];
            burners.forEach(([fx, fz]) => {
              const bx = cx0 + (cx1 - cx0) * fx;
              const bz = cz0 + (cz1 - cz0) * fz;
              addQuad([[bx - 4.5, y1 + ctH + 1.6, bz - 4.5], [bx + 4.5, y1 + ctH + 1.6, bz - 4.5], [bx + 4.5, y1 + ctH + 1.6, bz + 4.5], [bx - 4.5, y1 + ctH + 1.6, bz + 4.5]], "#374151", "#6b7280", m.id, 1, cTopZ);
            });
          }
        } else {
          const ctBox = addBox(x0, y1, z0, x1 + overhang, y1 + ctH, z1, {
            top: cntFinish.color,
            front: cntFinish.edge,
            side: cntFinish.edge,
            stroke: isSelected ? "#2563eb" : "#0f172a"
          }, m.id);
          const ctTopZ = ctBox && ctBox.top ? ctBox.top.avgZ + 0.1 : null;
          if (m.type === "base_sink") {
            const sz0 = z0 + Math.min(18, (z1 - z0) * 0.16);
            const sz1 = z1 - Math.min(18, (z1 - z0) * 0.16);
            const sx0 = x0 + 10;
            const sx1 = x1 - 8;
            const midZ = (sz0 + sz1) / 2;
            const rimBox = addBox(sx0, y1 + ctH, sz0, sx1, y1 + ctH + 1, sz1, {
              top: "#cbd5e1",
              front: "#94a3b8",
              side: "#94a3b8",
              stroke: "#475569"
            }, m.id, ctTopZ);
            const rimZ = rimBox && rimBox.top ? rimBox.top.avgZ + 0.05 : ctTopZ;
            addQuad([[sx0 + 3, y1 + ctH + 1.1, sz0 + 3], [sx1 - 3, y1 + ctH + 1.1, sz0 + 3], [sx1 - 3, y1 + ctH + 1.1, sz1 - 3], [sx0 + 3, y1 + ctH + 1.1, sz1 - 3]], "#64748b", "#334155", m.id, 1, rimZ);
            // Faucet (torneira)
            addBox(x0 + 3, y1 + ctH, midZ - 1.5, x0 + 6, y1 + ctH + 22, midZ + 1.5, { top: "#e2e8f0", front: "#cbd5e1", side: "#94a3b8", stroke: "#475569" }, m.id);
            addBox(x0 + 4, y1 + ctH + 19, midZ - 1.2, x0 + 17, y1 + ctH + 22, midZ + 1.2, { top: "#e2e8f0", front: "#cbd5e1", side: "#94a3b8", stroke: "#475569" }, m.id);
            addBox(x0 + 15, y1 + ctH + 14, midZ - 1, x0 + 17, y1 + ctH + 19, midZ + 1, { top: "#e2e8f0", front: "#cbd5e1", side: "#94a3b8", stroke: "#475569" }, m.id);
          }
          if (m.type === "base_cooktop" || m.type === "base_cooktop_combo") {
            const is2Burner = m.type === "base_cooktop_combo";
            const midZ = (z0 + z1) / 2;
            const halfW = Math.min(15, (z1 - z0) * 0.22);
            const cx0 = is2Burner ? x0 + 4 : x0 + 8;
            const cx1 = is2Burner ? x1 - 4 : x1 - 8;
            const cz0 = is2Burner ? midZ - halfW : z0 + 12;
            const cz1 = is2Burner ? midZ + halfW : z1 - 12;
            const cBox = addBox(cx0, y1 + ctH, cz0, cx1, y1 + ctH + 1.5, cz1, {
              top: "#111827",
              front: "#1f2937",
              side: "#111827",
              stroke: "#000"
            }, m.id, ctTopZ);
            const cTopZ = cBox && cBox.top ? cBox.top.avgZ + 0.05 : ctTopZ;
            const burners = is2Burner
              ? [[0.3, 0.5], [0.7, 0.5]]
              : [[0.28, 0.28], [0.72, 0.28], [0.28, 0.72], [0.72, 0.72]];
            burners.forEach(([fx, fz]) => {
              const bx = cx0 + (cx1 - cx0) * fx;
              const bz = cz0 + (cz1 - cz0) * fz;
              addQuad([[bx - 4.5, y1 + ctH + 1.6, bz - 4.5], [bx + 4.5, y1 + ctH + 1.6, bz - 4.5], [bx + 4.5, y1 + ctH + 1.6, bz + 4.5], [bx - 4.5, y1 + ctH + 1.6, bz + 4.5]], "#374151", "#6b7280", m.id, 1, cTopZ);
            });
          }
        }
      }

      // Doors / Drawers lines + Handles on front face
      const div = Math.max(1, m.divisions || 1);
      const isDrawer = m.type === "base_drawers";
      const isCooktopCombo = m.type === "base_cooktop_combo";
      const frontY0 = y0 + toe;
      const frontY1 = y1;

      if (m.type === "base_towel") {
        // Open niche: no front door
      } else if (openDoors && m.type === "base_corner" && isL && m.wall === "A") {
        const cr = m.cornerReturn || m.depth;
        const innerX = x0 + m.depth;
        const cosO = Math.cos(1.22);
        const sinO = Math.sin(1.22);
        if (x1 > innerX + 4) {
          const dw = x1 - innerX;
          const ox = x1 - dw * cosO;
          const oz = z1 + dw * sinO;
          addQuad([[ox, frontY0, oz], [x1, frontY0, z1], [x1, frontY1, z1], [ox, frontY1, oz]], cabFinish.front, strokeColor, m.id);
        }
        if (cr > m.depth + 4) {
          const dw = cr - m.depth;
          const ox = x0 + m.depth + dw * sinO;
          const oz = cr - dw * cosO;
          addQuad([[ox, frontY0, oz], [x0 + m.depth, frontY0, cr], [x0 + m.depth, frontY1, cr], [ox, frontY1, oz]], cabFinish.front, strokeColor, m.id);
        }
      } else if (openDoors && m.wall === "A") {
        const fz = z1 + 0.3;
        if (isCooktopCombo) {
          const midY = (frontY0 + frontY1) / 2;
          // Top drawer pulled out
          const pullTop = 26;
          addBox(x0 + 2, midY + 1, z1 - 10, x1 - 2, frontY1 - 2, z1 + pullTop - 1, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
          addQuad([[x0, midY + 0.5, z1 + pullTop], [x1, midY + 0.5, z1 + pullTop], [x1, frontY1, z1 + pullTop], [x0, frontY1, z1 + pullTop]], cabFinish.front, strokeColor, m.id);
          // Bottom drawer pulled out (fruteira ventilada)
          const pull = 18;
          addBox(x0 + 2, frontY0 + 1, z1 - 10, x1 - 2, midY - 2, z1 + pull - 1, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
          const dFront = addQuad([[x0, frontY0, z1 + pull], [x1, frontY0, z1 + pull], [x1, midY - 0.5, z1 + pull], [x0, midY - 0.5, z1 + pull]], cabFinish.front, strokeColor, m.id);
          const slotZ = dFront ? dFront.avgZ + 0.05 : null;
          for (let s = 0; s < 3; s++) {
            const sy = frontY0 + 6 + s * 6;
            if (sy + 2.2 < midY - 4) {
              addQuad([[x0 + 6, sy, z1 + pull + 0.3], [x1 - 6, sy, z1 + pull + 0.3], [x1 - 6, sy + 2.2, z1 + pull + 0.3], [x0 + 6, sy + 2.2, z1 + pull + 0.3]], "#1e293b", strokeColor, m.id, 1, slotZ);
            }
          }
        } else if (isDrawer) {
          const stepY = (frontY1 - frontY0) / div;
          for (let i = 0; i < div; i++) {
            const dy0 = frontY0 + i * stepY;
            const dy1 = dy0 + stepY - 1;
            const pull = 24 - i * 3;
            addBox(x0 + 2, dy0 + 1, z1 - 12, x1 - 2, dy1 - 1, z1 + pull - 1, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
            addQuad([[x0 + 1, dy0, z1 + pull], [x1 - 1, dy0, z1 + pull], [x1 - 1, dy1, z1 + pull], [x0 + 1, dy1, z1 + pull]], cabFinish.front, strokeColor, m.id);
          }
        } else if (m.type === "tall_broom") {
          const pull = 36;
          const fx0 = m.flip ? x1 - 4 : x0 + 2;
          const fx1 = m.flip ? x1 - 2 : x0 + 4;
          addBox(fx0, frontY0 + 2, z1 - 22, fx1, frontY1 - 4, z1 + pull - 1, { top: "#e2e8f0", front: "#f1f5f9", side: "#cbd5e1", stroke: strokeColor }, m.id);
          const bx1 = x0 + (x1 - x0) * (m.flip ? 0.55 : 0.45);
          const bx2 = x0 + (x1 - x0) * (m.flip ? 0.28 : 0.72);
          const bh1 = Math.min(frontY1 - 10, frontY0 + 145);
          const bh2 = Math.min(frontY1 - 12, frontY0 + 142);
          addBox(bx1 - 1, frontY0 + 18, z1 + 10, bx1 + 1, bh1, z1 + 12, { top: "#b45309", front: "#d97706", side: "#92400e", stroke: "#78350f" }, m.id);
          addBox(bx1 - 3, frontY0 + 5, z1 + 4, bx1 + 3, frontY0 + 18, z1 + 18, { top: "#334155", front: "#475569", side: "#1e293b", stroke: "#0f172a" }, m.id);
          addBox(bx2 - 1, frontY0 + 22, z1 + 22, bx2 + 1, bh2, z1 + 24, { top: "#64748b", front: "#94a3b8", side: "#475569", stroke: "#334155" }, m.id);
          addBox(bx2 - 3.5, frontY0 + 6, z1 + 16, bx2 + 3.5, frontY0 + 22, z1 + 30, { top: "#0284c7", front: "#38bdf8", side: "#0369a1", stroke: "#075985" }, m.id);
          addQuad([[x0 + 0.5, frontY0, z1 + pull], [x1 - 0.5, frontY0, z1 + pull], [x1 - 0.5, frontY1, z1 + pull], [x0 + 0.5, frontY1, z1 + pull]], cabFinish.front, strokeColor, m.id);
        } else if (m.type === "base_spice") {
          const pull = 26;
          addBox(x0 + 2, frontY0 + 2, z1 - 16, x1 - 2, frontY1 - 4, z1 + pull - 1, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
          addQuad([[x0 + 0.5, frontY0, z1 + pull], [x1 - 0.5, frontY0, z1 + pull], [x1 - 0.5, frontY1, z1 + pull], [x0 + 0.5, frontY1, z1 + pull]], cabFinish.front, strokeColor, m.id);
        } else if (m.type === "upper_microwave") {
          const nicheH = Math.min(42, (y1 - y0) * 0.55);
          const midY = y0 + nicheH;
          const stepX = (x1 - x0) / div;
          const cosO = Math.cos(1.22);
          const sinO = Math.sin(1.22);
          for (let i = 0; i < div; i++) {
            const dx0 = x0 + i * stepX + 0.5;
            const dx1 = x0 + (i + 1) * stepX - 0.5;
            const dw = dx1 - dx0;
            const leftHinge = div === 1 || i % 2 === 0;
            if (leftHinge) {
              const ox = dx0 + dw * cosO;
              const oz = z1 + dw * sinO;
              addQuad([[dx0, midY, z1], [ox, midY, oz], [ox, frontY1, oz], [dx0, frontY1, z1]], cabFinish.front, strokeColor, m.id);
            } else {
              const ox = dx1 - dw * cosO;
              const oz = z1 + dw * sinO;
              addQuad([[ox, midY, oz], [dx1, midY, z1], [dx1, frontY1, z1], [ox, frontY1, oz]], cabFinish.front, strokeColor, m.id);
            }
          }
        } else if (m.type === "upper_flip") {
          const fh = frontY1 - frontY0;
          const oz = fz + fh * Math.sin(1.05);
          const oy = frontY1 - fh * Math.cos(1.05);
          addQuad([[x0 + 0.5, oy, oz], [x1 - 0.5, oy, oz], [x1 - 0.5, frontY1, fz], [x0 + 0.5, frontY1, fz]], cabFinish.front, strokeColor, m.id);
        } else {
          const stepX = (x1 - x0) / div;
          const cosO = Math.cos(1.22);
          const sinO = Math.sin(1.22);
          for (let i = 0; i < div; i++) {
            const dx0 = x0 + i * stepX + 0.5;
            const dx1 = x0 + (i + 1) * stepX - 0.5;
            const dw = dx1 - dx0;
            const leftHinge = div === 1 || i % 2 === 0;
            if (leftHinge) {
              const ox = dx0 + dw * cosO;
              const oz = z1 + dw * sinO;
              addQuad([[dx0, frontY0, z1], [ox, frontY0, oz], [ox, frontY1, oz], [dx0, frontY1, z1]], cabFinish.front, strokeColor, m.id);
            } else {
              const ox = dx1 - dw * cosO;
              const oz = z1 + dw * sinO;
              addQuad([[ox, frontY0, oz], [dx1, frontY0, z1], [dx1, frontY1, z1], [ox, frontY1, oz]], cabFinish.front, strokeColor, m.id);
            }
          }
        }
      } else if (openDoors && m.wall === "B") {
        const fx = x1 + 0.3;
        if (isCooktopCombo) {
          const midY = (frontY0 + frontY1) / 2;
          const pullTop = 26;
          addBox(x1 - 10, midY + 1, z0 + 2, x1 + pullTop - 1, frontY1 - 2, z1 - 2, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
          addQuad([[x1 + pullTop, midY + 0.5, z0], [x1 + pullTop, midY + 0.5, z1], [x1 + pullTop, frontY1, z1], [x1 + pullTop, frontY1, z0]], cabFinish.front, strokeColor, m.id);
          const pull = 18;
          addBox(x1 - 10, frontY0 + 1, z0 + 2, x1 + pull - 1, midY - 2, z1 - 2, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
          const dFront = addQuad([[x1 + pull, frontY0, z0], [x1 + pull, frontY0, z1], [x1 + pull, midY - 0.5, z1], [x1 + pull, midY - 0.5, z0]], cabFinish.front, strokeColor, m.id);
          const slotZ = dFront ? dFront.avgZ + 0.05 : null;
          for (let s = 0; s < 3; s++) {
            const sy = frontY0 + 6 + s * 6;
            if (sy + 2.2 < midY - 4) {
              addQuad([[x1 + pull + 0.3, sy, z0 + 6], [x1 + pull + 0.3, sy, z1 - 6], [x1 + pull + 0.3, sy + 2.2, z1 - 6], [x1 + pull + 0.3, sy + 2.2, z0 + 6]], "#1e293b", strokeColor, m.id, 1, slotZ);
            }
          }
        } else if (isDrawer) {
          const stepY = (frontY1 - frontY0) / div;
          for (let i = 0; i < div; i++) {
            const dy0 = frontY0 + i * stepY;
            const dy1 = dy0 + stepY - 1;
            const pull = 24 - i * 3;
            addBox(x1 - 12, dy0 + 1, z0 + 2, x1 + pull - 1, dy1 - 1, z1 - 2, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
            addQuad([[x1 + pull, dy0, z0 + 1], [x1 + pull, dy0, z1 - 1], [x1 + pull, dy1, z1 - 1], [x1 + pull, dy1, z0 + 1]], cabFinish.front, strokeColor, m.id);
          }
        } else if (m.type === "tall_broom") {
          const pull = 36;
          const fz0 = m.flip ? z1 - 4 : z0 + 2;
          const fz1 = m.flip ? z1 - 2 : z0 + 4;
          addBox(x1 - 22, frontY0 + 2, fz0, x1 + pull - 1, frontY1 - 4, fz1, { top: "#e2e8f0", front: "#f1f5f9", side: "#cbd5e1", stroke: strokeColor }, m.id);
          const bz1 = z0 + (z1 - z0) * (m.flip ? 0.55 : 0.45);
          const bz2 = z0 + (z1 - z0) * (m.flip ? 0.28 : 0.72);
          const bh1 = Math.min(frontY1 - 10, frontY0 + 145);
          const bh2 = Math.min(frontY1 - 12, frontY0 + 142);
          addBox(x1 + 10, frontY0 + 18, bz1 - 1, x1 + 12, bh1, bz1 + 1, { top: "#b45309", front: "#d97706", side: "#92400e", stroke: "#78350f" }, m.id);
          addBox(x1 + 4, frontY0 + 5, bz1 - 3, x1 + 18, frontY0 + 18, bz1 + 3, { top: "#334155", front: "#475569", side: "#1e293b", stroke: "#0f172a" }, m.id);
          addBox(x1 + 22, frontY0 + 22, bz2 - 1, x1 + 24, bh2, bz2 + 1, { top: "#64748b", front: "#94a3b8", side: "#475569", stroke: "#334155" }, m.id);
          addBox(x1 + 16, frontY0 + 6, bz2 - 3.5, x1 + 30, frontY0 + 22, bz2 + 3.5, { top: "#0284c7", front: "#38bdf8", side: "#0369a1", stroke: "#075985" }, m.id);
          addQuad([[x1 + pull, frontY0, z0 + 0.5], [x1 + pull, frontY0, z1 - 0.5], [x1 + pull, frontY1, z1 - 0.5], [x1 + pull, frontY1, z0 + 0.5]], cabFinish.front, strokeColor, m.id);
        } else if (m.type === "base_spice") {
          const pull = 26;
          addBox(x1 - 16, frontY0 + 2, z0 + 2, x1 + pull - 1, frontY1 - 4, z1 - 2, { top: "#f1f5f9", front: cabFinish.front, side: "#e2e8f0", stroke: strokeColor }, m.id);
          addQuad([[x1 + pull, frontY0, z0 + 0.5], [x1 + pull, frontY0, z1 - 0.5], [x1 + pull, frontY1, z1 - 0.5], [x1 + pull, frontY1, z0 + 0.5]], cabFinish.front, strokeColor, m.id);
        } else if (m.type === "upper_microwave") {
          const nicheH = Math.min(42, (y1 - y0) * 0.55);
          const midY = y0 + nicheH;
          const stepZ = (z1 - z0) / div;
          const cosO = Math.cos(1.22);
          const sinO = Math.sin(1.22);
          for (let i = 0; i < div; i++) {
            const dz0 = z0 + i * stepZ + 0.5;
            const dz1 = z0 + (i + 1) * stepZ - 0.5;
            const dw = dz1 - dz0;
            const topHinge = div === 1 || i % 2 === 0;
            if (topHinge) {
              const oz = dz0 + dw * cosO;
              const ox = x1 + dw * sinO;
              addQuad([[x1, midY, dz0], [ox, midY, oz], [ox, frontY1, oz], [x1, frontY1, dz0]], cabFinish.front, strokeColor, m.id);
            } else {
              const oz = dz1 - dw * cosO;
              const ox = x1 + dw * sinO;
              addQuad([[ox, midY, oz], [x1, midY, dz1], [x1, frontY1, dz1], [ox, frontY1, oz]], cabFinish.front, strokeColor, m.id);
            }
          }
        } else if (m.type === "upper_flip") {
          const fh = frontY1 - frontY0;
          const ox = fx + fh * Math.sin(1.05);
          const oy = frontY1 - fh * Math.cos(1.05);
          addQuad([[ox, oy, z0 + 0.5], [ox, oy, z1 - 0.5], [fx, frontY1, z1 - 0.5], [fx, frontY1, z0 + 0.5]], cabFinish.front, strokeColor, m.id);
        } else {
          const stepZ = (z1 - z0) / div;
          const cosO = Math.cos(1.22);
          const sinO = Math.sin(1.22);
          for (let i = 0; i < div; i++) {
            const dz0 = z0 + i * stepZ + 0.5;
            const dz1 = z0 + (i + 1) * stepZ - 0.5;
            const dw = dz1 - dz0;
            const topHinge = div === 1 || i % 2 === 0;
            if (topHinge) {
              const oz = dz0 + dw * cosO;
              const ox = x1 + dw * sinO;
              addQuad([[x1, frontY0, dz0], [ox, frontY0, oz], [ox, frontY1, oz], [x1, frontY1, dz0]], cabFinish.front, strokeColor, m.id);
            } else {
              const oz = dz1 - dw * cosO;
              const ox = x1 + dw * sinO;
              addQuad([[ox, frontY0, oz], [x1, frontY0, dz1], [x1, frontY1, dz1], [ox, frontY1, oz]], cabFinish.front, strokeColor, m.id);
            }
          }
        }
      } else if (m.type === "base_corner" && isL && m.wall === "A") {
        const cr = m.cornerReturn || m.depth;
        const innerX = x0 + m.depth;
        const fz = z1 + 0.3;
        const dAZ = carcassBox && carcassBox.front ? carcassBox.front.avgZ + 0.05 : null;
        const hAZ = carcassBox && carcassBox.front ? carcassBox.front.avgZ + 0.1 : null;
        const dBZ = cornerReturnBox && cornerReturnBox.right ? cornerReturnBox.right.avgZ + 0.05 : null;
        const hBZ = cornerReturnBox && cornerReturnBox.right ? cornerReturnBox.right.avgZ + 0.1 : null;
        if (x1 > innerX + 4) {
          addQuad([[innerX, frontY0, fz], [x1, frontY0, fz], [x1, frontY1, fz], [innerX, frontY1, fz]], cabFinish.front, strokeColor, m.id, 1, dAZ);
          const hx = innerX + 3;
          const hy0 = frontY1 - 18;
          addQuad([[hx, hy0, fz + 0.4], [hx + 1.5, hy0, fz + 0.4], [hx + 1.5, hy0 + 12, fz + 0.4], [hx, hy0 + 12, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hAZ);
        }
        if (cr > m.depth + 4) {
          const fx = x0 + m.depth + 0.3;
          addQuad([[fx, frontY0, z1], [fx, frontY0, cr], [fx, frontY1, cr], [fx, frontY1, z1]], cabFinish.front, strokeColor, m.id, 1, dBZ);
          const hz = z1 + 3;
          const hy0 = frontY1 - 18;
          addQuad([[fx + 0.4, hy0, hz], [fx + 0.4, hy0, hz + 1.5], [fx + 0.4, hy0 + 12, hz + 1.5], [fx + 0.4, hy0 + 12, hz]], hdlFinish.color, hdlFinish.color, m.id, 1, hBZ);
        }
      } else if (m.wall === "A") {
        const fz = z1 + 0.3;
        const dZ = carcassBox && carcassBox.front ? carcassBox.front.avgZ + 0.05 : null;
        const hZ = carcassBox && carcassBox.front ? carcassBox.front.avgZ + 0.1 : null;
        if (m.type === "upper_microwave") {
          const nicheH = Math.min(42, (y1 - y0) * 0.55);
          const midY = y0 + nicheH;
          const stepX = (x1 - x0) / div;
          for (let i = 0; i < div; i++) {
            const dx0 = x0 + i * stepX;
            const dx1 = x0 + (i + 1) * stepX;
            addQuad([[dx0, midY, fz], [dx1, midY, fz], [dx1, frontY1, fz], [dx0, frontY1, fz]], cabFinish.front, strokeColor, m.id, 1, dZ);
            const hx = i % 2 === 0 ? dx1 - 4 : dx0 + 3;
            const hy0 = midY + 5;
            const hh = Math.min(12, Math.max(5, frontY1 - midY - 8));
            addQuad([[hx, hy0, fz + 0.4], [hx + 1.5, hy0, fz + 0.4], [hx + 1.5, hy0 + hh, fz + 0.4], [hx, hy0 + hh, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
          }
          const mwBox = addBox(x0 + 3, y0 + 2, z0 + 2, x1 - 3, midY - 3, z1 + 0.5, { top: "#334155", front: "#1e293b", side: "#0f172a", stroke: "#0f172a" }, m.id, dZ);
          const mwZ = mwBox && mwBox.front ? mwBox.front.avgZ + 0.05 : hZ;
          addQuad([[x0 + 5, y0 + 5, z1 + 0.8], [x1 - 14, y0 + 5, z1 + 0.8], [x1 - 14, midY - 6, z1 + 0.8], [x0 + 5, midY - 6, z1 + 0.8]], "#0f172a", "#475569", m.id, 1, mwZ);
          addQuad([[x1 - 12, y0 + 5, z1 + 0.8], [x1 - 5, y0 + 5, z1 + 0.8], [x1 - 5, midY - 6, z1 + 0.8], [x1 - 12, midY - 6, z1 + 0.8]], "#334155", "#64748b", m.id, 1, mwZ);
        } else if (isCooktopCombo) {
          const midY = (frontY0 + frontY1) / 2;
          const midX = (x0 + x1) / 2;
          addQuad([[x0, midY, fz], [x1, midY, fz], [x1, frontY1, fz], [x0, frontY1, fz]], cabFinish.front, strokeColor, m.id, 1, dZ);
          const hyTop = frontY1 - 6;
          addQuad([[midX - 8, hyTop, fz + 0.4], [midX + 8, hyTop, fz + 0.4], [midX + 8, hyTop + 1.5, fz + 0.4], [midX - 8, hyTop + 1.5, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
          addQuad([[x0, frontY0, fz], [x1, frontY0, fz], [x1, midY, fz], [x0, midY, fz]], cabFinish.front, strokeColor, m.id, 1, dZ);
          for (let s = 0; s < 3; s++) {
            const sy = frontY0 + 6 + s * 6;
            if (sy + 2.2 < midY - 8) {
              addQuad([[x0 + 6, sy, fz + 0.3], [x1 - 6, sy, fz + 0.3], [x1 - 6, sy + 2.2, fz + 0.3], [x0 + 6, sy + 2.2, fz + 0.3]], "#1e293b", strokeColor, m.id, 1, hZ);
            }
          }
          const hyBot = midY - 6;
          addQuad([[midX - 8, hyBot, fz + 0.4], [midX + 8, hyBot, fz + 0.4], [midX + 8, hyBot + 1.5, fz + 0.4], [midX - 8, hyBot + 1.5, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
        } else if (isDrawer) {
          const stepY = (frontY1 - frontY0) / div;
          for (let i = 0; i < div; i++) {
            const dy0 = frontY0 + i * stepY;
            const dy1 = dy0 + stepY;
            addQuad([[x0, dy0, fz], [x1, dy0, fz], [x1, dy1, fz], [x0, dy1, fz]], cabFinish.front, strokeColor, m.id, 1, dZ);
            const midX = (x0 + x1) / 2;
            const hy = dy0 + stepY * 0.65;
            addQuad([[midX - 8, hy, fz + 0.4], [midX + 8, hy, fz + 0.4], [midX + 8, hy + 1.5, fz + 0.4], [midX - 8, hy + 1.5, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
          }
        } else {
          const stepX = (x1 - x0) / div;
          for (let i = 0; i < div; i++) {
            const dx0 = x0 + i * stepX;
            const dx1 = x0 + (i + 1) * stepX;
            addQuad([[dx0, frontY0, fz], [dx1, frontY0, fz], [dx1, frontY1, fz], [dx0, frontY1, fz]], cabFinish.front, strokeColor, m.id, 1, dZ);
            if (m.type === "base_spice" || m.type === "base_towel") {
              const midX = (dx0 + dx1) / 2;
              const hw = Math.min(5, (dx1 - dx0) * 0.25);
              const hy = frontY1 - 7;
              addQuad([[midX - hw, hy, fz + 0.4], [midX + hw, hy, fz + 0.4], [midX + hw, hy + 1.5, fz + 0.4], [midX - hw, hy + 1.5, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
            } else {
              const hx = (m.type === "tall_broom" && m.flip) ? dx0 + 3 : (i % 2 === 0 ? dx1 - 4 : dx0 + 3);
              const hy0 = m.tier === "upper" ? frontY0 + 6 : frontY1 - 18;
              addQuad([[hx, hy0, fz + 0.4], [hx + 1.5, hy0, fz + 0.4], [hx + 1.5, hy0 + 12, fz + 0.4], [hx, hy0 + 12, fz + 0.4]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
            }
          }
        }
      } else {
        const fx = x1 + 0.3;
        const dZ = carcassBox && carcassBox.right ? carcassBox.right.avgZ + 0.05 : null;
        const hZ = carcassBox && carcassBox.right ? carcassBox.right.avgZ + 0.1 : null;
        if (m.type === "upper_microwave") {
          const nicheH = Math.min(42, (y1 - y0) * 0.55);
          const midY = y0 + nicheH;
          const stepZ = (z1 - z0) / div;
          for (let i = 0; i < div; i++) {
            const dz0 = z0 + i * stepZ;
            const dz1 = z0 + (i + 1) * stepZ;
            addQuad([[fx, midY, dz0], [fx, midY, dz1], [fx, frontY1, dz1], [fx, frontY1, dz0]], cabFinish.front, strokeColor, m.id, 1, dZ);
            const hz = i % 2 === 0 ? dz1 - 4 : dz0 + 3;
            const hy0 = midY + 5;
            const hh = Math.min(12, Math.max(5, frontY1 - midY - 8));
            addQuad([[fx + 0.4, hy0, hz], [fx + 0.4, hy0, hz + 1.5], [fx + 0.4, hy0 + hh, hz + 1.5], [fx + 0.4, hy0 + hh, hz]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
          }
          const mwBox = addBox(x0 + 2, y0 + 2, z0 + 3, x1 + 0.5, midY - 3, z1 - 3, { top: "#334155", front: "#1e293b", side: "#0f172a", stroke: "#0f172a" }, m.id, dZ);
          const mwZ = mwBox && mwBox.right ? mwBox.right.avgZ + 0.05 : hZ;
          addQuad([[x1 + 0.8, y0 + 5, z0 + 5], [x1 + 0.8, y0 + 5, z1 - 14], [x1 + 0.8, midY - 6, z1 - 14], [x1 + 0.8, midY - 6, z0 + 5]], "#0f172a", "#475569", m.id, 1, mwZ);
          addQuad([[x1 + 0.8, y0 + 5, z1 - 12], [x1 + 0.8, y0 + 5, z1 - 5], [x1 + 0.8, midY - 6, z1 - 5], [x1 + 0.8, midY - 6, z1 - 12]], "#334155", "#64748b", m.id, 1, mwZ);
        } else if (isCooktopCombo) {
          const midY = (frontY0 + frontY1) / 2;
          const midZ = (z0 + z1) / 2;
          addQuad([[fx, midY, z0], [fx, midY, z1], [fx, frontY1, z1], [fx, frontY1, z0]], cabFinish.front, strokeColor, m.id, 1, dZ);
          const hyTop = frontY1 - 6;
          addQuad([[fx + 0.4, hyTop, midZ - 8], [fx + 0.4, hyTop, midZ + 8], [fx + 0.4, hyTop + 1.5, midZ + 8], [fx + 0.4, hyTop + 1.5, midZ - 8]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
          addQuad([[fx, frontY0, z0], [fx, frontY0, z1], [fx, midY, z1], [fx, midY, z0]], cabFinish.front, strokeColor, m.id, 1, dZ);
          for (let s = 0; s < 3; s++) {
            const sy = frontY0 + 6 + s * 6;
            if (sy + 2.2 < midY - 8) {
              addQuad([[fx + 0.3, sy, z0 + 6], [fx + 0.3, sy, z1 - 6], [fx + 0.3, sy + 2.2, z1 - 6], [fx + 0.3, sy + 2.2, z0 + 6]], "#1e293b", strokeColor, m.id, 1, hZ);
            }
          }
          const hyBot = midY - 6;
          addQuad([[fx + 0.4, hyBot, midZ - 8], [fx + 0.4, hyBot, midZ + 8], [fx + 0.4, hyBot + 1.5, midZ + 8], [fx + 0.4, hyBot + 1.5, midZ - 8]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
        } else if (isDrawer) {
          const stepY = (frontY1 - frontY0) / div;
          for (let i = 0; i < div; i++) {
            const dy0 = frontY0 + i * stepY;
            const dy1 = dy0 + stepY;
            addQuad([[fx, dy0, z0], [fx, dy0, z1], [fx, dy1, z1], [fx, dy1, z0]], cabFinish.front, strokeColor, m.id, 1, dZ);
            const midZ = (z0 + z1) / 2;
            const hy = dy0 + stepY * 0.65;
            addQuad([[fx + 0.4, hy, midZ - 8], [fx + 0.4, hy, midZ + 8], [fx + 0.4, hy + 1.5, midZ + 8], [fx + 0.4, hy + 1.5, midZ - 8]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
          }
        } else {
          const stepZ = (z1 - z0) / div;
          for (let i = 0; i < div; i++) {
            const dz0 = z0 + i * stepZ;
            const dz1 = z0 + (i + 1) * stepZ;
            addQuad([[fx, frontY0, dz0], [fx, frontY0, dz1], [fx, frontY1, dz1], [fx, frontY1, dz0]], cabFinish.front, strokeColor, m.id, 1, dZ);
            if (m.type === "base_spice" || m.type === "base_towel") {
              const midZ = (dz0 + dz1) / 2;
              const hw = Math.min(5, (dz1 - dz0) * 0.25);
              const hy = frontY1 - 7;
              addQuad([[fx + 0.4, hy, midZ - hw], [fx + 0.4, hy, midZ + hw], [fx + 0.4, hy + 1.5, midZ + hw], [fx + 0.4, hy + 1.5, midZ - hw]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
            } else {
              const hz = (m.type === "tall_broom" && m.flip) ? dz0 + 3 : (i % 2 === 0 ? dz1 - 4 : dz0 + 3);
              const hy0 = m.tier === "upper" ? frontY0 + 6 : frontY1 - 18;
              addQuad([[fx + 0.4, hy0, hz], [fx + 0.4, hy0, hz + 1.5], [fx + 0.4, hy0 + 12, hz + 1.5], [fx + 0.4, hy0 + 12, hz]], hdlFinish.color, hdlFinish.color, m.id, 1, hZ);
            }
          }
        }
      }
    }

    // Painter's sort back-to-front (smaller Z is further when camera is at +Z)
    faces.sort((a, b) => a.avgZ - b.avgZ);

    for (const f of faces) {
      ctx.beginPath();
      ctx.moveTo(f.proj[0].x, f.proj[0].y);
      for (let i = 1; i < f.proj.length; i++) {
        ctx.lineTo(f.proj[i].x, f.proj[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
      ctx.strokeStyle = f.stroke;
      ctx.lineWidth = f.lineWidth;
      ctx.stroke();

      if (collectHitRegions && f.moduleId) {
        hitRegions.push({ id: f.moduleId, poly: f.proj });
      }
    }

    // Dimension lines & per-module blueprint cotas in 3D
    const showDims = opts.showDimensions !== undefined ? opts.showDimensions : state.showDimensions;
    if (showDims) {
      for (const m of activeModules) {
        const isSelected = m.id === selectedId;
        const color = isSelected ? "#2563eb" : "#475569";
        const isElevated = m.tier === "upper" || m.tier === "window";
        const faceD = m.tier === "window" ? 3 : m.depth;

        if (m.wall === "A") {
          const yLine = isElevated ? m.elevation + m.height + 7 : 1;
          const zLine = isElevated ? faceD + 2 : faceD + 10;
          draw3DDimension(
            project,
            [m.x, yLine, zLine],
            [m.x + m.width, yLine, zLine],
            `${m.width} cm`,
            { color, highlight: isSelected, tickFrom: isElevated ? [m.x, m.elevation + m.height, faceD] : [m.x, 0, faceD], tickTo: isElevated ? [m.x + m.width, m.elevation + m.height, faceD] : [m.x + m.width, 0, faceD] }
          );
          draw3DDimension(
            project,
            [m.x + 3, m.elevation, faceD + 5],
            [m.x + 3, m.elevation + m.height, faceD + 5],
            `${m.height} cm`,
            {
              color,
              highlight: isSelected,
              tickFrom: [m.x + 3, m.elevation, faceD],
              tickTo: [m.x + 3, m.elevation + m.height, faceD]
            }
          );
          if (isSelected && m.tier !== "window") {
            draw3DDimension(
              project,
              [m.x + m.width + 6, m.elevation, 0],
              [m.x + m.width + 6, m.elevation, m.depth],
              `P:${m.depth}`,
              { color: "#2563eb", highlight: true }
            );
          }
        } else {
          const yLine = isElevated ? m.elevation + m.height + 7 : 1;
          const xLine = isElevated ? faceD + 2 : faceD + 10;
          draw3DDimension(
            project,
            [xLine, yLine, m.x],
            [xLine, yLine, m.x + m.width],
            `${m.width} cm`,
            { color, highlight: isSelected, tickFrom: isElevated ? [faceD, m.elevation + m.height, m.x] : [faceD, 0, m.x], tickTo: isElevated ? [faceD, m.elevation + m.height, m.x + m.width] : [faceD, 0, m.x + m.width] }
          );
          draw3DDimension(
            project,
            [faceD + 5, m.elevation, m.x + 3],
            [faceD + 5, m.elevation + m.height, m.x + 3],
            `${m.height} cm`,
            {
              color,
              highlight: isSelected,
              tickFrom: [faceD, m.elevation, m.x + 3],
              tickTo: [faceD, m.elevation + m.height, m.x + 3]
            }
          );
          if (isSelected && m.tier !== "window") {
            draw3DDimension(
              project,
              [0, m.elevation, m.x + m.width + 6],
              [m.depth, m.elevation, m.x + m.width + 6],
              `P:${m.depth}`,
              { color: "#2563eb", highlight: true }
            );
          }
        }
      }

      if (showWallDims) {
        draw3DDimension(project, [0, 0, -14], [wallA, 0, -14], `${wallA} cm`, { color: "#1d4ed8", highlight: true });
        if (isL) {
          draw3DDimension(project, [-14, 0, 0], [-14, 0, wallB], `${wallB} cm`, { color: "#1d4ed8", highlight: true });
        }
        draw3DDimension(project, [wallA + 10, 0, 0], [wallA + 10, ceil, 0], `${ceil} cm`, { color: "#1d4ed8", highlight: true });
      }
    }
  }

  function draw3DDimension(project, p1, p2, label, opts = {}) {
    const a = project(p1[0], p1[1], p1[2]);
    const b = project(p2[0], p2[1], p2[2]);
    if (!a || !b) return;
    const color = opts.color || "#2563eb";
    const highlight = Boolean(opts.highlight);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = highlight ? 1.5 : 1.1;

    // Extension lines from cabinet corners if provided
    if (opts.tickFrom && opts.tickTo) {
      const tf = project(opts.tickFrom[0], opts.tickFrom[1], opts.tickFrom[2]);
      const tt = project(opts.tickTo[0], opts.tickTo[1], opts.tickTo[2]);
      ctx.save();
      ctx.strokeStyle = "rgba(100, 116, 139, 0.5)";
      ctx.lineWidth = 0.8;
      if (tf) {
        ctx.beginPath();
        ctx.moveTo(tf.x, tf.y);
        ctx.lineTo(a.x, a.y);
        ctx.stroke();
      }
      if (tt) {
        ctx.beginPath();
        ctx.moveTo(tt.x, tt.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Main dimension line
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    // Perpendicular end ticks
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 4;
    const ny = (dx / len) * 4;
    ctx.beginPath();
    ctx.moveTo(a.x - nx, a.y - ny);
    ctx.lineTo(a.x + nx, a.y + ny);
    ctx.moveTo(b.x - nx, b.y - ny);
    ctx.lineTo(b.x + nx, b.y + ny);
    ctx.stroke();

    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    ctx.font = highlight ? "bold 10px sans-serif" : "600 9.5px sans-serif";
    const tw = ctx.measureText(label).width;
    const pw = tw + 8;
    const ph = 15;
    ctx.fillStyle = highlight ? "#eff6ff" : "rgba(255,255,255,0.92)";
    ctx.fillRect(mx - pw / 2, my - ph / 2, pw, ph);
    ctx.strokeRect(mx - pw / 2, my - ph / 2, pw, ph);
    ctx.fillStyle = highlight ? "#1e40af" : "#1e293b";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, mx, my + 0.5);
    ctx.restore();
  }

  // --- 2D PLAN VIEW (PLANTA BAIXA) ---
  function renderPlan2D(w, h) {
    const isL = state.layout === "L";
    const wallA = state.settings.wallALength;
    const wallB = isL ? state.settings.wallBLength : 100;
    const scale = (Math.min(w - 140, h - 140) / Math.max(wallA, wallB)) * camera.zoom;

    const ox = (w - wallA * scale) / 2 + camera.panX;
    const oy = (h - wallB * scale) / 2 + camera.panY;

    // Grid
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 0.5;
    const step = 50 * scale;
    for (let x = ox % step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = oy % step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();

    // Walls (15cm thickness visual)
    const wallThick = 12 * scale;
    ctx.fillStyle = "#334155";
    ctx.fillRect(ox - wallThick, oy - wallThick, wallA * scale + wallThick, wallThick);
    if (isL) {
      ctx.fillRect(ox - wallThick, oy, wallThick, wallB * scale);
    }

    const { cab: cabFinish } = getFinishes();
    const { conflictIds } = analyzeProject();
    const activeModules = state.modules.filter((m) => isL || m.wall === "A");

    // Draw base & tall first, then upper dashed, then windows on wall
    const ordered = [...activeModules].sort((a, b) => {
      const rank = (t) => (t === "window" ? 2 : t === "upper" ? 1 : 0);
      return rank(a.tier) - rank(b.tier);
    });

    for (const m of ordered) {
      const isSelected = m.id === state.selectedId;
      const isConflict = conflictIds.has(m.id);
      let rx, ry, rw, rh;
      if (m.tier === "window") {
        if (m.wall === "A") {
          rx = ox + m.x * scale;
          ry = oy - wallThick;
          rw = m.width * scale;
          rh = wallThick;
        } else {
          rx = ox - wallThick;
          ry = oy + m.x * scale;
          rw = wallThick;
          rh = m.width * scale;
        }
        ctx.save();
        ctx.fillStyle = "#bae6fd";
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : "#0284c7";
        ctx.lineWidth = isSelected ? 2.5 : 1.5;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
        // Center glass line
        ctx.beginPath();
        if (m.wall === "A") {
          ctx.moveTo(rx, ry + rh / 2);
          ctx.lineTo(rx + rw, ry + rh / 2);
        } else {
          ctx.moveTo(rx + rw / 2, ry);
          ctx.lineTo(rx + rw / 2, ry + rh);
        }
        ctx.stroke();
        ctx.restore();

        hitRegions.push({
          id: m.id,
          poly: [
            { x: rx, y: ry },
            { x: rx + rw, y: ry },
            { x: rx + rw, y: ry + rh },
            { x: rx, y: ry + rh }
          ]
        });
        continue;
      }

      if (m.wall === "A") {
        rx = ox + m.x * scale;
        ry = oy;
        rw = m.width * scale;
        rh = m.depth * scale;
      } else {
        rx = ox;
        ry = oy + m.x * scale;
        rw = m.depth * scale;
        rh = m.width * scale;
      }

      ctx.save();
      if (m.tier === "upper") {
        ctx.setLineDash([5, 4]);
        ctx.fillStyle = isConflict ? "rgba(220, 38, 38, 0.12)" : "rgba(37, 99, 235, 0.08)";
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : "#3b82f6";
        ctx.lineWidth = isSelected || isConflict ? 2.5 : 1.5;
      } else {
        ctx.fillStyle = m.type === "appliance_fridge" ? "#cbd5e1" : cabFinish.front;
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : "#0f172a";
        ctx.lineWidth = isSelected || isConflict ? 2.5 : 1.2;
      }

      if (m.type === "base_corner" && isL && m.wall === "A" && (m.cornerReturn || m.depth) > m.depth) {
        const cr = (m.cornerReturn || m.depth) * scale;
        const pts = [
          { x: rx, y: ry },
          { x: rx + rw, y: ry },
          { x: rx + rw, y: ry + rh },
          { x: rx + rh, y: ry + rh },
          { x: rx + rh, y: ry + cr },
          { x: rx, y: ry + cr }
        ];
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        hitRegions.push({ id: m.id, poly: pts });
        continue;
      }

      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);

      // Sink / Cooktop symbol
      if (m.type === "base_sink") {
        ctx.strokeStyle = "#475569";
        ctx.strokeRect(rx + rw * 0.2, ry + rh * 0.2, rw * 0.6, rh * 0.6);
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.arc(rx + rw / 2, ry + rh / 2, Math.max(1.5, 2.2 * scale), 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(rx + rw / 2, ry + rh * 0.12);
        ctx.lineTo(rx + rw / 2, ry + rh * 0.35);
        ctx.stroke();
      } else if (m.type === "base_cooktop" || m.type === "base_cooktop_combo") {
        ctx.fillStyle = "#1e293b";
        const r = Math.min(rw, rh) * 0.12;
        if (m.type === "base_cooktop_combo") {
          const isWallA = m.wall === "A";
          const pw = isWallA ? Math.min(rw * 0.45, rh * 0.55) : rw * 0.82;
          const ph = isWallA ? rh * 0.82 : Math.min(rh * 0.45, rw * 0.55);
          ctx.strokeStyle = "#1e293b";
          ctx.strokeRect(rx + (rw - pw) / 2, ry + (rh - ph) / 2, pw, ph);
          const pts = isWallA ? [[0.5, 0.3], [0.5, 0.7]] : [[0.3, 0.5], [0.7, 0.5]];
          pts.forEach(([fx, fy]) => {
            ctx.beginPath();
            ctx.arc(rx + rw * fx, ry + rh * fy, r, 0, Math.PI * 2);
            ctx.fill();
          });
        } else {
          [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]].forEach(([fx, fy]) => {
            ctx.beginPath();
            ctx.arc(rx + rw * fx, ry + rh * fy, r, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }

      // Label
      ctx.setLineDash([]);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (rw > 34 && rh > 20) {
        ctx.fillText(`${m.width}cm`, rx + rw / 2, ry + rh / 2 + (m.tier === "upper" ? 10 : 0));
      }
      ctx.restore();

      hitRegions.push({
        id: m.id,
        poly: [
          { x: rx, y: ry },
          { x: rx + rw, y: ry },
          { x: rx + rw, y: ry + rh },
          { x: rx, y: ry + rh }
        ]
      });
    }

    if (state.showDimensions) {
      for (const m of activeModules) {
        if (m.tier === "upper") continue;
        if (m.wall === "A") {
          const yDim = oy + m.depth * scale + 14;
          draw2DDim(ox + m.x * scale, yDim, ox + (m.x + m.width) * scale, yDim, `${m.width}`, false, true);
        } else {
          const xDim = ox + m.depth * scale + 14;
          draw2DDim(xDim, oy + m.x * scale, xDim, oy + (m.x + m.width) * scale, `${m.width}`, true, true);
        }
      }
      draw2DDim(ox, oy - wallThick - 18, ox + wallA * scale, oy - wallThick - 18, `${t("wallA")}: ${wallA} cm`);
      if (isL) {
        draw2DDim(ox - wallThick - 22, oy, ox - wallThick - 22, oy + wallB * scale, `${t("wallB")}: ${wallB} cm`, true);
      }
    }
  }

  // --- 2D FRONT ELEVATION ---
  function renderFront2D(w, h) {
    const wall = state.layout === "linear" ? "A" : state.frontWall;
    const wallLen = wall === "A" ? state.settings.wallALength : state.settings.wallBLength;
    const ceil = state.settings.ceilingHeight;

    const scale = (Math.min((w - 140) / wallLen, (h - 120) / ceil)) * camera.zoom;
    const ox = (w - wallLen * scale) / 2 + camera.panX;
    const oy = (h + ceil * scale) / 2 + camera.panY; // floor Y

    // Wall background
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2;
    ctx.fillRect(ox, oy - ceil * scale, wallLen * scale, ceil * scale);
    ctx.strokeRect(ox, oy - ceil * scale, wallLen * scale, ceil * scale);

    const { cab: cabFinish, cnt: cntFinish } = getFinishes();
    const { conflictIds } = analyzeProject();
    const mods = state.modules.filter((m) => m.wall === wall);

    for (const m of mods) {
      const isSelected = m.id === state.selectedId;
      const isConflict = conflictIds.has(m.id);
      const rx = ox + m.x * scale;
      const rw = m.width * scale;
      const rh = m.height * scale;
      const ry = oy - (m.elevation + m.height) * scale;

      ctx.save();
      if (m.tier === "window") {
        ctx.fillStyle = "#e0f2fe";
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : "#0284c7";
        ctx.lineWidth = isSelected ? 2.5 : 1.8;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
        ctx.beginPath();
        ctx.moveTo(rx + rw / 2, ry);
        ctx.lineTo(rx + rw / 2, ry + rh);
        ctx.stroke();
      } else if (m.type === "upper_shelves") {
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : "#94a3b8";
        ctx.lineWidth = isSelected || isConflict ? 2 : 1;
        ctx.strokeRect(rx, ry, rw, rh);
        ctx.restore();
        const count = Math.max(1, m.divisions || 3);
        const plankH = Math.max(2, 2.2 * scale);
        const span = Math.max(1, rh - plankH);
        ctx.fillStyle = cabFinish.front;
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : cabFinish.border;
        ctx.lineWidth = 1.2;
        for (let i = 0; i < count; i++) {
          const py = count === 1 ? ry + rh - plankH : ry + (span * i) / (count - 1);
          ctx.fillRect(rx, py, rw, plankH);
          ctx.strokeRect(rx, py, rw, plankH);
        }
      } else if (m.type === "upper_microwave") {
        ctx.fillStyle = cabFinish.front;
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : cabFinish.border;
        ctx.lineWidth = isSelected || isConflict ? 2.5 : 1.2;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
        const nicheH = rh * 0.55;
        const mwY = ry + rh - nicheH;
        ctx.beginPath();
        ctx.moveTo(rx, mwY);
        ctx.lineTo(rx + rw, mwY);
        const div = Math.max(1, m.divisions || 2);
        for (let i = 1; i < div; i++) {
          const dx = rx + (rw * i) / div;
          ctx.moveTo(dx, ry);
          ctx.lineTo(dx, mwY);
        }
        ctx.stroke();
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(rx + 3, mwY + 3, Math.max(4, rw - 6), Math.max(4, nicheH - 6));
      } else {
        ctx.fillStyle = m.type === "appliance_fridge" ? "#cbd5e1" : m.type === "upper_hood" ? "#94a3b8" : cabFinish.front;
        ctx.strokeStyle = isConflict ? "#dc2626" : isSelected ? "#2563eb" : cabFinish.border;
        ctx.lineWidth = isSelected || isConflict ? 2.5 : 1.2;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeRect(rx, ry, rw, rh);
      }

      // Toe kick
      if (m.tier === "base") {
        const toeH = state.settings.toeKick * scale;
        ctx.fillStyle = "#334155";
        ctx.fillRect(rx, ry + rh - toeH, rw, toeH);
        if (m.type === "base_towel") {
          const pad = Math.max(2, 2 * scale);
          ctx.fillStyle = cabFinish.body;
          ctx.fillRect(rx + pad, ry + pad, Math.max(1, rw - pad * 2), Math.max(1, rh - toeH - pad * 2));
          ctx.fillStyle = "#475569";
          const rodY = ry + pad + 4 * scale;
          ctx.beginPath();
          ctx.arc(rx + rw * 0.35, rodY, Math.max(1.5, 1.5 * scale), 0, Math.PI * 2);
          ctx.arc(rx + rw * 0.65, rodY, Math.max(1.5, 1.5 * scale), 0, Math.PI * 2);
          ctx.fill();
        } else if (m.type === "base_cooktop_combo") {
          const midY = ry + (rh - toeH) / 2;
          ctx.strokeStyle = cabFinish.border;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(rx, midY);
          ctx.lineTo(rx + rw, midY);
          ctx.stroke();
          ctx.fillStyle = "#334155";
          const botH = (ry + rh - toeH) - midY;
          for (let s = 1; s <= 3; s++) {
            const sy = midY + (botH * s) / 4;
            ctx.fillRect(rx + 6 * scale, sy, Math.max(4, rw - 12 * scale), Math.max(1.5, 2 * scale));
          }
        }
      }

      // Countertop
      if (m.hasCounter) {
        const ctH = 4 * scale;
        ctx.fillStyle = cntFinish.color;
        ctx.fillRect(rx, ry - ctH, rw, ctH);
        if (m.type === "base_sink") {
          const cx = rx + rw / 2;
          const cyTop = ry - ctH;
          ctx.save();
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = Math.max(1.5, 2.2 * scale);
          ctx.beginPath();
          ctx.moveTo(cx, cyTop);
          ctx.lineTo(cx, cyTop - 18 * scale);
          ctx.arc(cx + 5 * scale, cyTop - 18 * scale, 5 * scale, Math.PI, 0, false);
          ctx.lineTo(cx + 10 * scale, cyTop - 13 * scale);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Label
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (rw > 36) {
        ctx.fillText(`${displayModName(m)}`, rx + rw / 2, ry + rh / 2 - 6);
        ctx.font = "10px sans-serif";
        ctx.fillText(`${m.width}×${m.height}`, rx + rw / 2, ry + rh / 2 + 7);
      }
      ctx.restore();

      hitRegions.push({
        id: m.id,
        poly: [
          { x: rx, y: ry },
          { x: rx + rw, y: ry },
          { x: rx + rw, y: ry + rh },
          { x: rx, y: ry + rh }
        ]
      });
    }

    if (state.showDimensions) {
      for (const m of mods) {
        const rx = ox + m.x * scale;
        const rw = m.width * scale;
        const rh = m.height * scale;
        const ry = oy - (m.elevation + m.height) * scale;
        if (m.tier === "upper") {
          draw2DDim(rx, ry - 10, rx + rw, ry - 10, `${m.width}`, false, true);
        } else {
          draw2DDim(rx, oy + 10, rx + rw, oy + 10, `${m.width}`, false, true);
        }
        if (rw > 26 && rh > 24) {
          draw2DDim(rx + 10, ry, rx + 10, ry + rh, `${m.height}`, true, true);
        }
      }
      draw2DDim(ox, oy + 28, ox + wallLen * scale, oy + 28, `${wall === "A" ? t("wallA") : t("wallB")}: ${wallLen} cm`);
      draw2DDim(ox - 24, oy - ceil * scale, ox - 24, oy, `${t("ceilingLabel")}: ${ceil} cm`, true);
    }
  }

  function draw2DDim(x1, y1, x2, y2, text, vertical = false, compact = false) {
    ctx.save();
    ctx.strokeStyle = compact ? "#475569" : "#2563eb";
    ctx.lineWidth = compact ? 1 : 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    ctx.translate(mx, my);
    if (vertical) ctx.rotate(-Math.PI / 2);
    ctx.font = compact ? "600 9.5px sans-serif" : "bold 11px sans-serif";
    const tw = ctx.measureText(text).width;
    const bw = compact ? tw + 8 : 90;
    const bh = compact ? 14 : 18;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
    ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
    ctx.fillStyle = compact ? "#1e293b" : "#1e40af";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }

  // ==================== INTERACTION & HIT-TEST ====================

  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x, yi = poly[i].y;
      const xj = poly[j].x, yj = poly[j].y;
      const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  const activePointers = new Map();
  let pinchStartDist = 0;
  let pinchStartZoom = 1;

  function getPinchDistance() {
    const pts = Array.from(activePointers.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }

  function onCanvasPointerDown(e) {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch (_) {
      // ignore
    }
    if (activePointers.size === 1) {
      camera.isDragging = true;
      camera.lastX = e.clientX;
      camera.lastY = e.clientY;
      camera.moved = false;
    } else if (activePointers.size === 2) {
      camera.isDragging = false;
      camera.moved = true;
      pinchStartDist = getPinchDistance() || 1;
      pinchStartZoom = camera.zoom;
    }
  }

  function onCanvasPointerMove(e) {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
      const dist = getPinchDistance();
      if (pinchStartDist > 0 && dist > 0) {
        camera.zoom = Math.max(0.45, Math.min(2.6, pinchStartZoom * (dist / pinchStartDist)));
        renderCanvas();
      }
      return;
    }

    if (!camera.isDragging) return;
    const dx = e.clientX - camera.lastX;
    const dy = e.clientY - camera.lastY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) camera.moved = true;
    camera.lastX = e.clientX;
    camera.lastY = e.clientY;

    if (state.viewMode === "3d") {
      camera.yaw -= dx * 0.008;
      camera.pitch = Math.max(-0.15, Math.min(1.25, camera.pitch + dy * 0.008));
    } else {
      camera.panX += dx;
      camera.panY += dy;
    }
    renderCanvas();
  }

  function onCanvasPointerUp(e) {
    const wasSingle = activePointers.size === 1 && activePointers.has(e.pointerId);
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) {
      camera.isDragging = false;
    }
    if (wasSingle && !camera.moved && e.target === canvas) {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      for (let i = hitRegions.length - 1; i >= 0; i--) {
        if (pointInPoly(px, py, hitRegions[i].poly)) {
          state.selectedId = hitRegions[i].id;
          renderAll();
          return;
        }
      }
      state.selectedId = null;
      renderAll();
    }
  }

  function onCanvasPointerCancel(e) {
    activePointers.delete(e.pointerId);
    if (activePointers.size === 0) {
      camera.isDragging = false;
    }
  }

  function onCanvasWheel(e) {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.08 : 0.92;
    camera.zoom = Math.max(0.45, Math.min(2.6, camera.zoom * factor));
    renderCanvas();
  }

  // ==================== EXPORT / IMPORT ====================

  function exportJson() {
    const data = JSON.stringify(
      { layout: state.layout, settings: state.settings, modules: state.modules },
      null,
      2
    );
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${t("exportPrefix")}-${state.layout.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (parsed && parsed.settings && Array.isArray(parsed.modules)) {
          state.layout = parsed.layout || "L";
          state.settings = parsed.settings;
          state.modules = parsed.modules;
          syncNextId();
          state.selectedId = state.modules[0] ? state.modules[0].id : null;
          if (state.layout === "linear") {
            state.targetWall = "A";
            state.frontWall = "A";
          }
          saveState();
          syncSettingsToInputs();
          updateLayoutUI();
          renderAll();
        } else {
          alert(t("invalidProject"));
        }
      } catch (err) {
        alert(t("invalidJson"));
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  // ==================== PRINT / PDF MULTI-VIEW & PER-MODULE ====================

  function renderToDataURL(w, h, drawFn) {
    const off = document.createElement("canvas");
    const dpr = 2;
    off.width = w * dpr;
    off.height = h * dpr;
    const prevCtx = ctx;
    const prevHit = hitRegions;
    ctx = off.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, w, h);
    hitRegions = [];
    try {
      drawFn(w, h);
    } finally {
      ctx = prevCtx;
      hitRegions = prevHit;
    }
    return off.toDataURL("image/png");
  }

  function buildPrintDocument() {
    const overviewEl = document.getElementById("printOverviewViews");
    const pagesEl = document.getElementById("printModulePages");
    if (!overviewEl || !pagesEl) return;

    const ow = 760;
    const oh = 480;
    const vw = 520;
    const vh = 320;
    const { activeModules } = analyzeProject();
    const sorted = [...activeModules].sort(
      (a, b) => a.wall.localeCompare(b.wall) || a.x - b.x || a.elevation - b.elevation
    );

    const overviewViews = [
      {
        title: t("printOv1"),
        url: renderToDataURL(ow, oh, (w, h) =>
          render3D(w, h, { yaw: 0.52, pitch: 0.36, zoom: 1.05, panX: 0, panY: 0, showDimensions: true, collectHitRegions: false })
        )
      },
      {
        title: t("printOv2"),
        url: renderToDataURL(ow, oh, (w, h) =>
          render3D(w, h, { yaw: state.layout === "L" ? 1.08 : -0.48, pitch: 0.34, zoom: 1.05, panX: 0, panY: 0, showDimensions: true, collectHitRegions: false })
        )
      },
      {
        title: t("printOv3"),
        url: renderToDataURL(ow, oh, (w, h) =>
          render3D(w, h, { yaw: 0.72, pitch: 0.78, zoom: 1.0, panX: 0, panY: 0, showDimensions: true, collectHitRegions: false })
        )
      },
      {
        title: t("printOv4"),
        url: renderToDataURL(ow, oh, (w, h) => render2DOffscreen(w, h, () => renderPlan2D(w, h)))
      },
      {
        title: t("printOvFrontA"),
        url: renderToDataURL(ow, oh, (w, h) => render2DOffscreen(w, h, () => renderFront2D(w, h), "A"))
      },
      ...(state.layout === "L"
        ? [
            {
              title: t("printOvFrontB"),
              url: renderToDataURL(ow, oh, (w, h) => render2DOffscreen(w, h, () => renderFront2D(w, h), "B"))
            }
          ]
        : [])
    ];

    function render2DOffscreen(w, h, drawFn, frontWallOverride = null) {
      const prevZoom = camera.zoom;
      const prevPanX = camera.panX;
      const prevPanY = camera.panY;
      const prevDim = state.showDimensions;
      const prevFrontWall = state.frontWall;
      camera.zoom = 1.0;
      camera.panX = 0;
      camera.panY = 0;
      state.showDimensions = true;
      if (frontWallOverride) state.frontWall = frontWallOverride;
      try {
        drawFn();
      } finally {
        camera.zoom = prevZoom;
        camera.panX = prevPanX;
        camera.panY = prevPanY;
        state.showDimensions = prevDim;
        state.frontWall = prevFrontWall;
      }
    }

    overviewEl.innerHTML = overviewViews
      .map((v) => `<div class="print-overview-page"><div class="print-view-card"><div class="print-view-title">${v.title}</div><img src="${v.url}" alt="${v.title}" /></div></div>`)
      .join("");

    const { cab, cnt } = getFinishes();
    const cabFinishName = t(cab.key);
    const cntFinishName = t(cnt.key);

    pagesEl.innerHTML = sorted
      .map((m, idx) => {
        const cx = m.wall === "A" ? m.x + m.width / 2 : m.depth / 2;
        const cy = m.elevation + m.height / 2;
        const cz = m.wall === "A" ? m.depth / 2 : m.x + m.width / 2;
        const maxDim = Math.max(m.width, m.height, m.depth, 60);
        const isoZoom = Math.min(2.6, Math.max(1.1, 210 / maxDim));
        const baseYaw = m.wall === "A" ? 0.45 : 1.12;
        const oppYaw = m.wall === "A" ? -0.45 : 2.02;
        const topYaw = m.wall === "A" ? 0.52 : 1.15;

        const modViews = [
          {
            title: t("printMod1"),
            url: renderToDataURL(vw, vh, (w, h) =>
              render3D(w, h, {
                modules: [m],
                selectedId: m.id,
                center: { x: cx, y: cy, z: cz },
                yaw: baseYaw,
                pitch: 0.28,
                zoom: isoZoom,
                panX: 0,
                panY: 0,
                showRoom: false,
                showWallDims: false,
                showDimensions: true,
                collectHitRegions: false
              })
            )
          },
          {
            title: t("printMod2"),
            url: renderToDataURL(vw, vh, (w, h) =>
              render3D(w, h, {
                modules: [m],
                selectedId: m.id,
                center: { x: cx, y: cy, z: cz },
                yaw: oppYaw,
                pitch: 0.28,
                zoom: isoZoom,
                panX: 0,
                panY: 0,
                showRoom: false,
                showWallDims: false,
                showDimensions: true,
                collectHitRegions: false
              })
            )
          },
          {
            title: t("printMod3"),
            url: renderToDataURL(vw, vh, (w, h) =>
              render3D(w, h, {
                modules: [m],
                selectedId: m.id,
                center: { x: cx, y: cy, z: cz },
                yaw: topYaw,
                pitch: 0.75,
                zoom: isoZoom * 0.92,
                panX: 0,
                panY: 0,
                showRoom: false,
                showWallDims: false,
                showDimensions: true,
                collectHitRegions: false
              })
            )
          },
          {
            title: t("printMod4"),
            url: renderToDataURL(vw, vh, (w, h) =>
              render3D(w, h, {
                selectedId: m.id,
                yaw: 0.52,
                pitch: 0.36,
                zoom: 1.0,
                panX: 0,
                panY: 0,
                showRoom: true,
                showWallDims: true,
                showDimensions: true,
                collectHitRegions: false
              })
            )
          }
        ];

        const divLabel = m.tier === "window" ? t("divPanels") : m.type === "base_drawers" ? t("divDrawers") : t("divDoors");
        const wallLabel = m.wall === "A" ? t("wallA") : t("wallB");
        return `
          <section class="print-module-page">
            <div class="print-mod-header">
              <h2>${escapeHtml(displayModName(m))} — ${wallLabel}</h2>
              <span>${t("itemOf", { idx: idx + 1, total: sorted.length })}</span>
            </div>
            <div class="print-mod-specs">
              <div><strong>${t("dimLabel")}</strong>${m.width} × ${m.height} × ${m.depth} cm</div>
              <div><strong>${t("wallPosLabel")}</strong>X: ${m.x} cm | ${t("elevLabel")}: ${m.elevation} cm</div>
              <div><strong>${divLabel}</strong>${m.divisions}</div>
              <div><strong>${t("secFinishes")}</strong>${m.tier === "window" ? t("glassFrame") : `${cabFinishName} (${cntFinishName})`}</div>
            </div>
            <div class="print-views-grid">
              ${modViews
                .map((v) => `<div class="print-view-card"><div class="print-view-title">${v.title}</div><img src="${v.url}" alt="${v.title}" /></div>`)
                .join("")}
            </div>
          </section>
        `;
      })
      .join("");
  }

  function clearPrintDocument() {
    const overviewEl = document.getElementById("printOverviewViews");
    const pagesEl = document.getElementById("printModulePages");
    if (overviewEl) overviewEl.innerHTML = "";
    if (pagesEl) pagesEl.innerHTML = "";
  }

  init();
})();
