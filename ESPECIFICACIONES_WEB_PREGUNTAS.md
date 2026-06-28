# 📚 TestGen AI — Especificaciones del Proyecto

> Plataforma web para generación de preguntas tipo test y ejercicios de relleno a partir de documentación propia, con soporte para IA local y cloud.
-la aplicacion debe estar en docker
---

## 1. Visión General

**TestGen AI** es una aplicación web de escritorio/SPA (Single Page Application) que permite a usuarios crear proyectos de estudio, subir documentación propia y generar preguntas de examen automáticamente usando modelos de IA. La IA **solo** trabaja con el contenido subido por el usuario: no busca en internet ni genera respuestas inventadas fuera del contexto proporcionado.

### Casos de uso principales
- Opositor que sube el temario y genera tests por tema
- Docente que sube apuntes y genera exámenes variados
- Estudiante universitario que repasa con preguntas de sus propios PDF

---

## 2. Estructura de Carpetas del Proyecto

```
testgen-ai/
├── index.html
├── app.js
├── style.css
├── assets/
│   └── icons/
├── recursos/                        ← Imágenes de ejemplo de preguntas (referencia de estilo)
│   ├── captura----jpg
├── backend/ (opcional, si se usa Node/Python para proxy de API)
│   ├── server.js
│   └── config.enc                   ← API keys cifradas (nunca en texto plano)
└── README.md
```

> **Nota sobre `/recursos`**: Las imágenes de esta carpeta son la referencia visual de cómo deben verse las preguntas generadas. El frontend debe analizar su estilo (tipografía, colores, disposición) y replicarlo en la UI de examen.

---

## 3. Diseño Visual y UI

### 3.1 Paleta de colores (inspirada en las imágenes de `/recursos`)

```

```

### 3.2 Tipografía

```
Display / títulos:  "Inter", system-ui — peso 700, tracking -0.02em
Cuerpo:             "Inter", system-ui — peso 400, line-height 1.6
Preguntas examen:   "Georgia", serif — evoca documento académico formal
Código / teclas:    "JetBrains Mono", monospace
```

### 3.3 Layout principal

```
┌─────────────────────────────────────────────────────────────┐
│  SIDEBAR (260px)         │  ÁREA PRINCIPAL                  │
│  ─────────────────────   │  ──────────────────────────────  │
│  🏠 Dashboard            │                                  │
│  📁 Proyectos            │   [Contenido según vista activa] │
│    ├ Proyecto A  ←activo │                                  │
│    ├ Proyecto B          │                                  │
│    └ + Nuevo proyecto    │                                  │
│  ─────────────────────   │                                  │
│  ⚙️  Configuración IA    │                                  │
│         │                                  │
│  ─────────────────────   │                                  │
│  [Modo IA activo]        │                                  │
│      │                                  │
└──────────────────────────┴──────────────────────────────────┘
```

### 3.4 Elementos de pregunta (estilo `/recursos`)



---

## 4. Gestión de Proyectos

### 4.1 Crear proyecto

- Botón `+ Nuevo proyecto` en sidebar
- Modal con:
  - **Nombre del proyecto** (texto, requerido)
  - **Descripción** (textarea opcional)
  - **Etiquetas** (chips, ej: "Informática", "Tema 3", "Constitución")
- Al crear → navega automáticamente al proyecto

### 4.2 Editar proyecto

- Icono ✏️ junto al nombre en sidebar o en cabecera de la vista de proyecto
- Permite cambiar: nombre, descripción, etiquetas
- Cambios guardados en `localStorage` (o IndexedDB para proyectos grandes)

### 4.3 Eliminar proyecto

- Icono 🗑️ con confirmación modal
- Elimina proyecto, documentos y configuraciones asociadas

### 4.4 Estructura de datos de proyecto

```json
{
  "id": "proj_abc123",
  "name": "Tema 5 — Sistemas Operativos",
  "description": "Material para oposición informática",
  "tags": ["SO", "Informática", "Tema 5"],
  "createdAt": "2025-01-15T10:00:00Z",
  "updatedAt": "2025-01-20T14:30:00Z",
  "documents": ["doc_001", "doc_002"],
  "quizConfig": {
    "questionTypes": ["multiple_choice", "fill_blank"],
    "questionCount": 20,
    "difficulty": "medium"
  }
}
```

---

## 5. Gestión de Documentación por Proyecto

### 5.1 Tipos de archivos aceptados

| Tipo | Extensiones | Observaciones |
|------|-------------|---------------|
| PDF | `.pdf` | Extracción de texto con PDF.js o pdfminer |
| Word | `.docx`, `.doc` | Conversión vía mammoth.js |
| Texto plano | `.txt`, `.md` | Lectura directa |
| Imágenes con texto | `.png`, `.jpg` | Solo si se activa OCR (opcional) |

### 5.2 Subida de documentos

```
┌──────────────────────────────────────────────┐
│  📂 Documentación del proyecto               │
│  ──────────────────────────────────────────  │
│  ┌─────────────────────────────────────────┐ │
│  │   Arrastra aquí tus archivos            │ │
│  │   o haz clic para seleccionar           │ │
│  │                                         │ │
│  │   PDF · DOCX · TXT · MD (máx. 20MB)    │ │
│  └─────────────────────────────────────────┘ │
│                                              │
│  Documentos subidos:                         │
│  📄 tema5_sistemas_operativos.pdf   [✕]      │
│  📄 apuntes_procesos.docx           [✕]      │
└──────────────────────────────────────────────┘
```

### 5.3 Procesamiento de documentos

1. **Extracción de texto**: cliente-side con PDF.js / mammoth.js
2. **Chunking**: dividir en fragmentos de ~800 tokens con solapamiento de 100 tokens
3. **Almacenamiento**: texto extraído guardado en IndexedDB por `doc_id`
4. **Preview**: mostrar los primeros 500 caracteres del texto extraído para verificación

> ⚠️ **Principio fundamental**: El texto extraído de los documentos es el ÚNICO contexto que se envía a la IA. El prompt siempre incluirá: `"Genera preguntas EXCLUSIVAMENTE basándote en el siguiente texto. No uses conocimiento externo."` seguido del contenido.

---

## 6. Configuración de IA

### 6.1 Panel de configuración

Accesible desde sidebar → `⚙️ Configuración IA`

```
┌─────────────────────────────────────────────────────────┐
│  CONFIGURACIÓN DE INTELIGENCIA ARTIFICIAL               │
│  ─────────────────────────────────────────────────────  │
│  Modo de IA:                                            │
│  ○ IA Local (Ollama/LM Studio)                          │
│  ● IA Cloud (API externa)                               │
│                                                         │
│  ── IA LOCAL ──────────────────────────────────────     │
│  Endpoint:  [ http://localhost:11434/api ]              │
│  Modelo:    [ llama3.2:3b              ▼]               │
│             [Detectar modelos locales]                  │
│                                                         │
│  ── IA CLOUD ──────────────────────────────────────     │
│  Proveedor: [ OpenRouter               ▼]               │
│             [ OpenAI                    ]               │
│             [ Anthropic                 ]               │
│             [ Groq                      ]               │
│             [ Mistral                   ]               │
│  API Key:   [••••••••••••••••••••] [👁] [Guardar]       │
│  Modelo:    [Cargando modelos...   ▼] [🔄]              │
│                                                         │
│  [Probar conexión]           [Guardar configuración]    │
└─────────────────────────────────────────────────────────┘
```

### 6.2 IA Local (Ollama / LM Studio)

- **Endpoint configurable**: por defecto `http://localhost:11434` (Ollama)
- **Detección automática de modelos**: llamada GET al endpoint `/api/tags` (Ollama) o `/v1/models` (LM Studio)
- **Ventajas**: privacidad total, sin coste, sin límites de rate
- **Requisitos mostrados en UI**: Ollama instalado, modelo descargado

```javascript
// Detección de modelos Ollama
const detectOllamaModels = async (endpoint) => {
  const res = await fetch(`${endpoint}/api/tags`);
  const data = await res.json();
  return data.models.map(m => ({ id: m.name, name: m.name, size: m.size }));
};
```

### 6.3 IA Cloud

#### Proveedores soportados

| Proveedor | API Base URL | Endpoint modelos | Notas |
|-----------|-------------|------------------|-------|
| **OpenRouter** | `https://openrouter.ai/api/v1` | `/models` | Acceso a 200+ modelos |
| OpenAI | `https://api.openai.com/v1` | `/models` | GPT-4, o1... |
| Anthropic | `https://api.anthropic.com/v1` | Hardcoded | Claude 3.5, 3 Opus... |
| Groq | `https://api.groq.com/openai/v1` | `/models` | Ultra-rápido |
| Mistral | `https://api.mistral.ai/v1` | `/models` | Européo, RGPD |

#### Listado dinámico de modelos

Al seleccionar proveedor e introducir API key → botón `[🔄 Cargar modelos]`:

```javascript
// Ejemplo para OpenRouter
const loadOpenRouterModels = async (apiKey) => {
  const res = await fetch('https://openrouter.ai/api/v1/models', {
    headers: { 'Authorization': `Bearer ${apiKey}` }
  });
  const data = await res.json();
  return data.data
    .filter(m => m.context_length >= 4096)
    .map(m => ({
      id: m.id,
      name: m.name,
      contextLength: m.context_length,
      pricing: m.pricing
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};
```

El selector mostrará: nombre del modelo, longitud de contexto y precio por token (si disponible).

### 6.4 Seguridad de API Keys

**Nunca** se almacenan en texto plano. Proceso:

```
Usuario introduce API key
        ↓
Derivar clave de cifrado con PBKDF2 (salt aleatorio + passphrase del navegador)
        ↓
Cifrar con AES-GCM 256-bit (Web Crypto API nativa)
        ↓
Guardar { ciphertext, iv, salt } en localStorage
        ↓
Para usar: pedir passphrase → descifrar en memoria → limpiar tras uso
```

```javascript
// Cifrado con Web Crypto API (sin dependencias externas)
const encryptApiKey = async (apiKey, passphrase) => {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']
  );
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial, { name: 'AES-GCM', length: 256 }, false, ['encrypt']
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv }, key, enc.encode(apiKey)
  );
  return { ciphertext: Array.from(new Uint8Array(encrypted)), iv: Array.from(iv), salt: Array.from(salt) };
};
```

> La API key nunca aparece en logs, network inspector (excepto en la cabecera Authorization cifrada por HTTPS), ni en localStorage en texto plano. El campo siempre muestra `••••••••`.

---

## 7. Configuración de Preguntas por Proyecto

Cada proyecto tiene su propia configuración de generación:

```
┌─────────────────────────────────────────────────────────┐
│  CONFIGURAR GENERACIÓN DE PREGUNTAS                     │
│  ─────────────────────────────────────────────────────  │
│  Tipos de preguntas:                                    │
│  ☑ Opción múltiple (4 opciones)                         │
│  ☑ Relleno de huecos                                    │
│  ☐ Verdadero / Falso                                    │
│  ☐ Respuesta corta                                      │
│  ☐ Ordenar elementos                                    │
│                                                         │
│  Número de preguntas: [──●──────] 20                    │
│                        5        50                      │
│                                                         │
│  Dificultad:                                            │
│  ○ Fácil   ● Media   ○ Difícil   ○ Mixta               │
│                                                         │
│  Idioma de las preguntas:  [ Español ▼ ]               │
│                                                         │
│  Documentos a usar:                                     │
│  ☑ tema5_sistemas_operativos.pdf                        │
│  ☑ apuntes_procesos.docx                               │
│  ☐ bibliografia.pdf  (excluir)                          │
│                                                         │
│  [Guardar configuración]   [Generar preguntas ahora →]  │
└─────────────────────────────────────────────────────────┘
```

### 7.1 Tipos de pregunta

#### Opción múltiple
```
①  ¿Qué algoritmo de planificación de CPU asigna el procesador
    al proceso con el menor tiempo de ejecución restante?

   ○  A)  Round Robin
   ○  B)  FCFS (First Come, First Served)
   ● C)  SRT (Shortest Remaining Time)    ← correcta
   ○  D)  Priority Scheduling
```

#### Relleno de huecos
```
②  El protocolo ________ opera en la capa de transporte del
    modelo OSI y proporciona un servicio orientado a conexión,
    mientras que ________ ofrece un servicio no orientado
    a conexión.

    Respuesta: [ TCP        ] y [ UDP        ]
```

#### Verdadero / Falso
```
③  El kernel monolítico incluye todos los servicios del sistema
    operativo en un único espacio de kernel.

    ○ Verdadero   ○ Falso
```

#### Respuesta corta
```
④  Define brevemente el concepto de "interbloqueo" (deadlock)
    en sistemas operativos.

    ┌────────────────────────────────────────────────────┐
    │                                                    │
    └────────────────────────────────────────────────────┘
```

---

## 8. Generación de Preguntas con IA

### 8.1 Flujo de generación

```
[Usuario pulsa "Generar preguntas"]
         ↓
1. Recopilar texto de documentos seleccionados (IndexedDB)
         ↓
2. Dividir en chunks y seleccionar fragmentos representativos
   (evitar superar el context window del modelo)
         ↓
3. Construir prompt con:
   - Instrucciones estrictas (solo usar el texto dado)
   - Tipo y cantidad de preguntas
   - Formato JSON de salida esperado
   - Texto del documento como contexto
         ↓
4. Enviar a IA (local u cloud) con streaming
         ↓
5. Parsear respuesta JSON
         ↓
6. Mostrar progress bar y preguntas generadas
         ↓
7. Guardar en IndexedDB bajo el proyecto
```

### 8.2 Prompt base (sistema)

```
Eres un generador de exámenes especializado. Tu única fuente de información
es el TEXTO DEL DOCUMENTO que se te proporciona a continuación.

REGLAS ABSOLUTAS:
1. NO uses conocimiento externo al documento proporcionado.
2. NO inventes información que no esté en el texto.
3. Si el texto no contiene suficiente información para una pregunta, indícalo.
4. Genera exactamente {N} preguntas de tipo: {TIPOS}.
5. Responde ÚNICAMENTE en formato JSON válido según el esquema indicado.
6. Las respuestas correctas deben poder verificarse directamente en el texto.

ESQUEMA JSON DE SALIDA:
{
  "questions": [
    {
      "id": "q1",
      "type": "multiple_choice" | "fill_blank" | "true_false" | "short_answer",
      "text": "Enunciado de la pregunta",
      "options": ["A) ...", "B) ...", "C) ...", "D) ..."],  // solo multiple_choice
      "blanks": ["palabra1", "palabra2"],                    // solo fill_blank
      "correct": "C" | true | ["TCP", "UDP"],               // respuesta correcta
      "explanation": "Explicación basada en el documento",
      "sourceFragment": "Fragmento exacto del documento de donde se extrajo"
    }
  ]
}

TEXTO DEL DOCUMENTO:
---
{DOCUMENT_TEXT}
---
```

### 8.3 Indicador de progreso

```
┌─────────────────────────────────────────────────────────┐
│  Generando preguntas...                                 │
│                                                         │
│  🤖 Analizando: tema5_sistemas_operativos.pdf           │
│  ████████████████░░░░░░░░  16/20 preguntas              │
│                                                         │
│  Pregunta 16: ¿Qué diferencia existe entre...          │
│  [Cancelar generación]                                  │
└─────────────────────────────────────────────────────────┘
```

---

## 9. Vista de Examen

### 9.1 Layout del examen

```
┌─────────────────────────────────────────────────────────┐
│  📋 Tema 5 — Sistemas Operativos              ⏱️ 45:32  │
│  Progreso: ████████░░░░░░░  8 / 20                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ① ¿Qué es un proceso en un sistema operativo?         │
│                                                         │
│  ○  A) Un programa almacenado en disco                 │
│  ○  B) Una instancia de programa en ejecución          │
│  ○  C) El kernel del sistema operativo                 │
│  ○  D) Un archivo de configuración del sistema         │
│                                                         │
│  [💬 Comentar esta pregunta]                            │
│                                                         │
│  ◀ Anterior          Siguiente ▶                        │
│                                                         │
│  Navegación rápida:                                     │
│  [①][②][③][④][⑤][⑥][⑦][⑧][⑨][⑩]                     │
│  [⑪][⑫][⑬][⑭][⑮][⑯][⑰][⑱][⑲][⑳]                     │
│                                                         │
│                          [Finalizar examen]             │
└─────────────────────────────────────────────────────────┘
```

### 9.2 Estados visuales de preguntas

- ⬜ Sin responder
- 🔵 Respondida (sin corregir aún)
- ✅ Correcta (tras corrección)
- ❌ Incorrecta (tras corrección)
- 💬 Con comentario del usuario

---

## 10. Sistema de Comentarios

### 10.1 Modal de comentario por pregunta

```
┌─────────────────────────────────────────────────────────┐
│  💬 Comentario — Pregunta 8                        [✕]  │
│  ─────────────────────────────────────────────────────  │
│  Pregunta: ¿Qué algoritmo usa menor tiempo restante?    │
│                                                         │
│  Tu nota / comentario:                                  │
│  ┌───────────────────────────────────────────────────┐  │
│  │ Recordar: SRT es preemptivo, SJF no. Revisar      │  │
│  │ diferencia en el libro página 145.                │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  Tipo de nota:                                          │
│  🟡 Duda   🔴 Error en pregunta   📌 Nota de estudio   │
│                                                         │
│           [Cancelar]        [Guardar comentario]        │
└─────────────────────────────────────────────────────────┘
```

### 10.2 Panel de revisión de comentarios

Tras finalizar el examen, sección "Mis anotaciones":
- Lista de todas las preguntas comentadas
- Filtro por tipo: Dudas / Errores / Notas
- Exportar comentarios a `.txt` o `.md`

---

## 11. Resultados y Nota Final

### 11.1 Pantalla de resultados

```
┌─────────────────────────────────────────────────────────┐
│                   📊 RESULTADOS                         │
│           Tema 5 — Sistemas Operativos                  │
│  ─────────────────────────────────────────────────────  │
│                                                         │
│              ╔════════════════╗                         │
│              ║   16 / 20      ║                         │
│              ║    8.0 / 10    ║   ← NOTA FINAL         │
│              ║    ⭐ Notable  ║                         │
│              ╚════════════════╝                         │
│                                                         │
│  ✅ Correctas:    16  (80%)                             │
│  ❌ Incorrectas:   4  (20%)                             │
│  ⬜ Sin responder: 0                                    │
│                                                         │
│  Penalización: Sí (–0.25 por error) / No               │
│  ─────────────────────────────────────────────────────  │
│  Desglose por tipo:                                     │
│  Opción múltiple:  12/15  ████████░░ 80%               │
│  Relleno huecos:    4/5   ████████   80%               │
│  ─────────────────────────────────────────────────────  │
│                                                         │
│  [📋 Ver corrección detallada]                          │
│  [💬 Ver mis comentarios]                               │
│  [🔄 Repetir examen]                                    │
│  [📄 Exportar resultados PDF]                           │
└─────────────────────────────────────────────────────────┘
```

### 11.2 Fórmula de puntuación

```
Nota (sobre 10) = (Correctas − (Incorrectas × Penalización)) / Total × 10

Penalización configurable:
  - Sin penalización: 0
  - Penalización 1/3: 0.33 (sistemas tipo oposición)
  - Penalización 1/4: 0.25
  - Penalización 1 por fallo: 1
```

### 11.3 Corrección detallada

Para cada pregunta:
```
──────────────────────────────────────────────────────────
① ¿Qué es un proceso en un sistema operativo?

Tu respuesta:     A) Un programa almacenado en disco   ❌
Respuesta correcta: B) Una instancia de programa en ejecución   ✅

💡 Explicación:
   Un proceso es un programa en ejecución que incluye el
   código, los datos actuales y el contexto de ejecución.
   [Extraído de: tema5.pdf, párrafo 3]

💬 Tu comentario: "Revisar definición en libro pág. 12"
──────────────────────────────────────────────────────────
```

---

## 12. Almacenamiento Local

### 12.1 Estructura IndexedDB

```
Database: testgen_ai
│
├── store: projects
│   └── { id, name, description, tags, createdAt, quizConfig }
│
├── store: documents
│   └── { id, projectId, name, type, extractedText, chunks[], uploadedAt }
│
├── store: exams
│   └── { id, projectId, generatedAt, questions[], aiModel, config }
│
├── store: results
│   └── { id, examId, projectId, answers{}, score, completedAt, comments{} }
│
└── store: settings
    └── { aiMode, localEndpoint, cloudProvider, encryptedApiKey, selectedModel }
```

### 12.2 Límites y consideraciones

- Documentos: máx. 20MB por archivo, máx. 10 documentos por proyecto
- Texto extraído: guardado completo (sin límite práctico en IndexedDB)
- Exámenes generados: guardados para revisión posterior
- Exportar/importar proyecto: opción de backup en `.json`

---

## 13. Tecnologías Recomendadas

### Frontend (todo cliente, sin servidor obligatorio)

| Función | Tecnología | Motivo |
|---------|-----------|--------|
| Framework | Vanilla JS + Web Components | Sin dependencias, máximo control |
| Estilos | CSS Custom Properties + BEM | Sin framework CSS, diseño propio |
| PDF parsing | PDF.js (Mozilla) | Extracción texto PDF cliente-side |
| DOCX parsing | mammoth.js | Conversión DOCX→HTML/texto |
| Almacenamiento | IndexedDB (via idb lib) | Gran capacidad, estructurado |
| Cifrado | Web Crypto API (nativa) | Sin dependencias externas |
| IA local | Fetch a Ollama/LM Studio | API REST estándar |
| IA cloud | Fetch a APIs (OpenRouter, etc.) | HTTPS directo desde browser |

### Backend opcional (para proxy de API keys)

Si se quiere mayor seguridad, un micro-backend en:
- **Node.js + Express** (ligero, mismo ecosistema)
- **FastAPI (Python)** (si ya se usa Python para procesar docs)
- Solo actúa como proxy: recibe petición del frontend → añade API key → reenvía a proveedor

---

## 14. Flujo Completo de Usuario

```
1. Abrir app
        ↓
2. Crear proyecto "Tema 5 SO"
        ↓
3. Subir PDF/DOCX del temario
        ↓
4. Configurar IA (Ollama local o OpenRouter cloud)
        ↓
5. Configurar examen: 20 preguntas, tipo test + relleno
        ↓
6. Pulsar "Generar preguntas" → esperar generación con streaming
        ↓
7. Iniciar examen → responder preguntas
        → Añadir comentarios en preguntas dudosas
        ↓
8. Finalizar → ver nota (ej. 7.5/10)
        ↓
9. Revisar corrección detallada con explicaciones
        ↓
10. Exportar resultados o repetir examen
```

---

## 15. Consideraciones de Seguridad y Privacidad

| Aspecto | Implementación |
|---------|---------------|
| API Keys | AES-GCM 256-bit, nunca en texto plano |
| Documentos | Solo en dispositivo local (IndexedDB) |
| Contexto IA | Solo se envía el texto del doc, nunca datos personales |
| HTTPS | Obligatorio si se usa cloud (para cifrar API key en tránsito) |
| CSP | Content-Security-Policy estricto, sin inline scripts |
| Sin telemetría | La app no envía datos a servidores propios |

---

## 16. Roadmap y Extensiones Futuras

- [ ] **Modo colaborativo**: compartir proyectos via URL con hash
- [ ] **Flashcards**: modo estudio tarjeta por tarjeta
- [ ] **Historial de exámenes**: gráfica de progreso temporal
- [ ] **OCR**: preguntas desde imágenes escaneadas
- [ ] **Exportar a Anki**: formato `.apkg` para flashcards
- [ ] **PWA**: instalable como app de escritorio sin electron
- [ ] **Importar desde Moodle**: formato XML de preguntas
- [ ] **TTS**: leer preguntas en voz alta (accesibilidad)

---

*Documento generado para el proyecto TestGen AI. Versión 1.0 — Junio 2025.*
