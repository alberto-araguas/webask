# TestGen AI

SPA estática para crear proyectos de estudio, subir documentación, configurar IA, generar preguntas de práctica y resolver exámenes con resultados.

## Ejecutar

Desde esta carpeta:

```bash
python -m http.server 5173 --bind 127.0.0.1
```

Abrir:

```text
http://127.0.0.1:5173/
```

## Ejecutar con Docker

```bash
docker build -t testgen-ai .
docker run --rm -p 8080:80 testgen-ai
```

Abrir:

```text
http://127.0.0.1:8080/
```

## Estado actual

- Interfaz completa en `index.html`, `style.css` y `app.js`.
- Persistencia local con `localStorage`.
- Gestión de proyectos, documentos, configuración de preguntas, comentarios, resultados e importación/exportación de backup.
- API key cifrada localmente con AES-GCM para este navegador/dispositivo.
- Configuración IA con proveedores cloud primero y opciones locales al final.
- Detección básica de modelos Ollama mediante `/api/tags`.
- Generación de preguntas simulada para poder probar el flujo completo sin backend ni API keys.

## Pendiente para producción

- Sustituir `localStorage` por IndexedDB.
- Añadir extracción real de PDF con PDF.js y DOCX con Mammoth.
- Conectar generación real con Ollama, LM Studio o proveedor cloud.
- Añadir exportación PDF de resultados.
- Reemplazar `assets/hero-study-ai.png` por imágenes definitivas del proyecto.
