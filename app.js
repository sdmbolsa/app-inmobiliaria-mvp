const STORAGE_KEY = "salutalia_real_estate_operations_v1";

const defaultValues = {
  annualIbi: 250,
  monthlyCommunity: 35,
  homeInsuranceAnnual: 250,
  notaryRegistry: 1000,
  maintenancePct: 0.03,
  traditionalVacancyPct: 0.05,
  roomVacancyPct: 0.10,
  flipSaleCommissionPct: 0.03,
  renovationCosts: {
    light: 300,
    medium: 650,
    full: 1000,
    complex: 1300
  }
};

const viewOrder = ["importText", "operation", "quick", "calculator", "long", "result"];
const viewIds = {
  dashboard: "dashboardView",
  operation: "operationView",
  importText: "importTextView",
  quick: "quickView",
  calculator: "calculatorView",
  long: "longView",
  result: "resultView",
  saved: "savedView",
  import: "importView"
};

const statusLabels = {
  confirmed: "Confirmado",
  estimated: "Estimado",
  pending: "Pendiente"
};

const quickChecklistSections = [
  {
    title: "Identificación",
    fields: [
      { name: "visitDate", label: "Fecha de visita", type: "date" },
      { name: "listingReference", label: "Referencia del anuncio", type: "text" },
      { name: "contact", label: "Contacto", type: "text" },
      { name: "listingUrl", label: "Enlace del anuncio", type: "url" }
    ]
  },
  {
    title: "Datos generales del inmueble",
    fields: [
      { name: "salePrice", label: "Precio de venta", type: "number", economic: true },
      { name: "pricePerSqm", label: "Precio €/m² calculado", type: "readonly" },
      { name: "constructionYear", label: "Año de construcción", type: "number" },
      { name: "vpo", label: "VPO", type: "select", options: ["Desconocido", "No", "Sí"] },
      { name: "ite", label: "ITE", type: "select", options: ["Desconocida", "Favorable", "Pendiente", "Desfavorable"] },
      { name: "orientation", label: "Orientación", type: "text" }
    ]
  },
  {
    title: "Edificio y zonas comunes",
    fields: [
      { name: "portalCondition", label: "Estado del portal", type: "select", options: ["Bueno", "Medio", "Malo"] },
      { name: "elevator", label: "Ascensor", type: "select", options: ["Sí", "No", "Desconocido"] },
      { name: "commonAreas", label: "Estado de zonas comunes", type: "select", options: ["Bueno", "Medio", "Malo"] },
      { name: "buildingAtmosphere", label: "Ambiente del edificio", type: "select", options: ["Bueno", "Normal", "Dudoso", "Conflictivo"] },
      { name: "noises", label: "Ruidos", type: "select", options: ["No", "Leves", "Importantes"] },
      { name: "smells", label: "Olores", type: "select", options: ["No", "Leves", "Importantes"] }
    ]
  },
  {
    title: "Vivienda",
    fields: [
      { name: "homeCondition", label: "Estado general de la vivienda", type: "select", options: ["Bueno", "Medio", "Para reformar", "Muy deteriorado"] },
      { name: "kitchen", label: "Cocina", type: "select", options: ["Buena", "Actualizar", "Reformar"] },
      { name: "bathroom", label: "Baño", type: "select", options: ["Bueno", "Actualizar", "Reformar"] },
      { name: "renovationNeed", label: "Necesidad de reforma", type: "select", options: ["No", "Ligera", "Media", "Integral", "Compleja"] },
      { name: "renovationCost", label: "Coste de reforma estimado", type: "number", economic: true }
    ]
  },
  {
    title: "Estado técnico",
    fields: [
      { name: "humidity", label: "Humedades", type: "select", options: ["No", "Leves", "Importantes"] },
      { name: "cracks", label: "Grietas", type: "select", options: ["No", "Leves", "Importantes"] },
      { name: "electricity", label: "Electricidad", type: "select", options: ["Bien", "Actualizar", "Rehacer"] },
      { name: "plumbing", label: "Fontanería", type: "select", options: ["Bien", "Actualizar", "Rehacer"] }
    ]
  },
  {
    title: "Potencial inversor",
    fields: [
      { name: "investorPotential", label: "Potencial inversor", type: "select", options: ["Alto", "Medio", "Bajo", "Dudoso"] },
      { name: "demand", label: "Demanda de la zona", type: "select", options: ["Alta", "Media", "Baja", "Desconocida"] },
      { name: "bestThing", label: "Lo mejor de la operación", type: "textarea" },
      { name: "worstThing", label: "Lo peor de la operación", type: "textarea" }
    ]
  },
  {
    title: "Legal / comunidad",
    fields: [
      { name: "community", label: "Comunidad mensual", type: "number", economic: true },
      { name: "ibi", label: "IBI anual", type: "number", economic: true },
      { name: "simpleNote", label: "Nota simple disponible", type: "select", options: ["No", "Sí", "Pendiente"] },
      { name: "charges", label: "Cargas", type: "select", options: ["No", "Sí", "Pendiente"] },
      { name: "occupation", label: "Ocupación", type: "select", options: ["Libre", "Arrendada", "Ocupada", "Desconocida"] },
      { name: "specialAssessments", label: "Derramas", type: "select", options: ["No", "Leves", "Importantes", "Pendiente"] }
    ]
  },
  {
    title: "Mercado / zona",
    fields: [
      { name: "areaDemand", label: "Demanda de la zona", type: "select", options: ["Alta", "Media", "Baja"] },
      { name: "areaRisk", label: "Riesgo de zona", type: "select", options: ["Bajo", "Medio", "Alto", "Conflictivo"] },
      { name: "comparables", label: "Comparables revisados", type: "textarea" }
    ]
  },
  {
    title: "Evaluación rápida",
    fields: [
      { name: "quickDecision", label: "Decisión rápida", type: "select", options: ["Seguir analizando", "Hacer oferta", "Comprar solo si baja", "Descartar"] },
      { name: "observations", label: "Observaciones", type: "textarea" }
    ]
  }
];

const longChecklistSections = [
  {
    title: "Identificación",
    fields: [
      { name: "visitContext", label: "Contexto de la visita", type: "textarea" },
      { name: "sellerMotivation", label: "Motivación del vendedor", type: "textarea" },
      { name: "agentNotes", label: "Notas del agente o contacto", type: "textarea" }
    ]
  },
  {
    title: "Datos generales",
    fields: [
      { name: "registryData", label: "Datos registrales revisados", type: "textarea" },
      { name: "cadastreData", label: "Datos de catastro revisados", type: "textarea" },
      { name: "surfaceChecks", label: "Comprobación de superficies", type: "textarea" },
      { name: "layoutComments", label: "Comentarios de distribución", type: "textarea" }
    ]
  },
  {
    title: "Edificio y zonas comunes",
    fields: [
      { name: "administratorContact", label: "Contacto de administración o presidencia", type: "textarea" },
      { name: "communityHealth", label: "Estado económico de la comunidad", type: "textarea" },
      { name: "facadeRoof", label: "Fachada, cubierta y elementos comunes", type: "textarea" },
      { name: "liftStatus", label: "Estado del ascensor", type: "textarea" }
    ]
  },
  {
    title: "Acceso y primeras impresiones",
    fields: [
      { name: "entryDoor", label: "Puerta de entrada", type: "textarea" },
      { name: "stairwell", label: "Escalera y descansillos", type: "textarea" },
      { name: "firstImpression", label: "Primera impresión", type: "textarea" },
      { name: "neighbourSignals", label: "Señales sobre vecinos y convivencia", type: "textarea" }
    ]
  },
  {
    title: "Estado de conservación",
    fields: [
      { name: "wallsFloors", label: "Paredes, techos y suelos", type: "textarea" },
      { name: "installations", label: "Instalaciones", type: "textarea" },
      { name: "windows", label: "Ventanas y cerramientos", type: "textarea" },
      { name: "humidityDetail", label: "Detalle de humedades", type: "textarea" },
      { name: "renovationScope", label: "Alcance de reforma", type: "textarea" }
    ]
  },
  {
    title: "Potencial inversor",
    fields: [
      { name: "rentDemand", label: "Demanda de alquiler", type: "textarea" },
      { name: "roomDistribution", label: "Distribución para habitaciones", type: "textarea" },
      { name: "saleDemand", label: "Demanda de venta", type: "textarea" },
      { name: "valueAddPlan", label: "Plan de mejora de valor", type: "textarea" }
    ]
  },
  {
    title: "Legal, administrativo y comunidad",
    fields: [
      { name: "simpleNoteStatus", label: "Estado de nota simple", type: "textarea" },
      { name: "chargesDetail", label: "Detalle de cargas", type: "textarea" },
      { name: "specialAssessmentsDetail", label: "Detalle de derramas", type: "textarea" },
      { name: "licenses", label: "Licencias o documentación pendiente", type: "textarea" },
      { name: "tenantSituation", label: "Situación de arrendatarios u ocupación", type: "textarea" }
    ]
  },
  {
    title: "Entorno, mercado y zona",
    fields: [
      { name: "transport", label: "Transporte", type: "textarea" },
      { name: "services", label: "Servicios cercanos", type: "textarea" },
      { name: "streetQuality", label: "Calidad de la calle y entorno inmediato", type: "textarea" },
      { name: "marketComparables", label: "Comparables de mercado", type: "textarea" },
      { name: "zoneRisks", label: "Riesgos de zona", type: "textarea" }
    ]
  },
  {
    title: "Números",
    fields: [
      { name: "priceNegotiation", label: "Margen de negociación", type: "textarea" },
      { name: "investmentSummary", label: "Resumen de inversión", type: "textarea" },
      { name: "rentScenario", label: "Escenario de alquiler", type: "textarea" },
      { name: "saleScenario", label: "Escenario de venta", type: "textarea" },
      { name: "capitalNeeds", label: "Necesidades de capital", type: "textarea" }
    ]
  },
  {
    title: "Evaluación final",
    fields: [
      { name: "executionDifficulty", label: "Dificultad de ejecución", type: "select", options: ["Baja", "Media", "Alta"] },
      { name: "mainRisks", label: "Riesgos principales", type: "textarea" },
      { name: "decision", label: "Decisión final", type: "select", options: ["Seguir", "Hacer oferta", "Negociar", "Descartar"] },
      { name: "recommendedOffer", label: "Oferta recomendada", type: "textarea" }
    ]
  },
  {
    title: "Resumen comparativo",
    fields: [
      { name: "pros", label: "Puntos a favor", type: "textarea" },
      { name: "cons", label: "Puntos en contra", type: "textarea" },
      { name: "pendingChecks", label: "Comprobaciones pendientes", type: "textarea" },
      { name: "nextActions", label: "Siguientes acciones", type: "textarea" }
    ]
  }
];

const importFieldDefinitions = [
  { key: "purchasePrice", label: "Precio de compra", paths: ["generalData.purchasePrice", "financialData.purchasePrice"], assumptionPath: "assumptions.financialData.purchasePrice", patterns: [/precio\s+(de\s+)?compra/i, /precio\s+de\s+venta\s+actual/i, /^precio$/i] },
  { key: "squareMeters", label: "Metros cuadrados", paths: ["generalData.squareMeters"], patterns: [/metros\s+cuadrados/i, /superficie\s+construida/i, /m²|m2/i] },
  { key: "bedrooms", label: "Habitaciones", paths: ["generalData.bedrooms"], patterns: [/^habitaciones$/i, /número\s+de\s+habitaciones/i] },
  { key: "bathrooms", label: "Baños", paths: ["generalData.bathrooms"], patterns: [/baños?/i] },
  { key: "community", label: "Comunidad", paths: ["financialData.monthlyCommunity", "quickChecklist.community"], assumptionPath: "assumptions.quickChecklist.community", patterns: [/comunidad\s+mensual/i, /^comunidad$/i] },
  { key: "ibi", label: "IBI", paths: ["financialData.annualIbi", "quickChecklist.ibi"], assumptionPath: "assumptions.quickChecklist.ibi", patterns: [/\bibi\b/i] },
  { key: "renovation", label: "Reforma", paths: ["financialData.renovation"], assumptionPath: "assumptions.financialData.renovation", patterns: [/reforma/i, /coste\s+reforma/i] },
  { key: "furniture", label: "Mobiliario", paths: ["financialData.furniture"], assumptionPath: "assumptions.financialData.furniture", patterns: [/mobiliario/i, /muebles/i] },
  { key: "expectedMonthlyRent", label: "Alquiler estimado", paths: ["financialData.expectedMonthlyRent"], assumptionPath: "assumptions.financialData.expectedMonthlyRent", patterns: [/alquiler\s+(mensual\s+)?estimado/i, /renta\s+mensual/i, /^alquiler$/i] },
  { key: "expectedSalePrice", label: "Precio de venta estimado", paths: ["financialData.expectedSalePrice"], assumptionPath: "assumptions.financialData.expectedSalePrice", patterns: [/precio\s+de\s+venta\s+estimado/i, /venta\s+esperad/i] },
  { key: "purchaseCosts", label: "Gastos de compra", paths: ["financialData.purchaseCosts"], patterns: [/gastos\s+de\s+compra/i, /costes\s+de\s+adquisici/i] },
  { key: "monthlyMortgagePayment", label: "Cuota hipotecaria", paths: ["financialData.monthlyMortgagePayment"], assumptionPath: "assumptions.financialData.monthlyMortgagePayment", patterns: [/cuota\s+(mensual\s+)?hipotec/i, /cuota\s+mensual/i] }
];

let state = {
  currentView: "dashboard",
  operation: createOperation(),
  savedOperations: [],
  importResult: null,
  smartTextBlocks: [{ type: "listing", text: "" }],
  detectedData: null
};

document.addEventListener("DOMContentLoaded", initApp);

function initApp() {
  state.savedOperations = loadOperations();
  renderQuickChecklist();
  renderLongChecklist();
  renderSmartTextBlocks();
  bindEvents();
  applyDefaultDerivedValues();
  recalculateOperation();
  renderAll();
}

function createOperation(seed = {}) {
  const now = new Date().toISOString();
  const base = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    createdAt: now,
    updatedAt: now,
    name: "",
    address: "",
    listingUrl: "",
    operationType: "traditional_rent",
    purchaseType: "mortgage",
    generalData: {
      purchasePrice: "",
      squareMeters: "",
      bedrooms: "",
      bathrooms: "",
      floor: "",
      elevator: "unknown",
      condition: "average",
      occupancy: "unknown",
      areaQuality: "medium",
      strategy: ""
    },
    quickChecklist: {},
    financialData: {
      purchasePrice: "",
      itp: "",
      notaryRegistry: defaultValues.notaryRegistry,
      agencyFee: "",
      purchaseCosts: "",
      renovationType: "medium",
      renovation: "",
      furniture: "",
      otherCosts: "",
      capitalContributed: "",
      financingPercent: 80,
      mortgageAmount: "",
      downPayment: "",
      annualInterest: 3.2,
      termYears: 30,
      monthlyMortgagePayment: "",
      totalCapitalContributed: "",
      totalInvestment: "",
      expectedMonthlyRent: "",
      monthlyExpenses: "",
      currentRooms: "",
      rentableRooms: "",
      averageRoomRent: "",
      fullRoomIncome: "",
      oneRoomVacantIncome: "",
      twoRoomsVacantIncome: "",
      expectedSalePrice: "",
      saleCosts: "",
      saleTimelineMonths: "",
      annualIbi: defaultValues.annualIbi,
      monthlyCommunity: defaultValues.monthlyCommunity,
      homeInsuranceAnnual: defaultValues.homeInsuranceAnnual
    },
    longChecklist: {},
    importedFiles: [],
    importSummary: null,
    assumptions: {
      generalData: {
        purchasePrice: "pending"
      },
      quickChecklist: {
        salePrice: "pending",
        renovationCost: "pending",
        community: "estimated",
        ibi: "estimated"
      },
      financialData: {
        purchasePrice: "pending",
        itp: "estimated",
        notaryRegistry: "estimated",
        agencyFee: "pending",
        renovation: "estimated",
        furniture: "estimated",
        expectedMonthlyRent: "pending",
        averageRoomRent: "pending",
        expectedSalePrice: "pending",
        monthlyMortgagePayment: "estimated",
        monthlyCommunity: "estimated",
        annualIbi: "estimated"
      }
    },
    scenarios: {
      activeScenario: "base",
      base: {},
      optimistic: {},
      pessimistic: {},
      stress: null,
      warnings: [],
      positives: []
    },
    scores: {
      global: 0,
      rentability: 0,
      priceMargin: 0,
      risk: 0,
      capital: 0,
      execution: 0,
      profitability: {
        title: "Desglose de rentabilidad",
        total: 0,
        breakdown: [],
        explanation: "Selecciona un tipo de operación y completa los datos principales.",
        warnings: [],
        positives: [],
        metrics: {}
      }
    },
    verdict: {
      label: "Pendiente de datos",
      positives: [],
      risks: [],
      pending: [],
      nextStep: "Completa los datos básicos y la calculadora inicial."
    }
  };

  return mergeDeep(base, seed);
}

function normalizeOperation(operation) {
  const normalized = createOperation(operation || {});
  if (operation?.financialData?.mortgageAmount && !normalized.financialData.mortgageAmount) {
    normalized.financialData.mortgageAmount = operation.financialData.mortgageAmount;
  }
  return normalized;
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((element) => {
    element.addEventListener("click", () => showView(element.dataset.view));
  });

  document.getElementById("newOperationBtn").addEventListener("click", startNewOperation);
  document.getElementById("savedCreateBtn").addEventListener("click", startNewOperation);
  document.getElementById("dashboardSavedBtn").addEventListener("click", () => showView("saved"));
  document.getElementById("dashboardImportBtn").addEventListener("click", () => showView("import"));
  document.getElementById("loadSampleBtn").addEventListener("click", loadSampleOperation);

  document.addEventListener("input", handleBoundInput);
  document.addEventListener("change", handleBoundInput);

  document.getElementById("saveOperationBtn").addEventListener("click", saveOperation);
  document.getElementById("clearOperationBtn").addEventListener("click", clearCurrentOperation);
  document.getElementById("nextStepBtn").addEventListener("click", () => moveStep(1));
  document.getElementById("prevStepBtn").addEventListener("click", () => moveStep(-1));
  document.getElementById("recalculateBtn").addEventListener("click", () => {
    applyDefaultDerivedValues(true);
    recalculateOperation();
    renderAll();
  });
  document.getElementById("printReportBtn").addEventListener("click", () => window.print());
  document.getElementById("downloadPdfBtn").addEventListener("click", () => generatePdfReport(state.operation));
  document.getElementById("generateReportBtn").addEventListener("click", () => {
    recalculateOperation();
    renderReport();
    showView("result");
  });
  document.getElementById("excelInput").addEventListener("change", handleExcelUpload);
  document.getElementById("saveImportedExcelBtn").addEventListener("click", () => {
    saveOperation();
    showImportFeedback({
      message: "Excel guardado en la operación. Puedes intentar autorrellenar campos básicos cuando quieras.",
      detected: [],
      missing: [],
      review: ["Clasificación del archivo", "Vista previa de hojas importadas"]
    });
  });
  document.getElementById("mapImportedBtn").addEventListener("click", () => {
    const result = mapImportedDataToOperation();
    state.importResult = result;
    saveOperation();
    renderAll();
    showImportFeedback(result);
  });
  document.getElementById("parseListingTextBtn").addEventListener("click", () => {
    const result = parseListingText(document.getElementById("listingTextInput").value);
    applySmartImportResult(result, "Texto de anuncio analizado.");
  });
  document.getElementById("parseVisitTranscriptBtn").addEventListener("click", () => {
    const result = parseVisitTranscript(document.getElementById("visitTranscriptInput").value);
    applySmartImportResult(result, "Transcripción de visita analizada.");
  });
  document.getElementById("fetchIdealistaBtn").addEventListener("click", () => {
    fetchIdealistaData(document.getElementById("idealistaUrlInput").value);
  });
  document.getElementById("addSmartTextBtn").addEventListener("click", () => {
    state.smartTextBlocks.push({ type: "listing", text: "" });
    renderSmartTextBlocks();
  });
  document.getElementById("clearSmartTextsBtn").addEventListener("click", () => {
    state.smartTextBlocks = [{ type: "listing", text: "" }];
    state.detectedData = null;
    renderSmartTextBlocks();
    renderDetectedDataPreview(null);
  });
  document.getElementById("analyzeSmartTextsBtn").addEventListener("click", () => {
    state.detectedData = parseSmartTexts(readSmartTextBlocksFromDom());
    renderDetectedDataPreview(state.detectedData);
  });
  document.getElementById("applyDetectedDataBtn").addEventListener("click", () => {
    if (!state.detectedData) state.detectedData = parseSmartTexts(readSmartTextBlocksFromDom());
    applyDetectedDataToOperation(state.detectedData);
  });
  const applyHighConfidenceButton = document.getElementById("applyHighConfidenceDataBtn");
  if (applyHighConfidenceButton) {
    applyHighConfidenceButton.addEventListener("click", () => {
      if (!state.detectedData) state.detectedData = parseSmartTexts(readSmartTextBlocksFromDom());
      applyDetectedDataToOperation(filterDetectedDataByConfidence(state.detectedData, "alta"));
    });
  }
}

function handleBoundInput(event) {
  const input = event.target.closest("[data-path]");
  if (!input) return;

  setByPath(state.operation, input.dataset.path, normalizeInputValue(input));
  syncLinkedFields(input.dataset.path, normalizeInputValue(input));
  state.operation.updatedAt = new Date().toISOString();
  applyDefaultDerivedValues(false, input.dataset.path);
  recalculateOperation();
  renderAll({ preserveFocus: true });
}

function normalizeInputValue(input) {
  if (input.type === "number") return input.value === "" ? "" : Number(input.value);
  return input.value;
}

function syncLinkedFields(path, value) {
  const linked = {
    "generalData.purchasePrice": "financialData.purchasePrice",
    "financialData.purchasePrice": "generalData.purchasePrice",
    "listingUrl": "quickChecklist.listingUrl",
    "quickChecklist.listingUrl": "listingUrl",
    "financialData.monthlyCommunity": ["quickChecklist.community", "longChecklist.community"],
    "quickChecklist.community": ["financialData.monthlyCommunity", "longChecklist.community"],
    "longChecklist.community": ["financialData.monthlyCommunity", "quickChecklist.community"],
    "financialData.annualIbi": ["quickChecklist.ibi", "longChecklist.ibi"],
    "quickChecklist.ibi": ["financialData.annualIbi", "longChecklist.ibi"],
    "longChecklist.ibi": ["financialData.annualIbi", "quickChecklist.ibi"]
  };

  const targets = Array.isArray(linked[path]) ? linked[path] : [linked[path]].filter(Boolean);
  targets.forEach((targetPath) => setByPath(state.operation, targetPath, value));
}

function startNewOperation() {
  state.operation = createOperation();
  state.importResult = null;
  applyDefaultDerivedValues();
  recalculateOperation();
  renderAll();
  showView("operation");
}

function showView(viewName) {
  state.currentView = viewName;
  Object.entries(viewIds).forEach(([key, id]) => {
    document.getElementById(id).classList.toggle("active", key === viewName);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });
  renderAll();
}

function moveStep(direction) {
  const currentIndex = viewOrder.indexOf(state.currentView);
  const nextIndex = currentIndex === -1 ? 0 : Math.min(Math.max(currentIndex + direction, 0), viewOrder.length - 1);
  showView(viewOrder[nextIndex]);
}

function renderAll(options = {}) {
  renderDashboard();
  renderOperationForm(options);
  renderFinancialSection(options);
  renderReport();
  renderSavedOperations();
  renderImportedFiles();
  renderImportFeedback();
  renderSmartTextBlocks({ preserveText: true });
  renderDetectedDataPreview(state.detectedData);
  updateBottomActions();
}

function renderDashboard() {
  const operation = state.operation;
  document.getElementById("savedCount").textContent = state.savedOperations.length;
  document.getElementById("activeOperationName").textContent = operation.name || "Sin nombre";
  document.getElementById("activeOperationMeta").textContent = operation.address || "Pendiente de dirección";
  document.getElementById("dashboardScore").textContent = operation.scores.global;
  document.getElementById("dashboardVerdict").textContent = operation.verdict.label;
  document.getElementById("dashboardNextStep").textContent = operation.verdict.nextStep;

  const progress = getProgressForView(state.currentView);
  document.getElementById("progressText").textContent = `${progress}%`;
  document.getElementById("progressBar").style.width = `${progress}%`;

  renderSavedList("recentOperations", state.savedOperations.slice(0, 3), true);
}

function renderOperationForm(options = {}) {
  fillBoundFields(options);
  updateConfidenceVisuals();
  updateVisibleFieldsByOperationType();
  updateVisibleFieldsByPurchaseType();
}

function renderFinancialSection(options = {}) {
  const metrics = calculateFinancialMetrics();
  fillBoundFields(options);
  updateConfidenceVisuals();
  updateVisibleFieldsByOperationType();
  updateVisibleFieldsByPurchaseType();

  setMetric("metricTotalInvestment", formatCurrency(metrics.totalInvestment));
  setMetric("metricCashflow", formatCurrency(metrics.cashflow), metrics.cashflow);
  setMetric("metricGrossYield", formatPercent(metrics.grossYield));
  setMetric("metricNetYield", formatPercent(metrics.netYield));
  setMetric("metricCashOnCash", formatPercent(metrics.cashOnCash));
  setMetric("metricPayback", metrics.paybackYears ? `${formatNumber(metrics.paybackYears)} años` : "-");
  setMetric("metricFlipProfit", formatCurrency(metrics.flipProfit), metrics.flipProfit);
  setMetric("metricRoi", formatPercent(metrics.roi));
}

function renderQuickChecklist() {
  renderChecklist("quickChecklistContainer", "quickChecklist", quickChecklistSections);
}

function renderLongChecklist() {
  renderChecklist("longChecklistContainer", "longChecklist", longChecklistSections);
}

function renderReport() {
  const operation = state.operation;
  document.getElementById("verdictTitle").textContent = operation.verdict.label;
  document.getElementById("verdictNextStep").textContent = operation.verdict.nextStep;

  const scoreRing = document.getElementById("scoreRing");
  const score = operation.scores.global;
  scoreRing.dataset.score = score;
  scoreRing.style.background = `conic-gradient(var(--primary) ${score * 3.6}deg, var(--line) 0deg)`;

  const scoreItems = [
    ["Rentabilidad", operation.scores.rentability, 30],
    ["Precio / margen de seguridad", operation.scores.priceMargin, 25],
    ["Riesgo", operation.scores.risk, 25],
    ["Capital aportado", operation.scores.capital, 10],
    ["Facilidad de ejecución", operation.scores.execution, 10]
  ];

  document.getElementById("scoreBreakdown").innerHTML = `
    ${renderProfitabilityBreakdown(operation.scores.profitability)}
    ${scoreItems.map(([label, value, max]) => `
      <div class="score-row">
        <header><span>${label}</span><span>${value}/${max}</span></header>
        <div class="score-track"><span style="width:${(value / max) * 100}%"></span></div>
      </div>
    `).join("")}
  `;

  fillList("positiveReasons", operation.verdict.positives, "Sin motivos positivos claros todavía.");
  fillList("riskReasons", operation.verdict.risks, "Sin riesgos críticos detectados con los datos actuales.");
  fillList("pendingData", operation.verdict.pending, "No hay datos pendientes relevantes.");
  document.getElementById("scenariosTableContainer").innerHTML = renderScenariosTable(operation);
  document.getElementById("scenarioWarnings").innerHTML = renderScenarioMessages(operation.scenarios);
}

function renderProfitabilityBreakdown(profitability) {
  if (!profitability) return "";
  return `
    <div class="score-detail">
      <strong>${escapeHtml(profitability.title)}</strong>
      <p>${escapeHtml(profitability.explanation)}</p>
      ${profitability.breakdown.map((item) => `
        <div class="score-row compact">
          <header><span>${escapeHtml(item.label)}</span><span>${item.points}/${item.max}</span></header>
          <div class="score-track"><span style="width:${(item.points / item.max) * 100}%"></span></div>
        </div>
      `).join("")}
      <div class="score-total">Total rentabilidad: ${profitability.total}/30</div>
    </div>
  `;
}

function renderScenariosTable(operation) {
  const scenarios = operation.scenarios || calculateScenarios(operation);
  const type = normalizeOperationType(operation.operationType);
  const rows = [scenarios.optimistic, scenarios.base, scenarios.pessimistic, scenarios.stress].filter(Boolean);
  if (type === "flipping") return renderFlippingScenariosTable(rows);
  if (type === "room_rent") return renderRoomRentalScenariosTable(rows);
  return renderTraditionalRentalScenariosTable(rows);
}

function renderTraditionalRentalScenariosTable(rows) {
  return `
    <div class="scenario-table-wrap">
      <table class="scenario-table">
        <thead><tr><th>Escenario</th><th>Alquiler mensual</th><th>Gastos mensuales</th><th>Flujo mensual</th><th>Rentabilidad neta</th><th>Rentabilidad sobre capital</th><th>Recuperación capital</th><th>Comentario</th></tr></thead>
        <tbody>${rows.map((row) => `
          <tr class="${scenarioRowClass(row)}"><td>${scenarioLabel(row)}</td><td>${formatCurrency(row.monthlyRent)}</td><td>${formatCurrency(row.monthlyExpenses)}</td><td>${formatSignedCurrency(row.monthlyCashflow)}</td><td>${formatPercent(row.netYield)}</td><td>${formatPercent(row.cashOnCapital)}</td><td>${formatPayback(row.paybackYears)}</td><td>${escapeHtml(row.comment)}</td></tr>
        `).join("")}</tbody>
      </table>
    </div>
  `;
}

function renderRoomRentalScenariosTable(rows) {
  return `
    <div class="scenario-table-wrap">
      <table class="scenario-table">
        <thead><tr><th>Escenario</th><th>Habitaciones alquiladas</th><th>Ingresos mensuales</th><th>Gastos mensuales</th><th>Flujo mensual</th><th>Rentabilidad neta</th><th>Rentabilidad sobre capital</th><th>Comentario</th></tr></thead>
        <tbody>${rows.map((row) => `
          <tr class="${scenarioRowClass(row)}"><td>${scenarioLabel(row)}</td><td>${formatNumber(row.rentedRooms || 0)}</td><td>${formatCurrency(row.monthlyIncome)}</td><td>${formatCurrency(row.monthlyExpenses)}</td><td>${formatSignedCurrency(row.monthlyCashflow)}</td><td>${formatPercent(row.netYield)}</td><td>${formatPercent(row.cashOnCapital)}</td><td>${escapeHtml(row.comment)}</td></tr>
        `).join("")}</tbody>
      </table>
    </div>
  `;
}

function renderFlippingScenariosTable(rows) {
  return `
    <div class="scenario-table-wrap">
      <table class="scenario-table">
        <thead><tr><th>Escenario</th><th>Precio venta</th><th>Coste total</th><th>Beneficio neto</th><th>ROI</th><th>Margen seguridad</th><th>Plazo</th><th>Comentario</th></tr></thead>
        <tbody>${rows.map((row) => `
          <tr class="${scenarioRowClass(row)}"><td>${scenarioLabel(row)}</td><td>${formatCurrency(row.salePrice)}</td><td>${formatCurrency(row.totalCost)}</td><td>${formatSignedCurrency(row.netProfit)}</td><td>${formatPercent(row.roi)}</td><td>${formatPercent(row.safetyMargin)}</td><td>${formatNumber(row.months)} meses</td><td>${escapeHtml(row.comment)}</td></tr>
        `).join("")}</tbody>
      </table>
    </div>
  `;
}

function renderScenarioMessages(scenarios = {}) {
  const positives = (scenarios.positives || []).map((message) => `<span class="scenario-chip positive">${escapeHtml(message)}</span>`);
  const warnings = (scenarios.warnings || []).map((message) => `<span class="scenario-chip danger">${escapeHtml(message)}</span>`);
  return [...positives, ...warnings].join("");
}

function scenarioLabel(row) {
  const kind = row.negative ? "danger" : row.robust ? "positive" : "warning";
  const suffix = row.robust ? "Robusto" : row.negative ? "Negativo" : "Revisar";
  return `${escapeHtml(row.label)}<br><span class="scenario-chip ${kind}">${suffix}</span>`;
}

function scenarioRowClass(row) {
  const label = String(row.label || "").toLowerCase();
  if (label.includes("optimista")) return "scenario-optimistic";
  if (label.includes("neutro") || label.includes("base")) return "scenario-neutral";
  if (label.includes("pesimista")) return "scenario-pessimistic";
  if (label.includes("estrés") || label.includes("estres")) return "scenario-stress";
  return "";
}

function fillBoundFields({ preserveFocus = false } = {}) {
  const activeElement = document.activeElement;
  document.querySelectorAll("[data-path]").forEach((input) => {
    if (preserveFocus && input === activeElement) return;
    const value = getByPath(state.operation, input.dataset.path);
    input.value = value === undefined || value === null ? "" : value;
  });
}

function updateVisibleFieldsByOperationType() {
  const operationType = state.operation.operationType;
  document.querySelectorAll("[data-operation-types]").forEach((element) => {
    const allowedTypes = element.dataset.operationTypes.split(/\s+/);
    element.classList.toggle("is-hidden", !allowedTypes.includes(operationType));
  });
}

function updateVisibleFieldsByPurchaseType() {
  const purchaseType = state.operation.purchaseType;
  document.querySelectorAll("[data-purchase-types]").forEach((element) => {
    const allowedTypes = element.dataset.purchaseTypes.split(/\s+/);
    element.classList.toggle("is-hidden", !allowedTypes.includes(purchaseType));
  });
}

function updateConfidenceVisuals() {
  document.querySelectorAll(".field-with-status").forEach((wrapper) => {
    const select = wrapper.querySelector(".confidence-select");
    if (!select) return;
    wrapper.dataset.status = select.value || "pending";
    select.title = statusLabels[select.value] || "Pendiente";
  });
}

function renderChecklist(containerId, rootPath, sections) {
  const container = document.getElementById(containerId);
  container.innerHTML = sections.map((section, sectionIndex) => `
    <details class="accordion" ${sectionIndex < 2 ? "open" : ""}>
      <summary>${section.title}</summary>
      <div class="accordion-body">
        <div class="form-grid">
          ${section.fields.map((field) => renderChecklistField(rootPath, field)).join("")}
        </div>
      </div>
    </details>
  `).join("");
}

function renderChecklistField(rootPath, field) {
  const path = `${rootPath}.${field.name}`;
  const statusPath = `assumptions.${rootPath}.${field.name}`;
  const statusSelect = field.economic ? `
    <select class="confidence-select" data-path="${statusPath}" aria-label="Estado de ${escapeHtml(field.label)}">
      <option value="confirmed">Confirmado</option>
      <option value="estimated">Estimado</option>
      <option value="pending">Pendiente</option>
    </select>
  ` : "";

  if (field.type === "textarea") {
    return `<label class="wide">${field.label}<textarea data-path="${path}" rows="3"></textarea></label>`;
  }
  if (field.type === "select") {
    return `
      <label>${field.label}
        <select data-path="${path}">
          ${(field.options || []).map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join("")}
        </select>
      </label>
    `;
  }
  if (field.type === "readonly") {
    return `<label>${field.label}<input data-path="${path}" type="text" readonly></label>`;
  }
  if (field.economic) {
    return `
      <label>${field.label}
        <div class="field-with-status">
          <input data-path="${path}" type="${field.type}">
          ${statusSelect}
        </div>
      </label>
    `;
  }
  return `<label>${field.label}<input data-path="${path}" type="${field.type}"></label>`;
}

function applyDefaultDerivedValues(force = false, changedPath = "") {
  const op = state.operation;
  const financial = op.financialData;
  const price = toNumber(financial.purchasePrice || op.generalData.purchasePrice);
  const sqm = toNumber(op.generalData.squareMeters);

  if (price && !financial.purchasePrice) financial.purchasePrice = price;
  if (price && !op.generalData.purchasePrice) op.generalData.purchasePrice = price;

  if (price && (force || !financial.itp || changedPath.includes("purchasePrice"))) {
    financial.itp = Math.round(price * 0.08);
  }

  if (!financial.notaryRegistry) financial.notaryRegistry = defaultValues.notaryRegistry;

  const renovationType = financial.renovationType || "medium";
  if (renovationType !== "custom" && sqm && (force || !financial.renovation || changedPath === "financialData.renovationType" || changedPath === "generalData.squareMeters")) {
    financial.renovation = sqm * defaultValues.renovationCosts[renovationType];
    op.assumptions.financialData.renovation = "estimated";
  }

  financial.purchaseCosts = toNumber(financial.itp) + toNumber(financial.notaryRegistry) + toNumber(financial.agencyFee);
  financial.totalInvestment = price + financial.purchaseCosts + toNumber(financial.renovation) + toNumber(financial.furniture) + toNumber(financial.otherCosts);

  if (op.purchaseType === "mortgage") {
    const financingPercent = toNumber(financial.financingPercent || 80);
    if (price && (force || !financial.mortgageAmount || changedPath === "financialData.financingPercent" || changedPath.includes("purchasePrice"))) {
      financial.mortgageAmount = Math.round(price * (financingPercent / 100));
    }
    financial.downPayment = Math.max(price - toNumber(financial.mortgageAmount), 0);
    financial.totalCapitalContributed = financial.downPayment + financial.purchaseCosts + toNumber(financial.renovation) + toNumber(financial.furniture) + toNumber(financial.otherCosts);
    financial.capitalContributed = financial.totalCapitalContributed;

    if (financial.mortgageAmount && financial.annualInterest && financial.termYears && (force || !financial.monthlyMortgagePayment || changedPath === "financialData.mortgageAmount" || changedPath === "financialData.annualInterest" || changedPath === "financialData.termYears")) {
      financial.monthlyMortgagePayment = Math.round(estimateMortgagePayment(toNumber(financial.mortgageAmount), toNumber(financial.annualInterest), toNumber(financial.termYears)));
      op.assumptions.financialData.monthlyMortgagePayment = "estimated";
    }
  } else {
    financial.capitalContributed = financial.totalInvestment;
    financial.totalCapitalContributed = financial.totalInvestment;
    financial.mortgageAmount = "";
    financial.downPayment = "";
    financial.monthlyMortgagePayment = "";
  }

  if (op.operationType === "room_rent") {
    const rooms = toNumber(financial.rentableRooms || op.generalData.bedrooms);
    const averageRent = toNumber(financial.averageRoomRent);
    if (rooms && averageRent) {
      financial.fullRoomIncome = rooms * averageRent;
      financial.oneRoomVacantIncome = Math.max(rooms - 1, 0) * averageRent;
      financial.twoRoomsVacantIncome = Math.max(rooms - 2, 0) * averageRent;
      if (!financial.expectedMonthlyRent || changedPath === "financialData.averageRoomRent" || changedPath === "financialData.rentableRooms") {
        financial.expectedMonthlyRent = financial.fullRoomIncome;
      }
    }
  }

  if ((op.operationType === "traditional_rent" || op.operationType === "room_rent") && !financial.monthlyExpenses) {
    const rent = toNumber(financial.expectedMonthlyRent);
    const maintenance = rent ? (rent * 12 * defaultValues.maintenancePct) / 12 : 0;
    financial.monthlyExpenses = Math.round(defaultValues.monthlyCommunity + defaultValues.annualIbi / 12 + defaultValues.homeInsuranceAnnual / 12 + maintenance);
  }

  if (op.operationType === "flipping" && toNumber(financial.expectedSalePrice) && !financial.saleCosts) {
    financial.saleCosts = Math.round(toNumber(financial.expectedSalePrice) * defaultValues.flipSaleCommissionPct);
  }

  const quickSalePrice = toNumber(op.quickChecklist.salePrice || price);
  if (quickSalePrice && sqm) {
    op.quickChecklist.pricePerSqm = `${formatNumber(quickSalePrice / sqm)} €/m²`;
  }
}

function estimateMortgagePayment(amount, annualInterest, termYears) {
  const monthlyRate = annualInterest / 100 / 12;
  const months = termYears * 12;
  if (!monthlyRate || !months) return amount / Math.max(months, 1);
  return amount * (monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
}

function recalculateOperation() {
  state.operation.scenarios = calculateScenarios(state.operation);
  const metrics = calculateFinancialMetrics();
  state.operation.scores = calculateScores(metrics);
  state.operation.verdict = calculateVerdict(state.operation.scores, metrics);
}

// Escenarios: calcula optimista, neutro/base y pesimista sin mezclar tipos de operación.
function calculateScenarios(operation) {
  const operationType = normalizeOperationType(operation.operationType);
  if (operationType === "traditional_rent") return calculateTraditionalRentalScenarios(operation);
  if (operationType === "room_rent") return calculateRoomRentalScenarios(operation);
  if (operationType === "flipping") return calculateFlippingScenarios(operation);
  return { type: operationType, optimistic: {}, base: {}, pessimistic: {}, stress: null, warnings: [], positives: [] };
}

function calculateTraditionalRentalScenarios(operation) {
  const financial = operation.financialData;
  const totalInvestment = toNumber(financial.totalInvestment);
  const capital = toNumber(financial.capitalContributed || financial.totalCapitalContributed);
  const mortgagePayment = operation.purchaseType === "mortgage" ? toNumber(financial.monthlyMortgagePayment) : 0;
  const rent = toNumber(financial.expectedMonthlyRent);
  const community = toNumber(financial.monthlyCommunity || defaultValues.monthlyCommunity);
  const ibi = toNumber(financial.annualIbi || defaultValues.annualIbi);
  const insurance = toNumber(financial.homeInsuranceAnnual || defaultValues.homeInsuranceAnnual);
  const otherAnnual = toNumber(financial.otherCosts);
  const maintenance = rent * 12 * defaultValues.maintenancePct;

  const build = (label, config) => {
    const monthlyRent = rent * config.rentFactor;
    const annualIncome = monthlyRent * 12 * (1 - config.vacancy);
    const annualExpenses =
      community * 12 * config.communityFactor +
      ibi * config.ibiFactor +
      insurance * config.insuranceFactor +
      maintenance * config.maintenanceFactor +
      otherAnnual * config.otherFactor +
      mortgagePayment * 12;
    const annualCashflow = annualIncome - annualExpenses;
    return buildRentalScenario(label, {
      monthlyRent,
      annualIncome,
      annualExpenses,
      annualCashflow,
      totalInvestment,
      capital,
      comment: config.comment
    });
  };

  const scenarios = {
    type: "traditional_rent",
    optimistic: build("Optimista", {
      rentFactor: 1.05,
      communityFactor: 1,
      ibiFactor: 1,
      insuranceFactor: 1,
      maintenanceFactor: 0.90,
      vacancy: Math.max(defaultValues.traditionalVacancyPct - 0.02, 0),
      otherFactor: 0.90,
      comment: "Alquiler algo superior y gastos contenidos."
    }),
    base: build("Neutro", {
      rentFactor: 1,
      communityFactor: 1,
      ibiFactor: 1,
      insuranceFactor: 1,
      maintenanceFactor: 1,
      vacancy: defaultValues.traditionalVacancyPct,
      otherFactor: 1,
      comment: "Datos introducidos por el usuario."
    }),
    pessimistic: build("Pesimista", {
      rentFactor: 0.90,
      communityFactor: 1.10,
      ibiFactor: 1.10,
      insuranceFactor: 1.10,
      maintenanceFactor: 1.20,
      vacancy: defaultValues.traditionalVacancyPct + 0.05,
      otherFactor: 1.15,
      comment: "Alquiler inferior, vacancia y gastos al alza."
    }),
    stress: null,
    warnings: [],
    positives: []
  };
  return addScenarioWarnings(operation, scenarios);
}

function calculateRoomRentalScenarios(operation) {
  const financial = operation.financialData;
  const rooms = toNumber(financial.rentableRooms || operation.generalData.bedrooms);
  const averageRent = toNumber(financial.averageRoomRent);
  const baseExpenses = toNumber(financial.monthlyExpenses);
  const totalInvestment = toNumber(financial.totalInvestment);
  const capital = toNumber(financial.capitalContributed || financial.totalCapitalContributed);
  const mortgagePayment = operation.purchaseType === "mortgage" ? toNumber(financial.monthlyMortgagePayment) : 0;
  const community = toNumber(financial.monthlyCommunity || defaultValues.monthlyCommunity);
  const ibi = toNumber(financial.annualIbi || defaultValues.annualIbi);
  const insurance = toNumber(financial.homeInsuranceAnnual || defaultValues.homeInsuranceAnnual);
  const otherAnnual = toNumber(financial.otherCosts);
  const maintenance = rooms * averageRent * 12 * defaultValues.maintenancePct;

  const build = (label, config) => {
    const rentedRooms = Math.max(rooms - config.emptyRooms, 0);
    const roomRent = averageRent * config.rentFactor;
    const monthlyIncome = rentedRooms * roomRent;
    const vacancy = Math.max(config.vacancy, defaultValues.roomVacancyPct);
    const annualIncome = monthlyIncome * 12 * (1 - vacancy);
    const annualExpenses =
      (baseExpenses * 12 * config.operatingFactor) +
      (community * 12 * (config.communityFactor - 1)) +
      (ibi * (config.ibiFactor - 1)) +
      (insurance * (config.insuranceFactor - 1)) +
      maintenance * (config.maintenanceFactor - 1) +
      otherAnnual * (config.otherFactor - 1) +
      mortgagePayment * 12;
    const annualCashflow = annualIncome - annualExpenses;
    return buildRentalScenario(label, {
      rentedRooms,
      monthlyIncome,
      annualIncome,
      annualExpenses,
      annualCashflow,
      totalInvestment,
      capital,
      comment: config.comment
    });
  };

  const scenarios = {
    type: "room_rent",
    optimistic: build("Optimista", {
      emptyRooms: 0,
      rentFactor: 1.05,
      operatingFactor: 0.95,
      communityFactor: 1,
      ibiFactor: 1,
      insuranceFactor: 1,
      maintenanceFactor: 0.90,
      otherFactor: 1,
      vacancy: Math.max(defaultValues.roomVacancyPct - 0.02, 0.05),
      comment: "Todas las habitaciones alquiladas y gastos ajustados."
    }),
    base: build("Neutro", {
      emptyRooms: 0,
      rentFactor: 1,
      operatingFactor: 1,
      communityFactor: 1,
      ibiFactor: 1,
      insuranceFactor: 1,
      maintenanceFactor: 1,
      otherFactor: 1,
      vacancy: defaultValues.roomVacancyPct,
      comment: "Todas las habitaciones alquiladas con gastos normales."
    }),
    pessimistic: build("Pesimista", {
      emptyRooms: 1,
      rentFactor: 0.90,
      operatingFactor: 1,
      communityFactor: 1.10,
      ibiFactor: 1.10,
      insuranceFactor: 1.10,
      maintenanceFactor: 1.25,
      otherFactor: 1.15,
      vacancy: 0.15,
      comment: "Una habitación vacía y gastos conservadores."
    }),
    stress: build("Estrés: 2 habitaciones vacías", {
      emptyRooms: 2,
      rentFactor: 0.90,
      operatingFactor: 1.15,
      communityFactor: 1,
      ibiFactor: 1,
      insuranceFactor: 1,
      maintenanceFactor: 1.25,
      otherFactor: 1.15,
      vacancy: 0.15,
      comment: "Prueba de resistencia operativa."
    }),
    warnings: [],
    positives: []
  };
  return addScenarioWarnings(operation, scenarios);
}

function calculateFlippingScenarios(operation) {
  const financial = operation.financialData;
  const purchasePrice = toNumber(financial.purchasePrice || operation.generalData.purchasePrice);
  const purchaseCosts = toNumber(financial.purchaseCosts);
  const renovation = toNumber(financial.renovation);
  const furniture = toNumber(financial.furniture);
  const otherCosts = toNumber(financial.otherCosts);
  const salePrice = toNumber(financial.expectedSalePrice);
  const saleCosts = toNumber(financial.saleCosts);
  const capital = toNumber(financial.capitalContributed || financial.totalCapitalContributed);
  const baseMonths = toNumber(financial.saleTimelineMonths) || 6;
  const monthlyFinanceCost = operation.purchaseType === "mortgage" ? toNumber(financial.monthlyMortgagePayment) : 0;

  const build = (label, config) => {
    const months = Math.max(baseMonths + config.monthDelta, 1);
    const scenarioSalePrice = salePrice * config.saleFactor;
    const scenarioRenovation = renovation * config.renovationFactor;
    const scenarioOtherCosts = otherCosts * config.otherFactor;
    const scenarioSaleCosts = saleCosts * config.saleCostsFactor;
    const financeCosts = monthlyFinanceCost * months;
    const totalCost = purchasePrice + purchaseCosts + scenarioRenovation + furniture + scenarioOtherCosts + scenarioSaleCosts + financeCosts;
    const grossProfit = scenarioSalePrice - totalCost + scenarioSaleCosts;
    const netProfit = scenarioSalePrice - totalCost;
    const roi = capital ? netProfit / capital : 0;
    const safetyMargin = scenarioSalePrice ? netProfit / scenarioSalePrice : 0;
    const annualizedReturn = months ? ((1 + roi) ** (12 / months)) - 1 : 0;
    return {
      label,
      totalCost,
      salePrice: scenarioSalePrice,
      grossProfit,
      netProfit,
      roi,
      safetyMargin,
      annualizedReturn,
      months,
      comment: config.comment,
      robust: netProfit > 0 && label === "Pesimista",
      negative: netProfit < 0
    };
  };

  const scenarios = {
    type: "flipping",
    optimistic: build("Optimista", {
      saleFactor: 1.05,
      renovationFactor: 0.95,
      monthDelta: -1,
      saleCostsFactor: 1,
      otherFactor: 0.95,
      comment: "Venta algo superior, reforma controlada y plazo menor."
    }),
    base: build("Neutro", {
      saleFactor: 1,
      renovationFactor: 1,
      monthDelta: 0,
      saleCostsFactor: 1,
      otherFactor: 1,
      comment: "Datos introducidos por el usuario."
    }),
    pessimistic: build("Pesimista", {
      saleFactor: 0.90,
      renovationFactor: 1.15,
      monthDelta: 3,
      saleCostsFactor: 1.10,
      otherFactor: 1.15,
      comment: "Caída de venta, reforma más cara y plazo mayor."
    }),
    stress: null,
    warnings: [],
    positives: []
  };
  return addScenarioWarnings(operation, scenarios);
}

function buildRentalScenario(label, data) {
  const monthlyCashflow = data.annualCashflow / 12;
  const grossYield = data.totalInvestment ? data.annualIncome / data.totalInvestment : 0;
  const netYield = data.totalInvestment ? data.annualCashflow / data.totalInvestment : 0;
  const cashOnCapital = data.capital ? data.annualCashflow / data.capital : 0;
  const paybackYears = data.annualCashflow > 0 && data.capital ? data.capital / data.annualCashflow : Infinity;
  return {
    label,
    ...data,
    monthlyExpenses: data.annualExpenses / 12,
    monthlyCashflow,
    grossYield,
    netYield,
    cashOnCapital,
    paybackYears,
    robust: monthlyCashflow > 0 && label === "Pesimista",
    negative: monthlyCashflow < 0
  };
}

function addScenarioWarnings(operation, scenarios) {
  const type = normalizeOperationType(operation.operationType);
  const warnings = [];
  const positives = [];

  if (type === "traditional_rent") {
    if (scenarios.base.monthlyCashflow > 0 && scenarios.pessimistic.monthlyCashflow < 0) {
      warnings.push("La operación depende bastante de que los gastos y el alquiler se mantengan según lo previsto.");
    }
    if (scenarios.pessimistic.monthlyCashflow > 0) {
      positives.push("La operación parece robusta incluso con supuestos conservadores.");
    }
  }

  if (type === "room_rent") {
    if (scenarios.pessimistic.monthlyCashflow < 0) {
      warnings.push("Con una habitación vacía, el flujo mensual es negativo.");
    }
    if (scenarios.stress && scenarios.stress.monthlyCashflow > 0) {
      positives.push("Con dos habitaciones vacías, la operación sigue en positivo.");
    }
  }

  if (type === "flipping") {
    if (scenarios.base.netProfit > 0 && scenarios.pessimistic.netProfit < 0) {
      warnings.push("La operación depende mucho de vender al precio estimado y controlar la reforma.");
    }
    if (scenarios.pessimistic.netProfit > 0) {
      positives.push("El margen parece robusto incluso con caída del precio de venta y aumento de reforma.");
    }
    if (scenarios.pessimistic.netProfit < 0) {
      warnings.push("El beneficio neto pesimista es negativo.");
    }
  }

  return { ...scenarios, warnings, positives };
}

function calculateFinancialMetrics() {
  const op = state.operation;
  const financial = op.financialData;
  const totalInvestment = toNumber(financial.totalInvestment);
  const rent = op.operationType === "room_rent" ? toNumber(financial.fullRoomIncome || financial.expectedMonthlyRent) : toNumber(financial.expectedMonthlyRent);
  const monthlyExpenses = toNumber(financial.monthlyExpenses);
  const mortgagePayment = op.purchaseType === "mortgage" ? toNumber(financial.monthlyMortgagePayment) : 0;
  const vacancyPct = op.operationType === "room_rent" ? defaultValues.roomVacancyPct : defaultValues.traditionalVacancyPct;
  const effectiveMonthlyRent = rent * (1 - vacancyPct);
  const cashflow = effectiveMonthlyRent - monthlyExpenses - mortgagePayment;
  const annualRent = rent * 12;
  const netAnnual = cashflow * 12;
  const capital = toNumber(financial.capitalContributed || financial.totalCapitalContributed);
  const salePrice = toNumber(financial.expectedSalePrice);
  const saleCosts = toNumber(financial.saleCosts);
  const flipProfit = salePrice ? salePrice - saleCosts - totalInvestment : 0;

  return {
    totalInvestment,
    cashflow,
    grossYield: totalInvestment ? annualRent / totalInvestment : 0,
    netYield: totalInvestment ? netAnnual / totalInvestment : 0,
    cashOnCash: capital ? netAnnual / capital : 0,
    paybackYears: netAnnual > 0 && capital ? capital / netAnnual : 0,
    flipProfit,
    roi: totalInvestment ? flipProfit / totalInvestment : 0
  };
}

function calculateProfitabilityScore(operation) {
  const operationType = normalizeOperationType(operation.operationType);
  if (operationType === "traditional_rent") return calculateTraditionalRentalProfitabilityScore(operation);
  if (operationType === "room_rent") return calculateRoomRentalProfitabilityScore(operation);
  if (operationType === "flipping") return calculateFlippingProfitabilityScore(operation);
  return {
    title: "Rentabilidad sin tipo definido",
    total: 0,
    breakdown: [],
    explanation: "Selecciona un tipo de operación para calcular la rentabilidad.",
    warnings: [],
    positives: [],
    metrics: {}
  };
}

function calculateTraditionalRentalProfitabilityScore(operation) {
  const metrics = calculateTraditionalRentalMetrics(operation);
  const netYieldPoints = scoreRange(metrics.netYield, [
    [0.03, 1],
    [0.04, 3],
    [0.05, 5],
    [0.07, 7],
    [Infinity, 10]
  ]);
  const cashflowPoints = scoreRange(metrics.cashflow, [
    [0, 0],
    [100, 2],
    [250, 5],
    [400, 7],
    [Infinity, 8]
  ]);
  const cashOnCashPoints = scoreRange(metrics.cashOnCash, [
    [0.05, 1],
    [0.08, 3],
    [0.12, 5],
    [0.18, 7],
    [Infinity, 8]
  ]);
  const paybackPoints = scorePayback(metrics.paybackYears, [
    [20, 0],
    [15, 1],
    [10, 2],
    [7, 3],
    [0, 4]
  ]);

  const total = netYieldPoints + cashflowPoints + cashOnCashPoints + paybackPoints;
  return {
    title: "Desglose de rentabilidad: alquiler tradicional",
    total,
    breakdown: [
      { label: "Rentabilidad neta", points: netYieldPoints, max: 10 },
      { label: "Flujo mensual", points: cashflowPoints, max: 8 },
      { label: "Rentabilidad sobre capital", points: cashOnCashPoints, max: 8 },
      { label: "Recuperación capital", points: paybackPoints, max: 4 }
    ],
    explanation: explainTraditionalProfitability({ netYieldPoints, cashflowPoints, cashOnCashPoints, paybackPoints }),
    warnings: metrics.cashflow < 0 ? ["El flujo mensual del alquiler tradicional es negativo."] : [],
    positives: metrics.cashOnCash >= 0.18 && metrics.paybackYears <= 7 ? ["Buena rentabilidad sobre capital y rápida recuperación del capital."] : [],
    metrics
  };
}

function calculateRoomRentalProfitabilityScore(operation) {
  const metrics = calculateRoomRentalPrudentMetrics(operation);
  const netYieldPoints = scoreRange(metrics.prudentNetYield, [
    [0.05, 1],
    [0.07, 3],
    [0.09, 6],
    [0.11, 8],
    [Infinity, 10]
  ]);
  const cashflowPoints = scoreRange(metrics.prudentCashflow, [
    [0, 0],
    [150, 2],
    [350, 5],
    [600, 7],
    [Infinity, 8]
  ]);
  const cashOnCashPoints = scoreRange(metrics.prudentCashOnCash, [
    [0.08, 1],
    [0.12, 3],
    [0.18, 5],
    [0.25, 7],
    [Infinity, 8]
  ]);
  const paybackPoints = scorePayback(metrics.prudentPaybackYears, [
    [15, 0],
    [12, 1],
    [9, 2],
    [6, 3],
    [0, 4]
  ]);

  let total = netYieldPoints + cashflowPoints + cashOnCashPoints + paybackPoints;
  const warnings = [];
  const positives = [];

  if (metrics.fullOccupancyCashflow > 0 && metrics.prudentCashflow < 150) {
    total = Math.max(total - 3, 0);
    warnings.push("La operación solo parece buena con todas las habitaciones alquiladas.");
  }
  if (metrics.prudentCashflow < 0) {
    warnings.push("Con una habitación vacía, el flujo mensual cae a negativo.");
  }
  if (metrics.stressCashflow > 0) {
    positives.push("Incluso con dos habitaciones vacías, el flujo mensual sigue siendo positivo.");
  }

  return {
    title: "Desglose de rentabilidad: alquiler por habitaciones",
    total,
    breakdown: [
      { label: "Rentabilidad neta prudente", points: netYieldPoints, max: 10 },
      { label: "Flujo prudente", points: cashflowPoints, max: 8 },
      { label: "Rentabilidad sobre capital prudente", points: cashOnCashPoints, max: 8 },
      { label: "Recuperación capital prudente", points: paybackPoints, max: 4 }
    ],
    explanation: explainRoomRentalProfitability(metrics, { netYieldPoints, cashflowPoints, cashOnCashPoints, paybackPoints }),
    warnings,
    positives,
    metrics
  };
}

function calculateFlippingProfitabilityScore(operation) {
  const metrics = calculateFlippingMetrics(operation);
  const warnings = [];
  const positives = [];

  if (metrics.netProfit < 0) {
    return {
      title: "Desglose de rentabilidad: flipping house",
      total: 0,
      breakdown: [
        { label: "ROI neto", points: 0, max: 12 },
        { label: "Margen de seguridad", points: 0, max: 8 },
        { label: "Beneficio neto absoluto", points: 0, max: 6 },
        { label: "Tiempo estimado", points: 0, max: 4 }
      ],
      explanation: "El beneficio neto es negativo, por lo que la rentabilidad del flipping puntúa 0/30.",
      warnings: ["El beneficio neto estimado del flipping es negativo."],
      positives: [],
      metrics
    };
  }

  const roiPoints = scoreRange(metrics.roiOnCapital, [
    [0.10, 1],
    [0.15, 4],
    [0.25, 8],
    [0.40, 10],
    [Infinity, 12]
  ]);
  const safetyMarginPoints = scoreRange(metrics.safetyMargin, [
    [0.05, 0],
    [0.10, 2],
    [0.15, 4],
    [0.25, 6],
    [Infinity, 8]
  ]);
  const netProfitPoints = scoreRange(metrics.netProfit, [
    [5000, 0],
    [10000, 2],
    [20000, 4],
    [Infinity, 6]
  ]);
  const timelinePoints = scoreTimeline(metrics.timelineMonths);

  if (metrics.safetyMargin < 0.05) warnings.push("El margen de seguridad es inferior al 5%.");
  if (operation.scenarios.activeScenario === "optimistic") warnings.push("La operación depende de vender en escenario optimista.");
  if (operation.assumptions?.financialData?.expectedSalePrice !== "confirmed") warnings.push("El precio de venta estimado requiere validación con comparables reales.");
  if (metrics.timelineMonths > 12) warnings.push("El plazo supera 12 meses: capital bloqueado durante demasiado tiempo.");
  if (metrics.roiOnCapital >= 0.25) positives.push("El ROI neto sobre capital aportado es atractivo.");

  return {
    title: "Desglose de rentabilidad: flipping house",
    total: roiPoints + safetyMarginPoints + netProfitPoints + timelinePoints,
    breakdown: [
      { label: "ROI neto", points: roiPoints, max: 12 },
      { label: "Margen de seguridad", points: safetyMarginPoints, max: 8 },
      { label: "Beneficio neto absoluto", points: netProfitPoints, max: 6 },
      { label: "Tiempo estimado", points: timelinePoints, max: 4 }
    ],
    explanation: explainFlippingProfitability(metrics, { roiPoints, safetyMarginPoints, netProfitPoints, timelinePoints }),
    warnings,
    positives,
    metrics
  };
}

function calculateTraditionalRentalMetrics(operation) {
  const financial = operation.financialData;
  const totalInvestment = toNumber(financial.totalInvestment);
  const rent = toNumber(financial.expectedMonthlyRent);
  const monthlyExpenses = toNumber(financial.monthlyExpenses);
  const mortgagePayment = operation.purchaseType === "mortgage" ? toNumber(financial.monthlyMortgagePayment) : 0;
  const cashflow = rent * (1 - defaultValues.traditionalVacancyPct) - monthlyExpenses - mortgagePayment;
  return buildRentalMetricSet(totalInvestment, toNumber(financial.capitalContributed || financial.totalCapitalContributed), rent, cashflow);
}

function calculateRoomRentalPrudentMetrics(operation) {
  const financial = operation.financialData;
  const rooms = toNumber(financial.rentableRooms || operation.generalData.bedrooms);
  const averageRoomRent = toNumber(financial.averageRoomRent);
  const fullIncome = toNumber(financial.fullRoomIncome) || (rooms && averageRoomRent ? rooms * averageRoomRent : toNumber(financial.expectedMonthlyRent));
  const oneRoomVacantIncome = toNumber(financial.oneRoomVacantIncome) || (rooms && averageRoomRent ? Math.max(rooms - 1, 0) * averageRoomRent : fullIncome);
  const twoRoomsVacantIncome = toNumber(financial.twoRoomsVacantIncome) || (rooms && averageRoomRent ? Math.max(rooms - 2, 0) * averageRoomRent : Math.max(fullIncome - averageRoomRent * 2, 0));
  const totalInvestment = toNumber(financial.totalInvestment);
  const capital = toNumber(financial.capitalContributed || financial.totalCapitalContributed);
  const mortgagePayment = operation.purchaseType === "mortgage" ? toNumber(financial.monthlyMortgagePayment) : 0;
  const baseExpenses = toNumber(financial.monthlyExpenses);
  const prudentExpenses = baseExpenses * 1.10 + fullIncome * 0.03;
  const vacancyPct = Math.max(defaultValues.roomVacancyPct, defaultValues.traditionalVacancyPct);
  const prudentCashflow = oneRoomVacantIncome * (1 - vacancyPct) - prudentExpenses - mortgagePayment;
  const fullOccupancyCashflow = fullIncome * (1 - vacancyPct) - baseExpenses - mortgagePayment;
  const stressCashflow = twoRoomsVacantIncome * (1 - vacancyPct) - prudentExpenses - mortgagePayment;
  const metrics = buildRentalMetricSet(totalInvestment, capital, oneRoomVacantIncome, prudentCashflow);

  return {
    ...metrics,
    prudentNetYield: metrics.netYield,
    prudentCashflow,
    prudentCashOnCash: metrics.cashOnCash,
    prudentPaybackYears: metrics.paybackYears,
    fullOccupancyCashflow,
    stressCashflow
  };
}

function calculateFlippingMetrics(operation) {
  const financial = operation.financialData;
  const totalInvestment = toNumber(financial.totalInvestment);
  const capital = toNumber(financial.capitalContributed || financial.totalCapitalContributed);
  const salePrice = toNumber(financial.expectedSalePrice);
  const saleCosts = toNumber(financial.saleCosts);
  const netProfit = salePrice - saleCosts - totalInvestment;
  return {
    totalInvestment,
    capital,
    salePrice,
    saleCosts,
    netProfit,
    roiOnCapital: capital ? netProfit / capital : 0,
    safetyMargin: salePrice ? netProfit / salePrice : 0,
    timelineMonths: toNumber(financial.saleTimelineMonths)
  };
}

function buildRentalMetricSet(totalInvestment, capital, monthlyRent, monthlyCashflow) {
  const annualRent = monthlyRent * 12;
  const netAnnual = monthlyCashflow * 12;
  return {
    totalInvestment,
    monthlyRent,
    cashflow: monthlyCashflow,
    grossYield: totalInvestment ? annualRent / totalInvestment : 0,
    netYield: totalInvestment ? netAnnual / totalInvestment : 0,
    cashOnCash: capital ? netAnnual / capital : 0,
    paybackYears: netAnnual > 0 && capital ? capital / netAnnual : Infinity
  };
}

function scoreRange(value, ranges) {
  for (const [limit, points] of ranges) {
    if (value < limit) return points;
  }
  return 0;
}

function scorePayback(years, ranges) {
  if (!Number.isFinite(years)) return 0;
  if (years > ranges[0][0]) return ranges[0][1];
  if (years > ranges[1][0]) return ranges[1][1];
  if (years > ranges[2][0]) return ranges[2][1];
  if (years > ranges[3][0]) return ranges[3][1];
  return ranges[4][1];
}

function scoreTimeline(months) {
  if (!months) return 0;
  if (months > 18) return 0;
  if (months > 12) return 1;
  if (months > 9) return 2;
  if (months > 6) return 3;
  return 4;
}

function normalizeOperationType(operationType) {
  const aliases = {
    alquiler_tradicional: "traditional_rent",
    traditional_rent: "traditional_rent",
    alquiler_habitaciones: "room_rent",
    room_rent: "room_rent",
    flipping_house: "flipping",
    flipping: "flipping"
  };
  return aliases[operationType] || operationType;
}

function explainTraditionalProfitability(points) {
  const strengths = [];
  const improvements = [];
  if (points.cashOnCashPoints >= 7) strengths.push("buena rentabilidad sobre capital");
  if (points.paybackPoints >= 3) strengths.push("rápida recuperación del capital");
  if (points.cashflowPoints >= 7) strengths.push("flujo mensual sólido");
  if (points.netYieldPoints <= 5) improvements.push("la rentabilidad neta es mejorable");
  if (points.cashflowPoints <= 2) improvements.push("el flujo mensual es ajustado");
  if (!strengths.length) strengths.push("la operación necesita mejorar sus métricas principales");
  return `${capitalizeSentence(strengths.join(" y "))}${improvements.length ? `, aunque ${improvements.join(" y ")}.` : "."}`;
}

function explainRoomRentalProfitability(metrics, points) {
  if (metrics.stressCashflow > 0) return "La operación es robusta porque mantiene flujo positivo incluso con dos habitaciones vacías.";
  if (metrics.prudentCashflow > 0) return "La operación es interesante si mantiene flujo positivo incluso con una habitación vacía.";
  if (points.netYieldPoints >= 6) return "La rentabilidad aparente es razonable, pero el escenario prudente exige revisar gastos y ocupación.";
  return "El escenario prudente no sostiene la operación con suficiente holgura.";
}

function explainFlippingProfitability(metrics, points) {
  const messages = [];
  if (points.roiPoints >= 8) messages.push("el ROI es atractivo");
  if (points.safetyMarginPoints <= 2) messages.push("el margen de seguridad es ajustado");
  if (points.timelinePoints <= 1) messages.push("el capital queda bloqueado demasiado tiempo");
  if (!messages.length) return "La rentabilidad del flipping es moderada y necesita validar precio de venta, costes y plazo.";
  return `${capitalizeSentence(messages.join(", "))}.`;
}

function capitalizeSentence(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

function calculateScores(metrics) {
  const op = state.operation;
  const profitability = calculateProfitabilityScore(op);
  const rentability = profitability.total;
  const priceMargin = calculatePriceMarginScore(op, profitability.metrics);

  let risk = 25;
  if (op.generalData.areaQuality === "bad") risk -= 6;
  if (op.generalData.areaQuality === "conflict") risk -= 12;
  if (op.generalData.occupancy === "occupied") risk -= 12;
  if (op.quickChecklist.charges === "Sí") risk -= 7;
  if (op.quickChecklist.specialAssessments === "Importantes") risk -= 7;
  if (op.financialData.renovationType === "complex" || op.generalData.condition === "complex") risk -= 7;
  if (profitability.metrics.cashflow < 0 && normalizeOperationType(op.operationType) !== "flipping") risk -= 5;

  const capital = clamp(Math.round((1 - (toNumber(op.financialData.capitalContributed) / Math.max(metrics.totalInvestment, 1))) * 10), 0, 10);

  let execution = 10;
  if (op.generalData.condition === "to_renovate") execution -= 2;
  if (op.generalData.condition === "complex" || op.financialData.renovationType === "complex") execution -= 5;
  if (op.generalData.elevator === "no" && toNumber(op.generalData.floor) >= 3) execution -= 2;

  return {
    rentability,
    priceMargin,
    risk: clamp(risk, 0, 25),
    capital,
    execution: clamp(execution, 0, 10),
    profitability,
    global: clamp(rentability + priceMargin + clamp(risk, 0, 25) + capital + clamp(execution, 0, 10), 0, 100)
  };
}

function calculatePriceMarginScore(operation, profitabilityMetrics) {
  const operationType = normalizeOperationType(operation.operationType);
  if (operationType === "flipping") {
    return clamp(Math.round((Math.max(profitabilityMetrics.safetyMargin || 0, 0) / 0.25) * 25), 0, 25);
  }
  return clamp(Math.round((Math.max(profitabilityMetrics.grossYield || 0, 0) / 0.10) * 25), 0, 25);
}

function calculateVerdict(scores, metrics) {
  const positives = [];
  const risks = [];
  const pending = [];
  const profitability = scores.profitability || calculateProfitabilityScore(state.operation);
  const operationType = normalizeOperationType(state.operation.operationType);

  if (operationType === "traditional_rent" && profitability.metrics.cashflow > 0) positives.push(`Flujo mensual positivo de ${formatCurrency(profitability.metrics.cashflow)}.`);
  if (operationType === "traditional_rent" && profitability.metrics.netYield >= 0.06) positives.push(`Rentabilidad neta inicial de ${formatPercent(profitability.metrics.netYield)}.`);
  if (operationType === "room_rent" && profitability.metrics.prudentCashflow > 0) positives.push(`Flujo mensual prudente positivo de ${formatCurrency(profitability.metrics.prudentCashflow)}.`);
  if (operationType === "flipping" && profitability.metrics.roiOnCapital >= 0.15) positives.push(`ROI neto sobre capital aportado de ${formatPercent(profitability.metrics.roiOnCapital)}.`);
  positives.push(...profitability.positives);
  positives.push(...(state.operation.scenarios?.positives || []));
  if (state.operation.generalData.areaQuality === "good") positives.push("Zona marcada como buena.");

  addSpecialWarnings(risks, metrics);
  risks.push(...profitability.warnings);
  risks.push(...(state.operation.scenarios?.warnings || []));
  collectPendingData(pending);

  const label = getVerdictLabel(scores.global);
  return {
    label,
    positives,
    risks,
    pending,
    nextStep: getNextStep(label, risks, pending)
  };
}

function addSpecialWarnings(risks, metrics) {
  const op = state.operation;
  if (op.generalData.areaQuality === "conflict" || op.quickChecklist.areaRisk === "Conflictivo") risks.push("Zona conflictiva: revisar demanda real, seguridad y liquidez de salida.");
  if (op.generalData.occupancy === "occupied" || op.quickChecklist.occupation === "Ocupada") risks.push("Inmueble ocupado: no comprar sin análisis legal específico.");
  if (op.quickChecklist.charges === "Sí") risks.push("Hay cargas indicadas o pendientes de aclarar.");
  if (op.quickChecklist.specialAssessments === "Importantes") risks.push("Derramas importantes detectadas.");
  if (op.financialData.renovationType === "complex" || op.generalData.condition === "complex") risks.push("Reforma compleja: presupuestar con margen alto y visita técnica.");
  if (countEstimatedData() >= 5) risks.push("Muchos datos económicos están estimados.");
  if (metrics.cashflow < 0 && op.operationType !== "flipping") risks.push(`Flujo mensual negativo de ${formatCurrency(metrics.cashflow)}.`);
  if (op.scenarios.activeScenario === "optimistic") risks.push("La operación está evaluada en escenario optimista.");
}

function collectPendingData(pending) {
  const required = [
    ["name", "Nombre de la operación"],
    ["address", "Dirección o zona"],
    ["generalData.purchasePrice", "Precio de compra"],
    ["generalData.squareMeters", "Metros cuadrados"]
  ];

  if (state.operation.operationType === "flipping") required.push(["financialData.expectedSalePrice", "Precio de venta estimado"]);
  if (state.operation.operationType === "traditional_rent") required.push(["financialData.expectedMonthlyRent", "Alquiler mensual esperado"]);
  if (state.operation.operationType === "room_rent") {
    required.push(["financialData.rentableRooms", "Número de habitaciones alquilables"]);
    required.push(["financialData.averageRoomRent", "Alquiler medio por habitación"]);
  }

  required.forEach(([path, label]) => {
    const value = getByPath(state.operation, path);
    if (value === "" || value === undefined || value === null) pending.push(label);
  });

  Object.entries(flattenObject(state.operation.assumptions)).forEach(([path, status]) => {
    if (status === "pending") pending.push(`Pendiente: ${labelFromPath(path)}`);
  });
}

function getVerdictLabel(score) {
  if (score >= 85) return "Operación prioritaria";
  if (score >= 70) return "Buena operación, seguir adelante";
  if (score >= 55) return "Interesante solo si se negocia";
  if (score >= 40) return "Riesgo alto, revisar mucho";
  return "Descartar";
}

function getNextStep(label, risks, pending) {
  if (pending.length) return "Completar datos pendientes antes de decidir.";
  if (risks.length) return "Resolver advertencias críticas y contrastar con visita técnica/legal.";
  if (label.includes("prioritaria") || label.includes("Buena")) return "Preparar oferta y validar comparables.";
  if (label.includes("negocia")) return "Calcular precio máximo de compra y negociar.";
  return "Archivar o revisar solo si cambia mucho el precio.";
}

function countEstimatedData() {
  return Object.values(flattenObject(state.operation.assumptions)).filter((value) => value === "estimated").length;
}

async function handleExcelUpload(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;

  for (const file of files) {
    try {
      const parsed = await parseExcelFile(file);
      const detectedType = detectExcelType(parsed);
      storeImportedExcelData({
        id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${file.name}`,
        name: file.name,
        size: file.size,
        uploadedAt: new Date().toISOString(),
        detectedType,
        assignedType: detectedType,
        sheets: parsed.sheets
      });
    } catch (error) {
      alert(`No se pudo leer "${file.name}". Revisa que sea un Excel válido y que la librería XLSX haya cargado.`);
      console.error(error);
    }
  }

  event.target.value = "";
  state.importResult = {
    message: "Excel cargado. Revisa la clasificación de cada archivo y guarda la importación en la operación.",
    detected: [],
    missing: [],
    review: ["Clasificación de cada archivo", "Vista previa de las hojas detectadas"]
  };
  renderAll();
}

function parseExcelFile(file) {
  return new Promise((resolve, reject) => {
    if (!window.XLSX) {
      reject(new Error("No se ha cargado la librería SheetJS/xlsx."));
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      try {
        const workbook = XLSX.read(loadEvent.target.result, { type: "array" });
        const sheets = workbook.SheetNames.map((sheetName) => {
          const sheet = workbook.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "", blankrows: false });
          return {
            name: sheetName,
            rows,
            preview: rows.slice(0, 10)
          };
        });
        resolve({ fileName: file.name, sheets });
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(file);
  });
}

function detectExcelType(parsed) {
  const haystack = `${parsed.fileName} ${parsed.sheets.map((sheet) => sheet.name).join(" ")}`.toLowerCase();
  if (haystack.includes("calculadora") || haystack.includes("principal") || haystack.includes("hipoteca") || haystack.includes("flip")) return "Calculadora";
  if (haystack.includes("resumen") || haystack.includes("evaluación") || haystack.includes("datos_generales")) return "Checklist largo";
  if (haystack.includes("ficha") || haystack.includes("edificio") || haystack.includes("vivienda")) return "Checklist rápido";
  return "Otro";
}

function previewExcelSheets(fileData) {
  return fileData.sheets.map((sheet) => `
    <details class="accordion">
      <summary>${escapeHtml(sheet.name)}</summary>
      <div class="accordion-body">
        <div class="sheet-preview">${renderPreviewTable(sheet.preview)}</div>
      </div>
    </details>
  `).join("");
}

function storeImportedExcelData(fileData) {
  state.operation.importedFiles.push(fileData);
  state.operation.updatedAt = new Date().toISOString();
}

function mapImportedDataToOperation() {
  const files = state.operation.importedFiles || [];
  const detected = [];
  const review = [];
  const foundKeys = new Set();

  if (!files.length) {
    return {
      message: "No hay archivos Excel importados todavía.",
      detected: [],
      missing: importFieldDefinitions.map((field) => field.label),
      review: ["Sube al menos un Excel antes de intentar autorrellenar campos."]
    };
  }

  const rows = files.flatMap((file) => extractRowsForMapping(file));

  importFieldDefinitions.forEach((definition) => {
    const match = findClearFieldMatch(rows, definition);
    if (!match) return;

    const value = normalizeImportedValue(match.value);
    if (value === "" || value === null || value === undefined) return;

    definition.paths.forEach((path) => setByPath(state.operation, path, value));
    if (definition.assumptionPath) setByPath(state.operation, definition.assumptionPath, "estimated");

    foundKeys.add(definition.key);
    detected.push(`${definition.label}: ${formatImportedValue(value)}`);
    review.push(`${definition.label} importado desde "${match.label}".`);
  });

  const missing = importFieldDefinitions
    .filter((definition) => !foundKeys.has(definition.key))
    .map((definition) => definition.label);

  applyDefaultDerivedValues();
  recalculateOperation();

  const result = {
    message: "Importación parcial realizada. La app ha guardado el Excel y ha intentado detectar campos básicos como precio, metros, IBI, comunidad, reforma o alquiler. Revisa los campos antes de tomar una decisión.",
    detected,
    missing,
    review: review.length ? review : ["No se han detectado campos con suficiente claridad. Revisa manualmente la vista previa."]
  };
  state.operation.importSummary = result;
  return result;
}

function extractRowsForMapping(file) {
  return file.sheets.flatMap((sheet) => {
    const rows = [];
    (sheet.rows || sheet.preview || []).forEach((row) => {
      for (let index = 0; index < row.length - 1; index += 1) {
        const label = String(row[index] ?? "").trim();
        const value = row[index + 1];
        if (label && value !== "" && value !== undefined && value !== null) {
          rows.push({ file: file.name, sheet: sheet.name, label, value });
        }
      }
    });
    return rows;
  });
}

function findClearFieldMatch(rows, definition) {
  const matches = rows.filter((row) => definition.patterns.some((pattern) => pattern.test(row.label)));
  if (matches.length !== 1) return null;
  return matches[0];
}

function normalizeImportedValue(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "number") return Math.round(value * 100) / 100;
  const text = String(value).trim();
  const numeric = Number(text.replace(/\./g, "").replace(",", ".").replace(/[^\d.-]/g, ""));
  if (text && Number.isFinite(numeric) && /\d/.test(text)) return numeric;
  return text;
}

function formatImportedValue(value) {
  return typeof value === "number" ? formatNumber(value) : String(value);
}

function renderImportedFiles() {
  const container = document.getElementById("importedFilesContainer");
  const files = state.operation.importedFiles || [];
  if (!files.length) {
    container.innerHTML = `<div class="empty-state">Todavía no se ha importado ningún Excel en esta operación.</div>`;
    return;
  }

  container.innerHTML = files.map((file) => `
    <article class="file-card" data-file-id="${file.id}">
      <header>
        <div>
          <strong>${escapeHtml(file.name)}</strong>
          <div><span class="warning-chip">Tipo detectado: ${escapeHtml(file.detectedType)}</span></div>
        </div>
        <label>Clasificar como
          <select data-import-type="${file.id}">
            ${["Checklist rápido", "Calculadora", "Checklist largo", "Otro"].map((type) => `
              <option value="${type}" ${file.assignedType === type ? "selected" : ""}>${type}</option>
            `).join("")}
          </select>
        </label>
      </header>
      ${previewExcelSheets(file)}
    </article>
  `).join("");

  container.querySelectorAll("[data-import-type]").forEach((select) => {
    select.addEventListener("change", () => {
      const file = state.operation.importedFiles.find((item) => item.id === select.dataset.importType);
      if (file) file.assignedType = select.value;
      state.operation.updatedAt = new Date().toISOString();
    });
  });
}

function showImportFeedback(result) {
  state.importResult = result;
  renderImportFeedback();
}

function renderImportFeedback() {
  const container = document.getElementById("importFeedback");
  const result = state.importResult || state.operation.importSummary;
  if (!result) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }

  container.hidden = false;
  container.innerHTML = `
    <h3>Resultado de importación</h3>
    <p>${escapeHtml(result.message)}</p>
    <div class="import-feedback-grid">
      ${renderImportFeedbackList("Campos detectados", result.detected, "Ninguno")}
      ${renderImportFeedbackList("Campos no detectados", result.missing, "Ninguno")}
      ${renderImportFeedbackList("Revisión manual", result.review, "Sin revisiones")}
    </div>
  `;
}

function renderImportFeedbackList(title, items, emptyText) {
  const values = items && items.length ? items : [emptyText];
  return `
    <div>
      <strong>${title}</strong>
      <ul>${values.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </div>
  `;
}

function renderPreviewTable(rows) {
  if (!rows.length) return `<div class="empty-state">Hoja sin datos visibles.</div>`;
  const maxColumns = Math.max(...rows.map((row) => row.length), 1);
  const header = Array.from({ length: maxColumns }, (_, index) => `<th>Col ${index + 1}</th>`).join("");
  const body = rows.map((row) => `
    <tr>${Array.from({ length: maxColumns }, (_, index) => `<td>${escapeHtml(row[index] ?? "")}</td>`).join("")}</tr>
  `).join("");
  return `<table><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table>`;
}

// Versión HTML imprimible usada por la opción de impresión del navegador.
function renderPrintableReport(operation) {
  const metrics = calculateFinancialMetrics();
  const today = new Date().toLocaleDateString("es-ES");
  const positives = operation.verdict.positives.length ? operation.verdict.positives : ["Sin motivos positivos claros todavía."];
  const risks = operation.verdict.risks.length ? operation.verdict.risks : ["Sin riesgos principales detectados con los datos actuales."];
  const pending = operation.verdict.pending.length ? operation.verdict.pending : ["Sin datos pendientes relevantes."];
  const observations = operation.quickChecklist.observations || operation.longChecklist.nextActions || "Sin observaciones añadidas.";

  return `
    <div class="pdf-report">
      <header>
        <p>Salutalia Inversión</p>
        <h1>Informe inmobiliario: ${escapeHtml(operation.name || "Operación sin nombre")}</h1>
        <p>Fecha del análisis: ${today}</p>
      </header>

      <section>
        <h2>Resumen de la operación</h2>
        <div class="pdf-grid">
          ${pdfBox("Dirección / zona", operation.address || "Pendiente")}
          ${pdfBox("Tipo de operación", operationTypeLabel(operation.operationType))}
          ${pdfBox("Tipo de compra", purchaseTypeLabel(operation.purchaseType))}
          ${pdfBox("Precio de compra", formatCurrency(operation.generalData.purchasePrice || operation.financialData.purchasePrice))}
          ${pdfBox("Inversión total", formatCurrency(metrics.totalInvestment))}
          ${pdfBox("Capital aportado", formatCurrency(operation.financialData.capitalContributed || operation.financialData.totalCapitalContributed))}
        </div>
      </section>

      <section>
        <h2>Métricas principales</h2>
        <div class="pdf-grid">
          ${pdfBox("Puntuación global", `${operation.scores.global}/100`)}
          ${pdfBox("Veredicto", operation.verdict.label)}
          ${normalizeOperationType(operation.operationType) === "flipping" ? `
            ${pdfBox("Beneficio neto flipping", formatCurrency(metrics.flipProfit))}
            ${pdfBox("ROI flipping", formatPercent(metrics.roi))}
          ` : `
            ${pdfBox("Flujo mensual", formatCurrency(metrics.cashflow))}
            ${pdfBox("Rentabilidad neta", formatPercent(metrics.netYield))}
          `}
        </div>
      </section>

      <section>
        <h2>Escenarios</h2>
        ${renderScenariosTable(operation)}
      </section>

      <section>
        <h2>Desglose de scoring</h2>
        ${renderProfitabilityBreakdown(operation.scores.profitability)}
        <table>
          <tbody>
            <tr><th>Rentabilidad</th><td>${operation.scores.rentability}/30</td></tr>
            <tr><th>Precio / margen de seguridad</th><td>${operation.scores.priceMargin}/25</td></tr>
            <tr><th>Riesgo</th><td>${operation.scores.risk}/25</td></tr>
            <tr><th>Capital aportado</th><td>${operation.scores.capital}/10</td></tr>
            <tr><th>Facilidad de ejecución</th><td>${operation.scores.execution}/10</td></tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>Decisión y próximos pasos</h2>
        <div class="pdf-grid">
          ${pdfBox("Precio máximo recomendado", operation.longChecklist.recommendedOffer || "Pendiente")}
          ${pdfBox("Oferta recomendada", operation.longChecklist.recommendedOffer || "Pendiente")}
          ${pdfBox("Próximo paso recomendado", operation.verdict.nextStep)}
          ${pdfBox("Observaciones", observations)}
        </div>
      </section>

      ${pdfListSection("Motivos positivos", positives)}
      ${pdfListSection("Riesgos principales", risks)}
      ${pdfListSection("Datos pendientes", pending)}
    </div>
  `;
}

async function generateHtmlSnapshotPdfReport(operation) {
  alert("La descarga PDF usa ahora generación programática con jsPDF.");
}

function waitForPaint() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => setTimeout(resolve, 80));
  });
}

function pdfBox(label, value) {
  return `<div class="pdf-box"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`;
}

function pdfListSection(title, items) {
  return `
    <section>
      <h2>${escapeHtml(title)}</h2>
      <ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    </section>
  `;
}

// Importación inteligente: detección ligera desde texto libre, sin scraping ni backend.
function parseListingText(text) {
  const result = { detected: [], missing: [], review: [], values: {} };
  result.values.purchasePrice = extractNumber(text, /(\d[\d.,]*)\s*€/i);
  result.values.squareMeters = extractNumber(text, /(\d[\d.,]*)\s*(m²|m2|metros)/i);
  result.values.bedrooms = extractNumber(text, /(\d+)\s*(habitaciones|hab\.?|dormitorios)/i);
  result.values.bathrooms = extractNumber(text, /(\d+)\s*(baños|baño)/i);
  result.values.floor = extractText(text, /(planta|piso)\s*([0-9ºªa-z]+)/i, 2);
  result.values.elevator = /ascensor/i.test(text) ? (/sin\s+ascensor/i.test(text) ? "no" : "yes") : "";
  result.values.address = extractText(text, /(calle|avenida|av\.|plaza)\s+([^.,\n]+)/i, 0);
  result.values.description = text.trim().slice(0, 500);

  applyDetectedValue(result, "Precio", "generalData.purchasePrice", result.values.purchasePrice);
  applyDetectedValue(result, "Metros cuadrados", "generalData.squareMeters", result.values.squareMeters);
  applyDetectedValue(result, "Habitaciones", "generalData.bedrooms", result.values.bedrooms);
  applyDetectedValue(result, "Baños", "generalData.bathrooms", result.values.bathrooms);
  applyDetectedValue(result, "Planta", "generalData.floor", result.values.floor);
  applyDetectedValue(result, "Ascensor", "generalData.elevator", result.values.elevator);
  applyDetectedValue(result, "Zona/dirección", "address", result.values.address);
  if (result.values.description) result.review.push("Descripción detectada para revisión manual.");

  ["precio", "metros cuadrados", "habitaciones", "baños", "planta", "ascensor", "zona/dirección"].forEach((label) => {
    if (!result.detected.some((item) => item.toLowerCase().includes(label))) result.missing.push(label);
  });
  return result;
}

function parseVisitTranscript(text) {
  const result = { detected: [], missing: [], review: [], values: {} };
  result.values.condition = /reforma\s+(integral|compleja)|muy\s+reformar/i.test(text) ? "complex" : /reforma|para reformar/i.test(text) ? "to_renovate" : "";
  result.values.humidity = /humedad|humedades/i.test(text) ? "Importantes" : "";
  result.values.noises = /ruido|ruidos/i.test(text) ? "Importantes" : "";
  result.values.elevator = /ascensor/i.test(text) ? (/sin\s+ascensor/i.test(text) ? "no" : "yes") : "";
  result.values.floor = extractText(text, /(planta|piso)\s*([0-9ºªa-z]+)/i, 2);
  result.values.community = extractNumber(text, /comunidad[^0-9]*(\d[\d.,]*)/i);
  result.values.ibi = extractNumber(text, /ibi[^0-9]*(\d[\d.,]*)/i);
  result.values.expectedMonthlyRent = extractNumber(text, /alquiler[^0-9]*(\d[\d.,]*)/i);

  applyDetectedValue(result, "Estado de reforma", "generalData.condition", result.values.condition);
  applyDetectedValue(result, "Humedades", "quickChecklist.humidity", result.values.humidity);
  applyDetectedValue(result, "Ruidos", "quickChecklist.noises", result.values.noises);
  applyDetectedValue(result, "Ascensor", "generalData.elevator", result.values.elevator);
  applyDetectedValue(result, "Planta", "generalData.floor", result.values.floor);
  applyDetectedValue(result, "Comunidad", "quickChecklist.community", result.values.community);
  applyDetectedValue(result, "IBI", "quickChecklist.ibi", result.values.ibi);
  applyDetectedValue(result, "Alquiler estimado", "financialData.expectedMonthlyRent", result.values.expectedMonthlyRent);
  result.review.push("Comentarios relevantes guardados para revisión manual.");
  state.operation.longChecklist.nextActions = text.trim().slice(0, 700);

  ["estado de reforma", "humedades", "ruidos", "ascensor", "planta", "comunidad", "IBI", "alquiler estimado"].forEach((label) => {
    if (!result.detected.some((item) => item.toLowerCase().includes(label.toLowerCase()))) result.missing.push(label);
  });
  return result;
}

function fetchIdealistaData() {
  alert("Función pendiente de implementar.");
}

function applySmartImportResult(result, message) {
  applyDefaultDerivedValues();
  recalculateOperation();
  renderAll();
  const feedback = document.getElementById("smartImportFeedback");
  feedback.hidden = false;
  feedback.innerHTML = `
    <h3>${escapeHtml(message)}</h3>
    <p>Detección básica realizada con expresiones regulares. Revisa los campos antes de tomar una decisión.</p>
    <div class="import-feedback-grid">
      ${renderImportFeedbackList("Campos detectados", result.detected, "Ninguno")}
      ${renderImportFeedbackList("Campos no detectados", result.missing, "Ninguno")}
      ${renderImportFeedbackList("Revisión manual", result.review, "Sin revisiones")}
    </div>
  `;
}

function applyDetectedValue(result, label, path, value) {
  if (value === "" || value === null || value === undefined || Number.isNaN(value)) return;
  setByPath(state.operation, path, value);
  result.detected.push(`${label}: ${formatImportedValue(value)}`);
}

function extractNumber(text, regex) {
  const match = String(text || "").match(regex);
  if (!match) return "";
  return normalizeImportedValue(match[1]);
}

function extractText(text, regex, groupIndex) {
  const match = String(text || "").match(regex);
  if (!match) return "";
  if (groupIndex === 0) return match[0].trim();
  return (match[groupIndex] || "").trim();
}

function renderSmartTextBlocks({ preserveText = false } = {}) {
  const container = document.getElementById("smartTextBlocks");
  if (!container) return;
  if (preserveText && container.children.length) state.smartTextBlocks = readSmartTextBlocksFromDom();
  container.innerHTML = state.smartTextBlocks.map((block, index) => `
    <div class="smart-text-block" data-smart-index="${index}">
      <header>
        <strong>Texto ${index + 1}</strong>
        <select data-smart-type>
          <option value="listing" ${block.type === "listing" ? "selected" : ""}>Anuncio inmobiliario</option>
          <option value="visit" ${block.type === "visit" ? "selected" : ""}>Transcripción de visita</option>
          <option value="notes" ${block.type === "notes" ? "selected" : ""}>Notas personales</option>
          <option value="other" ${block.type === "other" ? "selected" : ""}>Otro</option>
        </select>
      </header>
      <textarea data-smart-text rows="7" placeholder="Pega aquí el texto...">${escapeHtml(block.text || "")}</textarea>
    </div>
  `).join("");
}

function readSmartTextBlocksFromDom() {
  return Array.from(document.querySelectorAll(".smart-text-block")).map((block) => ({
    type: block.querySelector("[data-smart-type]").value,
    text: block.querySelector("[data-smart-text]").value
  }));
}

function parseSmartTexts(textBlocks) {
  const parsedBlocks = textBlocks
    .map((block, index) => {
      const parsed = block.type === "visit" ? parseVisitTranscript(block.text) : parseListingText(block.text);
      return { ...parsed, source: `Texto ${index + 1}`, sourceIndex: index };
    })
    .filter((block) => block.fields.length);
  return mergeDetectedData(parsedBlocks);
}

function parseListingText(text) {
  const source = String(text || "");
  return {
    fields: [
      detectField("name", "Nombre de la operación", "name", firstText(source, [/título[:\s]+([^\n]+)/i, /^(.*?(piso|vivienda|apartamento|casa).*?)$/im])),
      detectField("listingUrl", "Enlace del anuncio", "listingUrl", firstText(source, [/(https?:\/\/[^\s]+idealista[^\s]*)/i, /(https?:\/\/[^\s]+)/i])),
      detectField("address", "Dirección o zona", "address", firstText(source, [/(calle|avenida|av\.|plaza|zona|barrio)\s+([^.,\n]+)/i])),
      detectField("purchasePrice", "Precio de compra", "generalData.purchasePrice", firstPrice(source), true),
      detectField("squareMeters", "Metros cuadrados", "generalData.squareMeters", firstNumber(source, [/(\d[\d.,]*)\s*(m²|m2|metros)/i, /superficie[:\s]*(\d[\d.,]*)/i])),
      detectField("bedrooms", "Habitaciones", "generalData.bedrooms", firstNumber(source, [/(\d+|uno|dos|tres|cuatro|cinco|seis)\s*(habitaciones|hab\.?|dormitorios)/i, /hab[:\s]*(\d+)/i])),
      detectField("bathrooms", "Baños", "generalData.bathrooms", firstNumber(source, [/(\d+|uno|dos|tres|cuatro)\s*baños?/i])),
      detectField("floor", "Planta", "generalData.floor", detectFloor(source)),
      detectField("elevator", "Ascensor", "generalData.elevator", detectYesNo(source, /ascensor/i)),
      detectField("garage", "Garaje", "generalData.garage", detectYesNo(source, /garaje|parking/i)),
      detectField("storageRoom", "Trastero", "generalData.storageRoom", detectYesNo(source, /trastero/i)),
      detectField("condition", "Estado general", "generalData.condition", detectCondition(source)),
      detectField("occupancy", "Situación", "generalData.occupancy", detectOccupancy(source)),
      detectField("areaQuality", "Zona", "generalData.areaQuality", detectAreaQuality(source)),
      detectField("constructionYear", "Año de construcción", "quickChecklist.constructionYear", firstNumber(source, [/año de construcción[:\s]*(\d{4})/i, /construido en\s*(\d{4})/i])),
      detectField("orientation", "Orientación", "quickChecklist.orientation", firstText(source, [/orientación[:\s]+([^\n.,]+)/i])),
      detectField("expectedMonthlyRent", "Alquiler mensual estimado", "financialData.expectedMonthlyRent", firstNumber(source, [/alquiler(?: mensual)?[:\s]*(\d[\d.,]*)/i, /se puede alquilar por\s*(\d[\d.,]*)/i, /renta estimada[:\s]*(\d[\d.,]*)/i]), true),
      detectField("averageRoomRent", "Alquiler por habitación", "financialData.averageRoomRent", firstNumber(source, [/alquiler por habitación[:\s]*(\d[\d.,]*)/i, /habitación[:\s]*(\d[\d.,]*)\s*(€|euros)/i]), true),
      detectField("rentableRooms", "Habitaciones alquilables", "financialData.rentableRooms", firstNumber(source, [/(\d+)\s*habitaciones alquilables/i, /habitaciones posibles[:\s]*(\d+)/i])),
      detectField("expectedSalePrice", "Precio de venta estimado", "financialData.expectedSalePrice", firstNumber(source, [/precio de venta estimado[:\s]*(\d[\d.,]*)/i, /venta estimada[:\s]*(\d[\d.,]*)/i]), true),
      detectField("monthlyCommunity", "Comunidad mensual", "financialData.monthlyCommunity", firstNumber(source, [/comunidad[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de comunidad/i]), true),
      detectField("annualIbi", "IBI anual", "financialData.annualIbi", firstNumber(source, [/ibi[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de ibi/i]), true),
      detectField("homeInsuranceAnnual", "Seguro anual", "financialData.homeInsuranceAnnual", firstNumber(source, [/seguro(?: anual)?[:\s]*(\d[\d.,]*)/i]), true),
      detectField("renovation", "Reforma estimada", "financialData.renovation", firstNumber(source, [/reforma(?: estimada)?(?: de)?[:\s]*(\d[\d.,]*)/i]), true),
      detectField("renovationType", "Tipo de reforma", "financialData.renovationType", detectRenovationType(source)),
      detectField("furniture", "Mobiliario estimado", "financialData.furniture", firstNumber(source, [/mobiliario[:\s]*(\d[\d.,]*)/i, /muebles[:\s]*(\d[\d.,]*)/i]), true),
      detectField("otherCosts", "Otros gastos", "financialData.otherCosts", firstNumber(source, [/otros gastos[:\s]*(\d[\d.,]*)/i]), true),
      detectField("monthlyMortgagePayment", "Cuota hipotecaria", "financialData.monthlyMortgagePayment", firstNumber(source, [/cuota hipotecaria[:\s]*(\d[\d.,]*)/i, /cuota mensual[:\s]*(\d[\d.,]*)/i]), true),
      detectField("downPayment", "Entrada aportada", "financialData.downPayment", firstNumber(source, [/entrada[:\s]*(\d[\d.,]*)/i]), true),
      detectField("financingPercent", "Porcentaje financiado", "financialData.financingPercent", firstNumber(source, [/(\d{1,3})\s*%\s*financiado/i, /financiación[:\s]*(\d{1,3})\s*%/i])),
      detectField("annualInterest", "Tipo de interés", "financialData.annualInterest", firstNumber(source, [/interés[:\s]*(\d[\d.,]*)\s*%/i])),
      detectField("termYears", "Plazo de hipoteca", "financialData.termYears", firstNumber(source, [/plazo(?: hipoteca)?[:\s]*(\d+)\s*años/i])),
      detectField("saleTimelineMonths", "Plazo de venta", "financialData.saleTimelineMonths", firstNumber(source, [/plazo de venta[:\s]*(\d+)\s*meses/i])),
      detectField("demand", "Demanda de la zona", "quickChecklist.demand", detectDemand(source)),
      detectField("observations", "Observaciones", "quickChecklist.observations", source.trim().slice(0, 700), false, true)
    ].filter(Boolean)
  };
}

function parseVisitTranscript(text) {
  const source = String(text || "");
  return {
    fields: [
      ...parseListingText(source).fields,
      detectField("humidity", "Humedades", "quickChecklist.humidity", /humedad|humedades/i.test(source) ? "Importantes" : ""),
      detectField("cracks", "Grietas", "quickChecklist.cracks", /grieta|fisura/i.test(source) ? "Importantes" : ""),
      detectField("electricity", "Electricidad", "quickChecklist.electricity", /electricidad.*(mal|antigua|rehacer)/i.test(source) ? "Rehacer" : ""),
      detectField("plumbing", "Fontanería", "quickChecklist.plumbing", /fontanería.*(mal|antigua|rehacer)/i.test(source) ? "Rehacer" : ""),
      detectField("kitchen", "Cocina", "quickChecklist.kitchen", /cocina.*reform/i.test(source) ? "Reformar" : ""),
      detectField("bathroom", "Baño", "quickChecklist.bathroom", /baño.*reform/i.test(source) ? "Reformar" : ""),
      detectField("renovationNeed", "Necesidad de reforma", "quickChecklist.renovationNeed", detectRenovationNeed(source)),
      detectField("noises", "Ruidos", "quickChecklist.noises", /ruido|ruidos/i.test(source) ? "Importantes" : ""),
      detectField("smells", "Olores", "quickChecklist.smells", /olor|olores/i.test(source) ? "Importantes" : ""),
      detectField("portalCondition", "Estado del portal", "quickChecklist.portalCondition", /portal.*(mal|deteriorado)/i.test(source) ? "Malo" : /portal.*(bien|bueno)/i.test(source) ? "Bueno" : ""),
      detectField("commonAreas", "Estado de zonas comunes", "quickChecklist.commonAreas", /zonas comunes.*(mal|deterioradas)/i.test(source) ? "Malo" : ""),
      detectField("specialAssessments", "Derramas", "quickChecklist.specialAssessments", /derrama|derramas/i.test(source) ? "Importantes" : ""),
      detectField("charges", "Cargas", "quickChecklist.charges", /carga|cargas/i.test(source) ? "Sí" : ""),
      detectField("simpleNote", "Nota simple disponible", "quickChecklist.simpleNote", /nota simple/i.test(source) ? "Sí" : ""),
      detectField("occupation", "Ocupación", "quickChecklist.occupation", /ocupado|okupado/i.test(source) ? "Ocupada" : ""),
      detectField("nextActions", "Comentarios relevantes", "longChecklist.nextActions", source.trim().slice(0, 700), false, true)
    ].filter(Boolean)
  };
}

function mergeDetectedData(detectedBlocks) {
  const fields = {};
  const conflicts = [];
  detectedBlocks.forEach((block) => {
    block.fields.forEach((field) => {
      const previous = fields[field.key];
      if (previous && String(previous.value) !== String(field.value) && !field.review && !previous.review) conflicts.push(field.label);
      fields[field.key] = { ...field, source: block.source, sourceIndex: block.sourceIndex };
    });
  });
  return { fields: Object.values(fields), conflicts: [...new Set(conflicts)] };
}

function applyDetectedDataToOperation(detectedData) {
  if (!detectedData || !detectedData.fields?.length) {
    alert("No hay datos detectados para aplicar.");
    return;
  }
  detectedData.fields.forEach((field) => {
    const value = normalizeDetectedValue(field.key, field.value);
    setByPath(state.operation, field.path, value);
    if (field.economic && field.assumptionPath) setByPath(state.operation, field.assumptionPath, field.confirmed ? "confirmed" : "estimated");
  });
  applyDefaultDerivedValues(true);
  recalculateOperation();
  renderAll();
  alert("Datos detectados aplicados. Revisa los campos antes de tomar una decisión.");
}

function renderDetectedDataPreview(detectedData) {
  const container = document.getElementById("detectedDataPreview");
  if (!container) return;
  if (!detectedData || !detectedData.fields?.length) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }
  container.hidden = false;
  container.innerHTML = renderDetectedDataPreviewHtml(detectedData);
}

function renderDetectedDataPreviewHtml(detectedData) {
  return `
    <h4>Vista previa de datos detectados</h4>
    ${detectedData.conflicts?.length ? `<p class="preview-warning">Algunos datos aparecían con valores distintos. Se ha usado el último valor detectado.</p>` : ""}
    <table>
      <thead><tr><th>Campo detectado</th><th>Valor detectado</th><th>Fuente</th><th>Estado</th></tr></thead>
      <tbody>${detectedData.fields.map((field) => `
        <tr><td>${escapeHtml(field.label)}</td><td>${escapeHtml(formatImportedValue(field.value))}</td><td>${escapeHtml(field.source || "Texto")}</td><td>${field.review ? "Requiere revisión" : "Detectado"}</td></tr>
      `).join("")}</tbody>
    </table>
  `;
}

function normalizeDetectedValue(field, value) {
  const numericFields = new Set(["purchasePrice", "squareMeters", "bedrooms", "bathrooms", "annualIbi", "monthlyCommunity", "homeInsuranceAnnual", "expectedMonthlyRent", "averageRoomRent", "rentableRooms", "expectedSalePrice", "renovation", "furniture", "otherCosts", "monthlyMortgagePayment", "downPayment", "financingPercent", "annualInterest", "termYears", "saleTimelineMonths"]);
  if (numericFields.has(field)) return toNumber(value);
  return value;
}

function fetchIdealistaData() {
  alert("Función pendiente de implementar.");
}

function applySmartImportResult(result, message) {
  const detectedData = { fields: (result.fields || []).map((field) => ({ ...field, source: "Importación inteligente" })), conflicts: [] };
  state.detectedData = detectedData;
  applyDetectedDataToOperation(detectedData);
  const feedback = document.getElementById("smartImportFeedback");
  feedback.hidden = false;
  feedback.innerHTML = `<h3>${escapeHtml(message)}</h3>${renderDetectedDataPreviewHtml(detectedData)}`;
}

function detectField(key, label, path, value, economic = false, review = false) {
  if (value === "" || value === null || value === undefined || Number.isNaN(value)) return null;
  return { key, label, path, value, economic, assumptionPath: economic ? assumptionPathForDetectedField(path) : "", confirmed: false, review };
}

function assumptionPathForDetectedField(path) {
  if (path.startsWith("financialData.")) return `assumptions.${path}`;
  if (path.startsWith("quickChecklist.")) return `assumptions.${path}`;
  if (path === "generalData.purchasePrice") return "assumptions.generalData.purchasePrice";
  return "";
}

function firstNumber(text, patterns) {
  for (const pattern of patterns) {
    const match = String(text || "").match(pattern);
    if (match) return normalizeImportedValue(match[1]);
  }
  return "";
}

function firstPrice(text) {
  const source = String(text || "");
  const explicit = firstNumber(source, [/precio[:\s]*(\d[\d.,]*)/i, /se vende por\s*(\d[\d.,]*)/i, /venta[:\s]*(\d[\d.,]*)/i]);
  if (explicit) return explicit;
  const candidates = Array.from(source.matchAll(/(\d[\d.,]*)\s*(€|euros)/gi))
    .map((match) => ({ value: normalizeImportedValue(match[1]), index: match.index || 0 }))
    .filter((item) => item.value >= 10000)
    .filter((item) => {
      const context = source.slice(Math.max(item.index - 35, 0), item.index + 35).toLowerCase();
      return !/comunidad|ibi|reforma|mobiliario|cuota|entrada|alquiler|seguro/.test(context);
    });
  return candidates[0]?.value || "";
}

function firstText(text, patterns) {
  for (const pattern of patterns) {
    const match = String(text || "").match(pattern);
    if (match) return (match[2] || match[1] || match[0]).trim();
  }
  return "";
}

function detectFloor(text) {
  const lower = String(text || "").toLowerCase();
  if (/\bbajo\b/.test(lower)) return "Bajo";
  if (/entresuelo/.test(lower)) return "Entresuelo";
  const match = lower.match(/((\d+)[ºª]?\s*planta|planta\s*(\d+)|piso\s*(\d+)|segunda planta|primera planta|tercera planta)/i);
  if (!match) return "";
  const words = { "primera planta": "1", "segunda planta": "2", "tercera planta": "3" };
  return words[match[0]] || match[2] || match[3] || match[4] || match[0];
}

function detectYesNo(text, keywordPattern) {
  const source = String(text || "");
  if (!keywordPattern.test(source)) return "";
  const negativePattern = new RegExp(`(sin|no tiene|no hay)\\s+(${keywordPattern.source})`, "i");
  return negativePattern.test(source) ? "no" : "yes";
}

function detectCondition(text) {
  const source = String(text || "").toLowerCase();
  if (/para entrar a vivir|reformado|buen estado/.test(source)) return "good";
  if (/reforma integral|mal estado/.test(source)) return "complex";
  if (/a reformar|para reformar|necesita reforma/.test(source)) return "to_renovate";
  return "";
}

function detectOccupancy(text) {
  const source = String(text || "").toLowerCase();
  if (/ocupado|okupado/.test(source)) return "occupied";
  if (/arrendado|con inquilino|alquilado/.test(source)) return "rented";
  if (/\blibre\b/.test(source)) return "free";
  return "";
}

function detectAreaQuality(text) {
  const source = String(text || "").toLowerCase();
  if (/zona conflictiva|conflictivo/.test(source)) return "conflict";
  if (/mala zona|zona mala/.test(source)) return "bad";
  if (/buena zona|zona buena|zona demandada/.test(source)) return "good";
  if (/zona media/.test(source)) return "medium";
  return "";
}

function detectRenovationType(text) {
  const source = String(text || "").toLowerCase();
  if (/reforma compleja/.test(source)) return "complex";
  if (/reforma integral/.test(source)) return "full";
  if (/reforma media/.test(source)) return "medium";
  if (/reforma ligera/.test(source)) return "light";
  return "";
}

function detectRenovationNeed(text) {
  const type = detectRenovationType(text);
  return { complex: "Compleja", full: "Integral", medium: "Media", light: "Ligera" }[type] || "";
}

function detectDemand(text) {
  const source = String(text || "").toLowerCase();
  if (/demanda alta|mucha demanda/.test(source)) return "Alta";
  if (/demanda baja|poca demanda/.test(source)) return "Baja";
  if (/demanda media/.test(source)) return "Media";
  return "";
}

function saveOperation() {
  state.operation.updatedAt = new Date().toISOString();
  applyDefaultDerivedValues();
  recalculateOperation();
  const copy = structuredCloneCompat(state.operation);
  const existingIndex = state.savedOperations.findIndex((operation) => operation.id === copy.id);
  if (existingIndex >= 0) {
    state.savedOperations[existingIndex] = copy;
  } else {
    state.savedOperations.unshift(copy);
  }
  persistOperations();
  renderAll();
}

function loadOperations() {
  try {
    const operations = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return operations.map(normalizeOperation);
  } catch {
    return [];
  }
}

function persistOperations() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedOperations));
}

function loadOperation(id) {
  const operation = state.savedOperations.find((item) => item.id === id);
  if (!operation) return;
  state.operation = normalizeOperation(operation);
  state.importResult = state.operation.importSummary || null;
  applyDefaultDerivedValues();
  recalculateOperation();
  renderAll();
  showView("operation");
}

function duplicateOperation(id) {
  const operation = state.savedOperations.find((item) => item.id === id);
  if (!operation) return;
  const copy = normalizeOperation(structuredCloneCompat(operation));
  copy.id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  copy.name = `${copy.name || "Operación"} (copia)`;
  copy.createdAt = new Date().toISOString();
  copy.updatedAt = copy.createdAt;
  state.savedOperations.unshift(copy);
  persistOperations();
  renderAll();
}

function deleteOperation(id) {
  if (!confirm("¿Eliminar esta operación guardada?")) return;
  state.savedOperations = state.savedOperations.filter((operation) => operation.id !== id);
  persistOperations();
  if (state.operation.id === id) state.operation = createOperation();
  renderAll();
}

function clearCurrentOperation() {
  if (!confirm("¿Limpiar la operación activa y empezar de cero?")) return;
  state.operation = createOperation();
  state.importResult = null;
  applyDefaultDerivedValues();
  recalculateOperation();
  renderAll();
  showView("operation");
}

function renderSavedOperations() {
  renderSavedList("savedOperations", state.savedOperations, false);
}

function renderSavedList(containerId, operations, compact) {
  const container = document.getElementById(containerId);
  if (!operations.length) {
    container.innerHTML = `<div class="empty-state">No hay operaciones guardadas todavía.</div>`;
    return;
  }

  const template = document.getElementById("savedOperationTemplate");
  container.innerHTML = "";
  operations.forEach((operation) => {
    const node = template.content.cloneNode(true);
    node.querySelector("strong").textContent = operation.name || "Operación sin nombre";
    node.querySelector("span").textContent = `${operation.address || "Sin dirección"} · ${operation.verdict?.label || "Sin veredicto"}`;
    node.querySelector(".load").addEventListener("click", () => loadOperation(operation.id));
    node.querySelector(".rename").addEventListener("click", () => renameOperation(operation.id));
    node.querySelector(".duplicate").addEventListener("click", () => duplicateOperation(operation.id));
    node.querySelector(".delete").addEventListener("click", () => deleteOperation(operation.id));
    if (compact) node.querySelector(".saved-actions").style.display = "none";
    container.appendChild(node);
  });
}

function updateBottomActions() {
  const currentIndex = viewOrder.indexOf(state.currentView);
  document.getElementById("prevStepBtn").disabled = currentIndex <= 0;
  document.getElementById("nextStepBtn").disabled = currentIndex === -1 || currentIndex >= viewOrder.length - 1;
}

function setMetric(id, text, signedValue) {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = text;
  element.classList.remove("positive", "negative");
  if (typeof signedValue === "number") {
    element.classList.add(signedValue < 0 ? "negative" : "positive");
  }
}

function fillList(id, items, emptyText) {
  const list = document.getElementById(id);
  const values = items.length ? items : [emptyText];
  list.innerHTML = values.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
}

function loadSampleOperation() {
  state.operation = createOperation({
    name: "Ejemplo Calle Mayor",
    address: "Calle Mayor 23, Murcia",
    listingUrl: "https://www.idealista.com/",
    operationType: "room_rent",
    purchaseType: "mortgage",
    generalData: {
      purchasePrice: 80000,
      squareMeters: 75,
      bedrooms: 4,
      bathrooms: 1,
      floor: "3",
      elevator: "no",
      condition: "to_renovate",
      occupancy: "free",
      areaQuality: "medium",
      strategy: "Reforma media, redistribución ligera y alquiler por habitaciones."
    },
    financialData: {
      purchasePrice: 80000,
      itp: 6400,
      notaryRegistry: 1000,
      agencyFee: 0,
      renovationType: "medium",
      renovation: 48750,
      furniture: 6000,
      otherCosts: 1500,
      financingPercent: 80,
      mortgageAmount: 64000,
      annualInterest: 3.2,
      termYears: 30,
      monthlyMortgagePayment: 277,
      currentRooms: 4,
      rentableRooms: 4,
      averageRoomRent: 300,
      expectedMonthlyRent: 1200,
      monthlyExpenses: 180,
      expectedSalePrice: 155000
    }
  });
  applyDefaultDerivedValues(true);
  recalculateOperation();
  renderAll();
  showView("result");
}

function getProgressForView(view) {
  const index = viewOrder.indexOf(view);
  if (index === -1) return 0;
  return (index + 1) * 20;
}

function getByPath(object, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], object);
}

function setByPath(object, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  const target = keys.reduce((acc, key) => {
    if (!acc[key] || typeof acc[key] !== "object") acc[key] = {};
    return acc[key];
  }, object);
  target[last] = value;
}

function flattenObject(object, prefix = "") {
  return Object.entries(object || {}).reduce((acc, [key, value]) => {
    const nextKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(acc, flattenObject(value, nextKey));
    } else {
      acc[nextKey] = value;
    }
    return acc;
  }, {});
}

function mergeDeep(target, source) {
  Object.entries(source || {}).forEach(([key, value]) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      target[key] = mergeDeep(target[key] || {}, value);
    } else {
      target[key] = value;
    }
  });
  return target;
}

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value || 0);
}

function formatSignedCurrency(value) {
  const className = value < 0 ? "value-negative" : value > 0 ? "value-positive" : "";
  return `<span class="${className}">${formatCurrency(value)}</span>`;
}

function formatPercent(value) {
  return new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1 }).format(value || 0);
}

function formatNumber(value) {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(value || 0);
}

function formatPayback(value) {
  return Number.isFinite(value) ? `${formatNumber(value)} años` : "-";
}

function operationTypeLabel(value) {
  return {
    traditional_rent: "Alquiler tradicional",
    alquiler_tradicional: "Alquiler tradicional",
    room_rent: "Alquiler por habitaciones",
    alquiler_habitaciones: "Alquiler por habitaciones",
    flipping: "Flipping house",
    flipping_house: "Flipping house"
  }[value] || "Pendiente";
}

function purchaseTypeLabel(value) {
  return {
    cash: "Al contado",
    mortgage: "Con hipoteca"
  }[value] || "Pendiente";
}

function sanitizeFileName(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

function labelFromPath(path) {
  const key = path.split(".").pop();
  const labels = {
    purchasePrice: "Precio de compra",
    salePrice: "Precio de venta",
    renovationCost: "Coste de reforma",
    community: "Comunidad",
    ibi: "IBI",
    agencyFee: "Comisión inmobiliaria",
    renovation: "Reforma",
    furniture: "Mobiliario",
    expectedMonthlyRent: "Alquiler mensual esperado",
    averageRoomRent: "Alquiler medio por habitación",
    expectedSalePrice: "Precio de venta estimado",
    monthlyMortgagePayment: "Cuota mensual hipotecaria"
  };
  return labels[key] || key;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function structuredCloneCompat(value) {
  if (window.structuredClone) return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function renameOperation(id) {
  const operation = state.savedOperations.find((item) => item.id === id);
  if (!operation) return;
  const newName = prompt("Nuevo nombre de la operación", operation.name || "");
  if (!newName || !newName.trim()) return;
  operation.name = newName.trim();
  operation.updatedAt = new Date().toISOString();
  if (state.operation.id === id) state.operation.name = operation.name;
  persistOperations();
  renderAll();
}

// Motor ampliado de importación inteligente: detecta datos para operación, finanzas y checklists.
function parseSmartTexts(textBlocks) {
  const blocks = textBlocks
    .map((block, index) => {
      const text = block.text || "";
      const parsed = block.type === "visit" ? parseVisitTranscript(text) : parseGenericRealEstateText(text);
      parsed.metadata.sources.push({ index, label: `Texto ${index + 1}`, type: block.type, text });
      tagDetectedSources(parsed, index, `Texto ${index + 1}`);
      return parsed;
    })
    .filter((block) => hasDetectedGroups(block) || block.notes.observations.length);
  return mergeDetectedData(blocks);
}

function parseListingText(text) {
  return parseGenericRealEstateText(text);
}

function parseVisitTranscript(text) {
  return parseGenericRealEstateText(text);
}

const enhancedParseGenericRealEstateText = function(text) {
  const raw = String(text || "");
  const normalized = normalizeText(raw);
  const data = createDetectedData();
  if (!raw.trim()) return data;

  detectCanonical(data, "purchasePrice", "Precio compra", firstPrice(raw), raw, "alta", [
    ["generalData", "purchasePrice"],
    ["financialData", "purchasePrice"],
    ["quickChecklist", "purchasePrice"],
    ["longChecklist", "purchasePrice"]
  ], true);
  detectCanonical(data, "squareMeters", "Metros cuadrados", firstNumber(raw, [/(\d[\d.,]*)\s*(m²|m2|metros)/i, /superficie[:\s]*(\d[\d.,]*)/i]), raw, "alta", [
    ["generalData", "squareMeters"], ["quickChecklist", "squareMeters"], ["longChecklist", "squareMeters"]
  ]);
  detectCanonical(data, "bedrooms", "Habitaciones", firstNumber(raw, [/(\d+|uno|dos|tres|cuatro|cinco|seis)\s*(habitaciones|hab\.?|dormitorios)/i, /hab[:\s]*(\d+)/i]), raw, "alta", [
    ["generalData", "bedrooms"], ["quickChecklist", "bedrooms"], ["longChecklist", "bedrooms"]
  ]);
  detectCanonical(data, "bathrooms", "Baños", firstNumber(raw, [/(\d+|uno|dos|tres|cuatro)\s*baños?/i]), raw, "alta", [
    ["generalData", "bathrooms"], ["quickChecklist", "bathrooms"], ["longChecklist", "bathrooms"]
  ]);
  detectCanonical(data, "floor", "Planta", detectFloor(raw), raw, "media", [
    ["generalData", "floor"], ["quickChecklist", "floor"], ["longChecklist", "floor"]
  ]);

  const elevator = detectSynonymValue(normalized, SMART_SYNONYMS.elevator);
  detectCanonical(data, "elevator", "Ascensor", elevator, raw, "alta", [
    ["generalData", "elevator"], ["quickChecklist", "elevator"], ["longChecklist", "elevator"]
  ]);
  detectCanonical(data, "garage", "Garaje", detectSynonymValue(normalized, SMART_SYNONYMS.garage), raw, "media", [
    ["generalData", "garage"], ["quickChecklist", "garage"], ["longChecklist", "garage"]
  ]);
  detectCanonical(data, "storageRoom", "Trastero", detectSynonymValue(normalized, SMART_SYNONYMS.storageRoom), raw, "media", [
    ["generalData", "storageRoom"], ["quickChecklist", "storageRoom"], ["longChecklist", "storageRoom"]
  ]);

  const condition = detectSynonymValue(normalized, SMART_SYNONYMS.condition);
  detectCanonical(data, "propertyCondition", "Estado general", condition, raw, "media", [
    ["generalData", "condition"], ["generalData", "propertyCondition"], ["quickChecklist", "propertyCondition"], ["longChecklist", "propertyCondition"]
  ]);
  const occupancy = detectSynonymValue(normalized, SMART_SYNONYMS.occupancy);
  detectCanonical(data, "occupancyStatus", "Situación", occupancy, raw, "alta", [
    ["generalData", "occupancy"], ["generalData", "occupancyStatus"], ["quickChecklist", "occupancy"], ["longChecklist", "occupancy"]
  ]);
  const zone = detectSynonymValue(normalized, SMART_SYNONYMS.zone);
  detectCanonical(data, "zoneQuality", "Zona", zone, raw, "media", [
    ["generalData", "areaQuality"], ["generalData", "zoneQuality"], ["quickChecklist", "zoneQuality"], ["longChecklist", "zoneQuality"]
  ]);

  const community = firstNumber(raw, [/comunidad[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de comunidad/i]);
  detectCanonical(data, "communityMonthly", "Comunidad mensual", community, raw, "alta", [
    ["financialData", "monthlyCommunity"], ["financialData", "communityMonthly"], ["quickChecklist", "community"], ["longChecklist", "community"]
  ], true);
  const ibi = firstNumber(raw, [/ibi[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de ibi/i]);
  detectCanonical(data, "ibiAnnual", "IBI anual", ibi, raw, "alta", [
    ["financialData", "annualIbi"], ["financialData", "ibiAnnual"], ["quickChecklist", "ibi"], ["longChecklist", "ibi"]
  ], true);

  const renovationCost = firstNumber(raw, [/reforma(?: estimada)?(?: de)?[:\s]*(\d[\d.,]*)/i]);
  const renovationType = detectSynonymValue(normalized, SMART_SYNONYMS.condition);
  detectCanonical(data, "renovationCost", "Reforma", renovationCost, raw, "media", [
    ["financialData", "renovation"], ["financialData", "renovationCost"], ["quickChecklist", "renovationCost"], ["longChecklist", "renovationCost"]
  ], true);
  detectCanonical(data, "renovationType", "Tipo de reforma", renovationType, raw, "media", [
    ["financialData", "renovationType"], ["quickChecklist", "renovationType"], ["quickChecklist", "renovationNeeded"], ["longChecklist", "renovationType"], ["longChecklist", "renovationNeeded"]
  ]);

  detectCanonical(data, "humidity", "Humedades", detectSynonymValue(normalized, SMART_SYNONYMS.humidity), raw, "alta", [
    ["quickChecklist", "humidity"], ["longChecklist", "humidity"]
  ]);
  detectCanonical(data, "cracks", "Grietas", detectSynonymValue(normalized, SMART_SYNONYMS.cracks), raw, "alta", [
    ["quickChecklist", "cracks"], ["longChecklist", "cracks"]
  ]);
  detectCanonical(data, "electricityStatus", "Electricidad", detectSynonymValue(normalized, SMART_SYNONYMS.electricity), raw, "media", [
    ["quickChecklist", "electricity"], ["quickChecklist", "electricityStatus"], ["longChecklist", "electricityStatus"]
  ]);
  detectCanonical(data, "plumbingStatus", "Fontanería", detectSynonymValue(normalized, SMART_SYNONYMS.plumbing), raw, "media", [
    ["quickChecklist", "plumbing"], ["quickChecklist", "plumbingStatus"], ["longChecklist", "plumbingStatus"]
  ]);
  detectCanonical(data, "kitchenStatus", "Cocina", detectSynonymValue(normalized, SMART_SYNONYMS.kitchen), raw, "media", [
    ["quickChecklist", "kitchen"], ["quickChecklist", "kitchenStatus"], ["longChecklist", "kitchenStatus"]
  ]);
  detectCanonical(data, "bathroomStatus", "Baño", detectSynonymValue(normalized, SMART_SYNONYMS.bathroom), raw, "media", [
    ["quickChecklist", "bathroom"], ["quickChecklist", "bathroomStatus"], ["longChecklist", "bathroomStatus"]
  ]);
  detectCanonical(data, "portalStatus", "Portal", detectSynonymValue(normalized, SMART_SYNONYMS.portal), raw, "media", [
    ["quickChecklist", "portalCondition"], ["quickChecklist", "portalStatus"], ["longChecklist", "portalStatus"]
  ]);
  detectCanonical(data, "commonAreasStatus", "Zonas comunes", detectSynonymValue(normalized, SMART_SYNONYMS.commonAreas), raw, "media", [
    ["quickChecklist", "commonAreas"], ["quickChecklist", "commonAreasStatus"], ["longChecklist", "commonAreasStatus"]
  ]);
  detectCanonical(data, "neighbours", "Vecinos", detectSynonymValue(normalized, SMART_SYNONYMS.neighbours), raw, "media", [
    ["quickChecklist", "neighbours"], ["longChecklist", "neighbours"]
  ]);
  detectCanonical(data, "noise", "Ruidos", detectSynonymValue(normalized, SMART_SYNONYMS.noise), raw, "media", [
    ["quickChecklist", "noises"], ["quickChecklist", "noise"], ["longChecklist", "noise"]
  ]);
  detectCanonical(data, "smells", "Olores", detectSynonymValue(normalized, SMART_SYNONYMS.smells), raw, "media", [
    ["quickChecklist", "smells"], ["longChecklist", "smells"]
  ]);

  detectCanonical(data, "charges", "Cargas", detectSynonymValue(normalized, SMART_SYNONYMS.charges), raw, "alta", [
    ["quickChecklist", "charges"], ["longChecklist", "charges"]
  ]);
  detectCanonical(data, "specialAssessments", "Derramas", detectSynonymValue(normalized, SMART_SYNONYMS.specialAssessments), raw, "alta", [
    ["quickChecklist", "specialAssessments"], ["longChecklist", "specialAssessments"]
  ]);
  detectCanonical(data, "landRegistry", "Nota simple", detectSynonymValue(normalized, SMART_SYNONYMS.landRegistry), raw, "media", [
    ["quickChecklist", "simpleNote"], ["quickChecklist", "landRegistry"], ["longChecklist", "landRegistry"]
  ]);
  detectCanonical(data, "communityProblem", "Comunidad problemática", detectSynonymValue(normalized, SMART_SYNONYMS.communityProblem), raw, "media", [
    ["longChecklist", "communityProblem"]
  ]);
  detectCanonical(data, "vpo", "VPO", normalized.includes("vpo") ? "si" : "", raw, "media", [
    ["quickChecklist", "vpo"], ["longChecklist", "vpo"]
  ]);
  detectCanonical(data, "ite", "ITE", normalized.includes("ite") ? "pendiente" : "", raw, "media", [
    ["quickChecklist", "ite"], ["longChecklist", "ite"]
  ]);

  const demand = detectSynonymValue(normalized, SMART_SYNONYMS.demand);
  detectCanonical(data, "zoneDemand", "Demanda zona", demand, raw, "media", [
    ["quickChecklist", "zoneDemand"], ["quickChecklist", "areaDemand"], ["longChecklist", "zoneDemand"]
  ]);
  const potential = detectPotentialSignals(raw);
  detectCanonical(data, "investmentPotential", "Potencial inversor", potential, raw, "media", [
    ["quickChecklist", "investmentPotential"], ["quickChecklist", "investorPotential"], ["longChecklist", "investmentPotential"], ["longChecklist", "valueAddPlan"]
  ]);

  detectCanonical(data, "expectedMonthlyRent", "Alquiler mensual", firstNumber(raw, [/alquiler(?: mensual)?[:\s]*(\d[\d.,]*)/i, /se alquila por\s*(\d[\d.,]*)/i, /se puede alquilar por\s*(\d[\d.,]*)/i, /renta estimada[:\s]*(\d[\d.,]*)/i]), raw, "media", [
    ["financialData", "expectedMonthlyRent"]
  ], true);
  detectCanonical(data, "averageRoomRent", "Alquiler por habitación", firstNumber(raw, [/alquiler por habitaci[oó]n[:\s]*(\d[\d.,]*)/i, /renta por habitaci[oó]n[:\s]*(\d[\d.,]*)/i]), raw, "media", [
    ["financialData", "averageRoomRent"]
  ], true);
  detectCanonical(data, "rentableRooms", "Habitaciones alquilables", firstNumber(raw, [/(\d+)\s*habitaciones alquilables/i, /posibilidad de\s*(\d+)\s*habitaciones/i]), raw, "media", [
    ["financialData", "rentableRooms"]
  ]);
  detectCanonical(data, "estimatedSalePrice", "Precio venta estimado", firstNumber(raw, [/precio de venta[:\s]*(\d[\d.,]*)/i, /vender por\s*(\d[\d.,]*)/i]), raw, "media", [
    ["financialData", "expectedSalePrice"]
  ], true);
  detectCanonical(data, "mortgagePayment", "Cuota hipoteca", firstNumber(raw, [/cuota hipoteca[:\s]*(\d[\d.,]*)/i, /cuota hipotecaria[:\s]*(\d[\d.,]*)/i]), raw, "media", [
    ["financialData", "monthlyMortgagePayment"]
  ], true);
  detectCanonical(data, "downPayment", "Entrada", firstNumber(raw, [/entrada[:\s]*(\d[\d.,]*)/i]), raw, "media", [
    ["financialData", "downPayment"]
  ], true);
  detectCanonical(data, "financingPercent", "Financiación", firstNumber(raw, [/financiaci[oó]n[:\s]*(\d{1,3})\s*%/i, /financiado al\s*(\d{1,3})\s*%/i]), raw, "media", [
    ["financialData", "financingPercent"]
  ]);
  detectCanonical(data, "interestRate", "Tipo interés", firstNumber(raw, [/inter[eé]s[:\s]*(\d[\d.,]*)\s*%/i, /tipo[:\s]*(\d[\d.,]*)\s*%/i]), raw, "media", [
    ["financialData", "annualInterest"]
  ]);
  detectCanonical(data, "mortgageYears", "Plazo hipoteca", firstNumber(raw, [/plazo[:\s]*(\d+)\s*años/i, /hipoteca.*?(\d+)\s*años/i]), raw, "media", [
    ["financialData", "termYears"]
  ]);

  const url = firstText(raw, [/(https?:\/\/[^\s]+idealista[^\s]*)/i, /(https?:\/\/[^\s]+)/i]);
  if (url) data.notes.listingUrl = makeDetectedItem("Enlace anuncio", url, raw, "alta", 0, "", [["notes", "listingUrl"]]);
  const title = firstText(raw, [/t[ií]tulo[:\s]+([^\n]+)/i, /^(.*?(piso|vivienda|apartamento|casa).*?)$/im]);
  if (title) data.notes.operationName = makeDetectedItem("Nombre operación", title, raw, "baja", 0, "", [["notes", "operationName"]]);
  addDetectedNote(data.notes.observations, raw.trim(), raw, "media");
  addDetectedNote(data.notes.positives, extractPositiveNotes(normalized), raw, "media");
  addDetectedNote(data.notes.negatives, extractNegativeNotes(normalized), raw, "media");
  addDetectedNote(data.notes.nextSteps, extractNextStepNotes(normalized), raw, "media");
  return data;
}

function createDetectedData() {
  return {
    generalData: {},
    financialData: {},
    quickChecklist: {},
    longChecklist: {},
    notes: { observations: [], positives: [], negatives: [], nextSteps: [] },
    conflicts: [],
    warnings: [],
    metadata: { sources: [] },
    _canonical: {}
  };
}

function detectCanonical(data, canonicalKey, label, value, rawText, confidence, targetBlocks, economic = false) {
  if (value === "" || value === null || value === undefined || Number.isNaN(value)) return;
  const item = makeDetectedItem(label, value, rawText, confidence, 0, "", targetBlocks, economic);
  data._canonical[canonicalKey] = item;
  targetBlocks.forEach(([group, key]) => {
    if (!data[group]) data[group] = {};
    data[group][key] = { ...item, key };
  });
}

function makeDetectedItem(label, value, rawText, confidence, sourceIndex, source, targetBlocks, economic = false) {
  return {
    value,
    rawText: cropRawEvidence(rawText, value),
    sourceIndex,
    source,
    confidence,
    targetBlocks,
    label,
    economic
  };
}

function tagDetectedSources(data, sourceIndex, source) {
  ["generalData", "financialData", "quickChecklist", "longChecklist"].forEach((group) => {
    Object.values(data[group] || {}).forEach((item) => {
      item.sourceIndex = sourceIndex;
      item.source = source;
    });
  });
  Object.values(data.notes || {}).flat().forEach((item) => {
    if (item && typeof item === "object") {
      item.sourceIndex = sourceIndex;
      item.source = source;
    }
  });
  Object.values(data._canonical || {}).forEach((item) => {
    item.sourceIndex = sourceIndex;
    item.source = source;
  });
}

function mergeDetectedData(detectedBlocks) {
  const merged = createDetectedData();
  detectedBlocks.forEach((block) => {
    merged.metadata.sources.push(...(block.metadata?.sources || []));
    Object.entries(block._canonical || {}).forEach(([canonicalKey, item]) => {
      const previous = merged._canonical[canonicalKey];
      if (previous && String(previous.value) !== String(item.value)) {
        merged.conflicts.push({
          id: `${canonicalKey}_${merged.conflicts.length}`,
          canonicalKey,
          label: item.label,
          targetBlocks: item.targetBlocks,
          choices: [
            { value: previous.value, rawText: previous.rawText, source: previous.source, sourceIndex: previous.sourceIndex },
            { value: item.value, rawText: item.rawText, source: item.source, sourceIndex: item.sourceIndex }
          ],
          selected: String(item.value)
        });
      }
      merged._canonical[canonicalKey] = item;
      item.targetBlocks.forEach(([group, key]) => {
        if (!merged[group]) merged[group] = {};
        merged[group][key] = { ...item, key };
      });
    });
    ["observations", "positives", "negatives", "nextSteps"].forEach((bucket) => {
      merged.notes[bucket].push(...(block.notes?.[bucket] || []));
    });
    merged.warnings.push(...(block.warnings || []));
  });
  merged.conflicts = normalizeConflictList(merged.conflicts);
  return merged;
}

function normalizeConflictList(conflicts) {
  const byKey = new Map();
  conflicts.forEach((conflict) => {
    const existing = byKey.get(conflict.canonicalKey);
    if (!existing) {
      byKey.set(conflict.canonicalKey, conflict);
      return;
    }
    conflict.choices.forEach((choice) => {
      if (!existing.choices.some((item) => String(item.value) === String(choice.value))) existing.choices.push(choice);
    });
    existing.selected = conflict.selected;
  });
  return Array.from(byKey.values());
}

function renderDetectedDataPreview(detectedData) {
  const container = document.getElementById("detectedDataPreview");
  if (!container) return;
  if (!detectedData || !hasDetectedGroups(detectedData)) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }
  container.hidden = false;
  container.innerHTML = `
    <h4>Vista previa de datos detectados</h4>
    ${renderDetectedDataGroup("Datos básicos detectados", detectedData.generalData)}
    ${renderDetectedDataGroup("Datos financieros detectados", detectedData.financialData)}
    ${renderDetectedChecklistPreview(detectedData)}
    ${renderDetectedNotesPreview(detectedData.notes)}
    ${renderDetectedListGroup("Riesgos detectados", detectedData.warnings)}
    ${renderConflictResolver(detectedData)}
  `;
  bindConflictResolverEvents();
}

function renderDetectedChecklistPreview(detectedData) {
  return `
    ${renderDetectedDataGroup("Checklist rápido detectado", detectedData.quickChecklist)}
    ${renderDetectedDataGroup("Checklist largo detectado", detectedData.longChecklist)}
  `;
}

function renderDetectedDataGroup(title, group = {}) {
  const rows = Object.entries(group);
  if (!rows.length) return `<div class="detected-preview-group"><h5>${title}</h5><p>No detectado</p></div>`;
  return `
    <div class="detected-preview-group">
      <h5>${title}</h5>
      <div class="table-responsive">
        <table>
          <thead><tr><th>Campo</th><th>Valor normalizado</th><th>Texto original detectado</th><th>Fuente</th><th>Confianza</th></tr></thead>
          <tbody>${rows.map(([, item]) => `<tr><td>${escapeHtml(item.label)}</td><td>${escapeHtml(formatImportedValue(item.value))}</td><td>${escapeHtml(item.rawText || "")}</td><td>${escapeHtml(item.source || "Texto")}</td><td>${escapeHtml(item.confidence || "media")}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderDetectedNotesPreview(notes = {}) {
  const rows = ["observations", "positives", "negatives", "nextSteps"].flatMap((bucket) =>
    (notes[bucket] || []).map((item) => ({ bucket, ...item }))
  );
  if (!rows.length) return `<div class="detected-preview-group"><h5>Observaciones detectadas</h5><p>No detectado</p></div>`;
  const labels = { observations: "Observación", positives: "Lo mejor", negatives: "Lo peor", nextSteps: "Próximo paso" };
  return `
    <div class="detected-preview-group">
      <h5>Observaciones detectadas</h5>
      <div class="table-responsive">
        <table>
          <thead><tr><th>Tipo</th><th>Texto</th><th>Fuente</th><th>Confianza</th></tr></thead>
          <tbody>${rows.map((item) => `<tr><td>${labels[item.bucket]}</td><td>${escapeHtml(item.value)}</td><td>${escapeHtml(item.source || "Texto")}</td><td>${escapeHtml(item.confidence || "media")}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderConflictResolver(detectedData) {
  if (!detectedData.conflicts?.length) return `<div class="detected-preview-group"><h5>Conflictos detectados</h5><p>No detectado</p></div>`;
  return `
    <div class="conflict-panel">
      <h4>Resolver conflictos</h4>
      <p class="preview-warning">Si no resuelves un conflicto, se usará por defecto el último valor detectado.</p>
      ${detectedData.conflicts.map((conflict, index) => `
        <div class="conflict-card" data-conflict-index="${index}">
          <strong>${escapeHtml(conflict.label)}</strong>
          <select data-conflict-choice>
            ${conflict.choices.map((choice) => `<option value="${escapeHtml(String(choice.value))}" ${String(choice.value) === String(conflict.selected) ? "selected" : ""}>Usar ${escapeHtml(formatImportedValue(choice.value))} (${escapeHtml(choice.source || "Texto")})</option>`).join("")}
            <option value="__manual__">Escribir manualmente</option>
            <option value="__pending__">Dejar en blanco / pendiente</option>
          </select>
          <input class="conflict-manual" data-conflict-manual type="text" placeholder="Valor manual">
          <small>${conflict.choices.map((choice) => `${escapeHtml(choice.source || "Texto")}: ${escapeHtml(choice.rawText || formatImportedValue(choice.value))}`).join("<br>")}</small>
        </div>
      `).join("")}
      <button class="btn secondary" id="saveConflictResolutionsBtn" type="button">Guardar resolución de conflictos</button>
    </div>
  `;
}

function bindConflictResolverEvents() {
  document.querySelectorAll("[data-conflict-choice]").forEach((select) => {
    select.addEventListener("change", () => {
      select.closest(".conflict-card").dataset.resolution = select.value === "__manual__" ? "manual" : "";
    });
  });
  const saveButton = document.getElementById("saveConflictResolutionsBtn");
  if (!saveButton) return;
  saveButton.addEventListener("click", saveConflictResolutions);
}

function saveConflictResolutions() {
  if (!state.detectedData?.conflicts?.length) return;
  document.querySelectorAll(".conflict-card").forEach((card) => {
    const index = Number(card.dataset.conflictIndex);
    const conflict = state.detectedData.conflicts[index];
    const choice = card.querySelector("[data-conflict-choice]").value;
    const manual = card.querySelector("[data-conflict-manual]").value;
    if (choice === "__pending__") {
      removeConflictTargets(state.detectedData, conflict);
      conflict.resolved = "pending";
      return;
    }
    const value = choice === "__manual__" ? manual.trim() : choice;
    if (!value) return;
    conflict.selected = value;
    conflict.resolved = "manual";
    conflict.targetBlocks.forEach(([group, key]) => {
      if (!state.detectedData[group]) state.detectedData[group] = {};
      state.detectedData[group][key] = {
        ...(state.detectedData[group][key] || {}),
        value,
        label: conflict.label,
        rawText: choice === "__manual__" ? "Valor manual" : `Resuelto desde conflicto`,
        confidence: choice === "__manual__" ? "media" : "alta",
        source: "Resolución manual",
        targetBlocks: conflict.targetBlocks
      };
    });
  });
  renderDetectedDataPreview(state.detectedData);
}

function removeConflictTargets(detectedData, conflict) {
  conflict.targetBlocks.forEach(([group, key]) => {
    if (detectedData[group]) delete detectedData[group][key];
  });
}

function applyDetectedDataToOperation(detectedData) {
  if (!detectedData || !hasDetectedGroups(detectedData)) {
    alert("No hay datos detectados para aplicar.");
    return;
  }
  applyDetectedGeneralData(state.operation, detectedData.generalData);
  applyDetectedFinancialData(state.operation, detectedData.financialData);
  applyDetectedQuickChecklist(state.operation, detectedData.quickChecklist);
  applyDetectedLongChecklist(state.operation, detectedData.longChecklist);
  applyDetectedNotes(state.operation, detectedData.notes);
  applyDefaultDerivedValues(true);
  recalculateOperation();
  renderAll();
  alert("Datos aplicados correctamente. Revisa los campos estimados, pendientes o con conflictos.");
}

function applyDetectedGeneralData(operation, generalData = {}) {
  Object.entries(generalData).forEach(([key, item]) => {
    const value = normalizeDetectedValue(key, item.value);
    if (key === "address") operation.address = value;
    else if (key === "propertyCondition" || key === "condition") operation.generalData.condition = normalizeConditionForApp(value);
    else if (key === "occupancyStatus" || key === "occupancy") operation.generalData.occupancy = normalizeOccupancyForApp(value);
    else if (key === "zoneQuality" || key === "areaQuality") operation.generalData.areaQuality = normalizeZoneForApp(value);
    else setByPath(operation, `generalData.${key}`, value);
    if (key === "purchasePrice") setByPath(operation, "assumptions.generalData.purchasePrice", "estimated");
  });
}

function applyDetectedFinancialData(operation, financialData = {}) {
  const aliases = { communityMonthly: "monthlyCommunity", ibiAnnual: "annualIbi", renovationCost: "renovation", mortgagePayment: "monthlyMortgagePayment", interestRate: "annualInterest", mortgageYears: "termYears", estimatedSalePrice: "expectedSalePrice", monthlyRent: "expectedMonthlyRent", roomRent: "averageRoomRent", furnitureCost: "furniture" };
  Object.entries(financialData).forEach(([key, item]) => {
    const targetKey = aliases[key] || key;
    setByPath(operation, `financialData.${targetKey}`, normalizeDetectedValue(key, item.value));
    setByPath(operation, `assumptions.financialData.${targetKey}`, "estimated");
  });
}

function applyDetectedQuickChecklist(operation, quickChecklist = {}) {
  Object.entries(quickChecklist).forEach(([key, item]) => {
    setByPath(operation, `quickChecklist.${key}`, normalizeDetectedValue(key, item.value));
    if (item.economic) setByPath(operation, `assumptions.quickChecklist.${key}`, "estimated");
  });
}

function applyDetectedLongChecklist(operation, longChecklist = {}) {
  Object.entries(longChecklist).forEach(([key, item]) => {
    setByPath(operation, `longChecklist.${key}`, normalizeDetectedValue(key, item.value));
  });
}

function applyDetectedNotes(operation, notes = {}) {
  if (notes.listingUrl?.value) operation.listingUrl = notes.listingUrl.value;
  if (notes.operationName?.value && !operation.name) operation.name = notes.operationName.value;
  appendTextBlock(operation.quickChecklist, "observations", notes.observations, "Observaciones importadas");
  appendTextBlock(operation.quickChecklist, "bestThing", notes.positives, "Lo mejor importado");
  appendTextBlock(operation.quickChecklist, "worstThing", notes.negatives, "Lo peor importado");
  appendTextBlock(operation.longChecklist, "nextActions", notes.nextSteps, "Próximos pasos importados");
}

function appendTextBlock(target, key, items = [], title) {
  if (!items.length) return;
  const current = target[key] || "";
  const blocks = items
    .map((item) => `[${item.source || "Texto importado"}]\n${item.value}`)
    .join("\n\n");
  target[key] = current ? `${current}\n\n${blocks}` : `${title}\n${blocks}`;
}

function normalizeDetectedValue(field, value) {
  const numericFields = new Set(["purchasePrice", "squareMeters", "bedrooms", "bathrooms", "annualIbi", "ibiAnnual", "monthlyCommunity", "communityMonthly", "homeInsuranceAnnual", "expectedMonthlyRent", "monthlyRent", "averageRoomRent", "roomRent", "rentableRooms", "expectedSalePrice", "estimatedSalePrice", "renovation", "renovationCost", "furniture", "furnitureCost", "otherCosts", "monthlyMortgagePayment", "mortgagePayment", "downPayment", "financingPercent", "annualInterest", "interestRate", "termYears", "mortgageYears", "saleTimelineMonths", "constructionYear", "ibi", "community"]);
  if (numericFields.has(field)) return toNumber(value);
  return value;
}

function addDetectedNote(bucket, value, rawText, confidence) {
  if (!value) return;
  if (Array.isArray(value)) {
    value.forEach((item) => addDetectedNote(bucket, item, rawText, confidence));
    return;
  }
  bucket.push({ value, rawText: cropRawEvidence(rawText, value), confidence, sourceIndex: 0, source: "" });
}

function hasDetectedGroups(data) {
  return ["generalData", "financialData", "quickChecklist", "longChecklist"].some((group) => Object.keys(data[group] || {}).length) ||
    ["observations", "positives", "negatives", "nextSteps"].some((key) => data.notes?.[key]?.length) ||
    Object.keys(data.notes || {}).some((key) => !Array.isArray(data.notes[key]));
}

function detectSynonymValue(normalizedText, dictionary) {
  for (const [value, patterns] of Object.entries(dictionary)) {
    if (patterns.some((pattern) => normalizedText.includes(pattern))) return value;
  }
  return "";
}

function normalizeText(text) {
  return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function cropRawEvidence(rawText, value) {
  const text = String(rawText || "").replace(/\s+/g, " ").trim();
  const needle = String(value || "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  const index = needle ? normalizeText(text).indexOf(normalizeText(needle)) : -1;
  if (index === -1) return text.slice(0, 180);
  return text.slice(Math.max(index - 70, 0), index + needle.length + 70);
}

function normalizeConditionForApp(value) {
  return { entrar_a_vivir: "good", ligera: "good", media: "to_renovate", integral: "to_renovate", compleja: "complex" }[value] || value;
}

function normalizeOccupancyForApp(value) {
  return { libre: "free", arrendada: "rented", ocupada: "occupied", desconocida: "unknown" }[value] || value;
}

function normalizeZoneForApp(value) {
  return { buena: "good", media: "medium", mala: "bad", conflictiva: "conflict", desconocida: "medium" }[value] || value;
}

function firstNumber(text, patterns) {
  for (const pattern of patterns) {
    const match = String(text || "").match(pattern);
    if (match) return normalizeNumberText(match[1]);
  }
  return "";
}

function firstPrice(text) {
  const explicit = firstNumber(text, [/precio[:\s]*(\d[\d.,]*|[\d.,]+\s*mil|\d+\s*k)/i, /se vende por\s*(\d[\d.,]*|[\d.,]+\s*mil|\d+\s*k)/i]);
  if (explicit) return explicit;
  const match = String(text || "").match(/(\d[\d.,]*|[\d.,]+\s*mil|\d+\s*k)\s*(€|euros)/i);
  return match ? normalizeNumberText(match[1]) : "";
}

function normalizeNumberText(value) {
  if (typeof value === "number") return value;
  const text = String(value || "").toLowerCase().trim();
  const wordNumbers = { uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };
  if (wordNumbers[text]) return wordNumbers[text];
  if (text.includes("mil")) return Number(text.replace(/[^\d,.]/g, "").replace(",", ".")) * 1000;
  if (text.endsWith("k")) return Number(text.replace(/[^\d,.]/g, "").replace(",", ".")) * 1000;
  return normalizeImportedValue(text);
}

function extractPositiveNotes(normalized) {
  const notes = [];
  if (normalized.includes("buena luz") || normalized.includes("exterior")) notes.push("Buena luz / exterior.");
  if (normalized.includes("buena distribucion")) notes.push("Buena distribución.");
  if (normalized.includes("ideal para alquiler por habitaciones")) notes.push("Ideal para alquiler por habitaciones.");
  if (normalized.includes("ideal para alquiler tradicional")) notes.push("Ideal para alquiler tradicional.");
  if (normalized.includes("ideal para flipping")) notes.push("Ideal para flipping.");
  return notes;
}

function extractNegativeNotes(normalized) {
  const notes = [];
  if (normalized.includes("poca luz") || normalized.includes("interior")) notes.push("Poca luz / interior.");
  if (normalized.includes("mala distribucion")) notes.push("Mala distribución.");
  if (normalized.includes("vecinos problematicos") || normalized.includes("comunidad conflictiva")) notes.push("Riesgo de convivencia o comunidad.");
  return notes;
}

function extractNextStepNotes(normalized) {
  const notes = [];
  if (normalized.includes("pedir nota simple") || normalized.includes("falta nota simple")) notes.push("Pedir nota simple.");
  if (normalized.includes("revisar comunidad")) notes.push("Revisar comunidad.");
  return notes;
}

const SMART_SYNONYMS = {
  occupancy: {
    ocupada: ["okupado", "okupada", "okupa", "okupas", "ocupado", "ocupada", "ocupacion ilegal", "problema de ocupacion", "tiene okupas", "tiene ocupas"],
    arrendada: ["arrendado", "arrendada", "alquilado", "alquilada", "con inquilino", "con inquilinos", "hay inquilino", "hay inquilinos", "contrato de alquiler", "renta actual"],
    libre: ["libre", "vacio", "vacia", "sin inquilino", "sin inquilinos", "se entrega libre", "disponible", "entrega inmediata", "no vive nadie"]
  },
  elevator: { no: ["sin ascensor", "no tiene ascensor", "no dispone de ascensor", "finca sin ascensor"], si: ["con ascensor", "tiene ascensor", "dispone de ascensor", "ascensor si", "finca con ascensor"] },
  garage: { no: ["sin garaje", "sin parking"], si: ["con garaje", "tiene garaje", "con parking", "plaza de garaje"] },
  storageRoom: { no: ["sin trastero"], si: ["con trastero", "tiene trastero"] },
  condition: {
    compleja: ["problema estructural", "estructural", "vigas", "forjado", "humedad estructural", "redistribucion completa", "tirar tabiques", "mover cocina", "mover bano"],
    integral: ["reforma integral", "a reformar", "para reformar", "para reformar entero", "hay que hacerlo entero", "necesita reforma completa", "todo para reformar", "piso de origen", "de origen"],
    media: ["reforma media", "cambiar cocina", "cambiar bano", "actualizar cocina y bano", "renovar cocina", "renovar bano", "cambiar ventanas", "cambiar suelo"],
    ligera: ["pintar", "pintura", "lavado de cara", "actualizar", "reforma ligera", "pequenos arreglos", "cambiar cuatro cosas"],
    entrar_a_vivir: ["para entrar a vivir", "listo para vivir", "reformado", "reformada", "recien reformado", "buen estado", "muy buen estado", "no necesita reforma"]
  },
  kitchen: { reformada: ["cocina reformada", "cocina nueva", "cocina actualizada", "cocina en buen estado"], regular: ["cocina antigua pero usable", "cocina regular", "cocina aceptable"], para_reformar: ["cocina para reformar", "cocina vieja", "cocina antigua", "hay que cambiar la cocina", "cambiar cocina", "cocina fatal", "cocina mal"] },
  bathroom: { reformado: ["bano reformado", "bano nuevo", "bano actualizado", "bano en buen estado"], regular: ["bano antiguo pero usable", "bano regular", "bano aceptable"], para_reformar: ["bano para reformar", "bano viejo", "bano antiguo", "hay que cambiar el bano", "cambiar bano", "bano fatal", "bano mal"] },
  electricity: { reformada: ["electricidad reformada", "instalacion electrica reformada", "cuadro nuevo", "instalacion nueva", "electricidad nueva"], correcta: ["electricidad bien", "electricidad correcta"], antigua: ["electricidad antigua", "instalacion electrica antigua", "instalacion antigua", "cables antiguos", "cuadro antiguo"], mala: ["electricidad mal", "electricidad mala", "cambiar electricidad"] },
  plumbing: { reformada: ["fontaneria reformada", "tuberias nuevas", "fontaneria nueva"], correcta: ["fontaneria bien"], antigua: ["fontaneria antigua", "tuberias antiguas"], mala: ["fontaneria mal", "cambiar fontaneria"] },
  humidity: { no: ["sin humedades", "no hay humedades", "no se ven humedades", "no se aprecian humedades"], si: ["humedades", "humedad", "manchas de humedad", "filtraciones", "moho", "pared humeda", "techo humedo", "olor a humedad"] },
  cracks: { no: ["sin grietas", "no hay grietas", "no se ven grietas", "no se aprecian grietas"], si: ["grietas", "grieta", "fisuras", "fisura", "rajas", "rajado"] },
  portal: { bueno: ["portal en buen estado", "portal bien", "portal cuidado", "portal reformado", "entrada cuidada"], regular: ["portal regular", "portal normal", "portal antiguo pero cuidado"], malo: ["portal mal", "portal descuidado", "portal viejo", "portal deteriorado", "entrada fea", "entrada descuidada"] },
  commonAreas: { buenas: ["zonas comunes buenas", "zonas comunes bien", "zonas comunes cuidadas"], regulares: ["zonas comunes regulares"], malas: ["zonas comunes malas", "zonas comunes deterioradas"] },
  neighbours: { problematicos: ["vecinos problematicos", "mal ambiente", "ambiente raro", "conflictos vecinales", "comunidad conflictiva"], tranquilos: ["vecinos tranquilos"], normales: ["vecinos normales"] },
  noise: { no: ["sin ruidos", "no hay ruido", "zona tranquila", "calle tranquila", "silencioso"], si: ["mucho ruido", "calle ruidosa", "se oye mucho", "bar debajo", "carretera", "trafico", "ruidos", "ruido"] },
  smells: { no: ["sin olores", "no huele mal", "no hay olores"], si: ["huele mal", "olor raro", "olor a humedad", "olor a comida", "olor a tuberia", "olores", "olor"] },
  landRegistry: { problematica: ["nota simple con problemas", "nota simple rara", "discrepancias en nota simple"], pendiente: ["nota simple pendiente", "pedir nota simple", "falta nota simple", "no tenemos nota simple"], disponible: ["nota simple disponible", "tengo nota simple", "vista nota simple", "revisada nota simple"] },
  charges: { no: ["sin cargas", "libre de cargas", "no tiene cargas"], si: ["con cargas", "tiene cargas", "embargo", "embargos", "hipoteca pendiente", "afeccion", "deuda"] },
  specialAssessments: { no: ["sin derramas", "no hay derramas", "no tiene derramas"], si: ["derrama pendiente", "derrama aprobada", "hay derrama", "derramas", "derrama"] },
  communityProblem: { no: ["comunidad tranquila", "comunidad normal", "sin problemas de comunidad"], si: ["comunidad problematica", "comunidad conflictiva", "vecinos problematicos", "problemas de comunidad", "morosos en comunidad", "comunidad con morosos"] },
  zone: { conflictiva: ["zona conflictiva", "barrio conflictivo", "insegura", "problemas de seguridad", "mala fama", "muchos okupas"], mala: ["mala zona", "zona mala", "poca demanda", "dificil de alquilar", "zona floja"], buena: ["buena zona", "zona buena", "zona tranquila", "zona demandada", "mucha demanda", "buena demanda", "cerca de universidad", "cerca de hospital", "cerca de tranvia", "cerca de transporte", "cerca de servicios", "cerca de supermercados"], media: ["zona normal", "zona media", "zona aceptable", "barrio normal"] },
  demand: { alta: ["mucha demanda", "facil de alquilar", "se alquila rapido", "zona demandada"], baja: ["poca demanda", "dificil de alquilar", "cuesta alquilar"], media: ["demanda media"] }
};

// PDF programático con jsPDF: evita PDFs en blanco por captura de HTML oculto.
async function generatePdfReport(operation) {
  try {
    const jsPDFConstructor = window.jspdf?.jsPDF;
    if (!jsPDFConstructor) throw new Error("jsPDF no está disponible");
    const currentOperation = operation || state.operation;
    recalculateOperation();
    const doc = new jsPDFConstructor({ unit: "mm", format: "a4", orientation: "portrait" });
    buildPdfContent(currentOperation, doc);
    addPdfPageNumbers(doc);
    const fileName = `informe_inmobiliario_${sanitizeFileName(currentOperation.name || "operacion")}_${new Date().toISOString().slice(0, 10)}.pdf`;
    doc.save(fileName);
  } catch (error) {
    console.error(error);
    alert("No se ha podido generar el PDF. Usa la opción Imprimir / Guardar como PDF.");
  }
}

function buildPdfContent(operation, doc) {
  const metrics = calculateFinancialMetrics();
  const scenarios = operation.scenarios || calculateScenarios(operation);
  const profitability = operation.scores.profitability || calculateProfitabilityScore(operation);
  const type = normalizeOperationType(operation.operationType);
  let y = 16;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Informe de operación inmobiliaria", 14, y);
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Fecha del análisis: ${new Date().toLocaleDateString("es-ES")}`, 14, y);
  y += 8;

  y = addPdfKeyValue(doc, "Nombre de operación", safePdfValue(operation.name), y);
  y = addPdfKeyValue(doc, "Dirección / zona", safePdfValue(operation.address), y);
  y = addPdfKeyValue(doc, "Tipo de operación", operationTypeLabel(operation.operationType), y);
  y = addPdfKeyValue(doc, "Tipo de compra", purchaseTypeLabel(operation.purchaseType), y);

  y = addPdfSection(doc, "Datos principales", y);
  y = addPdfKeyValue(doc, "Precio compra", formatPdfCurrency(operation.generalData.purchasePrice || operation.financialData.purchasePrice), y);
  y = addPdfKeyValue(doc, "Inversión total", formatPdfCurrency(metrics.totalInvestment), y);
  y = addPdfKeyValue(doc, "Capital aportado", formatPdfCurrency(operation.financialData.capitalContributed || operation.financialData.totalCapitalContributed), y);
  if (operation.purchaseType === "mortgage") {
    y = addPdfKeyValue(doc, "Importe hipotecado", formatPdfCurrency(operation.financialData.mortgageAmount), y);
    y = addPdfKeyValue(doc, "Cuota hipotecaria", formatPdfCurrency(operation.financialData.monthlyMortgagePayment), y);
  }

  y = addPdfSection(doc, "Métricas principales", y);
  if (type === "flipping") {
    const flip = calculateFlippingMetrics(operation);
    y = addPdfKeyValue(doc, "Precio venta estimado", formatPdfCurrency(operation.financialData.expectedSalePrice), y);
    y = addPdfKeyValue(doc, "Coste total operación", formatPdfCurrency(flip.totalInvestment), y);
    y = addPdfKeyValue(doc, "Beneficio neto", formatPdfCurrency(flip.netProfit), y);
    y = addPdfKeyValue(doc, "ROI neto", formatPdfPercent(flip.roiOnCapital), y);
    y = addPdfKeyValue(doc, "Margen de seguridad", formatPdfPercent(flip.safetyMargin), y);
    y = addPdfKeyValue(doc, "Plazo estimado", `${safePdfValue(operation.financialData.saleTimelineMonths)} meses`, y);
  } else if (type === "room_rent") {
    const room = calculateRoomRentalPrudentMetrics(operation);
    y = addPdfKeyValue(doc, "Habitaciones alquilables", safePdfValue(operation.financialData.rentableRooms), y);
    y = addPdfKeyValue(doc, "Alquiler por habitación", formatPdfCurrency(operation.financialData.averageRoomRent), y);
    y = addPdfKeyValue(doc, "Ingreso mensual estimado", formatPdfCurrency(operation.financialData.fullRoomIncome || operation.financialData.expectedMonthlyRent), y);
    y = addPdfKeyValue(doc, "Cashflow pesimista/prudente", formatPdfCurrency(room.prudentCashflow), y);
    y = addPdfKeyValue(doc, "Rentabilidad neta prudente", formatPdfPercent(room.prudentNetYield), y);
    y = addPdfKeyValue(doc, "Rentabilidad sobre capital prudente", formatPdfPercent(room.prudentCashOnCash), y);
  } else {
    y = addPdfKeyValue(doc, "Alquiler mensual", formatPdfCurrency(operation.financialData.expectedMonthlyRent), y);
    y = addPdfKeyValue(doc, "Cashflow mensual", formatPdfCurrency(metrics.cashflow), y);
    y = addPdfKeyValue(doc, "Rentabilidad bruta", formatPdfPercent(metrics.grossYield), y);
    y = addPdfKeyValue(doc, "Rentabilidad neta", formatPdfPercent(metrics.netYield), y);
    y = addPdfKeyValue(doc, "Rentabilidad sobre capital", formatPdfPercent(metrics.cashOnCash), y);
    y = addPdfKeyValue(doc, "Años recuperación capital", formatPayback(metrics.paybackYears), y);
  }

  y = addPdfSection(doc, "Escenarios", y);
  const scenarioRows = buildPdfScenarioRows(operation, scenarios);
  y = addPdfTable(doc, scenarioRows.headers, scenarioRows.rows, y);

  y = addPdfSection(doc, "Scoring", y);
  y = addPdfTable(doc, ["Concepto", "Puntos"], [
    ["Puntuación global", `${operation.scores.global}/100`],
    ["Rentabilidad", `${operation.scores.rentability}/30`],
    ["Precio / margen", `${operation.scores.priceMargin}/25`],
    ["Riesgo", `${operation.scores.risk}/25`],
    ["Capital aportado", `${operation.scores.capital}/10`],
    ["Facilidad ejecución", `${operation.scores.execution}/10`]
  ], y);

  y = addPdfSection(doc, "Veredicto", y);
  y = addPdfKeyValue(doc, "Veredicto final", operation.verdict.label, y);
  y = addPdfKeyValue(doc, "Explicación automática", profitability.explanation, y);

  y = addPdfSection(doc, "Precio máximo y oferta", y);
  y = addPdfKeyValue(doc, "Precio máximo recomendado", safePdfValue(operation.longChecklist.recommendedOffer), y);
  y = addPdfKeyValue(doc, "Oferta inicial sugerida", safePdfValue(operation.longChecklist.recommendedOffer), y);
  y = addPdfKeyValue(doc, "Oferta razonable", safePdfValue(operation.longChecklist.priceNegotiation), y);
  y = addPdfKeyValue(doc, "No comprar por encima de", safePdfValue(operation.longChecklist.capitalNeeds), y);

  y = addPdfSection(doc, "Riesgos", y);
  y = addPdfBulletList(doc, [...operation.verdict.risks, ...(scenarios.warnings || [])], y);

  y = addPdfSection(doc, "Datos pendientes", y);
  y = addPdfBulletList(doc, [...operation.verdict.pending, ...getEstimatedDataLabels(operation)], y);

  y = addPdfSection(doc, "Observaciones", y);
  y = addPdfKeyValue(doc, "Observaciones del usuario", safePdfValue(operation.quickChecklist.observations), y);
  y = addPdfKeyValue(doc, "Lo mejor", safePdfValue(operation.quickChecklist.bestThing || operation.longChecklist.pros), y);
  y = addPdfKeyValue(doc, "Lo peor", safePdfValue(operation.quickChecklist.worstThing || operation.longChecklist.cons), y);
  addPdfKeyValue(doc, "Próximos pasos recomendados", safePdfValue(operation.verdict.nextStep || operation.longChecklist.nextActions), y);
}

function addPdfSection(doc, title, y = getPdfY(doc)) {
  y = ensurePdfSpace(doc, y, 16);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(title, 14, y);
  doc.setDrawColor(210, 218, 214);
  doc.line(14, y + 2, 196, y + 2);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  return y + 8;
}

function addPdfKeyValue(doc, label, value, y = getPdfY(doc)) {
  y = ensurePdfSpace(doc, y, 12);
  const lines = doc.splitTextToSize(String(value || "No disponible"), 122);
  doc.setFont("helvetica", "bold");
  doc.text(`${label}:`, 14, y);
  doc.setFont("helvetica", "normal");
  doc.text(lines, 72, y);
  return y + Math.max(6, lines.length * 5);
}

function addPdfTable(doc, headers, rows, y = getPdfY(doc)) {
  if (!doc.autoTable) {
    rows.forEach((row) => {
      y = addPdfKeyValue(doc, row[0], row.slice(1).join(" | "), y);
    });
    return y;
  }
  doc.autoTable({
    head: [headers],
    body: rows.length ? rows : [["No disponible"]],
    startY: y,
    margin: { left: 14, right: 14 },
    styles: { fontSize: 8, cellPadding: 2, overflow: "linebreak" },
    headStyles: { fillColor: [238, 242, 240], textColor: [20, 33, 29] },
    alternateRowStyles: { fillColor: [250, 252, 251] }
  });
  return doc.lastAutoTable.finalY + 8;
}

function addPdfBulletList(doc, items, y) {
  const values = items.length ? items : ["No disponible"];
  values.forEach((item) => {
    y = ensurePdfSpace(doc, y, 10);
    const lines = doc.splitTextToSize(`- ${item}`, 175);
    doc.text(lines, 18, y);
    y += Math.max(5, lines.length * 5);
  });
  return y + 2;
}

function buildPdfScenarioRows(operation, scenarios) {
  const type = normalizeOperationType(operation.operationType);
  const rows = [scenarios.optimistic, scenarios.base, scenarios.pessimistic, scenarios.stress].filter(Boolean);
  if (type === "flipping") {
    return {
      headers: ["Escenario", "Precio venta", "Coste total", "Beneficio neto", "ROI", "Comentario"],
      rows: rows.map((row) => [row.label, formatPdfCurrency(row.salePrice), formatPdfCurrency(row.totalCost), formatPdfCurrency(row.netProfit), formatPdfPercent(row.roi), row.comment])
    };
  }
  return {
    headers: ["Escenario", "Ingresos mensuales", "Gastos mensuales", "Cashflow mensual", "Rentabilidad neta", "Comentario"],
    rows: rows.map((row) => [row.label, formatPdfCurrency(row.monthlyIncome || row.monthlyRent), formatPdfCurrency(row.monthlyExpenses), formatPdfCurrency(row.monthlyCashflow), formatPdfPercent(row.netYield), row.comment])
  };
}

function formatPdfCurrency(value) {
  const number = toNumber(value);
  return number ? formatCurrency(number) : "No disponible";
}

function formatPdfPercent(value) {
  const number = Number(value);
  return Number.isFinite(number) ? formatPercent(number) : "No disponible";
}

function safePdfValue(value) {
  return value === "" || value === null || value === undefined ? "No disponible" : String(value);
}

function ensurePdfSpace(doc, y, needed) {
  if (y + needed <= 282) return y;
  doc.addPage();
  return 16;
}

function getPdfY(doc) {
  return doc.lastAutoTable?.finalY ? doc.lastAutoTable.finalY + 8 : 16;
}

function addPdfPageNumbers(doc) {
  const total = doc.internal.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    doc.setFontSize(8);
    doc.setTextColor(110);
    doc.text(`Página ${page} de ${total}`, 182, 290);
    doc.setTextColor(0);
  }
}

function getEstimatedDataLabels(operation) {
  return Object.entries(flattenObject(operation.assumptions || {}))
    .filter(([, value]) => value === "estimated")
    .map(([path]) => `Estimado: ${labelFromPath(path)}`);
}

// Importación inteligente agrupada: datos básicos, finanzas y checklists.
function parseSmartTexts(textBlocks) {
  const parsedBlocks = textBlocks
    .map((block, index) => {
      const parsed = block.type === "visit" ? parseVisitTranscript(block.text) : parseGenericRealEstateText(block.text);
      return { ...parsed, source: `Texto ${index + 1}`, sourceIndex: index };
    })
    .filter((block) => hasDetectedGroups(block));
  return mergeDetectedData(parsedBlocks);
}

function parseListingText(text) {
  return parseGenericRealEstateText(text);
}

function parseVisitTranscript(text) {
  const data = parseGenericRealEstateText(text);
  const source = String(text || "");
  addDetectedValue(data, "quickChecklist", "humidity", "Humedades", /humedad|humedades|manchas|filtraciones/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "longChecklist", "humidity", "Humedades", /humedad|humedades|manchas|filtraciones/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "quickChecklist", "cracks", "Grietas", /grieta|grietas|fisura|fisuras/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "longChecklist", "cracks", "Grietas", /grieta|grietas|fisura|fisuras/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "quickChecklist", "electricity", "Electricidad", detectInstallation(source, "electric"));
  addDetectedValue(data, "quickChecklist", "plumbing", "Fontanería", detectInstallation(source, "plumbing"));
  addDetectedValue(data, "quickChecklist", "kitchen", "Cocina", /cocina reformada/i.test(source) ? "Buena" : /cocina.*reformar/i.test(source) ? "Reformar" : "");
  addDetectedValue(data, "quickChecklist", "bathroom", "Baño", /baño reformado/i.test(source) ? "Bueno" : /baño.*reformar/i.test(source) ? "Reformar" : "");
  addDetectedValue(data, "quickChecklist", "renovationNeed", "Necesidad de reforma", detectRenovationNeed(source));
  addDetectedValue(data, "longChecklist", "renovationNeeded", "Necesidad de reforma", detectRenovationNeed(source));
  addDetectedValue(data, "quickChecklist", "noises", "Ruidos", /ruido|ruidos/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "quickChecklist", "smells", "Olores", /olor|olores/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "quickChecklist", "portalCondition", "Estado portal", detectPortal(source));
  addDetectedValue(data, "quickChecklist", "commonAreas", "Zonas comunes", detectCommonAreas(source));
  addDetectedValue(data, "longChecklist", "communityProblem", "Comunidad problemática", /comunidad problemática|vecinos problemáticos/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "longChecklist", "nextActions", "Notas de visita", source.trim().slice(0, 900), true);
  return data;
}

function parseGenericRealEstateText(text) {
  const source = String(text || "");
  const data = createDetectedData();
  const price = firstPrice(source);
  addDetectedValue(data, "generalData", "purchasePrice", "Precio compra", price, false, true);
  addDetectedValue(data, "financialData", "purchasePrice", "Precio compra", price, false, true);
  addDetectedValue(data, "generalData", "squareMeters", "Metros cuadrados", firstNumber(source, [/(\d[\d.,]*)\s*(m²|m2|metros)/i, /superficie[:\s]*(\d[\d.,]*)/i]));
  addDetectedValue(data, "quickChecklist", "squareMeters", "Metros cuadrados", data.generalData.squareMeters?.value);
  addDetectedValue(data, "longChecklist", "squareMeters", "Metros cuadrados", data.generalData.squareMeters?.value);
  addDetectedValue(data, "generalData", "bedrooms", "Habitaciones", firstNumber(source, [/(\d+|uno|dos|tres|cuatro|cinco|seis)\s*(habitaciones|hab\.?|dormitorios)/i, /hab[:\s]*(\d+)/i]));
  addDetectedValue(data, "generalData", "bathrooms", "Baños", firstNumber(source, [/(\d+|uno|dos|tres|cuatro)\s*baños?/i]));
  addDetectedValue(data, "generalData", "floor", "Planta", detectFloor(source));
  const elevator = detectYesNo(source, /ascensor/i);
  addDetectedValue(data, "generalData", "elevator", "Ascensor", elevator);
  addDetectedValue(data, "quickChecklist", "elevator", "Ascensor", elevator);
  addDetectedValue(data, "longChecklist", "elevator", "Ascensor", elevator);
  addDetectedValue(data, "generalData", "garage", "Garaje", detectYesNo(source, /garaje|parking/i));
  addDetectedValue(data, "generalData", "storageRoom", "Trastero", detectYesNo(source, /trastero/i));
  addDetectedValue(data, "generalData", "condition", "Estado general", detectCondition(source));
  const occupancy = detectOccupancy(source);
  addDetectedValue(data, "generalData", "occupancy", "Situación", occupancy);
  addDetectedValue(data, "quickChecklist", "occupation", "Ocupación", checklistOccupancyLabel(occupancy));
  addDetectedValue(data, "longChecklist", "occupancy", "Ocupación", checklistOccupancyLabel(occupancy));
  const areaQuality = detectAreaQuality(source);
  addDetectedValue(data, "generalData", "areaQuality", "Zona", areaQuality);
  addDetectedValue(data, "quickChecklist", "areaDemand", "Demanda zona", detectDemand(source) || areaQualityToDemand(areaQuality));
  addDetectedValue(data, "longChecklist", "zoneDemand", "Demanda zona", detectDemand(source) || areaQualityToDemand(areaQuality));
  addDetectedValue(data, "quickChecklist", "constructionYear", "Año construcción", firstNumber(source, [/año de construcción[:\s]*(\d{4})/i, /construido en\s*(\d{4})/i]));
  addDetectedValue(data, "quickChecklist", "orientation", "Orientación", firstText(source, [/orientación[:\s]+([^\n.,]+)/i]));
  addDetectedValue(data, "generalData", "address", "Dirección o zona", firstText(source, [/(calle|avenida|av\.|plaza|zona|barrio)\s+([^.,\n]+)/i]));
  addDetectedValue(data, "notes", "listingUrl", "Enlace anuncio", firstText(source, [/(https?:\/\/[^\s]+idealista[^\s]*)/i, /(https?:\/\/[^\s]+)/i]));
  addDetectedValue(data, "notes", "operationName", "Nombre operación", firstText(source, [/título[:\s]+([^\n]+)/i, /^(.*?(piso|vivienda|apartamento|casa).*?)$/im]));

  addDetectedValue(data, "financialData", "expectedMonthlyRent", "Alquiler estimado", firstNumber(source, [/alquiler(?: mensual)?[:\s]*(\d[\d.,]*)/i, /se puede alquilar por\s*(\d[\d.,]*)/i, /renta estimada[:\s]*(\d[\d.,]*)/i]), false, true);
  addDetectedValue(data, "financialData", "averageRoomRent", "Alquiler por habitación", firstNumber(source, [/alquiler por habitación[:\s]*(\d[\d.,]*)/i, /habitación[:\s]*(\d[\d.,]*)\s*(€|euros)/i]), false, true);
  addDetectedValue(data, "financialData", "rentableRooms", "Habitaciones alquilables", firstNumber(source, [/(\d+)\s*habitaciones alquilables/i, /habitaciones posibles[:\s]*(\d+)/i, /posibilidad de\s*(\d+)\s*habitaciones/i]));
  addDetectedValue(data, "financialData", "expectedSalePrice", "Precio venta estimado", firstNumber(source, [/precio de venta estimado[:\s]*(\d[\d.,]*)/i, /venta estimada[:\s]*(\d[\d.,]*)/i]), false, true);
  const community = firstNumber(source, [/comunidad[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de comunidad/i]);
  addDetectedValue(data, "financialData", "monthlyCommunity", "Comunidad mensual", community, false, true);
  addDetectedValue(data, "quickChecklist", "community", "Comunidad mensual", community, false, true);
  addDetectedValue(data, "longChecklist", "community", "Comunidad mensual", community, false, true);
  const ibi = firstNumber(source, [/ibi[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de ibi/i]);
  addDetectedValue(data, "financialData", "annualIbi", "IBI anual", ibi, false, true);
  addDetectedValue(data, "quickChecklist", "ibi", "IBI anual", ibi, false, true);
  addDetectedValue(data, "longChecklist", "ibi", "IBI anual", ibi, false, true);
  addDetectedValue(data, "financialData", "homeInsuranceAnnual", "Seguro anual", firstNumber(source, [/seguro(?: anual)?[:\s]*(\d[\d.,]*)/i]), false, true);
  const renovation = firstNumber(source, [/reforma(?: estimada)?(?: de)?[:\s]*(\d[\d.,]*)/i]);
  addDetectedValue(data, "financialData", "renovation", "Reforma estimada", renovation, false, true);
  addDetectedValue(data, "quickChecklist", "renovationCost", "Reforma estimada", renovation, false, true);
  addDetectedValue(data, "longChecklist", "renovationCost", "Reforma estimada", renovation, false, true);
  addDetectedValue(data, "financialData", "renovationType", "Tipo reforma", detectRenovationType(source));
  addDetectedValue(data, "financialData", "furniture", "Mobiliario", firstNumber(source, [/mobiliario[:\s]*(\d[\d.,]*)/i, /muebles[:\s]*(\d[\d.,]*)/i]), false, true);
  addDetectedValue(data, "financialData", "otherCosts", "Otros gastos", firstNumber(source, [/otros gastos[:\s]*(\d[\d.,]*)/i]), false, true);
  addDetectedValue(data, "financialData", "monthlyMortgagePayment", "Cuota hipotecaria", firstNumber(source, [/cuota hipotecaria[:\s]*(\d[\d.,]*)/i, /cuota mensual[:\s]*(\d[\d.,]*)/i]), false, true);
  addDetectedValue(data, "financialData", "downPayment", "Entrada aportada", firstNumber(source, [/entrada[:\s]*(\d[\d.,]*)/i]), false, true);
  addDetectedValue(data, "financialData", "financingPercent", "Porcentaje financiado", firstNumber(source, [/(\d{1,3})\s*%\s*financiado/i, /financiación[:\s]*(\d{1,3})\s*%/i]));
  addDetectedValue(data, "financialData", "annualInterest", "Tipo interés", firstNumber(source, [/interés[:\s]*(\d[\d.,]*)\s*%/i]));
  addDetectedValue(data, "financialData", "termYears", "Plazo hipoteca", firstNumber(source, [/plazo(?: hipoteca)?[:\s]*(\d+)\s*años/i]));
  addDetectedValue(data, "financialData", "saleTimelineMonths", "Plazo venta", firstNumber(source, [/plazo de venta[:\s]*(\d+)\s*meses/i]));

  addDetectedValue(data, "quickChecklist", "charges", "Cargas", /sin cargas/i.test(source) ? "No" : /cargas?/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "longChecklist", "charges", "Cargas", /sin cargas/i.test(source) ? "No" : /cargas?/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "quickChecklist", "specialAssessments", "Derramas", /sin derramas/i.test(source) ? "No" : /derrama|derramas/i.test(source) ? "Importantes" : "");
  addDetectedValue(data, "longChecklist", "specialAssessments", "Derramas", /sin derramas/i.test(source) ? "No" : /derrama|derramas/i.test(source) ? "Importantes" : "");
  addDetectedValue(data, "quickChecklist", "simpleNote", "Nota simple", /nota simple/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "quickChecklist", "ite", "ITE", /ite/i.test(source) ? "Pendiente" : "");
  addDetectedValue(data, "quickChecklist", "vpo", "VPO", /vpo/i.test(source) ? "Sí" : "");
  addDetectedValue(data, "longChecklist", "marketComparables", "Mercado / zona", detectMarketSignals(source), true);
  addDetectedValue(data, "longChecklist", "valueAddPlan", "Potencial", detectPotentialSignals(source), true);
  addDetectedValue(data, "quickChecklist", "observations", "Observaciones", source.trim().slice(0, 900), true);
  return data;
}

function createDetectedData() {
  return { generalData: {}, financialData: {}, quickChecklist: {}, longChecklist: {}, notes: {}, warnings: [], conflicts: [], sources: {} };
}

function addDetectedValue(data, group, key, label, value, review = false, economic = false) {
  if (value === "" || value === null || value === undefined || Number.isNaN(value)) return;
  data[group][key] = { value, label, review, economic };
}

function mergeDetectedData(detectedBlocks) {
  const merged = createDetectedData();
  detectedBlocks.forEach((block) => {
    ["generalData", "financialData", "quickChecklist", "longChecklist", "notes"].forEach((group) => {
      Object.entries(block[group] || {}).forEach(([key, item]) => {
        const previous = merged[group][key];
        if (previous && String(previous.value) !== String(item.value) && !previous.review && !item.review) {
          merged.conflicts.push(`${item.label}: se detectaron ${formatImportedValue(previous.value)} y ${formatImportedValue(item.value)}. Se ha usado ${formatImportedValue(item.value)} por aparecer en el último texto.`);
        }
        merged[group][key] = { ...item, source: block.source };
      });
    });
    merged.warnings.push(...(block.warnings || []));
  });
  merged.conflicts = [...new Set(merged.conflicts)];
  return merged;
}

function applyDetectedDataToOperation(detectedData) {
  if (!detectedData || !hasDetectedGroups(detectedData)) {
    alert("No hay datos detectados para aplicar.");
    return;
  }
  const previousCount = countDetectedFieldsWithPreviousValues(detectedData);
  const total = countDetectedFields(detectedData);
  const ok = confirm(`Se van a actualizar ${total} campos. ${previousCount ? `${previousCount} campos ya tenían valores previos.` : "No hay valores previos relevantes."}`);
  if (!ok) return;
  applyDetectedGeneralData(state.operation, detectedData.generalData);
  applyDetectedFinancialData(state.operation, detectedData.financialData);
  applyDetectedQuickChecklist(state.operation, detectedData.quickChecklist);
  applyDetectedLongChecklist(state.operation, detectedData.longChecklist);
  applyDetectedNotes(state.operation, detectedData.notes);
  applyDefaultDerivedValues(true);
  recalculateOperation();
  renderAll();
  alert("Datos aplicados correctamente. Revisa los campos marcados como estimados o pendientes antes de decidir.");
}

function applyDetectedGeneralData(operation, generalData = {}) {
  Object.entries(generalData).forEach(([key, item]) => {
    if (key === "address") operation.address = item.value;
    else setByPath(operation, `generalData.${key}`, normalizeDetectedValue(key, item.value));
    if (key === "purchasePrice") setByPath(operation, "assumptions.generalData.purchasePrice", "estimated");
  });
}

function applyDetectedFinancialData(operation, financialData = {}) {
  Object.entries(financialData).forEach(([key, item]) => {
    setByPath(operation, `financialData.${key}`, normalizeDetectedValue(key, item.value));
    if (item.economic || key.toLowerCase().match(/price|rent|ibi|community|renovation|furniture|cost|payment|down/i)) {
      setByPath(operation, `assumptions.financialData.${key}`, "estimated");
    }
  });
}

function applyDetectedQuickChecklist(operation, quickChecklist = {}) {
  Object.entries(quickChecklist).forEach(([key, item]) => {
    setByPath(operation, `quickChecklist.${key}`, normalizeDetectedValue(key, item.value));
    if (item.economic) setByPath(operation, `assumptions.quickChecklist.${key}`, "estimated");
  });
}

function applyDetectedLongChecklist(operation, longChecklist = {}) {
  Object.entries(longChecklist).forEach(([key, item]) => {
    setByPath(operation, `longChecklist.${key}`, normalizeDetectedValue(key, item.value));
  });
}

function applyDetectedNotes(operation, notes = {}) {
  if (notes.listingUrl?.value) operation.listingUrl = notes.listingUrl.value;
  if (notes.operationName?.value && !operation.name) operation.name = notes.operationName.value;
}

function renderDetectedDataPreview(detectedData) {
  const container = document.getElementById("detectedDataPreview");
  if (!container) return;
  if (!detectedData || !hasDetectedGroups(detectedData)) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }
  container.hidden = false;
  container.innerHTML = `
    <h4>Vista previa de datos detectados</h4>
    ${renderDetectedDataGroup("Datos básicos detectados", detectedData.generalData)}
    ${renderDetectedDataGroup("Datos financieros detectados", detectedData.financialData)}
    ${renderDetectedChecklistPreview(detectedData)}
    ${renderDetectedDataGroup("Notas detectadas", detectedData.notes)}
    ${renderDetectedListGroup("Riesgos detectados", detectedData.warnings)}
    ${renderDetectedListGroup("Conflictos detectados", detectedData.conflicts)}
  `;
}

function renderDetectedChecklistPreview(detectedData) {
  return `
    ${renderDetectedDataGroup("Checklist rápido detectado", detectedData.quickChecklist)}
    ${renderDetectedDataGroup("Checklist largo detectado", detectedData.longChecklist)}
  `;
}

function renderDetectedDataGroup(title, group = {}) {
  const rows = Object.entries(group);
  if (!rows.length) return `<div class="detected-preview-group"><h5>${title}</h5><p>No detectado</p></div>`;
  return `
    <div class="detected-preview-group">
      <h5>${title}</h5>
      <div class="table-responsive">
        <table>
          <thead><tr><th>Campo</th><th>Valor</th><th>Fuente</th><th>Estado</th></tr></thead>
          <tbody>${rows.map(([, item]) => `<tr><td>${escapeHtml(item.label)}</td><td>${escapeHtml(formatImportedValue(item.value))}</td><td>${escapeHtml(item.source || "Texto")}</td><td>${item.review ? "Requiere revisión" : "Detectado"}</td></tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderDetectedListGroup(title, items = []) {
  return `<div class="detected-preview-group"><h5>${title}</h5>${items.length ? `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "<p>No detectado</p>"}</div>`;
}

function normalizeDetectedValue(field, value) {
  const numericFields = new Set(["purchasePrice", "squareMeters", "bedrooms", "bathrooms", "annualIbi", "monthlyCommunity", "homeInsuranceAnnual", "expectedMonthlyRent", "averageRoomRent", "rentableRooms", "expectedSalePrice", "renovation", "renovationCost", "furniture", "otherCosts", "monthlyMortgagePayment", "downPayment", "financingPercent", "annualInterest", "termYears", "saleTimelineMonths", "constructionYear", "ibi", "community"]);
  if (numericFields.has(field)) return toNumber(value);
  return value;
}

function hasDetectedGroups(data) {
  return ["generalData", "financialData", "quickChecklist", "longChecklist", "notes"].some((group) => Object.keys(data[group] || {}).length);
}

function countDetectedFields(data) {
  return ["generalData", "financialData", "quickChecklist", "longChecklist", "notes"].reduce((sum, group) => sum + Object.keys(data[group] || {}).length, 0);
}

function countDetectedFieldsWithPreviousValues(data) {
  let count = 0;
  Object.keys(data.generalData || {}).forEach((key) => { if (getByPath(state.operation, `generalData.${key}`)) count += 1; });
  Object.keys(data.financialData || {}).forEach((key) => { if (getByPath(state.operation, `financialData.${key}`)) count += 1; });
  Object.keys(data.quickChecklist || {}).forEach((key) => { if (getByPath(state.operation, `quickChecklist.${key}`)) count += 1; });
  Object.keys(data.longChecklist || {}).forEach((key) => { if (getByPath(state.operation, `longChecklist.${key}`)) count += 1; });
  if (data.notes?.listingUrl && state.operation.listingUrl) count += 1;
  if (data.notes?.operationName && state.operation.name) count += 1;
  return count;
}

function detectInstallation(text, type) {
  const source = String(text || "").toLowerCase();
  if (type === "electric") {
    if (/electricidad.*(reformada|nueva)|instalación eléctrica reformada/.test(source)) return "Bien";
    if (/electricidad.*(antigua|mal|rehacer)|instalación eléctrica antigua/.test(source)) return "Rehacer";
  }
  if (/fontanería.*(reformada|nueva)|instalación.*fontanería.*reformada/.test(source)) return "Bien";
  if (/fontanería.*(antigua|mal|rehacer)/.test(source)) return "Rehacer";
  return "";
}

function detectPortal(text) {
  const source = String(text || "").toLowerCase();
  if (/portal.*(buen estado|bien|cuidado)/.test(source)) return "Bueno";
  if (/portal.*(viejo|descuidado|mal|deteriorado)/.test(source)) return "Malo";
  return "";
}

function detectCommonAreas(text) {
  const source = String(text || "").toLowerCase();
  if (/zonas comunes.*(buenas|bien|cuidadas)/.test(source)) return "Bueno";
  if (/zonas comunes.*(malas|mal|deterioradas)/.test(source)) return "Malo";
  return "";
}

function detectMarketSignals(text) {
  const signals = [];
  const source = String(text || "").toLowerCase();
  if (/cerca de universidad/.test(source)) signals.push("Cerca de universidad");
  if (/cerca de hospital/.test(source)) signals.push("Cerca de hospital");
  if (/cerca de transporte|cerca de tranvía/.test(source)) signals.push("Cerca de transporte");
  if (/cerca de servicios/.test(source)) signals.push("Cerca de servicios");
  if (/fácil de alquilar/.test(source)) signals.push("Fácil de alquilar");
  if (/difícil de alquilar/.test(source)) signals.push("Difícil de alquilar");
  return signals.join(", ");
}

function detectPotentialSignals(text) {
  const signals = [];
  const source = String(text || "").toLowerCase();
  if (/se puede sacar otra habitación|posibilidad de \d+ habitaciones/.test(source)) signals.push("Posible ampliar habitaciones");
  if (/buena distribución/.test(source)) signals.push("Buena distribución");
  if (/mala distribución/.test(source)) signals.push("Mala distribución");
  if (/ideal para alquiler por habitaciones/.test(source)) signals.push("Ideal para alquiler por habitaciones");
  if (/ideal para alquiler tradicional/.test(source)) signals.push("Ideal para alquiler tradicional");
  if (/ideal para flipping/.test(source)) signals.push("Ideal para flipping");
  if (/buena luz|exterior/.test(source)) signals.push("Buena luz / exterior");
  if (/poca luz|interior/.test(source)) signals.push("Poca luz / interior");
  return signals.join(", ");
}

function checklistOccupancyLabel(value) {
  return { occupied: "Ocupada", rented: "Arrendada", free: "Libre", unknown: "Desconocida" }[value] || "";
}

function areaQualityToDemand(value) {
  return { good: "Alta", medium: "Media", bad: "Baja", conflict: "Baja" }[value] || "";
}

// Implementación efectiva final de importación inteligente.
function parseSmartTexts(textBlocks) {
  const blocks = textBlocks.map((block, index) => {
    const parsed = block.type === "visit" ? parseVisitTranscript(block.text) : parseGenericRealEstateText(block.text);
    smartTagSources(parsed, index, `Texto ${index + 1}`, block.text || "", block.type);
    return parsed;
  }).filter((block) => smartHasData(block));
  return mergeDetectedData(blocks);
}

function parseListingText(text) {
  return parseGenericRealEstateText(text);
}

function parseVisitTranscript(text) {
  return parseGenericRealEstateText(text);
}

function parseGenericRealEstateText(text) {
  const raw = String(text || "");
  const source = smartNorm(raw);
  const data = smartEmptyData();
  if (!raw.trim()) return data;

  smartAddCanonical(data, "purchasePrice", "Precio compra", smartFirstPrice(raw), raw, "alta", [["generalData", "purchasePrice"], ["financialData", "purchasePrice"], ["quickChecklist", "purchasePrice"], ["longChecklist", "purchasePrice"]], true);
  smartAddCanonical(data, "squareMeters", "Metros cuadrados", smartFirstNumber(raw, [/(\d[\d.,]*)\s*(m²|m2|metros)/i, /superficie[:\s]*(\d[\d.,]*)/i]), raw, "alta", [["generalData", "squareMeters"], ["quickChecklist", "squareMeters"], ["longChecklist", "squareMeters"]]);
  smartAddCanonical(data, "bedrooms", "Habitaciones", smartFirstNumber(raw, [/(\d+|uno|dos|tres|cuatro|cinco|seis)\s*(habitaciones|hab\.?|dormitorios)/i, /hab[:\s]*(\d+)/i]), raw, "alta", [["generalData", "bedrooms"], ["quickChecklist", "bedrooms"], ["longChecklist", "bedrooms"]]);
  smartAddCanonical(data, "bathrooms", "Baños", smartFirstNumber(raw, [/(\d+|uno|dos|tres|cuatro)\s*baños?/i]), raw, "alta", [["generalData", "bathrooms"], ["quickChecklist", "bathrooms"], ["longChecklist", "bathrooms"]]);
  smartAddCanonical(data, "floor", "Planta", smartDetectFloor(raw), raw, "media", [["generalData", "floor"], ["quickChecklist", "floor"], ["longChecklist", "floor"]]);
  smartAddCanonical(data, "elevator", "Ascensor", smartDict(source, SMART_TEXT_DICTIONARY.elevator), raw, "alta", [["generalData", "elevator"], ["quickChecklist", "elevator"], ["longChecklist", "elevator"]]);
  smartAddCanonical(data, "garage", "Garaje", smartDict(source, SMART_TEXT_DICTIONARY.garage), raw, "media", [["generalData", "garage"], ["quickChecklist", "garage"], ["longChecklist", "garage"]]);
  smartAddCanonical(data, "storageRoom", "Trastero", smartDict(source, SMART_TEXT_DICTIONARY.storageRoom), raw, "media", [["generalData", "storageRoom"], ["quickChecklist", "storageRoom"], ["longChecklist", "storageRoom"]]);
  smartAddCanonical(data, "propertyCondition", "Estado general", smartDict(source, SMART_TEXT_DICTIONARY.condition), raw, "media", [["generalData", "condition"], ["generalData", "propertyCondition"], ["quickChecklist", "propertyCondition"], ["longChecklist", "propertyCondition"]]);
  smartAddCanonical(data, "occupancyStatus", "Situación", smartDict(source, SMART_TEXT_DICTIONARY.occupancy), raw, "alta", [["generalData", "occupancy"], ["generalData", "occupancyStatus"], ["quickChecklist", "occupancy"], ["longChecklist", "occupancy"]]);
  smartAddCanonical(data, "zoneQuality", "Zona", smartDict(source, SMART_TEXT_DICTIONARY.zone), raw, "media", [["generalData", "areaQuality"], ["generalData", "zoneQuality"], ["quickChecklist", "zoneQuality"], ["longChecklist", "zoneQuality"]]);

  const community = smartFirstNumber(raw, [/comunidad[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de comunidad/i]);
  smartAddCanonical(data, "communityMonthly", "Comunidad mensual", community, raw, "alta", [["financialData", "monthlyCommunity"], ["financialData", "communityMonthly"], ["quickChecklist", "community"], ["longChecklist", "community"]], true);
  const ibi = smartFirstNumber(raw, [/ibi[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de ibi/i]);
  smartAddCanonical(data, "ibiAnnual", "IBI anual", ibi, raw, "alta", [["financialData", "annualIbi"], ["financialData", "ibiAnnual"], ["quickChecklist", "ibi"], ["longChecklist", "ibi"]], true);
  const renovationCost = smartFirstNumber(raw, [/reforma(?: estimada)?(?: de)?[:\s]*(\d[\d.,]*)/i]);
  smartAddCanonical(data, "renovationCost", "Reforma", renovationCost, raw, "media", [["financialData", "renovation"], ["financialData", "renovationCost"], ["quickChecklist", "renovationCost"], ["longChecklist", "renovationCost"]], true);
  smartAddCanonical(data, "renovationType", "Tipo de reforma", smartDict(source, SMART_TEXT_DICTIONARY.condition), raw, "media", [["financialData", "renovationType"], ["quickChecklist", "renovationType"], ["quickChecklist", "renovationNeeded"], ["longChecklist", "renovationType"], ["longChecklist", "renovationNeeded"]]);

  smartAddCanonical(data, "humidity", "Humedades", smartDict(source, SMART_TEXT_DICTIONARY.humidity), raw, "alta", [["quickChecklist", "humidity"], ["longChecklist", "humidity"]]);
  smartAddCanonical(data, "cracks", "Grietas", smartDict(source, SMART_TEXT_DICTIONARY.cracks), raw, "alta", [["quickChecklist", "cracks"], ["longChecklist", "cracks"]]);
  smartAddCanonical(data, "electricityStatus", "Electricidad", smartDict(source, SMART_TEXT_DICTIONARY.electricity), raw, "media", [["quickChecklist", "electricity"], ["quickChecklist", "electricityStatus"], ["longChecklist", "electricityStatus"]]);
  smartAddCanonical(data, "plumbingStatus", "Fontanería", smartDict(source, SMART_TEXT_DICTIONARY.plumbing), raw, "media", [["quickChecklist", "plumbing"], ["quickChecklist", "plumbingStatus"], ["longChecklist", "plumbingStatus"]]);
  smartAddCanonical(data, "kitchenStatus", "Cocina", smartDict(source, SMART_TEXT_DICTIONARY.kitchen), raw, "media", [["quickChecklist", "kitchen"], ["quickChecklist", "kitchenStatus"], ["longChecklist", "kitchenStatus"]]);
  smartAddCanonical(data, "bathroomStatus", "Baño", smartDict(source, SMART_TEXT_DICTIONARY.bathroom), raw, "media", [["quickChecklist", "bathroom"], ["quickChecklist", "bathroomStatus"], ["longChecklist", "bathroomStatus"]]);
  smartAddCanonical(data, "portalStatus", "Portal", smartDict(source, SMART_TEXT_DICTIONARY.portal), raw, "media", [["quickChecklist", "portalCondition"], ["quickChecklist", "portalStatus"], ["longChecklist", "portalStatus"]]);
  smartAddCanonical(data, "commonAreasStatus", "Zonas comunes", smartDict(source, SMART_TEXT_DICTIONARY.commonAreas), raw, "media", [["quickChecklist", "commonAreas"], ["quickChecklist", "commonAreasStatus"], ["longChecklist", "commonAreasStatus"]]);
  smartAddCanonical(data, "neighbours", "Vecinos", smartDict(source, SMART_TEXT_DICTIONARY.neighbours), raw, "media", [["quickChecklist", "neighbours"], ["longChecklist", "neighbours"]]);
  smartAddCanonical(data, "noise", "Ruidos", smartDict(source, SMART_TEXT_DICTIONARY.noise), raw, "media", [["quickChecklist", "noises"], ["quickChecklist", "noise"], ["longChecklist", "noise"]]);
  smartAddCanonical(data, "smells", "Olores", smartDict(source, SMART_TEXT_DICTIONARY.smells), raw, "media", [["quickChecklist", "smells"], ["longChecklist", "smells"]]);
  smartAddCanonical(data, "charges", "Cargas", smartDict(source, SMART_TEXT_DICTIONARY.charges), raw, "alta", [["quickChecklist", "charges"], ["longChecklist", "charges"]]);
  smartAddCanonical(data, "specialAssessments", "Derramas", smartDict(source, SMART_TEXT_DICTIONARY.specialAssessments), raw, "alta", [["quickChecklist", "specialAssessments"], ["longChecklist", "specialAssessments"]]);
  smartAddCanonical(data, "landRegistry", "Nota simple", smartDict(source, SMART_TEXT_DICTIONARY.landRegistry), raw, "media", [["quickChecklist", "simpleNote"], ["quickChecklist", "landRegistry"], ["longChecklist", "landRegistry"]]);
  smartAddCanonical(data, "vpo", "VPO", source.includes("vpo") ? "si" : "", raw, "media", [["quickChecklist", "vpo"], ["longChecklist", "vpo"]]);
  smartAddCanonical(data, "ite", "ITE", source.includes("ite") ? "pendiente" : "", raw, "media", [["quickChecklist", "ite"], ["longChecklist", "ite"]]);
  smartAddCanonical(data, "zoneDemand", "Demanda zona", smartDict(source, SMART_TEXT_DICTIONARY.demand), raw, "media", [["quickChecklist", "zoneDemand"], ["quickChecklist", "areaDemand"], ["longChecklist", "zoneDemand"]]);

  smartAddCanonical(data, "monthlyRent", "Alquiler mensual", smartFirstNumber(raw, [/alquiler(?: mensual)?[:\s]*(\d[\d.,]*)/i, /se alquila por\s*(\d[\d.,]*)/i, /se puede alquilar por\s*(\d[\d.,]*)/i, /renta estimada[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "expectedMonthlyRent"]], true);
  smartAddCanonical(data, "roomRent", "Alquiler por habitación", smartFirstNumber(raw, [/alquiler por habitaci[oó]n[:\s]*(\d[\d.,]*)/i, /renta por habitaci[oó]n[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "averageRoomRent"]], true);
  smartAddCanonical(data, "rentableRooms", "Habitaciones alquilables", smartFirstNumber(raw, [/(\d+)\s*habitaciones alquilables/i, /posibilidad de\s*(\d+)\s*habitaciones/i]), raw, "media", [["financialData", "rentableRooms"]]);
  smartAddCanonical(data, "estimatedSalePrice", "Precio venta estimado", smartFirstNumber(raw, [/precio de venta[:\s]*(\d[\d.,]*)/i, /vender por\s*(\d[\d.,]*)/i]), raw, "media", [["financialData", "expectedSalePrice"]], true);
  smartAddCanonical(data, "mortgagePayment", "Cuota hipoteca", smartFirstNumber(raw, [/cuota hipoteca[:\s]*(\d[\d.,]*)/i, /cuota hipotecaria[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "monthlyMortgagePayment"]], true);
  smartAddCanonical(data, "downPayment", "Entrada", smartFirstNumber(raw, [/entrada[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "downPayment"]], true);
  smartAddCanonical(data, "financingPercent", "Financiación", smartFirstNumber(raw, [/financiaci[oó]n[:\s]*(\d{1,3})\s*%/i, /financiado al\s*(\d{1,3})\s*%/i]), raw, "media", [["financialData", "financingPercent"]]);
  smartAddCanonical(data, "interestRate", "Tipo interés", smartFirstNumber(raw, [/inter[eé]s[:\s]*(\d[\d.,]*)\s*%/i, /tipo[:\s]*(\d[\d.,]*)\s*%/i]), raw, "media", [["financialData", "annualInterest"]]);
  smartAddCanonical(data, "mortgageYears", "Plazo hipoteca", smartFirstNumber(raw, [/plazo[:\s]*(\d+)\s*años/i, /hipoteca.*?(\d+)\s*años/i]), raw, "media", [["financialData", "termYears"]]);

  const url = firstText(raw, [/(https?:\/\/[^\s]+idealista[^\s]*)/i, /(https?:\/\/[^\s]+)/i]);
  if (url) data.notes.listingUrl = smartItem("Enlace anuncio", url, raw, "alta", [["notes", "listingUrl"]]);
  smartAddNote(data.notes.observations, raw.trim(), raw, "media");
  smartAddNote(data.notes.positives, smartPositiveNotes(source), raw, "media");
  smartAddNote(data.notes.negatives, smartNegativeNotes(source), raw, "media");
  smartAddNote(data.notes.nextSteps, smartNextStepNotes(source), raw, "media");
  return data;
}

function smartEmptyData() {
  return { generalData: {}, financialData: {}, quickChecklist: {}, longChecklist: {}, notes: { observations: [], positives: [], negatives: [], nextSteps: [] }, conflicts: [], warnings: [], metadata: { sources: [] }, _canonical: {} };
}

function smartAddCanonical(data, canonicalKey, label, value, rawText, confidence, targetBlocks, economic = false) {
  if (value === "" || value === null || value === undefined || Number.isNaN(value)) return;
  const item = smartItem(label, value, rawText, confidence, targetBlocks, economic);
  data._canonical[canonicalKey] = item;
  targetBlocks.forEach(([group, key]) => {
    if (!data[group]) data[group] = {};
    data[group][key] = { ...item, key };
  });
}

function smartItem(label, value, rawText, confidence, targetBlocks, economic = false) {
  return { value, rawText: smartEvidence(rawText, value), sourceIndex: 0, source: "", confidence, targetBlocks, label, economic };
}

function smartTagSources(data, sourceIndex, source, text, type) {
  data.metadata.sources.push({ index: sourceIndex, label: source, type, text });
  ["generalData", "financialData", "quickChecklist", "longChecklist"].forEach((group) => Object.values(data[group] || {}).forEach((item) => Object.assign(item, { sourceIndex, source })));
  Object.values(data.notes || {}).flat().forEach((item) => item && typeof item === "object" && Object.assign(item, { sourceIndex, source }));
  Object.values(data._canonical || {}).forEach((item) => Object.assign(item, { sourceIndex, source }));
}

function mergeDetectedData(detectedBlocks) {
  const merged = smartEmptyData();
  detectedBlocks.forEach((block) => {
    merged.metadata.sources.push(...(block.metadata?.sources || []));
    Object.entries(block._canonical || {}).forEach(([key, item]) => {
      const previous = merged._canonical[key];
      if (previous && String(previous.value) !== String(item.value)) {
        merged.conflicts.push({ id: `${key}_${merged.conflicts.length}`, canonicalKey: key, label: item.label, targetBlocks: item.targetBlocks, selected: String(item.value), choices: [{ value: previous.value, rawText: previous.rawText, source: previous.source, sourceIndex: previous.sourceIndex }, { value: item.value, rawText: item.rawText, source: item.source, sourceIndex: item.sourceIndex }] });
      }
      merged._canonical[key] = item;
      item.targetBlocks.forEach(([group, field]) => {
        if (!merged[group]) merged[group] = {};
        merged[group][field] = { ...item, key: field };
      });
    });
    ["observations", "positives", "negatives", "nextSteps"].forEach((bucket) => merged.notes[bucket].push(...(block.notes?.[bucket] || [])));
    merged.warnings.push(...(block.warnings || []));
  });
  merged.conflicts = smartNormalizeConflicts(merged.conflicts);
  return merged;
}

function smartNormalizeConflicts(conflicts) {
  const map = new Map();
  conflicts.forEach((conflict) => {
    const existing = map.get(conflict.canonicalKey) || { ...conflict, choices: [] };
    conflict.choices.forEach((choice) => {
      if (!existing.choices.some((item) => String(item.value) === String(choice.value))) existing.choices.push(choice);
    });
    existing.selected = conflict.selected;
    map.set(conflict.canonicalKey, existing);
  });
  return Array.from(map.values());
}

function renderDetectedDataPreview(detectedData) {
  const container = document.getElementById("detectedDataPreview");
  if (!container) return;
  if (!detectedData || !smartHasData(detectedData)) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }
  container.hidden = false;
  container.innerHTML = `
    <h4>Vista previa de datos detectados</h4>
    ${smartRenderGroup("Datos básicos detectados", detectedData.generalData)}
    ${smartRenderGroup("Datos financieros detectados", detectedData.financialData)}
    ${renderDetectedChecklistPreview(detectedData)}
    ${smartRenderNotes(detectedData.notes)}
    ${renderDetectedListGroup("Riesgos detectados", detectedData.warnings)}
    ${renderConflictResolver(detectedData)}
  `;
  bindConflictResolverEvents();
}

function renderDetectedChecklistPreview(detectedData) {
  return `${smartRenderGroup("Checklist rápido detectado", detectedData.quickChecklist)}${smartRenderGroup("Checklist largo detectado", detectedData.longChecklist)}`;
}

function smartRenderGroup(title, group = {}) {
  const rows = Object.entries(group);
  if (!rows.length) return `<div class="detected-preview-group"><h5>${title}</h5><p>No detectado</p></div>`;
  return `<div class="detected-preview-group"><h5>${title}</h5><div class="table-responsive"><table><thead><tr><th>Campo</th><th>Valor normalizado</th><th>Texto original detectado</th><th>Fuente</th><th>Confianza</th></tr></thead><tbody>${rows.map(([, item]) => `<tr><td>${escapeHtml(item.label)}</td><td>${escapeHtml(formatImportedValue(item.value))}</td><td>${escapeHtml(item.rawText || "")}</td><td>${escapeHtml(item.source || "Texto")}</td><td>${escapeHtml(item.confidence || "media")}</td></tr>`).join("")}</tbody></table></div></div>`;
}

function smartRenderNotes(notes = {}) {
  const rows = ["observations", "positives", "negatives", "nextSteps"].flatMap((bucket) => (notes[bucket] || []).map((item) => ({ bucket, ...item })));
  if (!rows.length) return `<div class="detected-preview-group"><h5>Observaciones detectadas</h5><p>No detectado</p></div>`;
  const labels = { observations: "Observación", positives: "Lo mejor", negatives: "Lo peor", nextSteps: "Próximo paso" };
  return `<div class="detected-preview-group"><h5>Observaciones detectadas</h5><div class="table-responsive"><table><thead><tr><th>Tipo</th><th>Texto</th><th>Fuente</th><th>Confianza</th></tr></thead><tbody>${rows.map((item) => `<tr><td>${labels[item.bucket]}</td><td>${escapeHtml(item.value)}</td><td>${escapeHtml(item.source || "Texto")}</td><td>${escapeHtml(item.confidence || "media")}</td></tr>`).join("")}</tbody></table></div></div>`;
}

function renderConflictResolver(detectedData) {
  if (!detectedData.conflicts?.length) return `<div class="detected-preview-group"><h5>Conflictos detectados</h5><p>No detectado</p></div>`;
  return `<div class="conflict-panel"><h4>Resolver conflictos</h4><p class="preview-warning">Si no resuelves un conflicto, se usará por defecto el último valor detectado.</p>${detectedData.conflicts.map((conflict, index) => `<div class="conflict-card" data-conflict-index="${index}"><strong>${escapeHtml(conflict.label)}</strong><select data-conflict-choice>${conflict.choices.map((choice) => `<option value="${escapeHtml(String(choice.value))}" ${String(choice.value) === String(conflict.selected) ? "selected" : ""}>Usar ${escapeHtml(formatImportedValue(choice.value))} (${escapeHtml(choice.source || "Texto")})</option>`).join("")}<option value="__manual__">Escribir manualmente</option><option value="__pending__">Dejar en blanco / pendiente</option></select><input class="conflict-manual" data-conflict-manual type="text" placeholder="Valor manual"><small>${conflict.choices.map((choice) => `${escapeHtml(choice.source || "Texto")}: ${escapeHtml(choice.rawText || formatImportedValue(choice.value))}`).join("<br>")}</small></div>`).join("")}<button class="btn secondary" id="saveConflictResolutionsBtn" type="button">Guardar resolución de conflictos</button></div>`;
}

function bindConflictResolverEvents() {
  document.querySelectorAll("[data-conflict-choice]").forEach((select) => select.addEventListener("change", () => {
    select.closest(".conflict-card").dataset.resolution = select.value === "__manual__" ? "manual" : "";
  }));
  const button = document.getElementById("saveConflictResolutionsBtn");
  if (button) button.addEventListener("click", saveConflictResolutions);
}

function saveConflictResolutions() {
  if (!state.detectedData?.conflicts?.length) return;
  document.querySelectorAll(".conflict-card").forEach((card) => {
    const conflict = state.detectedData.conflicts[Number(card.dataset.conflictIndex)];
    const choice = card.querySelector("[data-conflict-choice]").value;
    const manual = card.querySelector("[data-conflict-manual]").value.trim();
    if (choice === "__pending__") {
      conflict.targetBlocks.forEach(([group, key]) => state.detectedData[group] && delete state.detectedData[group][key]);
      conflict.resolved = "pending";
      return;
    }
    const value = choice === "__manual__" ? manual : choice;
    if (!value) return;
    conflict.targetBlocks.forEach(([group, key]) => {
      if (!state.detectedData[group]) state.detectedData[group] = {};
      state.detectedData[group][key] = { value, label: conflict.label, rawText: choice === "__manual__" ? "Valor manual" : "Conflicto resuelto", source: "Resolución manual", confidence: choice === "__manual__" ? "media" : "alta", targetBlocks: conflict.targetBlocks };
    });
  });
  renderDetectedDataPreview(state.detectedData);
}

function applyDetectedDataToOperation(detectedData) {
  if (!detectedData || !smartHasData(detectedData)) {
    alert("No hay datos detectados para aplicar.");
    return;
  }
  applyDetectedGeneralData(state.operation, detectedData.generalData);
  applyDetectedFinancialData(state.operation, detectedData.financialData);
  applyDetectedQuickChecklist(state.operation, detectedData.quickChecklist);
  applyDetectedLongChecklist(state.operation, detectedData.longChecklist);
  applyDetectedNotes(state.operation, detectedData.notes);
  applyDefaultDerivedValues(true);
  recalculateOperation();
  renderAll();
  alert("Datos aplicados correctamente. Revisa los campos estimados, pendientes o con conflictos.");
}

function applyDetectedGeneralData(operation, generalData = {}) {
  Object.entries(generalData).forEach(([key, item]) => {
    const value = normalizeDetectedValue(key, item.value);
    if (key === "address") operation.address = value;
    else if (key === "condition" || key === "propertyCondition") operation.generalData.condition = smartConditionToApp(value);
    else if (key === "occupancy" || key === "occupancyStatus") operation.generalData.occupancy = smartOccupancyToApp(value);
    else if (key === "areaQuality" || key === "zoneQuality") operation.generalData.areaQuality = smartZoneToApp(value);
    else operation.generalData[key] = value;
    if (key === "purchasePrice") setByPath(operation, "assumptions.generalData.purchasePrice", "estimated");
  });
}

function applyDetectedFinancialData(operation, financialData = {}) {
  const aliases = { communityMonthly: "monthlyCommunity", ibiAnnual: "annualIbi", renovationCost: "renovation", mortgagePayment: "monthlyMortgagePayment", interestRate: "annualInterest", mortgageYears: "termYears", estimatedSalePrice: "expectedSalePrice", monthlyRent: "expectedMonthlyRent", roomRent: "averageRoomRent", furnitureCost: "furniture" };
  Object.entries(financialData).forEach(([key, item]) => {
    const targetKey = aliases[key] || key;
    operation.financialData[targetKey] = normalizeDetectedValue(key, item.value);
    setByPath(operation, `assumptions.financialData.${targetKey}`, "estimated");
  });
}

function applyDetectedQuickChecklist(operation, quickChecklist = {}) {
  Object.entries(quickChecklist).forEach(([key, item]) => {
    operation.quickChecklist[key] = normalizeDetectedValue(key, item.value);
    if (item.economic) setByPath(operation, `assumptions.quickChecklist.${key}`, "estimated");
  });
}

function applyDetectedLongChecklist(operation, longChecklist = {}) {
  Object.entries(longChecklist).forEach(([key, item]) => {
    operation.longChecklist[key] = normalizeDetectedValue(key, item.value);
  });
}

function applyDetectedNotes(operation, notes = {}) {
  if (notes.listingUrl?.value) operation.listingUrl = notes.listingUrl.value;
  if (notes.operationName?.value && !operation.name) operation.name = notes.operationName.value;
  smartAppendTextBlock(operation.quickChecklist, "observations", notes.observations, "Observaciones importadas");
  smartAppendTextBlock(operation.quickChecklist, "bestThing", notes.positives, "Lo mejor importado");
  smartAppendTextBlock(operation.quickChecklist, "worstThing", notes.negatives, "Lo peor importado");
  smartAppendTextBlock(operation.longChecklist, "nextActions", notes.nextSteps, "Próximos pasos importados");
}

function smartAppendTextBlock(target, key, items = [], title) {
  if (!items.length) return;
  const blocks = items.map((item) => `[${item.source || "Texto importado"}]\n${item.value}`).join("\n\n");
  target[key] = target[key] ? `${target[key]}\n\n${blocks}` : `${title}\n${blocks}`;
}

function normalizeDetectedValue(field, value) {
  const numericFields = new Set(["purchasePrice", "squareMeters", "bedrooms", "bathrooms", "annualIbi", "ibiAnnual", "monthlyCommunity", "communityMonthly", "expectedMonthlyRent", "monthlyRent", "averageRoomRent", "roomRent", "rentableRooms", "expectedSalePrice", "estimatedSalePrice", "renovation", "renovationCost", "monthlyMortgagePayment", "mortgagePayment", "downPayment", "financingPercent", "annualInterest", "interestRate", "termYears", "mortgageYears"]);
  return numericFields.has(field) ? toNumber(value) : value;
}

function smartHasData(data) {
  return ["generalData", "financialData", "quickChecklist", "longChecklist"].some((group) => Object.keys(data[group] || {}).length) ||
    ["observations", "positives", "negatives", "nextSteps"].some((key) => data.notes?.[key]?.length) ||
    Boolean(data.notes?.listingUrl || data.notes?.operationName);
}

function smartAddNote(bucket, value, rawText, confidence) {
  if (!value) return;
  if (Array.isArray(value)) return value.forEach((item) => smartAddNote(bucket, item, rawText, confidence));
  bucket.push({ value, rawText: smartEvidence(rawText, value), confidence, sourceIndex: 0, source: "" });
}

function smartDict(text, dictionary) {
  for (const [value, words] of Object.entries(dictionary)) {
    if (words.some((word) => text.includes(word))) return value;
  }
  return "";
}

function smartNorm(text) {
  return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function smartEvidence(rawText, value) {
  const text = String(rawText || "").replace(/\s+/g, " ").trim();
  const needle = smartNorm(value);
  const index = needle ? smartNorm(text).indexOf(needle) : -1;
  return index === -1 ? text.slice(0, 180) : text.slice(Math.max(index - 70, 0), index + String(value).length + 70);
}

function smartFirstNumber(text, patterns) {
  for (const pattern of patterns) {
    const match = String(text || "").match(pattern);
    if (match) return smartNumber(match[1]);
  }
  return "";
}

function smartFirstPrice(text) {
  return smartFirstNumber(text, [/precio[:\s]*(\d[\d.,]*|[\d.,]+\s*mil|\d+\s*k)/i, /se vende por\s*(\d[\d.,]*|[\d.,]+\s*mil|\d+\s*k)/i, /(\d[\d.,]*|[\d.,]+\s*mil|\d+\s*k)\s*(€|euros)/i]);
}

function smartNumber(value) {
  const text = String(value || "").toLowerCase().trim();
  const words = { uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };
  if (words[text]) return words[text];
  if (text.includes("mil")) return Number(text.replace(/[^\d,.]/g, "").replace(",", ".")) * 1000;
  if (text.endsWith("k")) return Number(text.replace(/[^\d,.]/g, "").replace(",", ".")) * 1000;
  return normalizeImportedValue(text);
}

function smartDetectFloor(text) {
  const source = smartNorm(text);
  if (/\bbajo\b/.test(source)) return "Bajo";
  if (/entresuelo/.test(source)) return "Entresuelo";
  if (/primera planta|primero/.test(source)) return "1";
  if (/segunda planta|segundo/.test(source)) return "2";
  const match = source.match(/(\d+)[ºª]?\s*planta|planta\s*(\d+)/i);
  return match ? (match[1] || match[2]) : "";
}

function smartPositiveNotes(text) {
  return ["buena luz", "exterior", "buena distribucion", "ideal para alquiler por habitaciones", "ideal para alquiler tradicional", "ideal para flipping", "buena ventilacion"].filter((item) => text.includes(item));
}

function smartNegativeNotes(text) {
  return ["poca luz", "interior", "mala distribucion", "vecinos problematicos", "comunidad conflictiva", "mal ambiente"].filter((item) => text.includes(item));
}

function smartNextStepNotes(text) {
  const notes = [];
  if (text.includes("pedir nota simple") || text.includes("falta nota simple")) notes.push("Pedir nota simple.");
  if (text.includes("revisar comunidad")) notes.push("Revisar comunidad.");
  return notes;
}

function smartConditionToApp(value) {
  return { entrar_a_vivir: "good", ligera: "good", media: "to_renovate", integral: "to_renovate", compleja: "complex" }[value] || value;
}

function smartOccupancyToApp(value) {
  return { libre: "free", arrendada: "rented", ocupada: "occupied", desconocida: "unknown" }[value] || value;
}

function smartZoneToApp(value) {
  return { buena: "good", media: "medium", mala: "bad", conflictiva: "conflict", desconocida: "medium" }[value] || value;
}

const SMART_TEXT_DICTIONARY = {
  occupancy: { ocupada: ["okupado", "okupada", "okupa", "okupas", "ocupado", "ocupada", "ocupacion ilegal", "problema de ocupacion"], arrendada: ["arrendado", "arrendada", "alquilado", "alquilada", "con inquilino", "hay inquilino", "contrato de alquiler", "renta actual"], libre: ["libre", "vacio", "vacia", "sin inquilino", "se entrega libre", "disponible", "entrega inmediata", "no vive nadie"] },
  elevator: { no: ["sin ascensor", "no tiene ascensor", "no dispone de ascensor", "finca sin ascensor"], yes: ["con ascensor", "tiene ascensor", "dispone de ascensor", "ascensor si", "finca con ascensor"] },
  garage: { no: ["sin garaje", "sin parking"], yes: ["con garaje", "tiene garaje", "con parking", "plaza de garaje"] },
  storageRoom: { no: ["sin trastero"], yes: ["con trastero", "tiene trastero"] },
  condition: { compleja: ["problema estructural", "estructural", "vigas", "forjado", "humedad estructural", "redistribucion completa", "tirar tabiques", "mover cocina", "mover bano"], integral: ["reforma integral", "a reformar", "para reformar", "todo para reformar", "piso de origen", "de origen"], media: ["reforma media", "cambiar cocina", "cambiar bano", "actualizar cocina y bano", "renovar cocina", "renovar bano", "cambiar ventanas", "cambiar suelo"], ligera: ["pintar", "pintura", "lavado de cara", "actualizar", "reforma ligera", "pequenos arreglos"], entrar_a_vivir: ["para entrar a vivir", "listo para vivir", "reformado", "reformada", "recien reformado", "buen estado", "muy buen estado", "no necesita reforma"] },
  kitchen: { reformada: ["cocina reformada", "cocina nueva", "cocina actualizada", "cocina en buen estado"], regular: ["cocina antigua pero usable", "cocina regular", "cocina aceptable"], para_reformar: ["cocina para reformar", "cocina vieja", "cocina antigua", "hay que cambiar la cocina", "cambiar cocina", "cocina fatal", "cocina mal"] },
  bathroom: { reformado: ["bano reformado", "bano nuevo", "bano actualizado", "bano en buen estado"], regular: ["bano antiguo pero usable", "bano regular", "bano aceptable"], para_reformar: ["bano para reformar", "bano viejo", "bano antiguo", "hay que cambiar el bano", "cambiar bano", "bano fatal", "bano mal"] },
  electricity: { reformada: ["electricidad reformada", "instalacion electrica reformada", "cuadro nuevo", "electricidad nueva"], correcta: ["electricidad bien", "electricidad correcta"], antigua: ["electricidad antigua", "instalacion electrica antigua", "cables antiguos", "cuadro antiguo"], mala: ["electricidad mal", "electricidad mala", "cambiar electricidad"] },
  plumbing: { reformada: ["fontaneria reformada", "tuberias nuevas", "fontaneria nueva"], correcta: ["fontaneria bien"], antigua: ["fontaneria antigua", "tuberias antiguas"], mala: ["fontaneria mal", "cambiar fontaneria"] },
  humidity: { no: ["sin humedades", "no hay humedades", "no se ven humedades", "no se aprecian humedades"], yes: ["humedades", "humedad", "manchas de humedad", "filtraciones", "moho", "pared humeda", "techo humedo", "olor a humedad"] },
  cracks: { no: ["sin grietas", "no hay grietas", "no se ven grietas", "no se aprecian grietas"], yes: ["grietas", "grieta", "fisuras", "fisura", "rajas", "rajado"] },
  portal: { bueno: ["portal en buen estado", "portal bien", "portal cuidado", "portal reformado", "entrada cuidada"], regular: ["portal regular", "portal normal", "portal antiguo pero cuidado"], malo: ["portal mal", "portal descuidado", "portal viejo", "portal deteriorado", "entrada fea"] },
  commonAreas: { buenas: ["zonas comunes buenas", "zonas comunes bien", "zonas comunes cuidadas"], regulares: ["zonas comunes regulares"], malas: ["zonas comunes malas", "zonas comunes deterioradas"] },
  neighbours: { problematicos: ["vecinos problematicos", "mal ambiente", "ambiente raro", "conflictos vecinales", "comunidad conflictiva"], tranquilos: ["vecinos tranquilos"], normales: ["vecinos normales"] },
  noise: { no: ["sin ruidos", "no hay ruido", "zona tranquila", "calle tranquila", "silencioso"], yes: ["mucho ruido", "calle ruidosa", "se oye mucho", "bar debajo", "carretera", "trafico", "ruidos", "ruido"] },
  smells: { no: ["sin olores", "no huele mal", "no hay olores"], yes: ["huele mal", "olor raro", "olor a humedad", "olor a comida", "olor a tuberia", "olores", "olor"] },
  landRegistry: { problematica: ["nota simple con problemas", "nota simple rara", "discrepancias en nota simple"], pendiente: ["nota simple pendiente", "pedir nota simple", "falta nota simple"], disponible: ["nota simple disponible", "tengo nota simple", "vista nota simple", "revisada nota simple"] },
  charges: { no: ["sin cargas", "libre de cargas", "no tiene cargas"], yes: ["con cargas", "tiene cargas", "embargo", "embargos", "hipoteca pendiente", "afeccion", "deuda"] },
  specialAssessments: { no: ["sin derramas", "no hay derramas", "no tiene derramas"], yes: ["derrama pendiente", "derrama aprobada", "hay derrama", "derramas", "derrama"] },
  zone: { conflictiva: ["zona conflictiva", "barrio conflictivo", "insegura", "problemas de seguridad", "mala fama", "muchos okupas"], mala: ["mala zona", "zona mala", "poca demanda", "dificil de alquilar", "zona floja"], buena: ["buena zona", "zona buena", "zona tranquila", "zona demandada", "mucha demanda", "buena demanda", "cerca de universidad", "cerca de hospital", "cerca de tranvia", "cerca de transporte", "cerca de servicios"], media: ["zona normal", "zona media", "zona aceptable", "barrio normal"] },
  demand: { alta: ["mucha demanda", "facil de alquilar", "se alquila rapido", "zona demandada"], baja: ["poca demanda", "dificil de alquilar", "cuesta alquilar"], media: ["demanda media"] }
};

// Ajustes finales del motor de importacion inteligente: frases reales de visita y
// detector de precio mas prudente para no confundir gastos pequenos con compra.
(function extendSmartTextDictionary() {
  SMART_TEXT_DICTIONARY.kitchen.para_reformar.push("cocina esta para reformar", "cocina está para reformar", "la cocina esta para reformar", "la cocina está para reformar");
  SMART_TEXT_DICTIONARY.kitchen.reformada.push("cocina esta reformada", "cocina está reformada", "la cocina esta reformada", "la cocina está reformada");
  SMART_TEXT_DICTIONARY.bathroom.reformado.push("bano esta reformado", "baño está reformado", "el bano esta reformado", "el baño está reformado");
  SMART_TEXT_DICTIONARY.bathroom.para_reformar.push("bano esta para reformar", "baño está para reformar", "el bano esta para reformar", "el baño está para reformar");
  SMART_TEXT_DICTIONARY.electricity.antigua.push("electricidad es antigua", "la electricidad es antigua", "instalacion electrica es antigua");
  SMART_TEXT_DICTIONARY.electricity.reformada.push("electricidad esta reformada", "la electricidad esta reformada", "electricidad está reformada", "la electricidad está reformada");
  SMART_TEXT_DICTIONARY.plumbing.antigua.push("fontaneria parece antigua", "la fontaneria parece antigua", "fontanería parece antigua", "la fontanería parece antigua", "fontaneria es antigua", "la fontaneria es antigua");
  SMART_TEXT_DICTIONARY.plumbing.reformada.push("fontaneria esta reformada", "fontanería está reformada", "la fontaneria esta reformada", "la fontanería está reformada");
  SMART_TEXT_DICTIONARY.portal.regular.push("portal esta regular", "portal está regular", "el portal esta regular", "el portal está regular");
  SMART_TEXT_DICTIONARY.portal.malo.push("portal esta mal", "portal está mal", "el portal esta mal", "el portal está mal");
  SMART_TEXT_DICTIONARY.portal.bueno.push("portal esta bien", "portal está bien", "el portal esta bien", "el portal está bien");
})();

function smartDict(text, dictionary) {
  const source = smartNorm(text);
  for (const [value, words] of Object.entries(dictionary)) {
    if (words.some((word) => source.includes(smartNorm(word)))) return value;
  }
  return "";
}

function smartFirstPrice(text) {
  const source = String(text || "");
  const explicit = smartFirstNumber(source, [
    /(?:precio|pvp|precio de compra|precio venta|precio de venta|se vende por|vende por|se pide|piden|venta)\D{0,30}((?:\d+\s*k)|(?:\d[\d.,]*\s*mil)|(?:\d[\d.,]*))/i,
    /((?:\d+\s*k)|(?:\d[\d.,]*\s*mil)|(?:\d[\d.,]*))\s*(?:\u20ac|euros)\s*(?:de precio|precio|de venta)/i
  ]);
  if (explicit) return explicit;

  const moneyMatches = Array.from(source.matchAll(/((?:\d+\s*k)|(?:\d[\d.,]*\s*mil)|(?:\d[\d.,]*))\s*(?:\u20ac|euros)/gi))
    .map((match) => smartNumber(match[1]))
    .filter((value) => Number.isFinite(value) && value >= 10000);
  return moneyMatches[0] || "";
}

// Correccion efectiva de importacion de texto: campos reales, deduplicacion y normalizacion.
const DETECTED_TO_OPERATION_FIELD_MAP = {
  generalData: {
    purchasePrice: "purchasePrice",
    squareMeters: "squareMeters",
    bedrooms: "bedrooms",
    bathrooms: "bathrooms",
    floor: "floor",
    elevator: "elevator",
    condition: "condition",
    propertyCondition: "condition",
    occupancy: "occupancy",
    occupancyStatus: "occupancy",
    areaQuality: "areaQuality",
    zoneQuality: "areaQuality",
    strategy: "strategy"
  },
  financialData: {
    purchasePrice: "purchasePrice",
    monthlyRent: "expectedMonthlyRent",
    expectedMonthlyRent: "expectedMonthlyRent",
    communityMonthly: "monthlyCommunity",
    monthlyCommunity: "monthlyCommunity",
    ibiAnnual: "annualIbi",
    annualIbi: "annualIbi",
    renovationCost: "renovation",
    renovation: "renovation",
    renovationType: "renovationType",
    roomRent: "averageRoomRent",
    averageRoomRent: "averageRoomRent",
    estimatedSalePrice: "expectedSalePrice",
    expectedSalePrice: "expectedSalePrice",
    mortgagePayment: "monthlyMortgagePayment",
    monthlyMortgagePayment: "monthlyMortgagePayment",
    mortgageYears: "termYears",
    termYears: "termYears",
    interestRate: "annualInterest",
    annualInterest: "annualInterest",
    downPayment: "downPayment",
    financingPercent: "financingPercent"
  },
  quickChecklist: {
    purchasePrice: "salePrice",
    salePrice: "salePrice",
    squareMeters: "squareMeters",
    bedrooms: "bedrooms",
    bathrooms: "bathrooms",
    floor: "floor",
    elevator: "elevator",
    propertyCondition: "homeCondition",
    condition: "homeCondition",
    renovationType: "renovationNeed",
    renovationNeeded: "renovationNeed",
    renovationNeed: "renovationNeed",
    renovationCost: "renovationCost",
    humidity: "humidity",
    cracks: "cracks",
    electricityStatus: "electricity",
    electricity: "electricity",
    plumbingStatus: "plumbing",
    plumbing: "plumbing",
    kitchenStatus: "kitchen",
    kitchen: "kitchen",
    bathroomStatus: "bathroom",
    bathroom: "bathroom",
    portalStatus: "portalCondition",
    portalCondition: "portalCondition",
    commonAreasStatus: "commonAreas",
    commonAreas: "commonAreas",
    neighbours: "neighbours",
    noise: "noises",
    noises: "noises",
    smells: "smells",
    charges: "charges",
    specialAssessments: "specialAssessments",
    landRegistry: "simpleNote",
    simpleNote: "simpleNote",
    occupancy: "occupation",
    occupancyStatus: "occupation",
    occupation: "occupation",
    zoneQuality: "zoneQuality",
    areaQuality: "zoneQuality",
    community: "community",
    communityMonthly: "community",
    ibi: "ibi",
    ibiAnnual: "ibi",
    zoneDemand: "demand",
    areaDemand: "areaDemand",
    demand: "demand",
    vpo: "vpo",
    ite: "ite"
  },
  longChecklist: {
    purchasePrice: "purchasePrice",
    squareMeters: "squareMeters",
    bedrooms: "bedrooms",
    bathrooms: "bathrooms",
    floor: "floor",
    elevator: "elevator",
    propertyCondition: "propertyCondition",
    condition: "propertyCondition",
    renovationType: "renovationNeeded",
    renovationNeeded: "renovationNeeded",
    renovationCost: "renovationCost",
    humidity: "humidity",
    cracks: "cracks",
    electricityStatus: "electricity",
    electricity: "electricity",
    plumbingStatus: "plumbing",
    plumbing: "plumbing",
    kitchenStatus: "kitchen",
    kitchen: "kitchen",
    bathroomStatus: "bathroom",
    bathroom: "bathroom",
    portalStatus: "portalStatus",
    portalCondition: "portalStatus",
    commonAreasStatus: "commonAreasStatus",
    commonAreas: "commonAreasStatus",
    neighbours: "neighbours",
    noise: "noise",
    noises: "noise",
    smells: "smells",
    charges: "charges",
    specialAssessments: "specialAssessments",
    landRegistry: "landRegistry",
    simpleNote: "landRegistry",
    occupancy: "occupancy",
    occupancyStatus: "occupancy",
    occupation: "occupancy",
    zoneQuality: "zoneQuality",
    areaQuality: "zoneQuality",
    community: "community",
    communityMonthly: "community",
    ibi: "ibi",
    ibiAnnual: "ibi",
    zoneDemand: "zoneDemand",
    areaDemand: "zoneDemand",
    demand: "zoneDemand",
    vpo: "vpo",
    ite: "ite"
  }
};

(function enhanceChecklistFieldsForSmartTextImport() {
  smartEnsureChecklistField(quickChecklistSections, "Datos generales", { name: "squareMeters", label: "Metros cuadrados", type: "number" });
  smartEnsureChecklistField(quickChecklistSections, "Datos generales", { name: "bedrooms", label: "Habitaciones", type: "number" });
  smartEnsureChecklistField(quickChecklistSections, "Datos generales", { name: "bathrooms", label: "Baños", type: "number" });
  smartEnsureChecklistField(quickChecklistSections, "Datos generales", { name: "floor", label: "Planta", type: "text" });
  smartEnsureChecklistField(quickChecklistSections, "Edificio", { name: "neighbours", label: "Vecinos", type: "select", options: ["Tranquilos", "Normales", "Problemáticos", "Desconocidos"] });
  smartEnsureChecklistField(quickChecklistSections, "Mercado", { name: "zoneQuality", label: "Calidad de zona", type: "select", options: ["Buena", "Media", "Mala", "Conflictiva", "Desconocida"] });
  smartEnsureChecklistOption(quickChecklistSections, "electricity", "Antigua");
  smartEnsureChecklistOption(quickChecklistSections, "plumbing", "Antigua");

  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "purchasePrice", label: "Precio de compra detectado", type: "number" });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "squareMeters", label: "Metros cuadrados", type: "number" });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "bedrooms", label: "Habitaciones", type: "number" });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "bathrooms", label: "Baños", type: "number" });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "floor", label: "Planta", type: "text" });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "elevator", label: "Ascensor", type: "select", options: ["Sí", "No", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "occupancy", label: "Situación", type: "select", options: ["Libre", "Arrendada", "Ocupada", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "zoneQuality", label: "Calidad de zona", type: "select", options: ["Buena", "Media", "Mala", "Conflictiva", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Edificio", { name: "portalStatus", label: "Estado del portal", type: "select", options: ["Bueno", "Medio", "Malo", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Edificio", { name: "commonAreasStatus", label: "Estado de zonas comunes", type: "select", options: ["Bueno", "Medio", "Malo", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Acceso", { name: "neighbours", label: "Vecinos", type: "select", options: ["Tranquilos", "Normales", "Problemáticos", "Desconocidos"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "humidity", label: "Humedades", type: "select", options: ["No", "Leves", "Importantes", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "cracks", label: "Grietas", type: "select", options: ["No", "Leves", "Importantes", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "electricity", label: "Electricidad", type: "select", options: ["Bien", "Actualizar", "Rehacer", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "plumbing", label: "Fontanería", type: "select", options: ["Bien", "Actualizar", "Rehacer", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "kitchen", label: "Cocina", type: "select", options: ["Buena", "Actualizar", "Reformar", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "bathroom", label: "Baño", type: "select", options: ["Bueno", "Actualizar", "Reformar", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Estado de conservación", { name: "renovationNeeded", label: "Necesidad de reforma", type: "select", options: ["No", "Ligera", "Media", "Integral", "Compleja", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Legal", { name: "landRegistry", label: "Nota simple", type: "select", options: ["No", "Sí", "Pendiente", "Problemática"] });
  smartEnsureChecklistField(longChecklistSections, "Legal", { name: "charges", label: "Cargas", type: "select", options: ["No", "Sí", "Pendiente", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Legal", { name: "specialAssessments", label: "Derramas", type: "select", options: ["No", "Leves", "Importantes", "Pendiente"] });
  smartEnsureChecklistField(longChecklistSections, "Entorno", { name: "zoneDemand", label: "Demanda de la zona", type: "select", options: ["Alta", "Media", "Baja", "Desconocida"] });
  smartEnsureChecklistField(longChecklistSections, "Números", { name: "community", label: "Comunidad mensual", type: "number" });
  smartEnsureChecklistField(longChecklistSections, "Números", { name: "ibi", label: "IBI anual", type: "number" });
  smartEnsureChecklistField(longChecklistSections, "Números", { name: "renovationCost", label: "Coste de reforma detectado", type: "number" });
  smartEnsureChecklistOption(longChecklistSections, "electricity", "Antigua");
  smartEnsureChecklistOption(longChecklistSections, "plumbing", "Antigua");
  SMART_TEXT_DICTIONARY.commonAreas.regulares.push("zonas comunes normales", "zonas comunes normal", "zonas comunes en estado normal");
})();

function smartEnsureChecklistField(sections, titlePart, field) {
  const section = sections.find((item) => smartNorm(item.title).includes(smartNorm(titlePart)));
  if (!section || section.fields.some((item) => item.name === field.name)) return;
  section.fields.push(field);
}

function smartEnsureChecklistOption(sections, fieldName, option) {
  sections.forEach((section) => {
    const field = section.fields.find((item) => item.name === fieldName);
    if (field?.options && !field.options.includes(option)) field.options.push(option);
  });
}

function parseSmartTexts(textBlocks) {
  const blocks = textBlocks.map((block, index) => {
    const parsed = block.type === "visit" ? parseVisitTranscript(block.text) : parseGenericRealEstateText(block.text);
    smartTagSources(parsed, index, `Texto ${index + 1}`, block.text || "", block.type);
    return parsed;
  }).filter((block) => smartHasData(block));
  return deduplicateDetectedData(mergeDetectedData(blocks));
}

function deduplicateDetectedData(detectedData) {
  if (!detectedData) return detectedData;
  ["generalData", "financialData", "quickChecklist", "longChecklist"].forEach((group) => {
    detectedData[group] = deduplicateDetectedGroup(group, detectedData[group] || {});
  });
  detectedData.conflicts = (detectedData.conflicts || []).map((conflict) => ({
    ...conflict,
    targetBlocks: uniqueTargetBlocks((conflict.targetBlocks || []).map(([group, field]) => [group, mapDetectedField(group, field)]))
  }));
  return detectedData;
}

function deduplicateDetectedGroup(group, values) {
  const result = {};
  Object.entries(values).forEach(([fieldKey, item]) => {
    const mappedKey = mapDetectedField(group, fieldKey);
    const normalizedValue = normalizeValueForField(mappedKey, item.value, group);
    if (normalizedValue === "" || normalizedValue === null || normalizedValue === undefined) return;
    const current = result[mappedKey];
    const next = {
      ...item,
      key: mappedKey,
      value: normalizedValue,
      targetBlocks: uniqueTargetBlocks((item.targetBlocks || [[group, mappedKey]]).map(([targetGroup, targetField]) => [targetGroup, mapDetectedField(targetGroup, targetField)]))
    };
    if (!current || shouldReplaceDetectedItem(current, next)) {
      if (current && String(current.value) === String(next.value) && current.rawText !== next.rawText) {
        next.rawText = `${current.rawText} / ${next.rawText}`;
      }
      result[mappedKey] = next;
    }
  });
  return result;
}

function shouldReplaceDetectedItem(current, next) {
  const rank = { alta: 3, media: 2, baja: 1 };
  const currentRank = rank[current.confidence] || 0;
  const nextRank = rank[next.confidence] || 0;
  if (nextRank !== currentRank) return nextRank > currentRank;
  return (next.sourceIndex || 0) >= (current.sourceIndex || 0);
}

function uniqueTargetBlocks(targetBlocks) {
  const seen = new Set();
  return targetBlocks.filter(([group, field]) => {
    const key = `${group}.${field}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mapDetectedField(group, fieldKey) {
  return DETECTED_TO_OPERATION_FIELD_MAP[group]?.[fieldKey] || fieldKey;
}

function applyDetectedDataToOperation(detectedData) {
  const cleanData = deduplicateDetectedData(detectedData);
  if (!cleanData || !smartHasData(cleanData)) {
    alert("No hay datos detectados para aplicar.");
    return;
  }
  applyDetectedGeneralData(state.operation, cleanData.generalData);
  applyDetectedFinancialData(state.operation, cleanData.financialData);
  applyDetectedQuickChecklist(state.operation, cleanData.quickChecklist);
  applyDetectedLongChecklist(state.operation, cleanData.longChecklist);
  applyDetectedNotes(state.operation, cleanData.notes);
  state.detectedData = cleanData;
  state.operation.updatedAt = new Date().toISOString();
  applyDefaultDerivedValues(true);
  recalculateOperation();
  saveOperation();
  renderAll();
  alert("Datos aplicados correctamente. Revisa los campos estimados, pendientes o con conflictos.");
}

function applyDetectedGeneralData(operation, generalData = {}) {
  Object.entries(generalData).forEach(([fieldKey, item]) => {
    const targetKey = mapDetectedField("generalData", fieldKey);
    const value = normalizeValueForField(targetKey, item.value, "generalData");
    if (value === "" || value === null || value === undefined) return;
    operation.generalData[targetKey] = value;
    if (targetKey === "purchasePrice") {
      operation.financialData.purchasePrice = value;
      setByPath(operation, "assumptions.generalData.purchasePrice", "estimated");
      setByPath(operation, "assumptions.financialData.purchasePrice", "estimated");
    }
  });
}

function applyDetectedFinancialData(operation, financialData = {}) {
  Object.entries(financialData).forEach(([fieldKey, item]) => {
    const targetKey = mapDetectedField("financialData", fieldKey);
    const value = normalizeValueForField(targetKey, item.value, "financialData");
    if (value === "" || value === null || value === undefined) return;
    operation.financialData[targetKey] = value;
    setByPath(operation, `assumptions.financialData.${targetKey}`, "estimated");
    if (targetKey === "purchasePrice") {
      operation.generalData.purchasePrice = value;
      setByPath(operation, "assumptions.generalData.purchasePrice", "estimated");
    }
  });
}

function applyDetectedQuickChecklist(operation, quickChecklist = {}) {
  Object.entries(quickChecklist).forEach(([fieldKey, item]) => {
    const targetKey = mapDetectedField("quickChecklist", fieldKey);
    const value = normalizeValueForField(targetKey, item.value, "quickChecklist");
    if (value === "" || value === null || value === undefined) return;
    operation.quickChecklist[targetKey] = value;
    if (item.economic) setByPath(operation, `assumptions.quickChecklist.${targetKey}`, "estimated");
  });
}

function applyDetectedLongChecklist(operation, longChecklist = {}) {
  Object.entries(longChecklist).forEach(([fieldKey, item]) => {
    const targetKey = mapDetectedField("longChecklist", fieldKey);
    const value = normalizeValueForField(targetKey, item.value, "longChecklist");
    if (value === "" || value === null || value === undefined) return;
    operation.longChecklist[targetKey] = value;
  });
}

function normalizeValueForField(fieldKey, value, targetBlock) {
  const raw = String(value ?? "").trim();
  const normalized = smartNorm(raw).replace(/_/g, " ");
  const numberValue = normalizeDetectedValue(fieldKey, value);
  const numericFields = new Set(["purchasePrice", "salePrice", "squareMeters", "bedrooms", "bathrooms", "community", "ibi", "monthlyCommunity", "annualIbi", "expectedMonthlyRent", "renovation", "renovationCost", "financingPercent", "annualInterest", "termYears", "monthlyMortgagePayment", "downPayment"]);
  if (numericFields.has(fieldKey)) return numberValue;

  if (targetBlock === "generalData") {
    if (fieldKey === "elevator") return yesNoUnknownAppValue(normalized);
    if (fieldKey === "condition") return { "entrar a vivir": "good", ligera: "good", media: "average", integral: "to_renovate", compleja: "complex", reformado: "good", "para reformar": "to_renovate" }[normalized] || raw;
    if (fieldKey === "occupancy") return { libre: "free", arrendada: "rented", alquilada: "rented", ocupada: "occupied", desconocida: "unknown" }[normalized] || raw;
    if (fieldKey === "areaQuality") return { buena: "good", media: "medium", mala: "bad", conflictiva: "conflict" }[normalized] || raw;
  }

  if (["elevator", "vpo"].includes(fieldKey)) return yesNoUnknownLabel(normalized);
  if (["humidity", "cracks"].includes(fieldKey)) return yesNoToSeverity(normalized);
  if (["electricity", "plumbing"].includes(fieldKey)) return installationLabel(normalized);
  if (fieldKey === "kitchen") return kitchenLabel(normalized);
  if (fieldKey === "bathroom") return bathroomLabel(normalized);
  if (["portalCondition", "portalStatus", "commonAreas", "commonAreasStatus"].includes(fieldKey)) return conditionLabel(normalized);
  if (fieldKey === "neighbours") return neighboursLabel(normalized);
  if (["charges", "simpleNote", "landRegistry"].includes(fieldKey)) return legalLabel(normalized);
  if (fieldKey === "specialAssessments") return assessmentLabel(normalized);
  if (["occupation", "occupancy"].includes(fieldKey)) return occupancyLabel(normalized);
  if (["zoneQuality", "areaQuality"].includes(fieldKey)) return zoneQualityLabel(normalized);
  if (["areaDemand", "demand", "zoneDemand"].includes(fieldKey)) return demandLabel(normalized);
  if (["renovationNeed", "renovationNeeded", "renovationType"].includes(fieldKey)) return renovationLabel(normalized);
  if (["noises", "noise", "smells"].includes(fieldKey)) return yesNoToSeverity(normalized);
  if (fieldKey === "ite") return normalized.includes("favorable") ? "Favorable" : normalized.includes("desfavorable") ? "Desfavorable" : normalized.includes("pendiente") ? "Pendiente" : raw;
  return value;
}

function yesNoUnknownAppValue(value) {
  if (["si", "sí", "yes", "true", "con ascensor"].includes(value)) return "yes";
  if (["no", "sin ascensor", "false"].includes(value)) return "no";
  return "unknown";
}

function yesNoUnknownLabel(value) {
  if (["si", "sí", "yes", "true"].includes(value)) return "Sí";
  if (["no", "false"].includes(value)) return "No";
  return "Desconocido";
}

function yesNoToSeverity(value) {
  if (["no", "false"].includes(value)) return "No";
  if (["leve", "leves"].includes(value)) return "Leves";
  if (["si", "sí", "yes", "true", "importante", "importantes"].includes(value)) return "Importantes";
  return value || "Desconocido";
}

function installationLabel(value) {
  if (["reformada", "correcta", "bien", "nueva"].includes(value)) return "Bien";
  if (["antigua"].includes(value)) return "Antigua";
  if (["actualizar", "regular"].includes(value)) return "Actualizar";
  if (["mala", "rehacer", "cambiar"].includes(value)) return "Rehacer";
  return value || "Desconocida";
}

function kitchenLabel(value) {
  if (["reformada", "buen estado", "buena", "nueva"].includes(value)) return "Buena";
  if (["regular", "antigua", "actualizar"].includes(value)) return "Actualizar";
  if (["para reformar", "para_reformar", "reformar", "mala"].includes(value)) return "Reformar";
  return value || "Desconocida";
}

function bathroomLabel(value) {
  if (["reformado", "buen estado", "bueno", "nuevo"].includes(value)) return "Bueno";
  if (["regular", "antiguo", "actualizar"].includes(value)) return "Actualizar";
  if (["para reformar", "para_reformar", "reformar", "malo"].includes(value)) return "Reformar";
  return value || "Desconocido";
}

function conditionLabel(value) {
  if (["bueno", "buena", "buenas"].includes(value)) return "Bueno";
  if (["regular", "medio", "media", "normal", "normales", "regulares"].includes(value)) return "Medio";
  if (["malo", "mala", "malas", "deteriorado"].includes(value)) return "Malo";
  return value || "Desconocido";
}

function neighboursLabel(value) {
  if (["tranquilos", "tranquilo"].includes(value)) return "Tranquilos";
  if (["normales", "normal"].includes(value)) return "Normales";
  if (["problematicos", "problemáticos", "conflictivos"].includes(value)) return "Problemáticos";
  return "Desconocidos";
}

function legalLabel(value) {
  if (["no", "sin cargas"].includes(value)) return "No";
  if (["si", "sí", "yes", "disponible"].includes(value)) return "Sí";
  if (["pendiente", "desconocido"].includes(value)) return "Pendiente";
  if (["problematica", "problemática"].includes(value)) return "Problemática";
  return value || "Pendiente";
}

function assessmentLabel(value) {
  if (["no", "sin derramas"].includes(value)) return "No";
  if (["leve", "leves"].includes(value)) return "Leves";
  if (["si", "sí", "yes", "importante", "importantes"].includes(value)) return "Importantes";
  if (["pendiente"].includes(value)) return "Pendiente";
  return value || "Pendiente";
}

function occupancyLabel(value) {
  if (["libre", "free"].includes(value)) return "Libre";
  if (["arrendada", "alquilada", "rented"].includes(value)) return "Arrendada";
  if (["ocupada", "occupied"].includes(value)) return "Ocupada";
  return "Desconocida";
}

function zoneQualityLabel(value) {
  if (["buena", "good"].includes(value)) return "Buena";
  if (["media", "medium", "normal"].includes(value)) return "Media";
  if (["mala", "bad"].includes(value)) return "Mala";
  if (["conflictiva", "conflict"].includes(value)) return "Conflictiva";
  return "Desconocida";
}

function demandLabel(value) {
  if (["alta", "buena"].includes(value)) return "Alta";
  if (["media", "normal"].includes(value)) return "Media";
  if (["baja", "mala"].includes(value)) return "Baja";
  return "Desconocida";
}

function renovationLabel(value) {
  if (["no", "entrar a vivir"].includes(value)) return "No";
  if (["ligera", "light"].includes(value)) return "Ligera";
  if (["media", "medium", "para reformar"].includes(value)) return "Media";
  if (["integral", "full"].includes(value)) return "Integral";
  if (["compleja", "complex"].includes(value)) return "Compleja";
  return value || "Desconocida";
}

function filterDetectedDataByConfidence(detectedData, minimumConfidence = "alta") {
  const rank = { baja: 1, media: 2, alta: 3 };
  const minimum = rank[minimumConfidence] || 3;
  const filtered = smartEmptyData();
  ["generalData", "financialData", "quickChecklist", "longChecklist"].forEach((group) => {
    Object.entries(detectedData?.[group] || {}).forEach(([key, item]) => {
      if ((rank[item.confidence] || 0) >= minimum) filtered[group][key] = item;
    });
  });
  ["observations", "positives", "negatives", "nextSteps"].forEach((bucket) => {
    filtered.notes[bucket] = (detectedData?.notes?.[bucket] || []).filter((item) => (rank[item.confidence] || 0) >= minimum);
  });
  filtered.conflicts = detectedData?.conflicts || [];
  filtered.warnings = detectedData?.warnings || [];
  filtered.metadata = detectedData?.metadata || { sources: [] };
  return deduplicateDetectedData(filtered);
}

// Mejora incremental para transcripciones habladas y conflictos resueltos.
const baseSmartParseGenericRealEstateText = parseGenericRealEstateText;

(function enhanceSmartTextImportForSpokenTranscripts() {
  DETECTED_TO_OPERATION_FIELD_MAP.quickChecklist.investmentPotential = "investorPotential";
  DETECTED_TO_OPERATION_FIELD_MAP.quickChecklist.investorPotential = "investorPotential";
  DETECTED_TO_OPERATION_FIELD_MAP.quickChecklist.orientation = "orientation";
  DETECTED_TO_OPERATION_FIELD_MAP.quickChecklist.buildingAtmosphere = "buildingAtmosphere";
  DETECTED_TO_OPERATION_FIELD_MAP.longChecklist.investmentPotential = "investmentPotential";
  DETECTED_TO_OPERATION_FIELD_MAP.longChecklist.investorPotential = "investmentPotential";
  DETECTED_TO_OPERATION_FIELD_MAP.longChecklist.orientation = "orientation";
  DETECTED_TO_OPERATION_FIELD_MAP.longChecklist.buildingAtmosphere = "buildingAtmosphere";

  smartEnsureChecklistField(longChecklistSections, "Datos generales", { name: "orientation", label: "Orientación", type: "text" });
  smartEnsureChecklistField(longChecklistSections, "Potencial", { name: "investmentPotential", label: "Potencial inversor", type: "select", options: ["Alto", "Medio", "Bajo", "Desconocido"] });
  smartEnsureChecklistField(longChecklistSections, "Edificio", { name: "buildingAtmosphere", label: "Ambiente del edificio", type: "select", options: ["Bueno", "Normal", "Dudoso", "Conflictivo", "Desconocido"] });
  smartEnsureChecklistOption(quickChecklistSections, "plumbing", "Revisar");
  smartEnsureChecklistOption(longChecklistSections, "plumbing", "Revisar");

  SMART_TEXT_DICTIONARY.portal.bueno.push("portal correcto");
  SMART_TEXT_DICTIONARY.commonAreas.buenas.push("zonas comunes estan bien", "zonas comunes están bien", "zonas comunes bien", "zonas comunes cuidadas", "zonas comunes en buen estado");
  SMART_TEXT_DICTIONARY.commonAreas.regulares.push("zonas comunes regular", "zonas comunes antiguas");
  SMART_TEXT_DICTIONARY.commonAreas.malas.push("zonas comunes mal", "zonas comunes descuidadas", "zonas comunes deterioradas");
  SMART_TEXT_DICTIONARY.neighbours.normales.push("vecinos bien", "vecinos correctos");
  SMART_TEXT_DICTIONARY.condition.integral.push("vivienda esta para reformar", "vivienda está para reformar", "piso esta para reformar", "piso está para reformar", "esta para reformar", "está para reformar", "hay que reformar", "necesita reforma", "hay que reformar esta vivienda", "reformar la vivienda");
  SMART_TEXT_DICTIONARY.kitchen.regular.push("cocina esta bien", "cocina está bien", "la cocina bien", "cocina correcta", "cocina usable", "cocina aceptable");
  SMART_TEXT_DICTIONARY.bathroom.regular.push("bano esta bien", "baño está bien", "el bano bien", "el baño bien", "bano correcto", "baño correcto", "bano usable", "baño usable", "bano aceptable", "baño aceptable");
  SMART_TEXT_DICTIONARY.electricity.correcta.push("electricidad esta bien", "electricidad está bien", "instalacion electrica correcta", "instalación eléctrica correcta", "cuadro bien");
  SMART_TEXT_DICTIONARY.plumbing.antigua.push("fontaneria habria que actualizarla", "fontanería habría que actualizarla", "fontaneria estaria bien actualizarla", "fontanería estaría bien actualizarla", "actualizar fontaneria", "actualizar fontanería", "revisar fontaneria", "revisar fontanería", "fontaneria a revisar", "fontanería a revisar");
})();

function parseGenericRealEstateText(text) {
  const data = baseSmartParseGenericRealEstateText(text);
  const raw = String(text || "");
  const source = smartNorm(raw);
  if (!raw.trim()) return data;

  const operationName = detectOperationNameFromText(raw, data);
  if (operationName) data.notes.operationName = smartItem("Nombre de operación", operationName, raw, "media", [["notes", "operationName"]]);

  const orientation = detectOrientation(raw);
  smartAddCanonical(data, "orientation", "Orientación", orientation, raw, "alta", [["quickChecklist", "orientation"], ["longChecklist", "orientation"]]);

  smartAddCanonical(data, "portalStatus", "Portal", detectPortalSpoken(source), raw, "alta", [["quickChecklist", "portalCondition"], ["quickChecklist", "portalStatus"], ["longChecklist", "portalStatus"]]);
  smartAddCanonical(data, "commonAreasStatus", "Zonas comunes", detectCommonAreasSpoken(source), raw, "alta", [["quickChecklist", "commonAreas"], ["quickChecklist", "commonAreasStatus"], ["longChecklist", "commonAreasStatus"]]);
  smartAddCanonical(data, "buildingAtmosphere", "Ambiente edificio", detectBuildingAtmosphere(source), raw, "media", [["quickChecklist", "buildingAtmosphere"], ["longChecklist", "buildingAtmosphere"]]);
  smartAddCanonical(data, "neighbours", "Vecinos", detectNeighboursSpoken(source), raw, "media", [["quickChecklist", "neighbours"], ["longChecklist", "neighbours"]]);

  smartAddCanonical(data, "propertyCondition", "Estado general", detectSpokenRenovationState(source), raw, "alta", [["generalData", "condition"], ["generalData", "propertyCondition"], ["quickChecklist", "propertyCondition"], ["longChecklist", "propertyCondition"]]);
  smartAddCanonical(data, "renovationType", "Tipo de reforma", detectSpokenRenovationState(source), raw, "alta", [["financialData", "renovationType"], ["quickChecklist", "renovationType"], ["quickChecklist", "renovationNeeded"], ["longChecklist", "renovationType"], ["longChecklist", "renovationNeeded"]]);
  smartAddCanonical(data, "renovationCost", "Reforma", detectSpokenRenovationCost(raw), raw, "alta", [["financialData", "renovation"], ["financialData", "renovationCost"], ["quickChecklist", "renovationCost"], ["longChecklist", "renovationCost"]], true);

  smartAddCanonical(data, "kitchenStatus", "Cocina", detectKitchenSpoken(source), raw, "alta", [["quickChecklist", "kitchen"], ["quickChecklist", "kitchenStatus"], ["longChecklist", "kitchenStatus"]]);
  smartAddCanonical(data, "bathroomStatus", "Baño", detectBathroomSpoken(source), raw, "alta", [["quickChecklist", "bathroom"], ["quickChecklist", "bathroomStatus"], ["longChecklist", "bathroomStatus"]]);
  smartAddCanonical(data, "electricityStatus", "Electricidad", detectElectricitySpoken(source), raw, "alta", [["quickChecklist", "electricity"], ["quickChecklist", "electricityStatus"], ["longChecklist", "electricityStatus"]]);
  smartAddCanonical(data, "plumbingStatus", "Fontanería", detectPlumbingSpoken(source), raw, "alta", [["quickChecklist", "plumbing"], ["quickChecklist", "plumbingStatus"], ["longChecklist", "plumbingStatus"]]);
  smartAddCanonical(data, "investmentPotential", "Potencial inversor", detectInvestmentPotential(source), raw, "media", [["quickChecklist", "investorPotential"], ["quickChecklist", "investmentPotential"], ["longChecklist", "investmentPotential"]]);
  smartAddCanonical(data, "zoneDemand", "Demanda zona", detectDemandSpoken(source), raw, "alta", [["quickChecklist", "zoneDemand"], ["quickChecklist", "areaDemand"], ["longChecklist", "zoneDemand"]]);

  const positive = extractSmartTextAfter(raw, [/lo mejor de la operaci[oó]n seguramente sea\s+([^.;]+)/i, /lo mejor de la operaci[oó]n es\s+([^.;]+)/i, /lo mejor seguramente sea\s+([^.;]+)/i, /lo mejor es\s+([^.;]+)/i]);
  const negative = extractSmartTextAfter(raw, [/lo peor de la operaci[oó]n es\s+([^.;]+)/i, /lo peor pues que\s+([^.;]+)/i, /lo peor es\s+([^.;]+)/i]);
  smartAddNote(data.notes.positives, positive, raw, "alta");
  smartAddNote(data.notes.negatives, negative, raw, "alta");

  return data;
};

parseGenericRealEstateText = enhancedParseGenericRealEstateText;

function detectOperationNameFromText(raw, data) {
  const direct = firstText(raw, [
    /(?:operaci[oó]n|operacion)\s+([^.,;\n]+)/i,
    /nombre de operaci[oó]n\s+([^.,;\n]+)/i,
    /nombre de operacion\s+([^.,;\n]+)/i
  ]);
  if (direct) return cleanOperationName(direct, "Operación");
  const property = firstText(raw, [
    /(piso)\s+en\s+([^.;\n]+)/i,
    /(vivienda)\s+en\s+([^.;\n]+)/i,
    /(oportunidad)\s+en\s+([^.;\n]+)/i,
    /(inmueble)\s+en\s+([^.;\n]+)/i
  ]);
  if (property) return cleanOperationName(property, property.toLowerCase().startsWith("piso") ? "" : "Piso");
  const zone = data.generalData?.areaQuality?.value || "";
  const price = data.generalData?.purchasePrice?.value || data.financialData?.purchasePrice?.value || "";
  const sqm = data.generalData?.squareMeters?.value || "";
  if (zone && price) return `${zone} - ${formatCurrency(price)}`;
  if (zone && sqm) return `${zone} - ${sqm} m²`;
  if (!direct && !property && raw.trim()) return `Operación sin nombre - ${new Date().toLocaleDateString("es-ES")}`;
  return "";
}

function cleanOperationName(value, prefix = "") {
  const text = String(value || "").replace(/\bzona\b/gi, "zona").replace(/\s+/g, " ").trim();
  const cleaned = text.replace(/[,.]?\s*(comunidad|ibi|cocina|baño|bano|electricidad|fontanería|fontaneria|portal|zonas comunes).*$/i, "").trim();
  if (!cleaned) return "";
  const withoutEn = cleaned.replace(/^en\s+/i, "");
  return `${prefix ? `${prefix} ` : ""}${withoutEn}`.replace(/\s+/g, " ").trim();
}

function detectOrientation(raw) {
  const value = firstText(raw, [/orientaci[oó]n\s+(sur|norte|este|oeste|sureste|suroeste|noreste|noroeste)/i, /orientado al\s+(sur|norte|este|oeste|sureste|suroeste|noreste|noroeste)/i]);
  return value ? smartNorm(value) : "";
}

function detectPortalSpoken(text) {
  if (/portal (esta |est[aá] )?bien|portal bien|portal en buen estado|portal cuidado|portal correcto/.test(text)) return "bueno";
  if (/portal regular|portal normal|portal antiguo/.test(text)) return "regular";
  if (/portal mal|portal descuidado|portal deteriorado|portal viejo/.test(text)) return "malo";
  return "";
}

function detectCommonAreasSpoken(text) {
  if (/zonas comunes (estan |est[aá]n )?bien|zonas comunes bien|zonas comunes cuidadas|zonas comunes en buen estado/.test(text)) return "buenas";
  if (/zonas comunes normales|zonas comunes regular|zonas comunes antiguas/.test(text)) return "regulares";
  if (/zonas comunes mal|zonas comunes descuidadas|zonas comunes deterioradas/.test(text)) return "malas";
  return "";
}

function detectBuildingAtmosphere(text) {
  if (/buen ambiente en el edificio|ambiente bueno|ambiente tranquilo|parece que hay buen ambiente|parece buen ambiente/.test(text)) return "bueno";
  if (/mal ambiente|ambiente raro|conflictivo/.test(text)) return "conflictivo";
  return "";
}

function detectNeighboursSpoken(text) {
  if (/vecinos normales|vecinos bien|vecinos correctos/.test(text)) return "normales";
  if (/vecinos tranquilos/.test(text)) return "tranquilos";
  if (/vecinos problematicos|mal ambiente|conflictos vecinales|comunidad conflictiva/.test(text)) return "problematicos";
  return "";
}

function detectSpokenRenovationState(text) {
  if (/vivienda (esta|est[aá]) para reformar|piso (esta|est[aá]) para reformar|\b(esta|est[aá]) para reformar|hay que reformar|necesita reforma|reformar la vivienda/.test(text)) return "integral";
  return "";
}

function detectSpokenRenovationCost(raw) {
  return smartFirstNumber(raw, [
    /(?:pequeñ?a reforma|reforma)(?:\s+\w+){0,4}\s+de\s+unos\s+(\d[\d.,]*)/i,
    /reforma\s+de\s+unos\s+(\d[\d.,]*)/i,
    /reforma\s+unos\s+(\d[\d.,]*)/i,
    /hacer una .*?reforma de\s+(\d[\d.,]*)/i,
    /costar[ií]a unos\s+(\d[\d.,]*)/i,
    /reforma estimada en\s+(\d[\d.,]*)/i,
    /reforma aproximada\s+(\d[\d.,]*)/i
  ]);
}

function detectKitchenSpoken(text) {
  if (/cocina (esta |est[aá] )?bien|la cocina bien|cocina correcta|cocina en buen estado|cocina usable|cocina aceptable/.test(text)) return "buen_estado";
  if (/cocina para reformar|cocina antigua|hay que reformar la cocina|cambiar cocina/.test(text)) return "para_reformar";
  return "";
}

function detectBathroomSpoken(text) {
  if (/ba[nñ]o reformado|ba[nñ]o nuevo|ba[nñ]o actualizado/.test(text)) return "reformado";
  if (/ba[nñ]o (esta |est[aá] )?bien|el ba[nñ]o bien|ba[nñ]o correcto|ba[nñ]o en buen estado|ba[nñ]o usable|ba[nñ]o aceptable/.test(text)) return "buen_estado";
  if (/ba[nñ]o para reformar|ba[nñ]o antiguo|cambiar ba[nñ]o|reformar ba[nñ]o/.test(text)) return "para_reformar";
  return "";
}

function detectElectricitySpoken(text) {
  if (/electricidad (esta |est[aá] )?bien|electricidad bien|electricidad correcta|instalacion electrica correcta|cuadro bien|cuadro nuevo/.test(text)) return "correcta";
  if (/electricidad antigua|electricidad a revisar|revisar electricidad|cambiar electricidad|instalacion antigua/.test(text)) return "antigua";
  return "";
}

function detectPlumbingSpoken(text) {
  if (/fontaneria (esta |est[aá] )?bien|fontaneria correcta|fontaneria nueva|tuberias nuevas/.test(text)) return "correcta";
  if (/fontaneria habria que actualizarla|fontaneria estaria bien actualizarla|actualizar fontaneria|revisar fontaneria|fontaneria antigua|fontaneria a revisar/.test(text)) return "revisar";
  return "";
}

function detectInvestmentPotential(text) {
  if (/potencial inversor bastante alto|potencial inversor alto|tiene mucho potencial|buen potencial inversor|potencial alto/.test(text)) return "alto";
  if (/potencial medio/.test(text)) return "medio";
  if (/poco potencial|potencial bajo/.test(text)) return "bajo";
  return "";
}

function detectDemandSpoken(text) {
  if (/demanda alta|mucha demanda|buena demanda|zona con demanda|se alquila facil|se alquila rapido/.test(text)) return "alta";
  if (/demanda media/.test(text)) return "media";
  if (/demanda baja|poca demanda|dificil de alquilar/.test(text)) return "baja";
  return "";
}

function extractSmartTextAfter(raw, patterns) {
  for (const pattern of patterns) {
    const match = String(raw || "").match(pattern);
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

function mergeDetectedData(detectedBlocks) {
  const merged = smartEmptyData();
  merged.resolvedConflicts = [];
  detectedBlocks.forEach((block) => {
    merged.metadata.sources.push(...(block.metadata?.sources || []));
    Object.entries(block._canonical || {}).forEach(([key, item]) => {
      const previous = merged._canonical[key];
      if (previous && String(previous.value) !== String(item.value)) {
        merged.conflicts.push({
          id: `${key}_${merged.conflicts.length}_${Date.now()}`,
          canonicalKey: key,
          fieldKey: key,
          label: item.label,
          targetBlocks: item.targetBlocks,
          selected: String(item.value),
          selectedValue: item.value,
          status: "pendiente",
          choices: [
            { value: previous.value, rawText: previous.rawText, source: previous.source, sourceIndex: previous.sourceIndex },
            { value: item.value, rawText: item.rawText, source: item.source, sourceIndex: item.sourceIndex }
          ]
        });
      }
      merged._canonical[key] = item;
      item.targetBlocks.forEach(([group, field]) => {
        if (!merged[group]) merged[group] = {};
        merged[group][field] = { ...item, key: field };
      });
    });
    ["observations", "positives", "negatives", "nextSteps"].forEach((bucket) => merged.notes[bucket].push(...(block.notes?.[bucket] || [])));
    ["operationName", "listingUrl"].forEach((key) => {
      if (block.notes?.[key]) merged.notes[key] = block.notes[key];
    });
    merged.warnings.push(...(block.warnings || []));
  });
  merged.conflicts = smartNormalizeConflicts(merged.conflicts);
  return merged;
}

function smartNormalizeConflicts(conflicts) {
  const map = new Map();
  conflicts.forEach((conflict) => {
    const existing = map.get(conflict.canonicalKey) || { ...conflict, choices: [] };
    conflict.choices.forEach((choice) => {
      if (!existing.choices.some((item) => String(item.value) === String(choice.value))) existing.choices.push(choice);
    });
    existing.id = existing.id || conflict.id;
    existing.fieldKey = existing.fieldKey || conflict.fieldKey || conflict.canonicalKey;
    existing.status = existing.status || "pendiente";
    existing.selected = conflict.selected;
    existing.selectedValue = conflict.selectedValue ?? conflict.selected;
    map.set(conflict.canonicalKey, existing);
  });
  return Array.from(map.values());
}

function renderDetectedDataPreview(detectedData) {
  const container = document.getElementById("detectedDataPreview");
  if (!container) return;
  const cleanData = deduplicateDetectedData(detectedData);
  if (state.detectedData === detectedData) state.detectedData = cleanData;
  if (!cleanData || !smartHasData(cleanData)) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }
  container.hidden = false;
  container.innerHTML = `
    <h4>Vista previa de datos detectados</h4>
    ${smartRenderGroup("Datos básicos detectados", cleanData.generalData)}
    ${smartRenderGroup("Datos financieros detectados", cleanData.financialData)}
    ${renderDetectedChecklistPreview(cleanData)}
    ${smartRenderNotes(cleanData.notes)}
    ${renderDetectedListGroup("Riesgos detectados", cleanData.warnings)}
    ${renderConflictResolver(cleanData)}
  `;
  bindConflictResolverEvents();
}

function renderConflictResolver(detectedData) {
  const pendingConflicts = (detectedData.conflicts || []).filter((conflict) => (conflict.status || "pendiente") === "pendiente");
  const resolvedCount = (detectedData.resolvedConflicts || []).length;
  if (!pendingConflicts.length) {
    return `<div class="detected-preview-group"><h5>Conflictos detectados</h5><p>${resolvedCount ? "Todos los conflictos están resueltos." : "No detectado"}</p>${resolvedCount ? `<button class="btn secondary" id="resetConflictResolutionsBtn" type="button">Restablecer conflictos</button>` : ""}</div>`;
  }
  return `
    <div class="conflict-panel">
      <h4>Resolver conflictos</h4>
      <p class="preview-warning">Si no resuelves un conflicto, se usará por defecto el último valor detectado.</p>
      ${pendingConflicts.map((conflict) => renderConflictCard(conflict)).join("")}
      <div class="action-row">
        <button class="btn secondary" id="saveConflictResolutionsBtn" type="button">Guardar resolución de conflictos</button>
        ${resolvedCount ? `<button class="btn secondary" id="resetConflictResolutionsBtn" type="button">Restablecer conflictos</button>` : ""}
      </div>
    </div>
  `;
}

function renderConflictCard(conflict) {
  const fieldKey = conflict.fieldKey || conflict.canonicalKey;
  const detectedValues = (conflict.choices || []).map((choice) => String(choice.value));
  const allowedValues = getAllowedOptionsForField(fieldKey);
  const options = uniqueConflictOptions([...detectedValues, ...allowedValues]);
  const selected = String(conflict.selectedValue ?? conflict.selected ?? options[0] ?? "");
  return `
    <div class="conflict-card" data-conflict-id="${escapeHtml(conflict.id)}">
      <strong>${escapeHtml(conflict.label)}</strong>
      <select data-conflict-choice>
        ${options.map((value) => `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(formatConflictOptionLabel(value, conflict))}</option>`).join("")}
        <option value="__pending__">Pendiente</option>
        <option value="__manual__">Manual</option>
      </select>
      <input class="conflict-manual" data-conflict-manual type="${isNumericConflict(fieldKey) ? "number" : "text"}" placeholder="Valor manual">
      <small>${(conflict.choices || []).map((choice) => `${escapeHtml(choice.source || "Texto")}: ${escapeHtml(choice.rawText || formatImportedValue(choice.value))}`).join("<br>")}</small>
    </div>
  `;
}

function bindConflictResolverEvents() {
  document.querySelectorAll("[data-conflict-choice]").forEach((select) => select.addEventListener("change", () => {
    select.closest(".conflict-card").dataset.resolution = select.value === "__manual__" ? "manual" : "";
  }));
  const saveButton = document.getElementById("saveConflictResolutionsBtn");
  if (saveButton) saveButton.addEventListener("click", saveConflictResolutions);
  const resetButton = document.getElementById("resetConflictResolutionsBtn");
  if (resetButton) resetButton.addEventListener("click", resetConflictResolutions);
}

function saveConflictResolutions() {
  if (!state.detectedData?.conflicts?.length) return;
  state.detectedData.resolvedConflicts = state.detectedData.resolvedConflicts || [];
  document.querySelectorAll(".conflict-card").forEach((card) => {
    const conflict = state.detectedData.conflicts.find((item) => item.id === card.dataset.conflictId);
    if (!conflict) return;
    const choice = card.querySelector("[data-conflict-choice]").value;
    const manual = card.querySelector("[data-conflict-manual]").value.trim();
    if (choice === "__manual__" && !manual) return;
    const selectedValue = choice === "__pending__" ? "" : choice === "__manual__" ? manual : choice;
    applyConflictValueToDetectedData(conflict, selectedValue, choice);
    conflict.status = "resuelto";
    conflict.resolved = true;
    conflict.selectedValue = selectedValue;
    conflict.selected = String(selectedValue);
    state.detectedData.resolvedConflicts.push({
      id: conflict.id,
      fieldKey: conflict.fieldKey || conflict.canonicalKey,
      selectedValue,
      resolvedAt: new Date().toISOString()
    });
  });
  renderDetectedDataPreview(state.detectedData);
}

function applyConflictValueToDetectedData(conflict, selectedValue, choice) {
  (conflict.targetBlocks || []).forEach(([group, key]) => {
    if (!state.detectedData[group]) state.detectedData[group] = {};
    if (choice === "__pending__") {
      delete state.detectedData[group][key];
      return;
    }
    state.detectedData[group][key] = {
      value: selectedValue,
      label: conflict.label,
      rawText: choice === "__manual__" ? "Valor manual" : "Conflicto resuelto",
      source: "Resolución de conflicto",
      confidence: choice === "__manual__" ? "media" : "alta",
      targetBlocks: conflict.targetBlocks,
      key
    };
  });
}

function resetConflictResolutions() {
  if (!state.detectedData?.conflicts?.length) return;
  state.detectedData.conflicts.forEach((conflict) => {
    conflict.status = "pendiente";
    conflict.resolved = false;
  });
  state.detectedData.resolvedConflicts = [];
  renderDetectedDataPreview(state.detectedData);
}

function uniqueConflictOptions(values) {
  const seen = new Set();
  return values.filter((value) => {
    const text = String(value || "").trim();
    if (!text || seen.has(text)) return false;
    seen.add(text);
    return true;
  });
}

function formatConflictOptionLabel(value, conflict) {
  const choice = (conflict.choices || []).find((item) => String(item.value) === String(value));
  return choice ? `${formatImportedValue(value)} (${choice.source || "Texto"})` : value;
}

function getAllowedOptionsForField(fieldKey) {
  const key = mapDetectedField("quickChecklist", fieldKey);
  const normalized = fieldKey;
  const options = {
    humidity: ["si", "no", "desconocido"],
    cracks: ["si", "no", "desconocido"],
    kitchenStatus: ["reformada", "buen_estado", "regular", "para_reformar", "desconocida"],
    kitchen: ["reformada", "buen_estado", "regular", "para_reformar", "desconocida"],
    bathroomStatus: ["reformado", "buen_estado", "regular", "para_reformar", "desconocido"],
    bathroom: ["reformado", "buen_estado", "regular", "para_reformar", "desconocido"],
    electricityStatus: ["reformada", "correcta", "antigua", "mala", "desconocida"],
    electricity: ["reformada", "correcta", "antigua", "mala", "desconocida"],
    plumbingStatus: ["reformada", "correcta", "antigua", "revisar", "mala", "desconocida"],
    plumbing: ["reformada", "correcta", "antigua", "revisar", "mala", "desconocida"],
    portalStatus: ["bueno", "regular", "malo", "desconocido"],
    portalCondition: ["bueno", "regular", "malo", "desconocido"],
    commonAreasStatus: ["buenas", "regulares", "malas", "desconocidas"],
    commonAreas: ["buenas", "regulares", "malas", "desconocidas"],
    neighbours: ["tranquilos", "normales", "problematicos", "desconocidos"],
    zoneDemand: ["alta", "media", "baja", "desconocida"],
    demand: ["alta", "media", "baja", "desconocida"],
    investorPotential: ["alto", "medio", "bajo", "desconocido"],
    investmentPotential: ["alto", "medio", "bajo", "desconocido"],
    occupancyStatus: ["libre", "arrendada", "ocupada", "desconocida"],
    occupancy: ["libre", "arrendada", "ocupada", "desconocida"],
    occupation: ["libre", "arrendada", "ocupada", "desconocida"],
    zoneQuality: ["buena", "media", "mala", "conflictiva", "desconocida"],
    areaQuality: ["buena", "media", "mala", "conflictiva", "desconocida"],
    condition: ["entrar_a_vivir", "ligera", "media", "integral", "compleja", "desconocida"],
    propertyCondition: ["entrar_a_vivir", "ligera", "media", "integral", "compleja", "desconocida"],
    renovationType: ["ligera", "media", "integral", "compleja", "desconocida"],
    renovationNeeded: ["ligera", "media", "integral", "compleja", "desconocida"],
    charges: ["si", "no", "pendiente", "desconocido"],
    specialAssessments: ["si", "no", "leve", "importante", "pendiente"],
    landRegistry: ["disponible", "pendiente", "problematica", "desconocida"],
    simpleNote: ["disponible", "pendiente", "problematica", "desconocida"]
  };
  return options[normalized] || options[key] || [];
}

function isNumericConflict(fieldKey) {
  return new Set(["purchasePrice", "salePrice", "squareMeters", "bedrooms", "bathrooms", "floor", "community", "communityMonthly", "ibi", "ibiAnnual", "renovationCost", "expectedMonthlyRent"]).has(fieldKey);
}

const previousNormalizeValueForField = normalizeValueForField;
const enhancedNormalizeValueForField = function(fieldKey, value, targetBlock) {
  const raw = String(value ?? "").trim();
  const normalized = smartNorm(raw).replace(/_/g, " ");
  if (["investorPotential", "investmentPotential"].includes(fieldKey)) return investorPotentialLabel(normalized);
  if (fieldKey === "buildingAtmosphere") return buildingAtmosphereLabel(normalized);
  if (fieldKey === "orientation") return normalized || raw;
  if (["plumbing"].includes(fieldKey) && normalized === "revisar") return "Revisar";
  return previousNormalizeValueForField(fieldKey, value, targetBlock);
};

normalizeValueForField = enhancedNormalizeValueForField;

function investorPotentialLabel(value) {
  if (["alto", "alta"].includes(value)) return "Alto";
  if (["medio", "media"].includes(value)) return "Medio";
  if (["bajo", "baja"].includes(value)) return "Bajo";
  return "Desconocido";
}

function buildingAtmosphereLabel(value) {
  if (["bueno", "buena", "tranquilo"].includes(value)) return "Bueno";
  if (["normal", "normales"].includes(value)) return "Normal";
  if (["dudoso", "raro"].includes(value)) return "Dudoso";
  if (["conflictivo", "conflictiva"].includes(value)) return "Conflictivo";
  return "Desconocido";
}

function detectDemandSpoken(text) {
  if (/demanda (es )?alta|mucha demanda|buena demanda|zona con demanda|se alquila facil|se alquila rapido/.test(text)) return "alta";
  if (/demanda (es )?media/.test(text)) return "media";
  if (/demanda (es )?baja|poca demanda|dificil de alquilar/.test(text)) return "baja";
  return "";
}

function applyDetectedNotes(operation, notes = {}) {
  if (notes.listingUrl?.value) operation.listingUrl = notes.listingUrl.value;
  if (notes.operationName?.value) operation.name = notes.operationName.value;
  smartAppendTextBlock(operation.quickChecklist, "observations", notes.observations, "Observaciones importadas");
  smartAppendTextBlock(operation.quickChecklist, "bestThing", notes.positives, "Lo mejor importado");
  smartAppendTextBlock(operation.quickChecklist, "worstThing", notes.negatives, "Lo peor importado");
  smartAppendTextBlock(operation.longChecklist, "pros", notes.positives, "Puntos a favor importados");
  smartAppendTextBlock(operation.longChecklist, "cons", notes.negatives, "Puntos en contra importados");
  smartAppendTextBlock(operation.longChecklist, "nextActions", notes.nextSteps, "Próximos pasos importados");
}

function smartAppendTextBlock(target, key, items = [], title) {
  if (!items.length) return;
  const blocks = items.map((item) => `[${item.source || "Texto importado"} - ${new Date().toLocaleString("es-ES")}]\n${item.value}`).join("\n\n");
  target[key] = target[key] ? `${target[key]}\n\n${blocks}` : `${title}\n${blocks}`;
}

// Parser final autonomo: evita depender de definiciones antiguas acumuladas en el archivo.
parseGenericRealEstateText = function(text) {
  const raw = String(text || "");
  const source = smartNorm(raw);
  const data = smartEmptyData();
  if (!raw.trim()) return data;

  smartAddCanonical(data, "purchasePrice", "Precio compra", smartFirstPrice(raw), raw, "alta", [["generalData", "purchasePrice"], ["financialData", "purchasePrice"], ["quickChecklist", "purchasePrice"], ["longChecklist", "purchasePrice"]], true);
  smartAddCanonical(data, "squareMeters", "Metros cuadrados", smartFirstNumber(raw, [/(\d[\d.,]*)\s*(m²|m2|metros)/i, /superficie[:\s]*(\d[\d.,]*)/i]), raw, "alta", [["generalData", "squareMeters"], ["quickChecklist", "squareMeters"], ["longChecklist", "squareMeters"]]);
  smartAddCanonical(data, "bedrooms", "Habitaciones", smartFirstNumber(raw, [/(\d+|uno|dos|tres|cuatro|cinco|seis)\s*(habitaciones|hab\.?|dormitorios)/i, /hab[:\s]*(\d+)/i]), raw, "alta", [["generalData", "bedrooms"], ["quickChecklist", "bedrooms"], ["longChecklist", "bedrooms"]]);
  smartAddCanonical(data, "bathrooms", "Baños", smartFirstNumber(raw, [/(\d+|uno|dos|tres|cuatro)\s*baños?/i]), raw, "alta", [["generalData", "bathrooms"], ["quickChecklist", "bathrooms"], ["longChecklist", "bathrooms"]]);
  smartAddCanonical(data, "floor", "Planta", smartDetectFloor(raw), raw, "media", [["generalData", "floor"], ["quickChecklist", "floor"], ["longChecklist", "floor"]]);
  smartAddCanonical(data, "elevator", "Ascensor", smartDict(source, SMART_TEXT_DICTIONARY.elevator), raw, "alta", [["generalData", "elevator"], ["quickChecklist", "elevator"], ["longChecklist", "elevator"]]);
  smartAddCanonical(data, "garage", "Garaje", smartDict(source, SMART_TEXT_DICTIONARY.garage), raw, "media", [["generalData", "garage"], ["quickChecklist", "garage"], ["longChecklist", "garage"]]);
  smartAddCanonical(data, "storageRoom", "Trastero", smartDict(source, SMART_TEXT_DICTIONARY.storageRoom), raw, "media", [["generalData", "storageRoom"], ["quickChecklist", "storageRoom"], ["longChecklist", "storageRoom"]]);

  const spokenCondition = detectSpokenRenovationState(source);
  smartAddCanonical(data, "propertyCondition", "Estado general", spokenCondition || smartDict(source, SMART_TEXT_DICTIONARY.condition), raw, spokenCondition ? "alta" : "media", [["generalData", "condition"], ["generalData", "propertyCondition"], ["quickChecklist", "propertyCondition"], ["longChecklist", "propertyCondition"]]);
  smartAddCanonical(data, "occupancyStatus", "Situación", smartDict(source, SMART_TEXT_DICTIONARY.occupancy), raw, "alta", [["generalData", "occupancy"], ["generalData", "occupancyStatus"], ["quickChecklist", "occupancy"], ["longChecklist", "occupancy"]]);
  smartAddCanonical(data, "zoneQuality", "Zona", smartDict(source, SMART_TEXT_DICTIONARY.zone), raw, "media", [["generalData", "areaQuality"], ["generalData", "zoneQuality"], ["quickChecklist", "zoneQuality"], ["longChecklist", "zoneQuality"]]);

  const community = smartFirstNumber(raw, [/comunidad[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de comunidad/i]);
  smartAddCanonical(data, "communityMonthly", "Comunidad mensual", community, raw, "alta", [["financialData", "monthlyCommunity"], ["financialData", "communityMonthly"], ["quickChecklist", "community"], ["longChecklist", "community"]], true);
  const ibi = smartFirstNumber(raw, [/ibi[:\s]*(\d[\d.,]*)/i, /(\d[\d.,]*)\s*(€|euros)\s*de ibi/i]);
  smartAddCanonical(data, "ibiAnnual", "IBI anual", ibi, raw, "alta", [["financialData", "annualIbi"], ["financialData", "ibiAnnual"], ["quickChecklist", "ibi"], ["longChecklist", "ibi"]], true);
  const renovationCost = detectSpokenRenovationCost(raw) || smartFirstNumber(raw, [/reforma(?: estimada| aproximada)?(?: de| en)?[:\s]*(\d[\d.,]*)/i]);
  smartAddCanonical(data, "renovationCost", "Reforma", renovationCost, raw, renovationCost ? "alta" : "media", [["financialData", "renovation"], ["financialData", "renovationCost"], ["quickChecklist", "renovationCost"], ["longChecklist", "renovationCost"]], true);
  smartAddCanonical(data, "renovationType", "Tipo de reforma", spokenCondition || smartDict(source, SMART_TEXT_DICTIONARY.condition), raw, spokenCondition ? "alta" : "media", [["financialData", "renovationType"], ["quickChecklist", "renovationType"], ["quickChecklist", "renovationNeeded"], ["longChecklist", "renovationType"], ["longChecklist", "renovationNeeded"]]);

  smartAddCanonical(data, "orientation", "Orientación", detectOrientation(raw), raw, "alta", [["quickChecklist", "orientation"], ["longChecklist", "orientation"]]);
  smartAddCanonical(data, "humidity", "Humedades", smartDict(source, SMART_TEXT_DICTIONARY.humidity), raw, "alta", [["quickChecklist", "humidity"], ["longChecklist", "humidity"]]);
  smartAddCanonical(data, "cracks", "Grietas", smartDict(source, SMART_TEXT_DICTIONARY.cracks), raw, "alta", [["quickChecklist", "cracks"], ["longChecklist", "cracks"]]);
  smartAddCanonical(data, "electricityStatus", "Electricidad", detectElectricitySpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.electricity), raw, "alta", [["quickChecklist", "electricity"], ["quickChecklist", "electricityStatus"], ["longChecklist", "electricityStatus"]]);
  smartAddCanonical(data, "plumbingStatus", "Fontanería", detectPlumbingSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.plumbing), raw, "alta", [["quickChecklist", "plumbing"], ["quickChecklist", "plumbingStatus"], ["longChecklist", "plumbingStatus"]]);
  smartAddCanonical(data, "kitchenStatus", "Cocina", detectKitchenSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.kitchen), raw, "alta", [["quickChecklist", "kitchen"], ["quickChecklist", "kitchenStatus"], ["longChecklist", "kitchenStatus"]]);
  smartAddCanonical(data, "bathroomStatus", "Baño", detectBathroomSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.bathroom), raw, "alta", [["quickChecklist", "bathroom"], ["quickChecklist", "bathroomStatus"], ["longChecklist", "bathroomStatus"]]);
  smartAddCanonical(data, "portalStatus", "Portal", detectPortalSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.portal), raw, "alta", [["quickChecklist", "portalCondition"], ["quickChecklist", "portalStatus"], ["longChecklist", "portalStatus"]]);
  smartAddCanonical(data, "commonAreasStatus", "Zonas comunes", detectCommonAreasSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.commonAreas), raw, "alta", [["quickChecklist", "commonAreas"], ["quickChecklist", "commonAreasStatus"], ["longChecklist", "commonAreasStatus"]]);
  smartAddCanonical(data, "buildingAtmosphere", "Ambiente edificio", detectBuildingAtmosphere(source), raw, "media", [["quickChecklist", "buildingAtmosphere"], ["longChecklist", "buildingAtmosphere"]]);
  smartAddCanonical(data, "neighbours", "Vecinos", detectNeighboursSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.neighbours), raw, "media", [["quickChecklist", "neighbours"], ["longChecklist", "neighbours"]]);
  smartAddCanonical(data, "noise", "Ruidos", smartDict(source, SMART_TEXT_DICTIONARY.noise), raw, "media", [["quickChecklist", "noises"], ["quickChecklist", "noise"], ["longChecklist", "noise"]]);
  smartAddCanonical(data, "smells", "Olores", smartDict(source, SMART_TEXT_DICTIONARY.smells), raw, "media", [["quickChecklist", "smells"], ["longChecklist", "smells"]]);
  smartAddCanonical(data, "charges", "Cargas", smartDict(source, SMART_TEXT_DICTIONARY.charges), raw, "alta", [["quickChecklist", "charges"], ["longChecklist", "charges"]]);
  smartAddCanonical(data, "specialAssessments", "Derramas", smartDict(source, SMART_TEXT_DICTIONARY.specialAssessments), raw, "alta", [["quickChecklist", "specialAssessments"], ["longChecklist", "specialAssessments"]]);
  smartAddCanonical(data, "landRegistry", "Nota simple", smartDict(source, SMART_TEXT_DICTIONARY.landRegistry), raw, "media", [["quickChecklist", "simpleNote"], ["quickChecklist", "landRegistry"], ["longChecklist", "landRegistry"]]);
  smartAddCanonical(data, "vpo", "VPO", source.includes("vpo") ? "si" : "", raw, "media", [["quickChecklist", "vpo"], ["longChecklist", "vpo"]]);
  smartAddCanonical(data, "ite", "ITE", source.includes("ite") ? "pendiente" : "", raw, "media", [["quickChecklist", "ite"], ["longChecklist", "ite"]]);
  smartAddCanonical(data, "zoneDemand", "Demanda zona", detectDemandSpoken(source) || smartDict(source, SMART_TEXT_DICTIONARY.demand), raw, "alta", [["quickChecklist", "zoneDemand"], ["quickChecklist", "areaDemand"], ["longChecklist", "zoneDemand"]]);
  smartAddCanonical(data, "investmentPotential", "Potencial inversor", detectInvestmentPotential(source), raw, "media", [["quickChecklist", "investorPotential"], ["quickChecklist", "investmentPotential"], ["longChecklist", "investmentPotential"]]);

  smartAddCanonical(data, "monthlyRent", "Alquiler mensual", smartFirstNumber(raw, [/alquiler(?: mensual)?[:\s]*(\d[\d.,]*)/i, /se alquila por\s*(\d[\d.,]*)/i, /se puede alquilar por\s*(\d[\d.,]*)/i, /renta estimada[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "expectedMonthlyRent"]], true);
  smartAddCanonical(data, "roomRent", "Alquiler por habitación", smartFirstNumber(raw, [/alquiler por habitaci[oó]n[:\s]*(\d[\d.,]*)/i, /renta por habitaci[oó]n[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "averageRoomRent"]], true);
  smartAddCanonical(data, "rentableRooms", "Habitaciones alquilables", smartFirstNumber(raw, [/(\d+)\s*habitaciones alquilables/i, /posibilidad de\s*(\d+)\s*habitaciones/i]), raw, "media", [["financialData", "rentableRooms"]]);
  smartAddCanonical(data, "estimatedSalePrice", "Precio venta estimado", smartFirstNumber(raw, [/precio de venta[:\s]*(\d[\d.,]*)/i, /vender por\s*(\d[\d.,]*)/i]), raw, "media", [["financialData", "expectedSalePrice"]], true);
  smartAddCanonical(data, "mortgagePayment", "Cuota hipoteca", smartFirstNumber(raw, [/cuota hipoteca[:\s]*(\d[\d.,]*)/i, /cuota hipotecaria[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "monthlyMortgagePayment"]], true);
  smartAddCanonical(data, "downPayment", "Entrada", smartFirstNumber(raw, [/entrada[:\s]*(\d[\d.,]*)/i]), raw, "media", [["financialData", "downPayment"]], true);
  smartAddCanonical(data, "financingPercent", "Financiación", smartFirstNumber(raw, [/financiaci[oó]n[:\s]*(\d{1,3})\s*%/i, /financiado al\s*(\d{1,3})\s*%/i]), raw, "media", [["financialData", "financingPercent"]]);
  smartAddCanonical(data, "interestRate", "Tipo interés", smartFirstNumber(raw, [/inter[eé]s[:\s]*(\d[\d.,]*)\s*%/i, /tipo[:\s]*(\d[\d.,]*)\s*%/i]), raw, "media", [["financialData", "annualInterest"]]);
  smartAddCanonical(data, "mortgageYears", "Plazo hipoteca", smartFirstNumber(raw, [/plazo[:\s]*(\d+)\s*años/i, /hipoteca.*?(\d+)\s*años/i]), raw, "media", [["financialData", "termYears"]]);

  const url = firstText(raw, [/(https?:\/\/[^\s]+idealista[^\s]*)/i, /(https?:\/\/[^\s]+)/i]);
  if (url) data.notes.listingUrl = smartItem("Enlace anuncio", url, raw, "alta", [["notes", "listingUrl"]]);
  const operationName = detectOperationNameFromText(raw, data);
  if (operationName) data.notes.operationName = smartItem("Nombre de operación", operationName, raw, "media", [["notes", "operationName"]]);
  smartAddNote(data.notes.observations, raw.trim(), raw, "media");
  smartAddNote(data.notes.positives, smartPositiveNotes(source), raw, "media");
  smartAddNote(data.notes.negatives, smartNegativeNotes(source), raw, "media");
  smartAddNote(data.notes.nextSteps, smartNextStepNotes(source), raw, "media");
  smartAddNote(data.notes.positives, extractSmartTextAfter(raw, [/lo mejor de la operaci[oó]n seguramente sea\s+([^.;]+)/i, /lo mejor de la operaci[oó]n es\s+([^.;]+)/i, /lo mejor seguramente sea\s+([^.;]+)/i, /lo mejor es\s+([^.;]+)/i]), raw, "alta");
  smartAddNote(data.notes.negatives, extractSmartTextAfter(raw, [/lo peor de la operaci[oó]n es\s+([^.;]+)/i, /lo peor pues que\s+([^.;]+)/i, /lo peor es\s+([^.;]+)/i]), raw, "alta");
  return data;
};

// Ajustes finales de precision tras pruebas con transcripciones reales.
smartFirstPrice = function(text) {
  const source = String(text || "");
  const explicit = smartFirstNumber(source, [
    /(?:precio|pvp|precio de compra|se vende por|vende por|se pide|piden)\D{0,30}((?:\d+\s*k)|(?:\d[\d.,]*\s*mil)|(?:\d[\d.,]*))/i,
    /((?:\d+\s*k)|(?:\d[\d.,]*\s*mil)|(?:\d[\d.,]*))\s*(?:€|euros)\s*(?:de precio|precio|de venta)/i
  ]);
  if (explicit) return explicit;
  const candidates = Array.from(source.matchAll(/((?:\d+\s*k)|(?:\d[\d.,]*\s*mil)|(?:\d[\d.,]*))\s*(?:€|euros)/gi))
    .map((match) => ({ value: smartNumber(match[1]), index: match.index || 0 }))
    .filter((item) => Number.isFinite(item.value) && item.value >= 10000)
    .filter((item) => {
      const context = smartNorm(source.slice(Math.max(item.index - 55, 0), item.index + 55));
      return !/comunidad|ibi|reforma|mobiliario|cuota|entrada|alquiler|seguro|notaria|registro|gestoria/.test(context);
    });
  return candidates[0]?.value || "";
};

detectOperationNameFromText = function(raw, data) {
  const source = String(raw || "");
  const direct = firstText(source, [
    /(?:^|[\n.;])\s*(?:operaci[oó]n|operacion)\s+([^.,;\n]+)/i,
    /(?:^|[\n.;])\s*nombre de operaci[oó]n\s+([^.,;\n]+)/i,
    /(?:^|[\n.;])\s*nombre de operacion\s+([^.,;\n]+)/i
  ]);
  if (direct) return cleanOperationName(direct, "Operación");
  const property = firstText(source, [
    /(piso)\s+en\s+([^.;\n]+)/i,
    /(vivienda)\s+en\s+([^.;\n]+)/i,
    /(oportunidad)\s+en\s+([^.;\n]+)/i,
    /(inmueble)\s+en\s+([^.;\n]+)/i
  ]);
  if (property) return cleanOperationName(property, "Piso");
  const zone = data.generalData?.areaQuality?.value || "";
  const price = data.generalData?.purchasePrice?.value || data.financialData?.purchasePrice?.value || "";
  const sqm = data.generalData?.squareMeters?.value || "";
  if (zone && price) return `${zone} - ${formatCurrency(price)}`;
  if (zone && sqm) return `${zone} - ${sqm} m²`;
  return source.trim() ? `Operación sin nombre - ${new Date().toLocaleDateString("es-ES")}` : "";
};

detectNeighboursSpoken = function(text) {
  if (/vecinos (son |pues )?normales|vecinos bien|vecinos correctos/.test(text)) return "normales";
  if (/vecinos tranquilos/.test(text)) return "tranquilos";
  if (/vecinos problematicos|mal ambiente|conflictos vecinales|comunidad conflictiva/.test(text)) return "problematicos";
  return "";
};

extractSmartTextAfter = function(raw, patterns) {
  for (const pattern of patterns) {
    const match = String(raw || "").match(pattern);
    if (match?.[1]) return cleanExtractedSmartNote(match[1]);
  }
  return "";
};

function cleanExtractedSmartNote(value) {
  return String(value || "")
    .split(/\s+y\s+lo\s+peor\b/i)[0]
    .split(/\s+y\s+lo\s+mejor\b/i)[0]
    .replace(/\s+/g, " ")
    .trim();
}

const finalNormalizeValueForField = normalizeValueForField;
normalizeValueForField = function(fieldKey, value, targetBlock) {
  const normalized = smartNorm(String(value ?? "")).replace(/_/g, " ");
  if (["homeCondition", "propertyCondition"].includes(fieldKey)) return propertyConditionLabel(normalized);
  return finalNormalizeValueForField(fieldKey, value, targetBlock);
};

function propertyConditionLabel(value) {
  if (["entrar a vivir", "good", "bueno", "buen estado"].includes(value)) return "Bueno";
  if (["media", "average", "regular", "medio"].includes(value)) return "Medio";
  if (["integral", "para reformar", "to renovate", "to_renovate", "ligera"].includes(value)) return "Para reformar";
  if (["compleja", "complex", "muy deteriorado"].includes(value)) return "Muy deteriorado";
  return value || "Para reformar";
}

// Correcciones finales: negaciones, campos enlazados y pendientes por tipo de operacion.
const DETECTED_FIELD_TO_REAL_FIELD_MAP = {
  quickChecklist: {
    electricityStatus: "electricity",
    plumbingStatus: "plumbing",
    kitchenStatus: "kitchen",
    bathroomStatus: "bathroom",
    humidity: "humidity",
    cracks: "cracks",
    portalStatus: "portalCondition",
    commonAreasStatus: "commonAreas",
    neighbours: "neighbours",
    charges: "charges",
    specialAssessments: "specialAssessments",
    landRegistry: "simpleNote",
    vpo: "vpo"
  },
  longChecklist: {
    electricityStatus: "electricity",
    plumbingStatus: "plumbing",
    kitchenStatus: "kitchen",
    bathroomStatus: "bathroom",
    humidity: "humidity",
    cracks: "cracks",
    portalStatus: "portalStatus",
    commonAreasStatus: "commonAreasStatus",
    neighbours: "neighbours",
    charges: "charges",
    specialAssessments: "specialAssessments",
    landRegistry: "landRegistry",
    vpo: "vpo"
  }
};

const LINKED_FIELDS = {
  renovationCost: ["financialData.renovation", "quickChecklist.renovationCost", "longChecklist.renovationCost"],
  communityMonthly: ["financialData.monthlyCommunity", "quickChecklist.community", "longChecklist.community"],
  ibiAnnual: ["financialData.annualIbi", "quickChecklist.ibi", "longChecklist.ibi"],
  monthlyRent: ["financialData.expectedMonthlyRent", "quickChecklist.estimatedRent", "longChecklist.estimatedRent"],
  purchasePrice: ["generalData.purchasePrice", "financialData.purchasePrice", "quickChecklist.salePrice", "longChecklist.purchasePrice"],
  squareMeters: ["generalData.squareMeters", "quickChecklist.squareMeters", "longChecklist.squareMeters"],
  bedrooms: ["generalData.bedrooms", "quickChecklist.bedrooms", "longChecklist.bedrooms"],
  bathrooms: ["generalData.bathrooms", "quickChecklist.bathrooms", "longChecklist.bathrooms"],
  elevator: ["generalData.elevator", "quickChecklist.elevator", "longChecklist.elevator"],
  occupancy: ["generalData.occupancy", "quickChecklist.occupation", "longChecklist.occupancy"],
  zoneQuality: ["generalData.areaQuality", "quickChecklist.zoneQuality", "longChecklist.zoneQuality"]
};

function updateLinkedField(canonicalField, value, status = "estimated") {
  const paths = LINKED_FIELDS[canonicalField] || [];
  paths.forEach((path) => {
    const [block, field] = path.split(".");
    const normalizedValue = normalizeLinkedFieldValue(canonicalField, field, value, block);
    setByPath(state.operation, path, normalizedValue);
    if (status && ["financialData", "quickChecklist"].includes(block)) {
      setByPath(state.operation, `assumptions.${block}.${field}`, status);
    }
  });
}

function normalizeLinkedFieldValue(canonicalField, field, value, block) {
  if (canonicalField === "elevator") return block === "generalData" ? yesNoUnknownAppValue(smartNorm(value)) : yesNoUnknownLabel(smartNorm(value));
  if (canonicalField === "occupancy") return block === "generalData" ? smartOccupancyToApp(value) : occupancyLabel(smartNorm(value));
  if (canonicalField === "zoneQuality") return block === "generalData" ? smartZoneToApp(value) : zoneQualityLabel(smartNorm(value));
  return normalizeValueForField(field, value, block);
}

const previousSyncLinkedFields = syncLinkedFields;
syncLinkedFields = function(path, value) {
  previousSyncLinkedFields(path, value);
  const canonical = pathToCanonicalField(path);
  if (canonical) updateLinkedField(canonical, value, "");
};

function pathToCanonicalField(path) {
  return Object.entries(LINKED_FIELDS).find(([, paths]) => paths.includes(path))?.[0] || "";
}

function normalizeValueForSelect(fieldKey, detectedValue, targetBlock) {
  return normalizeValueForField(mapDetectedField(targetBlock, fieldKey), detectedValue, targetBlock);
}

const previousDetectElectricitySpoken = detectElectricitySpoken;
detectElectricitySpoken = function(text) {
  if (/electricidad parece correcta|electricidad (esta |est[aá] )?bien|electricidad bien|electricidad correcta|cuadro (esta |est[aá] )?cambiado|cuadro nuevo/.test(text)) return "correcta";
  if (/electricidad (es )?antigua|electricidad a revisar|revisar electricidad|cambiar electricidad|instalacion antigua/.test(text)) return "antigua";
  return previousDetectElectricitySpoken(text);
};

const previousDetectPlumbingSpoken = detectPlumbingSpoken;
detectPlumbingSpoken = function(text) {
  if (/fontaneria no esta confirmada|fontaneria no confirmada|convendria revisarla|convendria revisar la fontaneria|fontaneria convendria revisarla|fontaneria habria que actualizarla|fontaneria estaria bien actualizarla|actualizar fontaneria|revisar fontaneria|fontaneria antigua/.test(text)) return "revisar";
  return previousDetectPlumbingSpoken(text);
};

const previousDetectKitchenSpoken = detectKitchenSpoken;
detectKitchenSpoken = function(text) {
  if (/cocina (esta |est[aá] )?antigua|cocina antigua|cocina necesita reforma|cocina.*actualizarla|actualizar cocina/.test(text)) return "para_reformar";
  return previousDetectKitchenSpoken(text);
};

function detectNegatedPhrase(text, keyword) {
  const source = smartNorm(text);
  const key = smartNorm(keyword);
  const index = source.indexOf(key);
  if (index === -1) return false;
  const before = source.slice(Math.max(0, index - 45), index + key.length + 25);
  return /\b(no|nunca|sin)\b.{0,35}\b(vpo|vivienda protegida|proteccion oficial)\b/.test(before) ||
    /\b(no es|no parece|no tiene|segun dicen no es)\b.{0,35}\b(vpo|vivienda protegida|proteccion oficial)\b/.test(before);
}

function detectVpoStatus(raw) {
  const source = smartNorm(raw);
  if (!/(vpo|vivienda protegida|proteccion oficial)/.test(source)) return null;
  const needsReview = /habria que confirmarlo|pendiente confirmar|no confirmado|segun dicen/.test(source);
  if (detectNegatedPhrase(raw, "vpo") || /no es vivienda protegida|no es proteccion oficial/.test(source)) {
    return { value: "no", confidence: needsReview ? "media" : "alta", warning: needsReview ? "VPO pendiente de confirmar." : "" };
  }
  if (/es vpo|vivienda vpo|vivienda de proteccion oficial|proteccion oficial/.test(source)) {
    return { value: "si", confidence: needsReview ? "media" : "alta", warning: needsReview ? "VPO pendiente de confirmar." : "" };
  }
  return { value: "pendiente", confidence: "baja", warning: "VPO pendiente de confirmar." };
}

const parserBeforeDataFixes = parseGenericRealEstateText;
parseGenericRealEstateText = function(text) {
  const data = parserBeforeDataFixes(text);
  const raw = String(text || "");
  const source = smartNorm(raw);

  const vpo = detectVpoStatus(raw);
  if (vpo) {
    smartAddCanonical(data, "vpo", "VPO", vpo.value, raw, vpo.confidence, [["quickChecklist", "vpo"], ["longChecklist", "vpo"]]);
    if (vpo.warning) data.warnings.push(vpo.warning);
  }

  const occupancy = detectOccupancyStatusStrict(source);
  if (occupancy) {
    smartAddCanonical(data, "occupancyStatus", "Situación", occupancy, raw, "alta", [["generalData", "occupancy"], ["generalData", "occupancyStatus"], ["quickChecklist", "occupancy"], ["longChecklist", "occupancy"]]);
  }

  const zoneQuality = detectZoneQualityStrict(source);
  if (zoneQuality) {
    smartAddCanonical(data, "zoneQuality", "Zona", zoneQuality, raw, "alta", [["generalData", "areaQuality"], ["generalData", "zoneQuality"], ["quickChecklist", "zoneQuality"], ["longChecklist", "zoneQuality"]]);
  }

  if (/(bano|baño).*reformado/.test(source) && /(otro.*regular|(bano|baño).*regular)/.test(source)) {
    data.warnings.push("Baños con estados distintos: revisar cuál requiere actualización.");
  }

  return deduplicateDetectedData(data);
};

function detectOccupancyStatusStrict(source) {
  if (/(esta|est[aá]) libre|vivienda libre|piso libre|se entrega libre|no hay inquilino|sin inquilino|no vive nadie|(esta|est[aá]) vacio|vacio|disponible|entrega rapida|entrega inmediata/.test(source)) return "libre";
  if (/actualmente alquilad[oa]|(esta|est[aá]) alquilad[oa]|con inquilino|hay inquilino|tiene inquilino|contrato de alquiler vigente|alquilado actualmente|arrendado actualmente/.test(source)) return "arrendada";
  if (/okupad[oa]|okupas?|ocupad[oa]|ocupas?|ocupacion ilegal|problema de ocupacion/.test(source)) return "ocupada";
  return "";
}

function detectZoneQualityStrict(source) {
  if (/no (la )?veo conflictiva|no es conflictiva|no parece conflictiva/.test(source) && /zona.*buena|zona me parece buena|me parece buena/.test(source)) return "buena";
  if (/zona conflictiva|barrio conflictivo|insegura/.test(source)) return "conflictiva";
  if (/zona.*buena|zona me parece buena|buena zona/.test(source)) return "buena";
  if (/zona.*mala|mala zona/.test(source)) return "mala";
  return "";
}

const previousApplyDetectedGeneralData = applyDetectedGeneralData;
applyDetectedGeneralData = function(operation, generalData = {}) {
  previousApplyDetectedGeneralData(operation, generalData);
  Object.entries(generalData).forEach(([key, item]) => {
    const value = item.value;
    if (["purchasePrice"].includes(key)) updateLinkedField("purchasePrice", value, item.economic ? "estimated" : "");
    if (["squareMeters"].includes(key)) updateLinkedField("squareMeters", value, "");
    if (["bedrooms"].includes(key)) updateLinkedField("bedrooms", value, "");
    if (["bathrooms"].includes(key)) updateLinkedField("bathrooms", value, "");
    if (["elevator"].includes(key)) updateLinkedField("elevator", value, "");
    if (["occupancy", "occupancyStatus"].includes(key)) updateLinkedField("occupancy", value, "");
    if (["areaQuality", "zoneQuality"].includes(key)) updateLinkedField("zoneQuality", value, "");
  });
};

const previousApplyDetectedFinancialData = applyDetectedFinancialData;
applyDetectedFinancialData = function(operation, financialData = {}) {
  previousApplyDetectedFinancialData(operation, financialData);
  Object.entries(financialData).forEach(([key, item]) => {
    if (["renovation", "renovationCost"].includes(key)) updateLinkedField("renovationCost", item.value, "estimated");
    if (["monthlyCommunity", "communityMonthly"].includes(key)) updateLinkedField("communityMonthly", item.value, "estimated");
    if (["annualIbi", "ibiAnnual"].includes(key)) updateLinkedField("ibiAnnual", item.value, "estimated");
    if (["monthlyRent", "expectedMonthlyRent"].includes(key)) updateLinkedField("monthlyRent", item.value, "estimated");
    if (["purchasePrice"].includes(key)) updateLinkedField("purchasePrice", item.value, "estimated");
  });
};

applyDetectedQuickChecklist = function(operation, quickChecklist = {}) {
  Object.entries(quickChecklist).forEach(([fieldKey, item]) => {
    const mappedKey = DETECTED_FIELD_TO_REAL_FIELD_MAP.quickChecklist[fieldKey] || mapDetectedField("quickChecklist", fieldKey);
    const value = normalizeValueForSelect(mappedKey, item.value, "quickChecklist");
    if (value === "" || value === null || value === undefined) return;
    operation.quickChecklist[mappedKey] = value;
    if (item.economic) setByPath(operation, `assumptions.quickChecklist.${mappedKey}`, "estimated");
  });
};

applyDetectedLongChecklist = function(operation, longChecklist = {}) {
  Object.entries(longChecklist).forEach(([fieldKey, item]) => {
    const mappedKey = DETECTED_FIELD_TO_REAL_FIELD_MAP.longChecklist[fieldKey] || mapDetectedField("longChecklist", fieldKey);
    const value = normalizeValueForSelect(mappedKey, item.value, "longChecklist");
    if (value === "" || value === null || value === undefined) return;
    operation.longChecklist[mappedKey] = value;
  });
};

function getRequiredFieldsByOperationType(operationType) {
  const type = normalizeOperationType(operationType);
  const common = [
    ["name", "nombre de la operación"],
    ["address", "dirección o zona"],
    ["generalData.purchasePrice", "precio de compra"],
    ["generalData.squareMeters", "metros cuadrados"],
    ["generalData.areaQuality", "zona"],
    ["generalData.occupancy", "situación del inmueble"],
    ["financialData.monthlyCommunity", "comunidad"],
    ["financialData.annualIbi", "IBI"]
  ];
  if (type === "flipping") {
    return [
      ...common,
      ["financialData.renovation", "reforma estimada"],
      ["financialData.expectedSalePrice", "precio de venta estimado"],
      ["financialData.saleTimelineMonths", "plazo estimado"],
      ["financialData.saleCosts", "gastos de venta"]
    ];
  }
  if (type === "room_rent") {
    return [
      ...common,
      ["financialData.renovation", "reforma estimada"],
      ["financialData.rentableRooms", "habitaciones alquilables"],
      ["financialData.averageRoomRent", "alquiler por habitación"]
    ];
  }
  return [
    ...common,
    ["financialData.expectedMonthlyRent", "alquiler mensual estimado"],
    ["financialData.renovation", "reforma estimada"]
  ];
}

collectPendingData = function(pending) {
  const required = getRequiredFieldsByOperationType(state.operation.operationType);
  required.forEach(([path, label]) => {
    const value = getByPath(state.operation, path);
    if (value === "" || value === undefined || value === null || value === "unknown") pending.push(label);
  });

  const relevantAssumptions = new Set(required.map(([path]) => `assumptions.${path}`));
  Object.entries(flattenObject(state.operation.assumptions)).forEach(([path, status]) => {
    if (status !== "pending") return;
    if (!relevantAssumptions.has(path)) return;
    const label = labelFromPath(path).toLowerCase();
    if (!pending.includes(label)) pending.push(label);
  });

  if (!state.operation.quickChecklist.simpleNote && !state.operation.longChecklist.landRegistry) pending.push("nota simple");
};

getNextStep = function(label, risks, pending) {
  if (pending.length) return generateDecisionExplanation(pending);
  if (risks.length) return "Revisar los riesgos principales antes de hacer oferta.";
  if (label.includes("Descartar")) return "No avanzar salvo cambio relevante de precio o riesgo.";
  return "La operación tiene información suficiente para una valoración preliminar, aunque conviene confirmar nota simple y gastos reales.";
};

function generateDecisionExplanation(pending) {
  const unique = [...new Set(pending)].slice(0, 6);
  if (!unique.length) return "La operación tiene información suficiente para una valoración preliminar, aunque conviene confirmar nota simple y gastos reales.";
  return `Faltan datos importantes antes de decidir: ${unique.join(", ")}.`;
}

const previousDetectDemandSpokenFinal = detectDemandSpoken;
detectDemandSpoken = function(text) {
  if (/demanda (es )?alta|demanda media-alta|mucha demanda|buena demanda|zona con demanda|se alquila facil|se alquila rapido|facil de alquilar/.test(text)) return "alta";
  if (/demanda (es )?media/.test(text)) return "media";
  if (/demanda (es )?baja|poca demanda|dificil de alquilar/.test(text)) return "baja";
  return previousDetectDemandSpokenFinal(text);
};

const previousDetectSpokenRenovationCostFinal = detectSpokenRenovationCost;
detectSpokenRenovationCost = function(raw) {
  return smartFirstNumber(raw, [
    /reforma.*?unos\s+(\d[\d.,]*)/i,
    /reforma.*?aproximadamente.*?(\d[\d.,]*)/i,
    /reforma seria media,\s*unos\s+(\d[\d.,]*)/i,
    /reforma sería media,\s*unos\s+(\d[\d.,]*)/i
  ]) || previousDetectSpokenRenovationCostFinal(raw);
};

const parserBeforeSpanishAmountFixes = parseGenericRealEstateText;
parseGenericRealEstateText = function(text) {
  const data = parserBeforeSpanishAmountFixes(text);
  const raw = String(text || "");
  const ibi = smartFirstNumber(raw, [/ibi(?:\s+aproximado|\s+anual)?\s*(\d[\d.,]*)/i, /ibi.*?(\d[\d.,]*)\s*(?:€|euros)/i, /(\d[\d.,]*)\s*(?:€|euros)\s*(?:al año|anuales)?\s*de ibi/i]);
  smartAddCanonical(data, "ibiAnnual", "IBI anual", ibi, raw, "alta", [["financialData", "annualIbi"], ["financialData", "ibiAnnual"], ["quickChecklist", "ibi"], ["longChecklist", "ibi"]], true);
  const rent = smartFirstNumber(raw, [/se podr[ií]a alquilar por(?:\s+unos)?\s*(\d[\d.,]*)/i, /podria alquilarse por(?:\s+unos)?\s*(\d[\d.,]*)/i, /alquiler estimado(?:\s+de)?\s*(\d[\d.,]*)/i]);
  smartAddCanonical(data, "monthlyRent", "Alquiler mensual", rent, raw, "alta", [["financialData", "expectedMonthlyRent"]], true);
  const renovation = detectSpokenRenovationCost(raw);
  smartAddCanonical(data, "renovationCost", "Reforma", renovation, raw, "alta", [["financialData", "renovation"], ["financialData", "renovationCost"], ["quickChecklist", "renovationCost"], ["longChecklist", "renovationCost"]], true);
  return deduplicateDetectedData(data);
};

const previousUpdateLinkedFieldFinal = updateLinkedField;
updateLinkedField = function(canonicalField, value, status = "estimated") {
  previousUpdateLinkedFieldFinal(canonicalField, value, status);
  if (canonicalField === "renovationCost") state.operation.financialData.renovation = toNumber(value);
  if (canonicalField === "communityMonthly") state.operation.financialData.monthlyCommunity = toNumber(value);
  if (canonicalField === "ibiAnnual") state.operation.financialData.annualIbi = toNumber(value);
  if (canonicalField === "monthlyRent") state.operation.financialData.expectedMonthlyRent = toNumber(value);
};

const previousApplyDefaultDerivedValuesFinal = applyDefaultDerivedValues;
applyDefaultDerivedValues = function(force = false, changedPath = "") {
  const existingRenovation = state.operation?.financialData?.renovation;
  const shouldPreserveRenovation = existingRenovation !== "" && existingRenovation !== undefined && existingRenovation !== null && changedPath !== "financialData.renovationType" && changedPath !== "generalData.squareMeters";
  previousApplyDefaultDerivedValuesFinal(force, changedPath);
  if (shouldPreserveRenovation) {
    state.operation.financialData.renovation = existingRenovation;
    state.operation.quickChecklist.renovationCost = existingRenovation;
    state.operation.longChecklist.renovationCost = existingRenovation;
  }
};

DETECTED_TO_OPERATION_FIELD_MAP.generalData.address = "address";

const parserBeforeAddressAndLegalFixes = parseGenericRealEstateText;
parseGenericRealEstateText = function(text) {
  const data = parserBeforeAddressAndLegalFixes(text);
  const raw = String(text || "");
  const source = smartNorm(raw);
  const address = detectAddressOrZone(raw);
  smartAddCanonical(data, "address", "Dirección o zona", address, raw, "media", [["generalData", "address"]]);
  const charges = detectChargesStrict(source);
  smartAddCanonical(data, "charges", "Cargas", charges, raw, "alta", [["quickChecklist", "charges"], ["longChecklist", "charges"]]);
  const noise = detectNegatedOrPositive(source, ["ruidos importantes", "ruidos", "ruido"], ["no he notado ruidos", "sin ruidos", "no hay ruidos"]);
  smartAddCanonical(data, "noise", "Ruidos", noise, raw, "media", [["quickChecklist", "noises"], ["quickChecklist", "noise"], ["longChecklist", "noise"]]);
  const smells = detectNegatedOrPositive(source, ["olores raros", "olores", "olor"], ["no he notado olores", "sin olores", "no hay olores"]);
  smartAddCanonical(data, "smells", "Olores", smells, raw, "media", [["quickChecklist", "smells"], ["longChecklist", "smells"]]);
  return deduplicateDetectedData(data);
};

function detectAddressOrZone(raw) {
  const text = String(raw || "");
  const value = firstText(text, [/piso en\s+([^.;\n]+)/i, /vivienda en\s+([^.;\n]+)/i, /inmueble en\s+([^.;\n]+)/i, /oportunidad en\s+([^.;\n]+)/i]);
  return value ? cleanAddressText(value) : "";
}

function cleanAddressText(value) {
  return String(value || "")
    .replace(/\s*(precio|tiene|es una|orientaci[oó]n|la vivienda).*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function detectChargesStrict(source) {
  if (/no hay cargas|sin cargas|libre de cargas|no tiene cargas/.test(source)) return "no";
  if (/con cargas|tiene cargas|embargo|embargos|deuda/.test(source)) return "si";
  return "";
}

function detectNegatedOrPositive(source, positiveWords, negativePhrases) {
  if (/no he notado.{0,80}(ruidos|olores)|no se aprecian.{0,80}(ruidos|olores)|no hay.{0,40}(ruidos|olores)/.test(source)) return "no";
  if (negativePhrases.some((phrase) => source.includes(smartNorm(phrase)))) return "no";
  if (positiveWords.some((word) => source.includes(smartNorm(word)))) return "si";
  return "";
}

const previousApplyDetectedGeneralDataAddress = applyDetectedGeneralData;
applyDetectedGeneralData = function(operation, generalData = {}) {
  previousApplyDetectedGeneralDataAddress(operation, generalData);
  const addressItem = generalData.address;
  if (addressItem?.value) operation.address = addressItem.value;
};
