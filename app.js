"use strict";

const STORAGE_KEY = "testgen_ai_state_v2";
const DEVICE_SECRET_KEY = "testgen_ai_device_secret_v1";

const AI_PROVIDERS = [
  { id: "openrouter", name: "OpenRouter", kind: "cloud", baseUrl: "https://openrouter.ai/api/v1", models: ["openrouter/free", "meta-llama/llama-3.2-3b-instruct:free", "google/gemma-3-27b-it:free", "openai/gpt-4o-mini", "openai/gpt-4o", "anthropic/claude-3.5-sonnet", "google/gemini-flash-1.5"] },
  { id: "openai", name: "OpenAI", kind: "cloud", baseUrl: "https://api.openai.com/v1", models: ["gpt-4o", "gpt-4o-mini", "o3-mini", "o1-mini"] },
  { id: "azure_openai", name: "Azure OpenAI", kind: "cloud", baseUrl: "https://{resource}.openai.azure.com/openai", models: ["gpt-4o", "gpt-4o-mini", "deployment-name"] },
  { id: "anthropic", name: "Anthropic", kind: "cloud", baseUrl: "https://api.anthropic.com/v1", models: ["claude-3-5-sonnet-latest", "claude-3-opus-latest", "claude-3-haiku-latest"] },
  { id: "google_gemini", name: "Google Gemini", kind: "cloud", baseUrl: "https://generativelanguage.googleapis.com/v1beta", models: ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-1.5-flash-8b"] },
  { id: "vertex_ai", name: "Google Vertex AI", kind: "cloud", baseUrl: "https://{region}-aiplatform.googleapis.com/v1", models: ["gemini-1.5-pro", "gemini-1.5-flash", "model-garden-endpoint"] },
  { id: "groq", name: "Groq", kind: "cloud", baseUrl: "https://api.groq.com/openai/v1", models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "gemma2-9b-it"] },
  { id: "mistral", name: "Mistral", kind: "cloud", baseUrl: "https://api.mistral.ai/v1", models: ["mistral-large-latest", "mistral-small-latest", "open-mistral-nemo", "codestral-latest"] },
  { id: "cohere", name: "Cohere", kind: "cloud", baseUrl: "https://api.cohere.com/v2", models: ["command-r-plus", "command-r", "command-light"] },
  { id: "together", name: "Together AI", kind: "cloud", baseUrl: "https://api.together.xyz/v1", models: ["meta-llama/Llama-3.3-70B-Instruct-Turbo", "Qwen/Qwen2.5-72B-Instruct-Turbo", "mistralai/Mixtral-8x7B-Instruct-v0.1"] },
  { id: "fireworks", name: "Fireworks AI", kind: "cloud", baseUrl: "https://api.fireworks.ai/inference/v1", models: ["accounts/fireworks/models/llama-v3p1-70b-instruct", "accounts/fireworks/models/qwen2p5-72b-instruct"] },
  { id: "perplexity", name: "Perplexity", kind: "cloud", baseUrl: "https://api.perplexity.ai", models: ["sonar", "sonar-pro", "llama-3.1-sonar-large-128k-online"] },
  { id: "deepseek", name: "DeepSeek", kind: "cloud", baseUrl: "https://api.deepseek.com", models: ["deepseek-chat", "deepseek-reasoner"] },
  { id: "xai", name: "xAI", kind: "cloud", baseUrl: "https://api.x.ai/v1", models: ["grok-2-latest", "grok-2-vision-latest"] },
  { id: "ai21", name: "AI21", kind: "cloud", baseUrl: "https://api.ai21.com/studio/v1", models: ["jamba-1.5-large", "jamba-1.5-mini"] },
  { id: "nvidia", name: "NVIDIA NIM", kind: "cloud", baseUrl: "https://integrate.api.nvidia.com/v1", models: ["meta/llama-3.1-70b-instruct", "mistralai/mixtral-8x7b-instruct-v0.1"] },
  { id: "cerebras", name: "Cerebras", kind: "cloud", baseUrl: "https://api.cerebras.ai/v1", models: ["llama3.1-8b", "llama3.1-70b"] },
  { id: "sambanova", name: "SambaNova", kind: "cloud", baseUrl: "https://api.sambanova.ai/v1", models: ["Meta-Llama-3.1-405B-Instruct", "Meta-Llama-3.1-70B-Instruct"] },
  { id: "replicate", name: "Replicate", kind: "cloud", baseUrl: "https://api.replicate.com/v1", models: ["meta/meta-llama-3-70b-instruct", "mistralai/mixtral-8x7b-instruct-v0.1"] },
  { id: "huggingface", name: "Hugging Face Inference", kind: "cloud", baseUrl: "https://api-inference.huggingface.co", models: ["meta-llama/Meta-Llama-3-8B-Instruct", "mistralai/Mistral-7B-Instruct-v0.3", "Qwen/Qwen2.5-72B-Instruct"] },
  { id: "bedrock", name: "AWS Bedrock", kind: "cloud", baseUrl: "https://bedrock-runtime.{region}.amazonaws.com", models: ["anthropic.claude-3-5-sonnet", "meta.llama3-70b-instruct", "amazon.titan-text-premier"] },
  { id: "custom_openai", name: "OpenAI compatible personalizado", kind: "cloud", baseUrl: "https://tu-endpoint/v1", models: ["modelo-personalizado"] },
  { id: "ollama", name: "Ollama local", kind: "local", baseUrl: "http://localhost:11434", models: ["llama3.2:3b", "llama3.1:8b", "mistral", "qwen2.5"] },
  { id: "lmstudio", name: "LM Studio local", kind: "local", baseUrl: "http://localhost:1234/v1", models: ["local-model", "downloaded GGUF model"] },
  { id: "vllm", name: "vLLM local", kind: "local", baseUrl: "http://localhost:8000/v1", models: ["served-model", "openai-compatible model"] }
];

const SAMPLE_QUESTIONS = [
  {
    type: "true_false",
    title: "VERDADERO/FALSO",
    status: "incorrect",
    text: "Para especificar el nodo exacto en el que se tiene que ejecutar un pod, se establece dentro del manifest correspondiente el campo NodeName",
    score: "0 / 0,5",
    options: [
      { label: "Verdadero", state: "correct", rightNote: "Respuesta correcta" },
      { label: "Incorrecto: Falso", state: "wrong" }
    ],
    correct: true,
    explanation: "La respuesta correcta puede verificarse directamente en el documento usado como contexto."
  },
  {
    type: "multiple_choice",
    title: "OPCIÓN MÚLTIPLE",
    status: "correct",
    text: "Mejor comando para obtener \"debmalya\" en el árbol:",
    score: "0,5 / 0,5",
    options: [
      { label: "A   Correcta: ldapsearch -x -b \"ou=computer science,ou=people,dc=mun,dc=edu\" \"(objectClass=*)\" uid", state: "correct", rightNote: "Respuesta correcta" },
      { label: "B   ldapsearch -x -b \"ou=human resources,ou=servers,dc=mun,dc=edu\" \"(objectClass=*)\" uid" },
      { label: "C   ldapsearch -x -b \"ou=edu,ou=servers,dc=mun,dc=edu\" \"(objectClass=*)\" uid" },
      { label: "D   ldapsearch -x -b \"ou=human resources,ou=people,dc=mun,dc=edu\" \"(objectClass=*)\" uid" }
    ],
    correct: "A",
    explanation: "La ruta de búsqueda coincide con el fragmento fuente seleccionado."
  },
  {
    type: "fill_blank",
    title: "COMPLETAR EL ESPACIO EN BLANCO",
    status: "correct",
    text: "RAID que no tiene redundancia (escribe sólo el número)",
    score: "0,5 / 0,5",
    options: [
      { label: "Correcto\nLa respuesta aceptable para BLANK-1 es 0\nLas respuestas deben coincidir con exactitud", state: "correct" }
    ],
    correct: ["0"],
    explanation: "La respuesta se compara de forma exacta con el valor esperado."
  },
  {
    type: "matching",
    title: "COINCIDENCIA",
    status: "partial",
    text: "Relaciona la palabra de la izquierda con la palabra o frase de la derecha que más corresponda",
    score: "0,1 / 0,5",
    options: [
      { label: "Correcta: Congelar fs", state: "correct" },
      { label: "Incorrecta: No se puede adjuntar", state: "wrong" },
      { label: "Incorrecta: root no puede escribir", state: "wrong" },
      { label: "Correcta: Crea un volume group", state: "correct" },
      { label: "Correcta: encriptado", state: "correct" }
    ],
    correct: "matching",
    explanation: "Ejemplo de pregunta de coincidencia siguiendo el estilo visual de referencia."
  }
];

const state = loadState();
const providerModelMeta = {};
let view = "dashboard";
let activeProjectId = state.activeProjectId || state.projects[0]?.id || null;
let activeExamId = null;

setupPdfJs();

const dom = {
  projectList: document.getElementById("projectList"),
  dashboardView: document.getElementById("dashboardView"),
  projectsView: document.getElementById("projectsView"),
  settingsView: document.getElementById("settingsView"),
  viewTitle: document.getElementById("viewTitle"),
  viewEyebrow: document.getElementById("viewEyebrow"),
  modalBackdrop: document.getElementById("modalBackdrop"),
  modalContent: document.getElementById("modalContent"),
  modalCloseBtn: document.getElementById("modalCloseBtn"),
  toast: document.getElementById("toast"),
  activeModelLabel: document.getElementById("activeModelLabel"),
  activeModeLabel: document.getElementById("activeModeLabel"),
  newProjectBtn: document.getElementById("newProjectBtn")
};

function loadState() {
  const now = new Date().toISOString();
  const fallback = {
    projects: [{
      id: "proj_demo",
      name: "Tema 5 - Sistemas Operativos",
      description: "Material para oposición informática",
      tags: ["SO", "Kubernetes", "Linux"],
      createdAt: now,
      updatedAt: now,
      quizConfig: {
        questionTypes: ["multiple_choice", "fill_blank", "true_false"],
        questionCount: 12,
        difficulty: "medium",
        language: "Español",
        penalty: 0.25
      },
      strictContext: true,
      aiPrompt: ""
    }],
    documents: [],
    exams: [],
    results: [],
    settings: {
      providerId: "openrouter",
      model: "openai/gpt-4o-mini",
      baseUrls: {},
      encryptedApiKey: null,
      generalInstructions: "",
      passHint: ""
    }
  };
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return stored ? mergeState(fallback, stored) : fallback;
  } catch {
    return fallback;
  }
}

function mergeState(fallback, stored) {
  const projects = (stored.projects?.length ? stored.projects : fallback.projects).map((project) => ({
    ...project,
    strictContext: project.strictContext !== false,
    aiPrompt: project.aiPrompt || ""
  }));
  const settings = { ...fallback.settings, ...(stored.settings || {}) };
  if (settings.apiKey && !settings.encryptedApiKey) {
    settings.pendingPlainApiKey = settings.apiKey;
  }
  delete settings.apiKey;
  return {
    ...fallback,
    ...stored,
    settings,
    projects
  };
}

function saveState(renderAfter = true) {
  state.activeProjectId = activeProjectId;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (renderAfter) render();
}

function render() {
  renderSidebar();
  renderStatus();
  document.querySelectorAll(".view").forEach((node) => node.classList.remove("is-visible"));
  document.getElementById(`${view}View`).classList.add("is-visible");
  document.querySelectorAll("[data-view]").forEach((node) => node.classList.toggle("is-active", node.dataset.view === view));
  if (view === "dashboard") renderDashboard();
  if (view === "projects") renderProject();
  if (view === "settings") renderSettings();
}

function renderSidebar() {
  dom.projectList.innerHTML = state.projects.map((project) => `
    <button class="project-row ${project.id === activeProjectId ? "is-active" : ""}" data-project="${project.id}" type="button">
      <span>${escapeHtml(project.name)}</span>
      <small>${getProjectDocuments(project.id).length}</small>
    </button>
  `).join("");
  dom.projectList.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      activeProjectId = button.dataset.project;
      activeExamId = null;
      setView("projects");
    });
  });
}

function renderStatus() {
  const provider = getProvider();
  dom.activeModelLabel.textContent = state.settings.model || provider.models[0];
  dom.activeModeLabel.textContent = provider.kind === "local" ? "IA local seleccionada" : `${provider.name} cloud`;
}

function renderDashboard() {
  dom.viewEyebrow.textContent = "Panel general";
  dom.viewTitle.textContent = "Dashboard";
  const resultAverage = state.results.length
    ? (state.results.reduce((sum, result) => sum + result.score, 0) / state.results.length).toFixed(1)
    : "0.0";
  dom.dashboardView.innerHTML = `
    <section class="workspace-grid">
      <div class="surface intro">
        <div>
          <p class="section-kicker">TestGen AI</p>
          <h2>Genera exámenes desde tus documentos y corrígelos con estilo académico.</h2>
          <p>La app trabaja con el contenido subido, conserva proyectos en local y prepara el prompt para que la IA no use conocimiento externo.</p>
        </div>
        <div class="actions">
          <button class="button" id="dashboardProjectBtn" type="button">Abrir proyecto</button>
          <button class="button button--soft" id="dashboardAiBtn" type="button">Configurar IA</button>
        </div>
      </div>
      <div class="surface metric-board">
        <div><span>Proyectos</span><strong>${state.projects.length}</strong></div>
        <div><span>Documentos</span><strong>${state.documents.length}</strong></div>
        <div><span>Exámenes</span><strong>${state.exams.length}</strong></div>
        <div><span>Media</span><strong>${resultAverage}</strong></div>
      </div>
    </section>
    <section class="surface mt">
      <div class="section-head">
        <div>
          <p class="section-kicker">Siguiente paso</p>
          <h2>Flujo de trabajo</h2>
        </div>
      </div>
      <div class="workflow-grid">
        <div class="workflow-step">
          <span>1</span>
          <strong>Crea o abre un proyecto</strong>
          <p>Organiza un tema, asignatura u oposición con sus etiquetas.</p>
        </div>
        <div class="workflow-step">
          <span>2</span>
          <strong>Sube documentación</strong>
          <p>Añade PDF, DOCX, TXT o MD para generar preguntas desde contexto propio.</p>
        </div>
        <div class="workflow-step">
          <span>3</span>
          <strong>Configura IA</strong>
          <p>Selecciona proveedor cloud o deja una opción local al final del selector.</p>
        </div>
        <div class="workflow-step">
          <span>4</span>
          <strong>Genera y practica</strong>
          <p>Responde, finaliza el examen y revisa nota, errores y explicaciones.</p>
        </div>
      </div>
    </section>
  `;
  document.getElementById("dashboardProjectBtn").addEventListener("click", () => setView("projects"));
  document.getElementById("dashboardAiBtn").addEventListener("click", () => setView("settings"));
}

function renderProject() {
  const project = getActiveProject();
  dom.viewEyebrow.textContent = "Proyecto activo";
  dom.viewTitle.textContent = project.name;
  if (activeExamId) return renderExam(project, state.exams.find((exam) => exam.id === activeExamId));
  const docs = getProjectDocuments(project.id);
  const exams = state.exams.filter((exam) => exam.projectId === project.id);
  dom.projectsView.innerHTML = `
    <section class="surface project-main">
      <div class="section-head">
        <div>
          <p class="section-kicker">${escapeHtml(project.tags.join(" · ") || "Sin etiquetas")}</p>
          <h2>${escapeHtml(project.name)}</h2>
          <p>${escapeHtml(project.description || "Añade una descripción para identificar el proyecto.")}</p>
        </div>
        <div class="actions">
          <button class="icon-button" id="editProjectBtn" title="Editar proyecto" type="button">✎</button>
          <button class="icon-button danger" id="deleteProjectBtn" title="Eliminar proyecto" type="button">×</button>
        </div>
      </div>
      <form class="form project-ai-form" id="projectAiForm">
        <label class="switch-row"><input type="checkbox" name="strictContext" ${project.strictContext !== false ? "checked" : ""}> Usar exclusivamente los archivos seleccionados como contexto</label>
        <label>Prompt del proyecto para la IA
          <textarea name="aiPrompt" placeholder="Ej: genera preguntas tipo oposición, prioriza conceptos difíciles, evita preguntas triviales...">${escapeHtml(project.aiPrompt || "")}</textarea>
        </label>
      </form>
    </section>
    <section class="workspace-grid mt">
      <div class="surface">
        <div class="section-head">
          <div>
            <p class="section-kicker">Documentación</p>
            <h2>Archivos del proyecto</h2>
          </div>
        </div>
        <label class="dropzone" id="dropzone">
          <input id="documentInput" type="file" multiple accept=".pdf,.doc,.docx,.txt,.md,.png,.jpg,.jpeg">
          <strong>Arrastra aquí tus archivos</strong>
          <span>PDF recomendado · también TXT, MD, DOCX, PNG y JPG</span>
        </label>
        <div class="doc-list">${docs.length ? docs.map(renderDoc).join("") : `<p class="empty">No hay documentos subidos.</p>`}</div>
      </div>
      <div class="surface">
        <div class="section-head">
          <div>
            <p class="section-kicker">Generación</p>
            <h2>Configurar preguntas</h2>
          </div>
        </div>
        ${renderQuizForm(project, docs)}
      </div>
    </section>
    <section class="surface mt">
      <div class="section-head">
        <div>
          <p class="section-kicker">Historial</p>
          <h2>Exámenes generados</h2>
        </div>
      </div>
      <div class="exam-list">${exams.length ? exams.map(renderExamRow).join("") : `<p class="empty">Todavía no has generado preguntas.</p>`}</div>
    </section>
  `;
  bindProject(project);
}

function renderQuizForm(project, docs) {
  const config = project.quizConfig;
  const types = [
    ["multiple_choice", "Opción múltiple"],
    ["fill_blank", "Relleno de huecos"],
    ["true_false", "Verdadero / Falso"],
    ["short_answer", "Respuesta corta"],
    ["matching", "Coincidencia"]
  ];
  return `
    <form class="form" id="quizForm">
      <fieldset>
        <legend>Tipos de preguntas</legend>
        <div class="choice-grid">
          ${types.map(([value, label]) => `<label><input type="checkbox" name="questionTypes" value="${value}" ${config.questionTypes.includes(value) ? "checked" : ""}> ${label}</label>`).join("")}
        </div>
      </fieldset>
      <label>Número de preguntas
        <input name="questionCount" type="number" min="5" max="50" value="${config.questionCount}">
      </label>
      <label>Dificultad
        <select name="difficulty">
          ${optionList(["easy:Fácil", "medium:Media", "hard:Difícil", "mixed:Mixta"], config.difficulty)}
        </select>
      </label>
      <label>Idioma
        <select name="language">${optionList(["Español", "Inglés", "Catalán", "Gallego", "Euskera"], config.language)}</select>
      </label>
      <label>Penalización
        <select name="penalty">${optionList(["0:Sin penalización", "0.25:1/4 por fallo", "0.33:1/3 por fallo", "1:1 por fallo"], String(config.penalty))}</select>
      </label>
      <div class="actions">
        <button class="button button--soft" type="submit">Guardar configuración</button>
        <button class="button" id="generateBtn" type="button">Generar preguntas</button>
      </div>
    </form>
  `;
}

function renderSettings() {
  dom.viewEyebrow.textContent = "Cloud primero · Local al final";
  dom.viewTitle.textContent = "Configuración IA";
  const provider = getProvider();
  const cloudProviders = AI_PROVIDERS.filter((item) => item.kind === "cloud");
  const localProviders = AI_PROVIDERS.filter((item) => item.kind === "local");
  dom.settingsView.innerHTML = `
    <section class="surface ai-config">
      <div class="section-head">
        <div>
          <p class="section-kicker">Proveedor y modelo</p>
          <h2>Selecciona IA cloud o local</h2>
          <p>Los proveedores cloud aparecen primero. Las opciones de IA local quedan al final del selector.</p>
        </div>
        <span class="pill ${provider.kind === "local" ? "pill--local" : "pill--cloud"}">${provider.kind === "local" ? "LOCAL" : "CLOUD"}</span>
      </div>
      <form class="form form--wide" id="aiForm">
        <label>Proveedor
          <select id="providerSelect" name="providerId">
            <optgroup label="IA Cloud">
              ${cloudProviders.map((item) => `<option value="${item.id}" ${item.id === provider.id ? "selected" : ""}>${item.name}</option>`).join("")}
            </optgroup>
            <optgroup label="IA Local">
              ${localProviders.map((item) => `<option value="${item.id}" ${item.id === provider.id ? "selected" : ""}>${item.name}</option>`).join("")}
            </optgroup>
          </select>
        </label>
        <label>API Base URL / Endpoint
          <input id="baseUrlInput" name="baseUrl" value="${escapeHtml(getConfiguredBaseUrl(provider.id))}">
        </label>
        <label>Modelo
          <select id="modelSelect" name="model">
            ${renderModelOptions(provider.id, provider.models, state.settings.model)}
          </select>
        </label>
        <label>API Key
          <input name="apiKey" type="password" autocomplete="off" placeholder="${state.settings.encryptedApiKey ? "API key guardada cifrada" : "Pegar API key para guardarla cifrada"}">
        </label>
        <label class="form-full">Prompt general para la IA
          <textarea name="generalInstructions" placeholder="Instrucciones globales que se aplicarán a todos los proyectos...">${escapeHtml(state.settings.generalInstructions || "")}</textarea>
        </label>
        <div class="actions">
          <button class="button button--soft" id="loadModelsBtn" type="button">Cargar modelos</button>
          <button class="button button--soft" id="testAiBtn" type="button">Probar conexión</button>
          <button class="button" type="submit">Guardar configuración</button>
        </div>
      </form>
      <div class="free-models-panel" id="freeModelsPanel">
        ${renderFreeModelsPanel(provider.id)}
      </div>
    </section>
    <section class="surface mt">
      <div class="provider-grid">
        ${AI_PROVIDERS.map((item) => `<div class="provider-card ${item.kind}"><strong>${item.name}</strong><span>${item.kind === "cloud" ? "Cloud" : "Local"}</span><small>${item.baseUrl}</small></div>`).join("")}
      </div>
    </section>
  `;
  bindSettings();
}

function renderExam(project, exam) {
  if (!exam) {
    activeExamId = null;
    return renderProject();
  }
  const result = state.results.find((item) => item.examId === exam.id);
  dom.viewEyebrow.textContent = result ? "Resultados" : "Vista de examen";
  dom.viewTitle.textContent = project.name;
  dom.projectsView.innerHTML = `
    <section class="exam-shell">
      <div class="exam-toolbar">
        <div>
          <strong>${escapeHtml(project.name)}</strong>
          <span>Preguntas ${Object.keys(exam.answers).length} / ${exam.questions.length}</span>
        </div>
        <div class="actions">
          ${result ? `<button class="button button--soft" id="repeatExamBtn" type="button">Repetir</button>` : `<button class="button" id="finishExamBtn" type="button">Finalizar examen</button>`}
          <button class="button button--soft" id="backToProjectBtn" type="button">Volver</button>
        </div>
      </div>
      <div class="question-stack">
        ${exam.questions.map((question, index) => renderExamQuestion(question, index + 1, exam.answers[question.id], result)).join("")}
      </div>
      ${result ? renderResultPanel(result, exam) : ""}
    </section>
  `;
  bindExam(exam, result);
}

function renderQuestionPreview(question, number) {
  return `
    <article class="question-block">
      <header class="question-header">
        <div class="question-title-line">
          <span class="question-number">${number}</span>
          <strong>${escapeHtml(question.title)}</strong>
          <span class="status-badge ${question.status}">${statusLabel(question.status)}</span>
        </div>
        <div class="question-actions">
          <span class="score-pill">${escapeHtml(question.score)}</span>
          <span class="collapse-icon">⌃</span>
        </div>
      </header>
      <p class="question-text">${escapeHtml(question.text)}</p>
      <div class="answer-list">
        ${question.options.map((option) => `<div class="answer-row ${option.state || ""}"><span class="answer-check">${option.state === "correct" ? "✓" : option.state === "wrong" ? "×" : ""}</span><span>${escapeHtml(option.label)}</span>${option.rightNote ? `<em>${escapeHtml(option.rightNote)}</em>` : ""}</div>`).join("")}
      </div>
    </article>
  `;
}

function renderExamQuestion(question, number, answer, result) {
  const answered = answer !== undefined && answer !== "";
  const correctedClass = result ? (isCorrect(question, answer) ? "is-correct" : "is-wrong") : "";
  return `
    <article class="question-block ${answered ? "is-answered" : ""} ${correctedClass}">
      <header class="question-header">
        <div class="question-title-line">
          <span class="question-number">${number}</span>
          <strong>${escapeHtml(typeTitle(question.type))}</strong>
          ${result ? `<span class="status-badge ${isCorrect(question, answer) ? "correct" : "incorrect"}">${isCorrect(question, answer) ? "CORRECTO" : "INCORRECTO"}</span>` : ""}
        </div>
        <span class="score-pill">${result && isCorrect(question, answer) ? "0,5 / 0,5" : "0 / 0,5"}</span>
      </header>
      <p class="question-text">${escapeHtml(question.text)}</p>
      ${renderAnswerInput(question, answer, Boolean(result))}
      ${result ? `<div class="feedback-line"><strong>Explicación:</strong> ${escapeHtml(question.explanation)}<br><strong>Fuente:</strong> ${escapeHtml(question.sourceFragment)}</div>` : ""}
    </article>
  `;
}

function renderAnswerInput(question, answer, disabled) {
  if (question.type === "multiple_choice") {
    return `<div class="answer-list">${question.options.map((option) => {
      const letter = option.slice(0, 1);
      const state = disabled && letter === question.correct ? "correct" : disabled && answer === letter && answer !== question.correct ? "wrong" : "";
      return `<label class="answer-row ${state}"><input type="radio" name="${question.id}" value="${letter}" ${answer === letter ? "checked" : ""} ${disabled ? "disabled" : ""}> <span>${escapeHtml(option)}</span>${state === "correct" ? "<em>Respuesta correcta</em>" : ""}</label>`;
    }).join("")}</div>`;
  }
  if (question.type === "true_false") {
    return `<div class="answer-list">
      <label class="answer-row ${disabled && question.correct === true ? "correct" : ""}"><input type="radio" name="${question.id}" value="true" ${answer === true ? "checked" : ""} ${disabled ? "disabled" : ""}> Verdadero</label>
      <label class="answer-row ${disabled && question.correct === false ? "correct" : disabled && answer === false && answer !== question.correct ? "wrong" : ""}"><input type="radio" name="${question.id}" value="false" ${answer === false ? "checked" : ""} ${disabled ? "disabled" : ""}> Falso</label>
    </div>`;
  }
  if (question.type === "matching") {
    const choices = getMatchingChoices(question);
    return `<div class="matching-list">
      ${(question.pairs || []).map((pair, index) => `
        <label class="matching-row">
          <span>${index + 1}. ${escapeHtml(pair.left)}</span>
          <select name="${question.id}" data-match-index="${index}" ${disabled ? "disabled" : ""}>
            <option value="">Selecciona respuesta</option>
            ${choices.map((choice) => `<option value="${escapeHtml(choice)}" ${Array.isArray(answer) && answer[index] === choice ? "selected" : ""}>${escapeHtml(choice)}</option>`).join("")}
          </select>
          ${disabled ? `<em>Correcta: ${escapeHtml(pair.right)}</em>` : ""}
        </label>
      `).join("")}
    </div>`;
  }
  return `<input class="blank-input" name="${question.id}" value="${escapeHtml(Array.isArray(answer) ? answer.join(", ") : answer || "")}" ${disabled ? "disabled" : ""} placeholder="Respuesta">`;
}

function renderResultPanel(result, exam) {
  return `
    <section class="surface mt result-panel">
      <div class="result-score">
        <strong>${result.correct} / ${exam.questions.length}</strong>
        <span>${result.score.toFixed(1)} / 10</span>
      </div>
      <div class="metric-board">
        <div><span>Correctas</span><strong>${result.correct}</strong></div>
        <div><span>Incorrectas</span><strong>${result.incorrect}</strong></div>
        <div><span>Sin responder</span><strong>${result.blank}</strong></div>
        <div><span>Penalización</span><strong>${result.penalty}</strong></div>
      </div>
    </section>
  `;
}

function renderModelOptions(providerId, models, selected = "") {
  return models.map((model) => {
    const meta = getModelMeta(providerId, model);
    const free = isFreeModel(model, meta);
    const label = meta?.label || model;
    const text = `${free ? "🟢 GRATIS · " : ""}${label}`;
    return `<option class="${free ? "model-free" : ""}" value="${escapeHtml(model)}" ${model === selected ? "selected" : ""}>${escapeHtml(text)}</option>`;
  }).join("");
}

function renderFreeModelsPanel(providerId) {
  const provider = getProvider(providerId);
  const freeModels = provider.models
    .filter((model) => isFreeModel(model, getModelMeta(providerId, model)))
    .slice(0, 24);
  if (!freeModels.length) {
    return `<p class="empty">No se han detectado modelos gratuitos en el catálogo cargado de ${escapeHtml(provider.name)}.</p>`;
  }
  return `
    <div class="free-models-head">
      <strong>Modelos gratis detectados</strong>
      <span>${freeModels.length}${provider.models.length > freeModels.length ? " visibles" : ""}</span>
    </div>
    <div class="free-model-list">
      ${freeModels.map((model) => {
        const meta = getModelMeta(providerId, model);
        return `<button class="free-model-chip" data-free-model="${escapeHtml(model)}" type="button">🟢 ${escapeHtml(meta?.name || model)}</button>`;
      }).join("")}
    </div>
  `;
}

function bindFreeModelButtons() {
  document.querySelectorAll("[data-free-model]").forEach((button) => {
    button.addEventListener("click", () => {
      const modelSelect = document.getElementById("modelSelect");
      if (modelSelect) {
        modelSelect.value = button.dataset.freeModel;
        state.settings.model = button.dataset.freeModel;
        saveState(false);
        renderStatus();
      }
    });
  });
}

function bindProject(project) {
  document.getElementById("editProjectBtn").addEventListener("click", () => openProjectModal(project));
  document.getElementById("deleteProjectBtn").addEventListener("click", () => deleteProject(project.id));
  document.getElementById("quizForm").addEventListener("submit", (event) => saveQuiz(event, project));
  document.querySelectorAll("#quizForm input, #quizForm select").forEach((control) => {
    control.addEventListener("change", () => {
      syncQuizConfigFromForm(project);
      saveState(false);
    });
  });
  document.getElementById("generateBtn").addEventListener("click", (event) => generateExam(project, event.currentTarget));
  const input = document.getElementById("documentInput");
  const dropzone = document.getElementById("dropzone");
  input.addEventListener("change", () => addDocuments(input.files, project.id));
  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragging"));
  dropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
    addDocuments(event.dataTransfer.files, project.id);
  });
  document.querySelectorAll("[data-remove-doc]").forEach((button) => button.addEventListener("click", () => {
    state.documents = state.documents.filter((doc) => doc.id !== button.dataset.removeDoc);
    project.quizConfig.documentIds = (project.quizConfig.documentIds || []).filter((id) => id !== button.dataset.removeDoc);
    toast("Documento eliminado.");
    saveState();
  }));
  document.querySelectorAll("[data-ai-doc]").forEach((checkbox) => checkbox.addEventListener("change", () => {
    const selected = new Set(project.quizConfig.documentIds || []);
    if (checkbox.checked) selected.add(checkbox.value);
    else selected.delete(checkbox.value);
    project.quizConfig.documentIds = Array.from(selected);
    saveState(false);
  }));
  document.getElementById("projectAiForm").addEventListener("input", (event) => {
    const form = event.currentTarget;
    const data = new FormData(form);
    project.strictContext = data.get("strictContext") === "on";
    project.aiPrompt = String(data.get("aiPrompt") || "").trim();
    saveState(false);
  });
  document.querySelectorAll("[data-open-exam]").forEach((button) => button.addEventListener("click", () => {
    activeExamId = button.dataset.openExam;
    render();
  }));
  document.querySelectorAll("[data-delete-exam]").forEach((button) => button.addEventListener("click", () => {
    deleteExam(button.dataset.deleteExam);
  }));
}

function bindSettings() {
  const providerSelect = document.getElementById("providerSelect");
  providerSelect.addEventListener("change", () => {
    const provider = getProvider(providerSelect.value);
    document.getElementById("baseUrlInput").value = getConfiguredBaseUrl(provider.id);
    document.getElementById("modelSelect").innerHTML = renderModelOptions(provider.id, provider.models);
    document.getElementById("freeModelsPanel").innerHTML = renderFreeModelsPanel(provider.id);
    state.settings.providerId = provider.id;
    state.settings.model = provider.models[0];
    saveState(false);
    renderStatus();
    bindFreeModelButtons();
  });
  document.getElementById("modelSelect").addEventListener("change", (event) => {
    state.settings.model = event.target.value;
    saveState(false);
    renderStatus();
  });
  document.getElementById("loadModelsBtn").addEventListener("click", async () => {
    const provider = getProvider(providerSelect.value);
    if (provider.id === "openrouter") await loadOpenRouterModels();
    else if (provider.id === "ollama") await detectOllamaModels();
    else await loadOpenAiCompatibleModels(provider);
  });
  document.getElementById("testAiBtn").addEventListener("click", () => toast("Configuración preparada para la conexión real."));
  document.getElementById("aiForm").addEventListener("submit", saveAiSettings);
  bindFreeModelButtons();
}

function bindExam(exam, result) {
  document.getElementById("backToProjectBtn").addEventListener("click", () => {
    activeExamId = null;
    render();
  });
  if (result) {
    document.getElementById("repeatExamBtn").addEventListener("click", () => {
      exam.answers = {};
      state.results = state.results.filter((item) => item.examId !== exam.id);
      saveState();
    });
    return;
  }
  document.querySelectorAll(".question-block input, .question-block select").forEach((input) => {
    input.addEventListener("input", () => {
      const question = exam.questions.find((item) => item.id === input.name);
      if (question.type === "matching") {
        exam.answers[input.name] = Array.from(document.querySelectorAll(`select[name="${CSS.escape(input.name)}"]`)).map((item) => item.value.trim());
      } else {
        exam.answers[input.name] = question.type === "true_false" ? input.value === "true" : input.value;
      }
      saveState(false);
    });
  });
  document.getElementById("finishExamBtn").addEventListener("click", () => finishExam(exam));
}

function saveQuiz(event, project) {
  event.preventDefault();
  syncQuizConfigFromForm(project, event.currentTarget);
  project.updatedAt = new Date().toISOString();
  toast("Configuración guardada.");
  saveState();
}

function syncQuizConfigFromForm(project, form = document.getElementById("quizForm")) {
  const data = new FormData(form);
  const questionTypes = data.getAll("questionTypes");
  project.quizConfig = {
    ...project.quizConfig,
    questionTypes,
    questionCount: Number(data.get("questionCount")),
    difficulty: String(data.get("difficulty")),
    language: String(data.get("language")),
    penalty: Number(data.get("penalty"))
  };
  return project.quizConfig;
}

async function saveAiSettings(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const provider = getProvider(String(data.get("providerId")));
  state.settings.providerId = provider.id;
  state.settings.model = String(data.get("model")) || provider.models[0];
  state.settings.baseUrls = state.settings.baseUrls || {};
  state.settings.baseUrls[provider.id] = String(data.get("baseUrl") || provider.baseUrl).trim();
  const apiKey = String(data.get("apiKey") || "").trim();
  if (apiKey) state.settings.encryptedApiKey = await encryptApiKeyForDevice(apiKey);
  delete state.settings.pendingPlainApiKey;
  state.settings.generalInstructions = String(data.get("generalInstructions") || "").trim();
  toast("Configuración IA guardada.");
  saveState();
}

async function addDocuments(files, projectId) {
  for (const file of Array.from(files).slice(0, 10)) {
    const extension = file.name.split(".").pop().toLowerCase();
    let text = "";
    try {
      if (["txt", "md"].includes(extension)) text = await file.text();
      if (extension === "pdf") text = await extractPdfText(file);
    } catch (error) {
      toast(`No se pudo extraer texto de ${file.name}.`);
    }
    const document = {
      id: `doc_${crypto.randomUUID()}`,
      projectId,
      name: file.name,
      type: extension,
      size: file.size,
      extractedText: text,
      chunks: chunkText(text),
      extractionStatus: text ? "ok" : "pending",
      uploadedAt: new Date().toISOString()
    };
    state.documents.push(document);
    const project = state.projects.find((item) => item.id === projectId);
    if (project) {
      project.quizConfig.documentIds = Array.from(new Set([...(project.quizConfig.documentIds || []), document.id]));
    }
  }
  toast("Documentos añadidos.");
  saveState();
}

async function generateExam(project, button) {
  const liveConfig = syncQuizConfigFromForm(project);
  if (!liveConfig.questionTypes.length) {
    toast("Selecciona al menos un tipo de pregunta.");
    return;
  }
  const selectedIds = project.quizConfig.documentIds || [];
  const projectDocs = getProjectDocuments(project.id);
  const docs = selectedIds.length ? projectDocs.filter((doc) => selectedIds.includes(doc.id)) : projectDocs;
  const context = docs.map((doc) => doc.extractedText).filter(Boolean).join("\n\n");
  if (!context.trim()) {
    toast("Selecciona al menos un archivo con texto extraíble para enviarlo a la IA.");
    return;
  }
  const count = Math.min(liveConfig.questionCount, 20);
  const allowedTypes = liveConfig.questionTypes;
  const provider = getProvider();
  button.disabled = true;
  button.textContent = "Generando con IA...";
  let questions = [];
  try {
    const usedQuestions = Array.from(getUsedQuestionFingerprints(project.id));
    const aiQuestions = await requestAiQuestions(project, provider, context, count, allowedTypes, usedQuestions);
    questions = normalizeAiQuestions(aiQuestions, project, context);
    validateQuestionTypeVariety(questions, allowedTypes);
  } catch (error) {
    toast(error.message || "No se pudo generar con IA.");
  } finally {
    button.disabled = false;
    button.textContent = "Generar preguntas";
  }
  const used = getUsedQuestionFingerprints(project.id);
  questions = questions.filter((question) => {
    const fingerprint = getQuestionFingerprint(question);
    if (used.has(fingerprint)) return false;
    question.fingerprint = fingerprint;
    used.add(fingerprint);
    return true;
  });
  if (!questions.length) {
    toast("La IA devolvió preguntas repetidas o vacías. Genera otra tanda.");
    return;
  }
  const exam = {
    id: `exam_${crypto.randomUUID()}`,
    projectId: project.id,
    generatedAt: new Date().toISOString(),
    aiModel: `${provider.name} · ${state.settings.model}`,
    config: project.quizConfig,
    questions,
    answers: {}
  };
  state.exams.push(exam);
  activeExamId = exam.id;
  toast(`${questions.length} preguntas generadas por IA.`);
  saveState();
}

async function requestAiQuestions(project, provider, context, count, allowedTypes, usedQuestions) {
  const prompt = buildGenerationPrompt(project, context, count, allowedTypes, usedQuestions);
  if (provider.kind === "local" && provider.id === "ollama") {
    return requestOllamaQuestions(provider, prompt);
  }
  if (provider.kind === "local") {
    return requestOpenAiCompatibleQuestions(provider, prompt, "");
  }
  const selectedModel = state.settings.model || provider.models[0];
  const apiKey = provider.id === "openrouter" || !isFreeModel(selectedModel, getModelMeta(provider.id, selectedModel))
    ? await getStoredApiKey(provider)
    : "";
  return requestOpenAiCompatibleQuestions(provider, prompt, apiKey);
}

function buildGenerationPrompt(project, context, count, allowedTypes, usedQuestions) {
  const selectedTypes = allowedTypes.join(", ");
  const forbiddenTypes = ["multiple_choice", "fill_blank", "true_false", "short_answer", "matching"].filter((type) => !allowedTypes.includes(type));
  const distribution = buildTypeDistribution(count, allowedTypes);
  const priorQuestions = usedQuestions.length ? usedQuestions.slice(-80).map((item) => `- ${item}`).join("\n") : "- Ninguna";
  const contextLimit = getModelContextCharLimit();
  const generalInstructions = state.settings.generalInstructions?.trim()
    ? state.settings.generalInstructions.trim()
    : "Sin instrucciones generales.";
  const projectPrompt = project.aiPrompt?.trim() ? project.aiPrompt.trim() : "Sin instrucciones específicas del proyecto.";
  const contextPolicy = project.strictContext !== false
    ? "Usa exclusivamente el texto de los archivos seleccionados. No uses conocimiento externo."
    : "Puedes apoyarte en conocimiento general o investigar conceptualmente fuera del texto cuando sea útil, pero prioriza el material aportado.";
  return `
Eres un generador de exámenes especializado.
Política de contexto del proyecto: ${contextPolicy}

REGLAS ABSOLUTAS:
1. Respeta la política de contexto del proyecto.
2. Si usas información externa porque el proyecto lo permite, indícalo en la explicación.
3. Genera exactamente ${count} preguntas.
4. Usa estos tipos: ${selectedTypes}.
5. NO repitas preguntas ya generadas. Evita cualquier pregunta similar a las huellas listadas.
6. Responde solo JSON válido, sin markdown.
7. Las respuestas correctas deben verificarse directamente en el texto.
8. Respeta la distribución solicitada de tipos. No conviertas todo a opción múltiple.
9. Tipos PERMITIDOS: ${selectedTypes}.
10. Tipos PROHIBIDOS: ${forbiddenTypes.length ? forbiddenTypes.join(", ") : "ninguno"}.
11. Si multiple_choice no está permitido, NO generes options ni respuestas A/B/C/D.

DISTRIBUCIÓN OBLIGATORIA POR TIPO:
${distribution.map((item) => `- ${item.type}: ${item.count}`).join("\n")}

PROMPT GENERAL:
${generalInstructions}

PROMPT DEL PROYECTO:
${projectPrompt}

HUELLAS DE PREGUNTAS YA HECHAS:
${priorQuestions}

ESQUEMA JSON:
{
  "questions": [
    {
      "type": ${allowedTypes.map((type) => `"${type}"`).join(" | ")},
      "text": "Enunciado",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
      "correct": "A" | true | ["respuesta"] | "respuesta breve",
      "explanation": "Explicación basada en el documento",
      "sourceFragment": "Fragmento literal del documento"
    },
    {
      "type": "matching",
      "text": "Enunciado",
      "pairs": [{"left": "concepto", "right": "definición correcta"}],
      "choices": ["definición correcta", "respuesta distractora", "otra respuesta distractora"],
      "correct": [{"left": "concepto", "right": "definición correcta"}],
      "explanation": "Explicación basada en el documento",
      "sourceFragment": "Fragmento literal del documento"
    }
  ]
}

PROYECTO: ${project.name}
IDIOMA: ${project.quizConfig.language}
DIFICULTAD: ${project.quizConfig.difficulty}

TEXTO DEL DOCUMENTO:
---
${context.slice(0, contextLimit)}
---
`.trim();
}

async function requestOpenAiCompatibleQuestions(provider, prompt, apiKey) {
  const endpoint = getConfiguredBaseUrl(provider.id).replace(/\/$/, "");
  const body = {
    model: state.settings.model || provider.models[0],
    messages: [
      { role: "system", content: "Responde exclusivamente con JSON válido." },
      { role: "user", content: prompt }
    ],
    temperature: 0.8
  };
  if (provider.id !== "openrouter") body.response_format = { type: "json_object" };
  let response = await fetch(`${endpoint}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      ...(provider.id === "openrouter" ? { "HTTP-Referer": location.origin, "X-Title": "TestGen AI" } : {})
    },
    body: JSON.stringify(body)
  });
  if (!response.ok && response.status >= 400) {
    delete body.response_format;
    response = await fetch(`${endpoint}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
        ...(provider.id === "openrouter" ? { "HTTP-Referer": location.origin, "X-Title": "TestGen AI" } : {})
      },
      body: JSON.stringify(body)
    });
  }
  if (!response.ok) {
    const text = await response.text();
    throw new Error(formatAiHttpError(provider, response.status, text));
  }
  const payload = await response.json();
  const embeddedError = extractAiEmbeddedError(payload);
  if (embeddedError) throw new Error(embeddedError);
  const content = extractAiContent(payload);
  if (!content) {
    console.warn("Respuesta IA sin contenido", payload);
    throw new Error(`La IA no devolvió texto. Respuesta recibida: ${JSON.stringify(payload).slice(0, 260)}`);
  }
  return parseQuestionJson(content);
}

async function requestOllamaQuestions(provider, prompt) {
  const endpoint = getConfiguredBaseUrl(provider.id).replace(/\/$/, "");
  const response = await fetch(`${endpoint}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: state.settings.model || provider.models[0],
      stream: false,
      format: "json",
      messages: [
        { role: "system", content: "Responde exclusivamente con JSON válido." },
        { role: "user", content: prompt }
      ]
    })
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Error Ollama ${response.status}: ${text.slice(0, 160)}`);
  }
  const payload = await response.json();
  return parseQuestionJson(payload.message?.content || payload.response);
}

function parseQuestionJson(content) {
  if (!content) throw new Error("La IA no devolvió contenido.");
  let clean = content.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
  if (!clean.startsWith("{") && clean.includes("{")) {
    clean = clean.slice(clean.indexOf("{"), clean.lastIndexOf("}") + 1);
  }
  const parsed = JSON.parse(clean);
  const questions = Array.isArray(parsed) ? parsed : parsed.questions;
  if (!Array.isArray(questions)) throw new Error("La IA no devolvió el array questions.");
  return questions;
}

function extractAiContent(payload) {
  const choice = payload?.choices?.[0];
  const message = choice?.message;
  if (typeof message?.content === "string" && message.content.trim()) return message.content;
  if (Array.isArray(message?.content)) {
    const text = message.content
      .map((part) => part?.text || part?.content || "")
      .join("\n")
      .trim();
    if (text) return text;
  }
  if (typeof choice?.text === "string" && choice.text.trim()) return choice.text;
  if (typeof payload?.message?.content === "string" && payload.message.content.trim()) return payload.message.content;
  if (typeof payload?.response === "string" && payload.response.trim()) return payload.response;
  if (typeof payload?.output_text === "string" && payload.output_text.trim()) return payload.output_text;
  return "";
}

function extractAiEmbeddedError(payload) {
  const choice = payload?.choices?.[0];
  const error = choice?.error || payload?.error;
  if (!error) return "";
  const message = error.message || error.code || JSON.stringify(error);
  return `Error del modelo: ${message}`;
}

function formatAiHttpError(provider, status, text) {
  let detail = text;
  try {
    const parsed = JSON.parse(text);
    detail = parsed.error?.message || parsed.message || text;
  } catch {
    detail = text;
  }
  if (provider.id === "openrouter" && status === 401) {
    return "OpenRouter requiere API key incluso para modelos gratuitos. El modelo es gratis en coste, pero la API necesita autenticación.";
  }
  return `Error IA ${status}: ${String(detail).slice(0, 220)}`;
}

function getModelContextCharLimit() {
  const provider = getProvider();
  const model = state.settings.model || provider.models[0];
  const meta = getModelMeta(provider.id, model);
  const contextLength = Number(meta?.context_length || meta?.contextLength || 0);
  if (!Number.isFinite(contextLength) || contextLength <= 0) return 12000;
  return Math.max(4000, Math.min(24000, Math.floor(contextLength * 2.4)));
}

function buildTypeDistribution(count, allowedTypes) {
  const types = allowedTypes.length ? allowedTypes : ["multiple_choice"];
  const base = Math.floor(count / types.length);
  let remainder = count % types.length;
  return types.map((type) => {
    const extra = remainder > 0 ? 1 : 0;
    remainder -= extra;
    return { type, count: base + extra };
  });
}

function normalizeAiQuestions(questions, project, context) {
  const normalized = questions
    .map((question, index) => {
      const type = normalizeQuestionType(question.type, project.quizConfig.questionTypes);
      if (!type) return null;
      const base = {
        id: `q_${crypto.randomUUID()}`,
        type,
        text: String(question.text || "").trim(),
        explanation: String(question.explanation || "Explicación basada en el documento.").trim(),
        sourceFragment: String(question.sourceFragment || getContextFragment(context, index)).trim()
      };
      if (!base.text) return null;
      if (type === "multiple_choice") {
        const options = Array.isArray(question.options) ? question.options.map(String).slice(0, 4) : [];
        if (options.length < 2) return null;
        return { ...base, options, correct: normalizeCorrectLetter(question.correct) };
      }
      if (type === "fill_blank") {
        const correct = Array.isArray(question.correct) ? question.correct.map(String) : [String(question.correct || "")];
        return { ...base, correct: correct.filter(Boolean) };
      }
      if (type === "true_false") return { ...base, correct: question.correct === true || question.correct === "true" || question.correct === "Verdadero" };
      if (type === "matching") {
        const pairs = normalizePairs(question.pairs || question.options || question.correct);
        if (!pairs.length) return null;
        const distractors = normalizeMatchingChoices(question.choices || question.distractors || question.responses || question.answers);
        return { ...base, pairs, choices: buildMatchingChoices(pairs, distractors, context), correct: pairs };
      }
      return { ...base, correct: String(question.correct || question.expectedAnswer || "") };
    })
    .filter(Boolean);
  if (!normalized.length && questions.length) {
    throw new Error(`La IA devolvió tipos no permitidos. Tipos seleccionados: ${project.quizConfig.questionTypes.join(", ")}.`);
  }
  return normalized;
}

function normalizeQuestionType(type, allowedTypes) {
  const raw = String(type || "").trim().toLowerCase();
  const alias = {
    multiple: "multiple_choice",
    multiple_choice: "multiple_choice",
    option_multiple: "multiple_choice",
    opcion_multiple: "multiple_choice",
    selección: "multiple_choice",
    seleccion: "multiple_choice",
    fill_blank: "fill_blank",
    fill_in_the_blank: "fill_blank",
    rellenar_huecos: "fill_blank",
    completar: "fill_blank",
    true_false: "true_false",
    verdadero_falso: "true_false",
    boolean: "true_false",
    short_answer: "short_answer",
    respuesta_corta: "short_answer",
    matching: "matching",
    match: "matching",
    coincidencia: "matching",
    relacionar: "matching"
  };
  const value = alias[raw] || raw;
  const compatible = ["multiple_choice", "fill_blank", "true_false", "short_answer", "matching"];
  if (allowedTypes.includes(value) && compatible.includes(value)) return value;
  return "";
}

function normalizePairs(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") {
        const [left, right] = item.split(/=>|->|:/).map((part) => part?.trim());
        return left && right ? { left, right } : null;
      }
      const left = String(item.left || item.concept || item.term || "").trim();
      const right = String(item.right || item.answer || item.definition || "").trim();
      return left && right ? { left, right } : null;
    })
    .filter(Boolean);
}

function normalizeMatchingChoices(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return item.trim();
      return String(item.right || item.answer || item.definition || item.text || "").trim();
    })
    .filter(Boolean);
}

function buildMatchingChoices(pairs, distractors, context) {
  const correct = pairs.map((pair) => pair.right).filter(Boolean);
  const generatedDistractors = buildContextDistractors(context, correct, Math.max(2, Math.ceil(correct.length / 2)));
  return shuffleUnique([...correct, ...distractors, ...generatedDistractors]);
}

function getMatchingChoices(question) {
  return question.choices?.length ? question.choices : buildMatchingChoices(question.pairs || [], [], question.sourceFragment || "");
}

function buildContextDistractors(context, exclude, count) {
  const excluded = new Set(exclude.map(normalize));
  const candidates = String(context || "")
    .split(/[.;:\n]/)
    .map((item) => item.trim())
    .filter((item) => item.length >= 18 && item.length <= 120 && !excluded.has(normalize(item)));
  return shuffleUnique(candidates).slice(0, count);
}

function shuffleUnique(values) {
  const unique = Array.from(new Set(values.map((item) => String(item || "").trim()).filter(Boolean)));
  for (let index = unique.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [unique[index], unique[swapIndex]] = [unique[swapIndex], unique[index]];
  }
  return unique;
}

function normalizeCorrectLetter(value) {
  const letter = String(value || "A").trim().slice(0, 1).toUpperCase();
  return ["A", "B", "C", "D"].includes(letter) ? letter : "A";
}

function validateQuestionTypeVariety(questions, allowedTypes) {
  const expectedTypes = allowedTypes.filter((type) => ["multiple_choice", "fill_blank", "true_false", "short_answer", "matching"].includes(type));
  if (expectedTypes.length <= 1 || questions.length < expectedTypes.length) return;
  const returnedTypes = new Set(questions.map((question) => question.type));
  const missing = expectedTypes.filter((type) => !returnedTypes.has(type));
  if (missing.length === expectedTypes.length - 1) {
    throw new Error(`La IA no respetó los tipos seleccionados. Faltan: ${missing.join(", ")}. Prueba de nuevo o añade una instrucción general más explícita.`);
  }
}

function buildUniqueQuestions(project, count, allowedTypes, context) {
  const used = getUsedQuestionFingerprints(project.id);
  const questions = [];
  let attempt = 0;
  const maxAttempts = count * 12;
  while (questions.length < count && attempt < maxAttempts) {
    const sample = SAMPLE_QUESTIONS[attempt % SAMPLE_QUESTIONS.length];
    const type = allowedTypes.includes(sample.type) ? sample.type : allowedTypes[attempt % allowedTypes.length];
    const question = normalizeQuestion(sample, type, attempt, context);
    const fingerprint = getQuestionFingerprint(question);
    if (!used.has(fingerprint)) {
      question.fingerprint = fingerprint;
      used.add(fingerprint);
      questions.push(question);
    }
    attempt += 1;
  }
  return questions;
}

function normalizeQuestion(sample, type, index, context) {
  const fragment = context ? getContextFragment(context, index) : "";
  const uniquePrompt = fragment
    ? `Según este fragmento del documento, identifica la afirmación correcta sobre: "${fragment.slice(0, 90)}"...`
    : `${sample.text}${index ? ` · variante ${index + 1}` : ""}`;
  const base = {
    id: `q_${crypto.randomUUID()}`,
    type,
    text: uniquePrompt,
    explanation: sample.explanation,
    sourceFragment: fragment || "Fragmento de ejemplo incluido para probar el flujo."
  };
  if (type === "true_false") return { ...base, correct: true };
  if (type === "fill_blank") return { ...base, correct: ["0"] };
  if (type === "short_answer") return { ...base, correct: "Respuesta basada en el documento" };
  return {
    ...base,
    type: "multiple_choice",
    options: sample.options?.slice(0, 4).map((option, i) => option.label?.replace(/\n/g, " ") || `${"ABCD"[i]}) Opción`) || ["A) Opción correcta", "B) Opción alternativa", "C) Opción alternativa", "D) Opción alternativa"],
    correct: "A"
  };
}

function finishExam(exam) {
  let correct = 0;
  let incorrect = 0;
  let blank = 0;
  exam.questions.forEach((question) => {
    const answer = exam.answers[question.id];
    if (answer === undefined || answer === "") blank += 1;
    else if (isCorrect(question, answer)) correct += 1;
    else incorrect += 1;
  });
  const penalty = Number(exam.config.penalty || 0);
  const score = Math.max(0, ((correct - incorrect * penalty) / exam.questions.length) * 10);
  state.results.push({
    id: `result_${crypto.randomUUID()}`,
    examId: exam.id,
    projectId: exam.projectId,
    correct,
    incorrect,
    blank,
    penalty,
    score,
    completedAt: new Date().toISOString()
  });
  toast("Examen finalizado.");
  saveState();
}

function openProjectModal(project = null) {
  modal(`
    <h2 id="modalTitle">${project ? "Editar proyecto" : "Nuevo proyecto"}</h2>
    <form class="form" id="projectForm">
      <label>Nombre<input name="name" required value="${escapeHtml(project?.name || "")}"></label>
      <label>Descripción<textarea name="description">${escapeHtml(project?.description || "")}</textarea></label>
      <label>Etiquetas<input name="tags" value="${escapeHtml(project?.tags?.join(", ") || "")}"></label>
      <button class="button" type="submit">${project ? "Guardar" : "Crear"}</button>
    </form>
  `);
  document.getElementById("projectForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const payload = {
      name: String(data.get("name")).trim(),
      description: String(data.get("description")).trim(),
      tags: String(data.get("tags")).split(",").map((tag) => tag.trim()).filter(Boolean),
      updatedAt: new Date().toISOString()
    };
    if (project) Object.assign(project, payload);
    else {
      const created = {
        id: `proj_${crypto.randomUUID()}`,
        ...payload,
        createdAt: new Date().toISOString(),
        strictContext: true,
        aiPrompt: "",
        quizConfig: { questionTypes: ["multiple_choice", "fill_blank"], questionCount: 10, difficulty: "medium", language: "Español", penalty: 0.25 }
      };
      state.projects.push(created);
      activeProjectId = created.id;
      view = "projects";
    }
    closeModal();
    saveState();
  });
}

function deleteProject(projectId) {
  if (state.projects.length === 1) {
    toast("Debe quedar al menos un proyecto.");
    return;
  }
  state.projects = state.projects.filter((project) => project.id !== projectId);
  state.documents = state.documents.filter((doc) => doc.projectId !== projectId);
  state.exams = state.exams.filter((exam) => exam.projectId !== projectId);
  state.results = state.results.filter((result) => result.projectId !== projectId);
  activeProjectId = state.projects[0].id;
  toast("Proyecto eliminado.");
  saveState();
}

function deleteExam(examId) {
  state.exams = state.exams.filter((exam) => exam.id !== examId);
  state.results = state.results.filter((result) => result.examId !== examId);
  if (activeExamId === examId) activeExamId = null;
  toast("Examen eliminado.");
  saveState();
}

function setupPdfJs() {
  if (!window.pdfjsLib) return;
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

async function extractPdfText(file) {
  if (!window.pdfjsLib) throw new Error("PDF.js no está cargado.");
  const buffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
  const pages = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const text = content.items.map((item) => item.str).join(" ");
    pages.push(text);
  }
  return pages.join("\n\n").trim();
}

function getUsedQuestionFingerprints(projectId) {
  return new Set(
    state.exams
      .filter((exam) => exam.projectId === projectId)
      .flatMap((exam) => exam.questions || [])
      .map((question) => question.fingerprint || getQuestionFingerprint(question))
  );
}

function getQuestionFingerprint(question) {
  return normalize(`${question.type}:${question.text}`);
}

function getContextFragment(context, index) {
  const clean = context.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const size = 220;
  const step = 140;
  const start = (index * step) % Math.max(clean.length, 1);
  return clean.slice(start, start + size) || clean.slice(0, size);
}

async function detectOllamaModels() {
  try {
    const endpoint = getConfiguredBaseUrl("ollama").replace(/\/$/, "");
    const response = await fetch(`${endpoint}/api/tags`);
    const data = await response.json();
    const models = data.models?.map((model) => model.name) || [];
    if (models.length) {
      document.getElementById("modelSelect").innerHTML = models.map((model) => `<option>${escapeHtml(model)}</option>`).join("");
      toast("Modelos locales detectados.");
    } else toast("Ollama respondió sin modelos.");
  } catch {
    toast("No se pudo conectar con Ollama.");
  }
}

async function loadOpenRouterModels() {
  const modelSelect = document.getElementById("modelSelect");
  modelSelect.innerHTML = `<option>Cargando modelos de OpenRouter...</option>`;
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models?output_modalities=all");
    if (!response.ok) throw new Error(`OpenRouter respondió ${response.status}`);
    const payload = await response.json();
    const models = (payload.data || [])
      .filter((model) => model.id)
      .sort((a, b) => Number(isFreeOpenRouterModel(b)) - Number(isFreeOpenRouterModel(a)) || readableModelName(a).localeCompare(readableModelName(b), "es"))
      .map((model) => ({
        id: model.id,
        name: readableModelName(model),
        free: isFreeOpenRouterModel(model),
        context_length: model.context_length,
        label: `${readableModelName(model)} · ${formatContext(model.context_length)}${formatPricing(model.pricing)}`,
        pricing: model.pricing
      }));
    if (!models.length) throw new Error("OpenRouter no devolvió modelos.");
    providerModelMeta.openrouter = Object.fromEntries(models.map((model) => [model.id, model]));
    updateProviderModels("openrouter", models.map((model) => model.id));
    modelSelect.innerHTML = renderModelOptions("openrouter", models.map((model) => model.id), models[0].id);
    document.getElementById("freeModelsPanel").innerHTML = renderFreeModelsPanel("openrouter");
    bindFreeModelButtons();
    state.settings.providerId = "openrouter";
    state.settings.model = models[0].id;
    saveState(false);
    toast(`${models.length} modelos cargados desde OpenRouter.`);
  } catch (error) {
    const provider = getProvider("openrouter");
    modelSelect.innerHTML = provider.models.map((model) => `<option value="${escapeHtml(model)}">${escapeHtml(model)}</option>`).join("");
    toast("No se pudieron cargar todos los modelos de OpenRouter. Se mantiene el listado local.");
  }
}

async function loadOpenAiCompatibleModels(provider) {
  const modelSelect = document.getElementById("modelSelect");
  let apiKey = document.querySelector("input[name='apiKey']")?.value.trim();
  if (!apiKey && state.settings.encryptedApiKey) {
    try {
      apiKey = await decryptApiKeyForDevice(state.settings.encryptedApiKey);
    } catch {
      apiKey = "";
    }
  }
  const endpoint = getConfiguredBaseUrl(provider.id).replace(/\/$/, "");
  modelSelect.innerHTML = `<option>Cargando modelos...</option>`;
  try {
    const response = await fetch(`${endpoint}/models`, {
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {}
    });
    if (!response.ok) throw new Error(`El proveedor respondió ${response.status}`);
    const payload = await response.json();
    const models = (payload.data || payload.models || [])
      .map((model) => typeof model === "string" ? model : model.id || model.name)
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, "es"));
    if (!models.length) throw new Error("No hay modelos.");
    updateProviderModels(provider.id, models);
    modelSelect.innerHTML = renderModelOptions(provider.id, models);
    document.getElementById("freeModelsPanel").innerHTML = renderFreeModelsPanel(provider.id);
    bindFreeModelButtons();
    toast(`${models.length} modelos cargados.`);
  } catch {
    modelSelect.innerHTML = renderModelOptions(provider.id, provider.models);
    toast("No se pudo cargar el listado remoto. Revisa API key, endpoint o CORS.");
  }
}

function updateProviderModels(providerId, models) {
  const provider = AI_PROVIDERS.find((item) => item.id === providerId);
  if (provider) provider.models = models;
}

function readableModelName(model) {
  return model.name || model.id;
}

function getModelMeta(providerId, modelId) {
  return providerModelMeta[providerId]?.[modelId] || null;
}

function isFreeModel(modelId, meta = null) {
  if (meta?.free) return true;
  if (modelId === "openrouter/free" || modelId.endsWith(":free")) return true;
  if (meta?.pricing) return hasZeroTextPricing(meta.pricing);
  return false;
}

function isFreeOpenRouterModel(model) {
  return model.id === "openrouter/free" || model.id.endsWith(":free") || hasZeroTextPricing(model.pricing);
}

function hasZeroTextPricing(pricing) {
  if (!pricing) return false;
  const prompt = Number(pricing.prompt);
  const completion = Number(pricing.completion);
  return Number.isFinite(prompt) && Number.isFinite(completion) && prompt === 0 && completion === 0;
}

function formatContext(contextLength) {
  if (!contextLength) return "contexto n/d";
  if (contextLength >= 1000) return `${Math.round(contextLength / 1000)}k contexto`;
  return `${contextLength} contexto`;
}

function formatPricing(pricing) {
  if (!pricing) return "";
  const prompt = Number(pricing.prompt);
  const completion = Number(pricing.completion);
  if (!Number.isFinite(prompt) || !Number.isFinite(completion)) return "";
  return ` · $${(prompt * 1000000).toFixed(2)}/$${(completion * 1000000).toFixed(2)} por 1M`;
}

async function getStoredApiKey(provider) {
  if (state.settings.pendingPlainApiKey && !state.settings.encryptedApiKey) {
    state.settings.encryptedApiKey = await encryptApiKeyForDevice(state.settings.pendingPlainApiKey);
    delete state.settings.pendingPlainApiKey;
    saveState(false);
  }
  if (!state.settings.encryptedApiKey) {
    throw new Error(`Configura la API key de ${provider.name} en Configuración IA.`);
  }
  return decryptApiKeyForDevice(state.settings.encryptedApiKey);
}

async function encryptApiKeyForDevice(apiKey) {
  const encoder = new TextEncoder();
  const key = await getDeviceCryptoKey(["encrypt"]);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoder.encode(apiKey));
  return {
    ciphertext: bytesToBase64(new Uint8Array(ciphertext)),
    iv: bytesToBase64(iv)
  };
}

async function decryptApiKeyForDevice(payload) {
  const decoder = new TextDecoder();
  const key = await getDeviceCryptoKey(["decrypt"]);
  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64ToBytes(payload.iv) },
    key,
    base64ToBytes(payload.ciphertext)
  );
  return decoder.decode(decrypted);
}

async function getDeviceCryptoKey(usages) {
  const encoder = new TextEncoder();
  const secret = getOrCreateDeviceSecret();
  const material = await crypto.subtle.importKey("raw", encoder.encode(secret), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: encoder.encode("testgen-ai-local-device-key"), iterations: 100000, hash: "SHA-256" },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    usages
  );
}

function getOrCreateDeviceSecret() {
  let secret = localStorage.getItem(DEVICE_SECRET_KEY);
  if (!secret) {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    secret = bytesToBase64(bytes);
    localStorage.setItem(DEVICE_SECRET_KEY, secret);
  }
  return secret;
}

function bytesToBase64(bytes) {
  return btoa(String.fromCharCode(...bytes));
}

function base64ToBytes(value) {
  return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
}

function getProvider(id = state.settings.providerId) {
  return AI_PROVIDERS.find((provider) => provider.id === id) || AI_PROVIDERS[0];
}

function getConfiguredBaseUrl(providerId) {
  const provider = getProvider(providerId);
  return state.settings.baseUrls?.[provider.id] || provider.baseUrl;
}

function getActiveProject() {
  return state.projects.find((project) => project.id === activeProjectId) || state.projects[0];
}

function getProjectDocuments(projectId) {
  return state.documents.filter((doc) => doc.projectId === projectId);
}

function renderDoc(doc) {
  const project = state.projects.find((item) => item.id === doc.projectId);
  const selectedIds = project?.quizConfig.documentIds;
  const checked = !selectedIds || selectedIds.includes(doc.id);
  const status = doc.extractedText ? "Texto extraído" : "Sin texto extraído";
  return `
    <div class="doc-row">
      <div>
        <strong>${escapeHtml(doc.name)}</strong>
        <span>${escapeHtml(doc.type.toUpperCase())} · ${formatBytes(doc.size)} · ${status}</span>
      </div>
      <label class="doc-ai-toggle"><input type="checkbox" data-ai-doc value="${doc.id}" ${checked ? "checked" : ""}> Usar en IA</label>
      <button class="icon-button" data-remove-doc="${doc.id}" type="button">×</button>
    </div>
  `;
}

function renderExamRow(exam) {
  const result = state.results.find((item) => item.examId === exam.id);
  return `
    <div class="exam-row">
      <div>
        <strong>${exam.questions.length} preguntas</strong>
        <span>${escapeHtml(exam.aiModel)} · ${new Date(exam.generatedAt).toLocaleString("es-ES")}</span>
      </div>
      <span class="score-pill">${result ? `${result.score.toFixed(1)} / 10` : "Pendiente"}</span>
      <button class="button button--soft" data-open-exam="${exam.id}" type="button">${result ? "Ver" : "Abrir"}</button>
      <button class="icon-button danger" data-delete-exam="${exam.id}" title="Eliminar examen" type="button">×</button>
    </div>
  `;
}

function optionList(items, selected) {
  return items.map((item) => {
    const [value, label] = item.includes(":") ? item.split(":") : [item, item];
    return `<option value="${escapeHtml(value)}" ${String(selected) === value ? "selected" : ""}>${escapeHtml(label)}</option>`;
  }).join("");
}

function setView(nextView) {
  view = nextView;
  activeExamId = null;
  render();
}

function modal(html) {
  dom.modalContent.innerHTML = html;
  dom.modalBackdrop.hidden = false;
}

function closeModal() {
  dom.modalBackdrop.hidden = true;
  dom.modalContent.innerHTML = "";
}

function toast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add("is-visible");
  window.setTimeout(() => dom.toast.classList.remove("is-visible"), 6500);
}

function isCorrect(question, answer) {
  if (question.type === "fill_blank") return normalize(String(answer)) === normalize(question.correct[0]);
  if (question.type === "short_answer") return String(answer || "").trim().length > 8;
  if (question.type === "matching") {
    return Array.isArray(answer)
      && (question.pairs || []).length > 0
      && (question.pairs || []).every((pair, index) => normalize(answer[index] || "") === normalize(pair.right));
  }
  return answer === question.correct;
}

function typeTitle(type) {
  return {
    multiple_choice: "OPCIÓN MÚLTIPLE",
    fill_blank: "COMPLETAR EL ESPACIO EN BLANCO",
    true_false: "VERDADERO/FALSO",
    short_answer: "RESPUESTA CORTA",
    matching: "COINCIDENCIA"
  }[type] || "PREGUNTA";
}

function statusLabel(status) {
  return {
    correct: "CORRECTO",
    incorrect: "INCORRECTO",
    partial: "PARCIALMENTE CORRECTO"
  }[status] || status.toUpperCase();
}

function chunkText(text) {
  if (!text) return [];
  const words = text.split(/\s+/);
  const chunks = [];
  for (let index = 0; index < words.length; index += 700) {
    chunks.push(words.slice(index, index + 800).join(" "));
  }
  return chunks;
}

function formatBytes(bytes) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, index)).toFixed(1)} ${units[index]}`;
}

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
dom.newProjectBtn.addEventListener("click", () => openProjectModal());
dom.modalCloseBtn.addEventListener("click", closeModal);
dom.modalBackdrop.addEventListener("click", (event) => {
  if (event.target === dom.modalBackdrop) closeModal();
});
window.addEventListener("beforeunload", () => {
  state.activeProjectId = activeProjectId;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
});

render();
