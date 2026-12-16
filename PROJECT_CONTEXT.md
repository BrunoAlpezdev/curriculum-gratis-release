# Project Context

Este archivo es la fuente primaria de contexto del proyecto. Antes de grepear o asumir arquitectura, revisa y actualiza este documento. Si el codigo cambia de forma relevante, este archivo tambien debe cambiar.

## Resumen

`curriculum-gratis` es un generador gratuito de curriculum vitae y cartas de presentacion para Chile. La edicion principal funciona localmente sin cuentas ni base de datos: los datos viven en el navegador mediante Zustand persist y `localStorage`. Algunas funciones opcionales usan backend de Next.js dentro del mismo repo para email e IA.

Promesa actual del producto:

- Crear CV gratis sin registro.
- Crear carta de presentacion.
- Personalizar plantilla, color, fuente, idioma y orden de secciones.
- Ver preview en tiempo real.
- Descargar PDF.
- Exportar CV o carta como TXT/Markdown para copiar a portales laborales u otros editores.
- Importar/exportar datos como JSON.
- Guardar y restaurar copias locales del CV/carta en el mismo navegador.
- Enviar el CV por correo usando backend Next/Vercel cuando `RESEND_API_KEY` esta configurada.
- Mejorar redaccion del perfil profesional con Gemini cuando `GEMINI_API_KEY` esta configurada, con sugerencia revisable, regeneracion y copia local antes de aplicar.
- Generar cuerpo de carta de presentacion con Gemini desde CV, empresa, cargo y oferta opcional, con sugerencia revisable, regeneracion y copia local antes de aplicar.
- Analizar match ATS localmente contra una oferta laboral.
- Revisar calidad basica del CV con checklist local.
- Mantener privacidad por defecto: edicion, copias locales, checklist, ATS y descarga funcionan en el navegador; email e IA envian datos solo cuando el usuario activa esas funciones opcionales y el servidor no guarda esos datos.

## Stack

- Next.js 16 App Router.
- React 19.
- TypeScript.
- Tailwind CSS v4.
- Zustand para estado local persistido.
- jsPDF para PDF con texto nativo.
- html2canvas-pro para capturar plantillas visuales.
- Phosphor Icons.
- Vercel Analytics.
- Clerk para autenticacion opcional.

## Reglas Importantes

- Leer `node_modules/next/dist/docs/` antes de tocar APIs o convenciones de Next.js 16.
- Mantener nombres propios del dominio en espanol cuando el codigo ya sigue ese patron.
- No duplicar estilos visuales si existe un atomo reutilizable.
- No afirmar que todo es frontend-only: email e IA usan backend opcional. Mantener claro que la edicion principal sigue siendo local.
- Si se agrega backend de Next, debe vivir en este repo mediante Route Handlers o Server Actions y desplegar en Vercel junto con la app.
- No agregar secrets al repo. API keys van en variables de entorno de Vercel/local.

## Entrada Principal

- `src/app/page.tsx`: portada. Compone las secciones de `src/components/home/` y emite el JSON-LD HowTo; el FAQPage lo emite `PreguntasFrecuentes` y el de la app vive una sola vez en `layout.tsx`.
- `src/lib/contenido-inicio.ts`: fuente unica del contenido de la portada (pasos, guias, preguntas, enlaces del sitio, aviso de ejemplo). De aqui salen el HTML visible, el JSON-LD y la version Markdown.
- `src/components/home/`: secciones de la portada y `home.css` (solo la importa la portada). La historia va del domingo 21:42 al lunes 8:00. Islas cliente: `GaleriaPlantillas`, `PasosReloj` (el reloj sigue al scroll), `AvisoAts` (usa `compararConAviso`, el mismo algoritmo del editor) y `BarraPulgar` (boton fijo en celular y tono del encabezado). `Hoja` y `Foto` sirven las imagenes ya optimizadas.
- `public/inicio/`: fotos generadas con IA (no retratan lugares reales), CV de ejemplo capturados de las plantillas reales y pantallas del editor en celular. Personas, empresas y avisos son inventados. Si cambia el aspecto del editor o de una plantilla, hay que volver a capturar `m-*.webp` y `cv/*.webp`.
- `src/app/editor/page.tsx`: ruta principal del editor (default). Renderiza `AplicarPlantillaUrl` + `EditorWizard` (wizard guiado paso a paso). No usa header ni footer global; metadata noindex.
- `src/app/legacy/editor/page.tsx`: editor clasico (`Editor`, todas las secciones en una vista) conservado en `/legacy/editor` para fallback/comparacion. noindex/nofollow. Cubierto por el middleware Clerk via matcher `/legacy/:path*` en `src/proxy.ts`.
- `src/app/layout.tsx`: metadata global, tema inicial antes de hidratacion, JSON-LD SoftwareApplication y Vercel Analytics.
- `src/proxy.ts`: integra `clerkMiddleware()` siguiendo la convencion Next.js 16 `proxy.ts`; no protege rutas todavia.
- `src/editor/Editor.tsx`: shell client-side del editor dedicado. Controla modo `cv`/`carta`, tab mobile `editar`/`preview`, barra superior, panel de formulario y panel de vista previa.
- `src/components/molecules/SiteHeader.tsx` y `src/components/molecules/SiteFooter.tsx`: navegacion y cierre de todas las paginas publicas. Comparten `ENLACES_SITIO`. En celular el menu es un `popover` nativo; `sobreFoto` monta el encabezado encima de la portada.
- `src/components/molecules/BotonTema.tsx`: cambia el tema en las paginas publicas sin estado de React (clase `.dark` + localStorage `tema`). El editor usa `useTema`.
- `src/components/molecules/PreguntasFrecuentes.tsx`: acordeon nativo (`<details name>`) y su FAQPage desde la misma lista.
- `src/components/molecules/LlamadoFinal.tsx`: cierre con CTA de las paginas interiores.
- `src/components/molecules/AuthActions.tsx`: botones opcionales de Clerk para iniciar sesion/crear cuenta o mostrar badge `Free` + `UserButton`.
- `src/components/molecules/TemplateOptionCard.tsx`: plantilla con su captura real; toda la tarjeta enlaza al editor con la plantilla preseleccionada.
- `src/components/molecules/AiSuggestionPanel.tsx`: panel reusable para sugerencias IA; centraliza aviso, aplicar, regenerar y descartar.
- `src/editor/AplicarPlantillaUrl.tsx`: aplica `?plantilla=<id>` al store cuando carga `/editor`.

## Estado y Datos

- `src/lib/store.ts`: store central Zustand persistido con clave `curriculum-gratis`.
- `src/types/index.ts`: tipos compartidos del dominio: `DatosCurriculum`, `DatosPersonales`, `Experiencia`, `Educacion`, `Curso`, `Proyecto`, `Idioma`, `Referencia`, `SeccionDestacada`, `Carta`, `Personalizacion`, `PlantillaId`, `SeccionOrdenable`, etc.
- `src/lib/constantes.ts`: datos iniciales, carta inicial, orden inicial de secciones, etiquetas, colores, plantillas, fuentes e idioma.
- `src/lib/importar-exportar.ts`: normaliza datos al importar, completa campos faltantes, valida enums y exporta/importa JSON.

Estado persistido actual:

- `datos`: contenido del CV.
- `datos.seccionesDestacadas`: colección ordenada de bloques genéricos con `id`, `titulo` obligatorio e `items` por línea; sirve para licencias, maquinaria, certificaciones, logros u otros contenidos sin hardcodear un rubro.
- `personalizacion`: plantilla, color, fuente, idioma y orden de secciones.
- `carta`: contenido de carta de presentacion.

Compatibilidad de datos:

- `normalizarDatosCurriculum` convierte CVs persistidos/importados sin `seccionesDestacadas` a `[]`, conserva IDs válidos de los bloques y limpia títulos/ítems inválidos.
- `normalizarPersonalizacion` conserva las entradas válidas de `ordenSecciones` en el orden recibido y anexa las faltantes, incluyendo `destacadas`; no altera campos legacy como RUT.

## Formularios del Editor

- `src/editor/PanelFormulario.tsx`: compone todas las secciones del formulario de CV.
- `src/editor/FormPersonalizacion.tsx`: idioma, plantilla, color, fuente y orden de secciones. Es la unica seccion abierta por defecto; ya existe drag and drop basico + flechas para reordenar secciones.
- `src/editor/FormCalidadCv.tsx`: checklist local de calidad del CV con puntaje, urgentes y recomendaciones. En CV vacio no marca como listas reglas que aun no tienen datos para evaluar.
- `src/editor/FormDatosPersonales.tsx`: datos personales y enlaces.
- `src/editor/FormPerfil.tsx`: perfil profesional y mejora acotada con IA.
- `src/editor/FormExperiencia.tsx`: experiencia laboral repetible.
- `src/editor/FormEducacion.tsx`: educacion repetible.
- `src/editor/FormCursos.tsx`: cursos/certificaciones repetibles.
- `src/editor/FormProyectos.tsx`: proyectos repetibles.
- `src/editor/FormHabilidades.tsx`: habilidades como lista de strings.
- `src/editor/FormIdiomas.tsx`: idiomas repetibles con nivel.
- `src/editor/FormReferencias.tsx`: referencias repetibles.
- `src/editor/FormInfoAdicional.tsx`: disponibilidad y pretensiones de renta.
- `src/editor/FormSeccionesDestacadas.tsx` + `src/editor/campos/CamposSeccionesDestacadas.tsx`: formulario reutilizable para el editor legacy y el wizard; incluye estado vacío, agregar/eliminar, título obligatorio con error accesible y textarea de un ítem por línea.
- `src/editor/FormAnalisisAts.tsx`: pega una oferta laboral y calcula coincidencia local de keywords contra el CV.
- `src/editor/PanelFormularioCarta.tsx` y `src/editor/FormCarta.tsx`: formulario de carta de presentacion y generacion IA del cuerpo.
- `src/editor/campos/Campos*.tsx`: cuerpo de campos de cada seccion, sin chrome de contenedor. Cada `Form*` ahora es un wrapper delgado que envuelve su `Campos*` en `SeccionFormulario` (editor clasico) y exporta tambien sus consejos (`CONSEJOS_*`). El wizard reusa los `Campos*` y los consejos directamente. Fuente unica: no duplicar JSX de campos.

## Editor Wizard (default paso a paso)

Recorrido guiado en `src/editor/wizard/`, montado en `/editor` (default). Mobile-first con layouts dedicados (no solo responsive): un solo preview montado segun viewport.

- `src/editor/wizard/EditorWizard.tsx`: orquestador. Estado `modo` (cv/carta) + `pasoActual`, toggle CV/Carta, reusa `BarraAcciones` arriba y elige shell mobile/desktop via `useEsEscritorio`. Gated por `useHidratado`.
- `src/editor/wizard/useEditorPasos.tsx`: fuente de verdad de los pasos por modo. CV = Tus datos / Sobre ti / Experiencia / Formacion / Aptitudes / Extras (opcional) / Revisar y descargar. Carta = Tus datos / Tu carta / Revisar. `completo` se deriva del store de forma reactiva para los checks del indice.
- `src/editor/wizard/WizardMobile.tsx`: una pantalla por paso, barra de progreso, "Ir a un paso" (sheet) y "Ver CV/carta" (overlay full-screen), navegacion fija inferior.
- `src/editor/wizard/WizardDesktop.tsx`: tres columnas (indice lateral / formulario + navegacion / preview en vivo reusando `PanelVistaPrevia`/`PanelVistaCarta`).
- `src/editor/wizard/PasoLayout.tsx`, `Consejos.tsx`, `BarraProgreso.tsx`, `BarraNavegacionPasos.tsx`, `StepperIndice.tsx`, `SheetIndice.tsx`, `PreviewOverlay.tsx`, `PasosContenido.tsx` (pasos compuestos), `PasoRevision.tsx` (diseno + calidad + ATS + descarga), `BotonDescargar.tsx`, `useEsEscritorio.ts`.
- `src/editor/wizard/PasosContenido.tsx`: el paso `Extras` reusa `CamposSeccionesDestacadas` junto a proyectos, referencias e información adicional.

Nota dev: el socket `.codegraph/daemon.sock` dentro del repo hace panic a Turbopack al procesar `globals.css` (afecta a todo el editor). El build de produccion y `next start` funcionan; para `pnpm dev` hay que detener el daemon de codegraph o mover `.codegraph/` fuera del arbol del proyecto.

## Preview y Render de Documentos

- `src/editor/PanelVistaPrevia.tsx`: preview responsive del CV. Escala A4 segun ancho disponible y advierte si el CV supera una pagina.
- `src/editor/PanelVistaCarta.tsx`: preview responsive de carta.
- `src/cv/CurriculumVista.tsx`: selecciona plantilla segun `personalizacion.plantilla` y define dimensiones A4 en pixeles.
- `src/lib/entradas-vacias.ts`: `sinEntradasVacias(datos)` quita entradas repetibles totalmente vacias antes de renderizar/exportar (preview, PDF ATS, TXT/MD), para que una entrada abandonada no imprima su placeholder. Aplicado en `CurriculumVista`, `crearPdfAts` y `exportarTexto`.
- `src/cv/VistaCarta.tsx`: render de carta.
- `src/cv/PlantillaClasico.tsx`: plantilla ATS sobria tipo Harvard.
- `src/cv/PlantillaMinimalista.tsx`: plantilla ATS plana/elegante.
- `src/cv/PlantillaModerno.tsx`: plantilla visual con sidebar.
- `src/cv/PlantillaColorido.tsx`: plantilla visual con header/formas.
- `src/cv/PlantillaEjecutivo.tsx`: plantilla visual editorial (una columna, encabezado centrado, fechas al margen, sin iconos).
- `src/cv/PlantillaCompacto.tsx`: plantilla visual densa de dos columnas (rail derecho con cursos/competencias/idiomas con medidor de puntos), sin barra fullbleed.
- `src/cv/SeccionesDestacadas.tsx`: renderer compartido de bloques destacados para las seis plantillas existentes; respeta el orden `destacadas` y usa `h2` + `ul/li` sin modificar la estructura visual base de las plantillas.
- `src/cv/PlantillaAtsVisual.tsx`: plantilla adicional `ats-visual` / `ATS Visual`, con barra superior de color, header semántico, cuerpo de una columna y contenido legible por ATS. No usa sidebar.

## PDF

- `src/lib/generar-pdf.ts`: orquesta descarga del CV. Usa camino ATS o captura visual segun plantilla.
- `src/lib/generar-pdf-ats.ts`: genera PDF con texto nativo para plantillas ATS existentes y deriva `ats-visual` al renderer dedicado.
- `src/lib/generar-pdf-ats-visual.ts`: PDF nativo jsPDF de ATS Visual; conserva barra superior, envuelve encabezados/contactos/títulos largos y renderiza secciones destacadas como listas.
- `src/lib/generar-pdf-ats-helpers.ts`: helpers para layout/texto del PDF ATS.
- `src/lib/generar-pdf-carta.ts`: genera PDF de carta.

Regla actual:

- `clasico`, `minimalista` y `ats-visual` son ATS y deben priorizar texto nativo jsPDF; `ats-visual` es una opción adicional, no reemplaza las otras plantillas.
- `moderno` y `colorido` son visuales y pueden depender de captura.

Limitacion de glifos: las TTF embebidas solo traen glifos latinos, asi que `limpiarParaPdf` (en `src/lib/formato.ts`) elimina emoji/pictogramas del contenido del usuario antes de renderizar para evitar cajas (tofu).
El texto CJK (chino/japones/coreano) no esta soportado por la fuente y saldra como tofu; no se elimina porque borrar un nombre legitimo es peor que mostrar tofu.

## Acciones Globales

- `src/editor/BarraAcciones.tsx`: descargar PDF, reiniciar datos, cambiar tema, abrir ejemplo, exportar JSON, exportar TXT/Markdown e importar JSON.
- `src/editor/DialogCopiasLocales.tsx`: lista, restaura y elimina copias locales.
- `src/editor/DialogEnviarCv.tsx`: genera el PDF en cliente y lo envia a `POST /api/send-cv` como adjunto base64.
- `src/editor/DialogEjemploCv.tsx`: muestra/gestiona ejemplo de CV.
- `src/editor/datos-ejemplo.ts`: datos mock; tambien se cargan con tap secreto en el titulo.
- `src/lib/useTema.ts`: tema claro/oscuro/sistema persistido en `localStorage` con clave `tema`.
- `src/lib/useHidratado.ts`: evita render sensible a `localStorage` antes de hidratacion.
- `src/lib/copias-locales.ts`: snapshots locales de CV/carta con clave `curriculum-gratis:copias-locales`.
- `src/lib/exportar-texto.ts`: genera y descarga CV o carta en TXT/Markdown desde el documento activo del editor; incluye títulos e ítems de `seccionesDestacadas`.
- `src/lib/rate-limit.ts`: rate limit compartido para Route Handlers. Usa Redis REST persistente si existen `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN` o `KV_REST_API_URL`/`KV_REST_API_TOKEN`; si no, cae a memoria local para desarrollo.
- `src/lib/usage-limits.ts`: fuente unica de limites por tier/feature para IA y correo.
- `src/lib/use-usage-limits.ts`: hook client-side para consultar contadores restantes desde `/api/usage`.

## ATS Local

- `src/lib/analisis-ats.ts`: tokeniza oferta laboral, elimina stopwords, calcula hasta 30 keywords frecuentes, marca si aparecen en el CV (incluidas las secciones destacadas) y genera recomendaciones locales por seccion.
- `src/lib/calidad-cv.ts`: reglas puras para evaluar calidad basica del CV sin backend ni IA.
- No usa backend ni IA.
- `FormAnalisisAts.tsx` lo presenta como porcentaje y badges de keywords presentes/faltantes.

## UI y Design System

- `src/app/globals.css`: tokens en `oklch` (papel, tinta azul noche y acento terracota); `.dark` solo redefine `--ds-*`. Titulares con Bricolage Grotesque (`font-display`), escenas de noche y preguntas con Newsreader (`font-noche`), texto con Inter. Las fuentes que solo usan los CV van sin preload en `layout.tsx`. Las animaciones por scroll se escriben en longhands: el minificador rompe el atajo `animation` con `animation-timeline`.
- `src/components/atoms/Button.tsx`: fuente unica para botones y variantes.
- `src/components/atoms/Text.tsx`: estilos tipograficos.
- `src/components/atoms/Surface.tsx`: superficies/paneles/tarjetas/popovers.
- `src/components/atoms/Badge.tsx`: etiquetas y estados.
- `src/components/atoms/Input.tsx`, `Textarea.tsx`, `Select.tsx`, `SelectorFecha.tsx`: controles de formulario. `SelectorFecha` usa meses ordenados de enero a diciembre y localizados segun `idiomaCv`.
- `src/components/atoms/Chip.tsx`: chips.
- `src/components/molecules/SeccionFormulario.tsx`: contenedor reutilizable de secciones con tips; por defecto las secciones parten colapsadas salvo que pasen `defaultAbierta`.
- `src/components/molecules/EntradaRepetible.tsx`: wrapper para items repetibles.
- `src/components/molecules/DialogoModal.tsx`: wrapper del `<dialog>` nativo. Unico lugar que implementa ESC + scroll-lock + trap/retorno de foco para modales (el trap y el foco los da la plataforma). Soporta `alineacion` ("centro" | "abajo" para hoja inferior mobile). El overlay se pinta con `dialog::backdrop` en `globals.css`. Lo usan `DialogEjemploCv`, `DialogEnviarCv`, `DialogCopiasLocales`, `SheetIndice` y `DialogoConfirmar`.
- `src/components/molecules/DialogoConfirmar.tsx`: confirmaciones sobre `DialogoModal`. Variantes `normal`/`peligro`/`aviso` (aviso = solo cerrar, para errores). Exporta tambien `DialogoNombrarCopia` (Input del DS) que reemplaza al `window.prompt` de nombrar copias. No quedan `window.prompt/confirm/alert` en `src/`.
- Excepcion deliberada: `src/editor/wizard/PreviewOverlay.tsx` NO usa `<dialog>` porque `crearPdfVisual` (generar-pdf.ts) necesita `#curriculum-pdf` montado y medible aun con el overlay cerrado (por eso el truco `invisible`, no `display:none`). Repone a mano ESC, foco de entrada/salida y `role="dialog"`/`aria-modal` solo cuando esta abierto.
- `src/components/ui/cn.ts`: merge de clases.

Regla visual:

- Si se necesita boton, texto, panel, badge o input, usar atomos existentes.
- Estilos sueltos solo para layout especifico de pantalla/componente.

## SEO

- `src/app/page.tsx`: portada con contenido SEO y schema.
- `src/app/seo-pages.tsx`: plantilla compartida para paginas SEO.
- `src/app/crear-cv-gratis/page.tsx`: pagina SEO keyword crear CV gratis.
- `src/app/plantillas-cv-gratis/page.tsx`: pagina SEO plantillas.
- `src/app/cv-chile/page.tsx`: pagina SEO CV Chile.
- `src/app/cv-ats-gratis/page.tsx`: pagina SEO para intencion conversacional sobre CV ATS, palabras clave, plantillas sobrias y revision local contra ofertas.
- `src/app/formato-cv-harvard/page.tsx`: pagina SEO formato Harvard.
- `src/app/sitemap.ts`: sitemap.
- `src/app/robots.ts`: permite todo y nombra a los bots de IA. Cloudflare esta delante del sitio y puede anteponer su propio bloque o responder 403 a esos bots: se configura en su panel (AI Crawl Control), no aqui.
- `src/app/llms.txt/route.ts` y `src/app/index.md/route.ts`: la portada en Markdown para IA, generada por `src/lib/contenido-markdown.ts`.
- `src/app/opengraph-image.tsx`: sirve `public/inicio/compartir.jpg` (captura compuesta de la portada) en la URL `/opengraph-image`.
- Favicons estaticos en `public/` (`favicon.ico`, `favicon-48x48.png`, `logo-180.png`, `logo-512.png`) declarados en `layout.tsx`. No hay `src/app/icon.tsx` generado.

Roles SEO actuales:

- `/crear-cv-gratis`: entrada directa al editor.
- `/plantillas-cv-gratis`: comparador/selector de plantillas con CTAs preseleccionados.
- `/formato-cv-harvard`: pagina educativa con CTA a plantilla `clasico` y comparacion ATS.
- `/cv-ats-gratis`: guia educativa y transaccional para crear CV compatible con ATS; enlaza al editor.
- `/cv-chile`: guia local para postulaciones en Chile con CTA general al editor.

Soporte SEO/GEO:

- `src/lib/seo.ts`: constantes del sitio, URLs canonicas, metadata Open Graph/Twitter por pagina y serializacion JSON-LD sanitizada.
- `src/components/seo/JsonLd.tsx`: componente reutilizable para structured data con escape de `<`.
- `src/app/seo-pages.tsx`: plantilla de paginas SEO con WebPage, BreadcrumbList, respuesta corta visible, hoja de CV de ejemplo, enlaces a las otras guias y preguntas visibles (FAQPage via `PreguntasFrecuentes`).

## Backend Actual y Futuro

Estado actual:

- `src/app/api/send-cv/route.ts`: envia CV por correo via Resend. Requiere `RESEND_API_KEY`; `RESEND_FROM_EMAIL` es opcional. Limites diarios: anonimo 2 envios por IP, free logueado 5 envios por `userId`.
- `src/app/api/ai/improve-profile/route.ts`: reescribe el perfil profesional con Gemini. Requiere `GEMINI_API_KEY`; `GEMINI_MODEL` es opcional y por defecto usa `gemini-2.5-flash`. Limites diarios: anonimo 2 usos por IP, free logueado 10 usos por `userId`.
- `src/app/api/ai/generate-cover-letter/route.ts`: genera cuerpo de carta con Gemini desde resumen del CV y oferta opcional. Limites diarios: anonimo 1 uso por IP, free logueado 5 usos por `userId`.
- `src/app/api/usage/route.ts`: devuelve tier actual y contadores restantes sin consumir usos. Usado por perfil, carta y dialogo de correo.
- Rate limit persistente: configurar `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` o `KV_REST_API_URL` + `KV_REST_API_TOKEN`. `RATE_LIMIT_SALT` es opcional para hashear identificadores de IP con salt propio.
- Auth opcional con Clerk: `ClerkProvider` esta integrado en `src/app/layout.tsx`, `clerkMiddleware()` en `src/proxy.ts`, y UI de sesion en navbar/editor. El editor local, descargas, checklist y ATS no requieren login.
- Env vars Clerk para Vercel/produccion: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` y `CLERK_SECRET_KEY`. En desarrollo puede usarse keyless mode de Clerk.
- No hay base de datos.
- No hay rutas protegidas ni permisos por plan todavia.

Stack recomendado para evolucionar a cuentas, IA con limites por usuario, guardado cloud y pagos:

- Auth: Clerk. Motivo: integracion rapida con Next.js App Router, UI/sesiones listas, login social/email y `userId` estable para rate limits, uso IA y futuro guardado cloud.
- Base de datos: Neon Postgres. Motivo: Postgres administrado, buen encaje con Vercel, barato para empezar y suficiente para CVs guardados, uso IA, suscripciones y auditoria basica.
- ORM: Drizzle. Motivo: tipado liviano, SQL explicito y migraciones controlables sin cargar demasiado el proyecto.
- Pagos: Mercado Pago. Motivo: opcion mas simple y reconocible para usuarios en Chile/LatAm, checkout rapido, pagos en CLP y menor friccion inicial que integrar Transbank/Webpay directo. Clerk identifica usuarios; Mercado Pago cobra y los webhooks activan planes.

Orden recomendado de implementacion:

- 1. Clerk opcional: agregar login sin bloquear editor local ni descargas. Implementado.
- 2. Rate limits por usuario: anonimo por IP con limite bajo; usuario logueado por `userId` con limite mayor para IA/correo. Implementado para tier anonimo/free.
- 3. Neon + Drizzle: crear tablas `users`, `resumes`, `cover_letters`, `usage_events` y `subscriptions`.
- 4. Guardado cloud: permitir guardar/restaurar CVs asociados al `userId`, manteniendo `localStorage` como experiencia base.
- 5. Mercado Pago: agregar checkout Pro, webhooks de pago y activacion de plan en base de datos.
- 6. Features Pro futuras: mas IA, CVs cloud ilimitados, historial/versiones, plantillas premium, export DOCX o portal publico.

Si se agregan features con backend, preferir:

- Route Handlers en `src/app/api/.../route.ts` para emails, IA, webhooks o endpoints JSON.
- Server Actions solo cuando calcen naturalmente con formularios y mutaciones server-side.
- Runtime Node.js por defecto salvo necesidad clara de Edge.
- Mantener rate limit externo para funciones con costo/abuso usando Redis REST; no depender solo de memoria en produccion.

Features que probablemente requieren backend:

- Enviar CV por correo.
- Gemini/IA.
- Guardar CVs entre dispositivos.
- Cuenta de usuario.
- Portal publico del CV.
- Importar PDF/DOCX con parsing robusto.

Features que pueden seguir frontend-only:

- Checklist de calidad local.
- Mejoras de plantillas.
- Reordenamiento de secciones.
- Duplicar CV con `localStorage`.
- Historial local.
- Adaptacion simple a oferta por keywords.

## Roadmap Vivo

- La nota de Obsidian `Curriculum gratis/Ideas proximas.md` contiene ideas y priorizacion por dificultad/valor.
- Si una idea se convierte en spec, mantener el enlace o estado en esa nota.
- Si una feature se implementa, actualizar este archivo con nuevos paths y comportamiento.

## Comandos

- `pnpm dev`: desarrollo local.
- `pnpm lint`: ESLint.
- `pnpm build`: build de produccion.
- `pnpm start`: servir build.
- `pnpm test`: tests unitarios (Vitest, ejecucion unica).
- `pnpm test:watch`: Vitest en modo watch.

Tests en `src/lib/*.test.ts` (config en `vitest.config.ts`, entorno Node, alias `@`). Cubren funciones puras de riesgo: `analisis-ats`, `importar-exportar` (validacion de entrada no confiable) y `rate-limit` (fallback en memoria).

## Criterio de Priorizacion Actual

Mientras el producto siga frontend-only, priorizar features con alta percepcion de valor y bajo costo operativo:

- Calidad del CV y recomendaciones locales.
- Mejor experiencia de edicion.
- Plantillas y exportacion.
- Mejoras SEO y conversion.

Postergar features que agregan costo, abuso o infraestructura hasta que haya decision explicita de usar backend Next en Vercel.
