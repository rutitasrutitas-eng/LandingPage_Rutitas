# Especificación 001 — Cumplimiento y mejora incremental de la landing

**Estado:** BORRADOR PARA REVISIÓN
**Constitución local:** `.specify/memory/constitution.md` (RATIFICADA por coordinación el 2026-11-25; esta ratificación técnica no aprueba contenido legal).
**Origen:** requisitos docentes contenidos en la solicitud LANDING-001 y auditoría inicial `docs/auditoria-inicial.md`.

## Contexto y límites

La landing existente debe conservar su identidad. Esta especificación habilita dos páginas informativas con datos legales pendientes, una configuración de GA4 opt-in y apagada por defecto, enlaces de Google Play solo con URL real configurada, pruebas, trazabilidad y CI. No crea backend, proceso de soporte, cuenta, endpoint, API, servicio de analítica confirmado ni publicación de producción.

## Requisitos funcionales

| ID | Requisito | Criterio de aceptación | Prioridad |
|---|---|---|---|
| LP-REQ-001 | Conservar la landing actual | La portada, logotipos, mockup, modales y paleta siguen disponibles. | MUST |
| LP-REQ-002 | Rutas legales | `/privacidad` y `/eliminar-cuenta` cargan por navegación y acceso directo/recarga; el footer enlaza a ambas. | MUST |
| LP-REQ-003 | Aviso de privacidad | La página `/privacidad` presenta un diseño responsive y accesible, contiene las secciones solicitadas y distingue los tratamientos actuales del sitio, datos locales DEMO y funciones previstas. Mantiene visible el estado de borrador; los hechos no confirmados aparecen como pendientes y nunca como hechos operativos. | MUST |
| LP-REQ-004 | Eliminación de cuenta | Explica solicitud, validación, consecuencias y retención como pendientes; no afirma que exista un proceso ni permite enviar datos. | MUST |
| LP-REQ-005 | GA4 configurable | Solo se carga con un Measurement ID de formato válido y consentimiento explícito; no manda datos personales ni pageviews duplicadas. | MUST |
| LP-REQ-006 | Google Play | URL configurable, verificada sintácticamente como enlace HTTPS de Play; botón/QR no aparecen activos si falta la URL. | MUST |
| LP-REQ-007 | Accesibilidad y responsive | Páginas legales se desplazan en pantallas pequeñas; contenido, enlaces, foco y diálogos son utilizables con teclado y movimiento reducido. | MUST |
| LP-REQ-008 | Calidad automatizada | Scripts reproducibles de typecheck, build, unit/integration; pruebas de navegador para rutas si el runtime permite instalar navegadores. | MUST |
| LP-REQ-009 | CI y seguridad | Pull Requests ejecutan lockfile install, tipos, build, tests, verificador SDD, escaneo de secretos y auditoría de dependencias; evidencias publicadas como artefacto. | MUST |
| LP-REQ-010 | Evidencia y operación | Docs SDD, matriz de trazabilidad y memoria distinguen lo implementado, verificado, pendiente y no ejecutado. | MUST |
| LP-REQ-011 | Navegación del aviso | El índice enlaza a encabezados semánticos, ofrece salto al contenido y conserva navegación de retorno al inicio y a eliminación de cuenta sin alterar la portada. | MUST |
| LP-REQ-012 | Base técnica del borrador | La página legal distingue el sitio actual, Android DEMO local y capacidades observadas en el código del Backend con ramas/SHA de referencia; ninguna se presenta como servicio productivo. | MUST |
| LP-REQ-013 | Prueba Analytics con ID sintético | La suite de navegador con ID sintético no hace solicitudes reales a Google; las pruebas generales parten de consentimiento rechazado y la prueba dedicada verifica consentimiento nuevo, aislamiento y retorno del diálogo. | MUST |
| LP-REQ-014 | Eliminación local frente a remota | La información pública explica que Android DEMO solo elimina datos locales y que no hay endpoint/mecanismo remoto de borrado confirmado. | MUST |
| LP-REQ-015 | Presentación precisa | La portada conserva foto, marca y composición; los modales explican el propósito universitario y separan claramente lo previsto de lo disponible. Reservas y viajes reales no se anuncian como activos. | MUST |
| LP-REQ-016 | Preguntas frecuentes | El modal de proyecto contiene respuestas breves para las diez preguntas acordadas; las respuestas distinguen código de pruebas, modo DEMO y disponibilidad para usuarios. | MUST |
| LP-REQ-017 | Metadatos veraces | Los metadatos de la página no prometen QR, acceso o descarga no disponibles; favicon y recursos referenciados existen. | MUST |
| LP-REQ-018 | Paquete local de revisión | La rama puede prepararse para revisión formal con destino explícito `main`, conservando LANDING-004/005/006 y adjuntando reporte, capturas, diff, resultados y bloqueos. No ejecuta push, PR, merge, Preview, despliegue ni cambio remoto de Vercel. Los fallos de audit se mantienen visibles y se concilian según el estado vigente del advisory; todo riesgo activo que bloquee release exige decisión humana documentada. | MUST |
| LP-REQ-019 | Auditoría de costo cero | La revisión de Vercel es de solo lectura; distingue lo observado de lo no verificado, no activa servicios, no genera requests ni consume créditos. Los datos de cuenta y la política de costo se documentan con evidencia, los precios públicos se separan de condiciones de cuenta y cualquier elemento inaccesible queda pendiente de captura humana. | MUST |
| LP-REQ-020 | Actualización coordinada del borrador de privacidad | `/privacidad` identifica al Equipo de Rutitas como responsable operativo, muestra el contacto aprobado, expresa la conservación de hasta 2 meses como previsión sujeta a revisión técnica/legal y separa proveedores en uso comprobado de los contemplados/no confirmados. Describe la eliminación Android/Backend como planeada y no operativa hasta implementación y validación por Mark y Ame. Mantiene pendiente la identidad legal completa, domicilio (sin publicar hasta autorización expresa), confirmación de tratamientos/proveedores y revisión legal final; no afirma gratuidad de proveedores ni excede la política de costo adicional autorizado de $0 MXN. | MUST |
| LP-REQ-021 | Consolidación local LANDING-010 | Consolidar únicamente cambios identificados de LANDING-008/009; ejecutar validaciones locales sin instalar dependencias, consumir créditos ni desplegar; registrar resultados reales, bloqueos y commits locales expresamente autorizados. No hacer operaciones remotas. | MUST |
| LP-REQ-022 | Seguridad y control de publicación LANDING-011 | Revisar avisos de dependencias con evidencia fechada, sin ocultar salidas; documentar Vercel en modo lectura y los efectos de push/PR por escenario; mantener costo adicional autorizado en $0 MXN, sin instalaciones, requests AI, cambios remotos, despliegues ni commits. Decisiones de advisory y bloqueos se basan en el estado vigente de la fuente oficial y audit actual, no en riesgos históricos ya retirados. | MUST |
| LP-REQ-023 | Control de Preview LANDING-012 | Con autorización explícita, configurar Vercel Ignored Build Step como `Only build production`; comprobar persistencia, proyecto, repositorio, rama `main` y protección sin iniciar despliegues. Documentar que esto no es un límite de gasto ni demuestra por sí solo el comportamiento de un push; preservar el workflow de GitHub y su auditoría de dependencias. No hacer push, PR, merge ni commit. | MUST |
| LP-REQ-024 | Eliminación programada — LANDING-013 | Las páginas `/privacidad` y `/eliminar-cuenta` explican una política aprobada de eliminación programada con recuperación de 7 días: el plazo inicia tras confirmación del Backend, acceso normal bloqueado, cancelación futura, eliminación definitiva y excepciones documentadas. Separa esta ventana de los hasta 2 meses de conservación general previstos. La solicitud web se presenta como procedimiento humano propuesto y pendiente, sin formulario, endpoint ni confirmación automática; el correo no verifica identidad ni inicia el plazo. Coordinación confirmó atención conjunta por el Equipo de Rutitas, pero el canal no está habilitado hasta aprobar operación/verificación. Las páginas públicas mencionan solo Equipo de Rutitas y contacto oficial, sin nombres individuales. Los tratamientos, respaldos, datos borrados y excepciones siguen sujetos a implementación de Mark/Ame y validación técnica/legal; el aviso permanece no ratificado. | MUST |
| LP-REQ-025 | Analytics, redes, SEO y Search Console — LANDING-014 | La Landing carga GA4 solo tras consentimiento afirmativo y variable `VITE_GA_MEASUREMENT_ID`; nunca se cargan señales publicitarias ni GTM. La integración se prueba con ID sintético y solicitudes bloqueadas, sin enviar eventos a la propiedad real. Footer muestra cinco SVG accesibles y cinco enlaces sociales HTTPS confirmados, incluido el canal YouTube proporcionado por coordinación, cuya página pública identifica el nombre «Rutitas UTTT» y el mismo ID; avatar visual no verificado independientemente. HTML inicial tiene canonical y metadatos estáticos de portada; rutas SPA actualizan title/canonical/OG/Twitter/robots vía JS, limitación documentada para crawlers que no ejecuten JS. `robots.txt` y sitemap no inventan datos, el sitemap lista solo la portada indexable mientras páginas legales siguen borradores no ratificados y ruta de eliminación no operativa. Copiar el archivo de verificación GSC exacto a `public/`, comprobar en `dist` sin verificar remoto. No modificar Vercel ni publicar/activar servicios. | MUST |
| LP-REQ-026 | Preparación de headers robots para rutas legales — LANDING-015 | `vercel.json` declara `X-Robots-Tag: noindex, follow` para `/privacidad`, `/privacidad/`, `/eliminar-cuenta` y `/eliminar-cuenta/`; preserva el rewrite SPA y no aplica `noindex` a Home. Una prueba local valida estructura/configuración. Esto no demuestra headers servidos por Vercel; publicación y verificación HTTP quedan pendientes y no se ejecutan sin autorización. Mantener costo adicional en $0 MXN y sin créditos. | MUST |
| LP-REQ-027 | Conciliación del advisory y preflight LANDING-017 | Verificar directamente el estado actual del advisory oficial, preservar auditorías históricas con fecha y ejecutar `npm audit --json` / árbol de paquete local. Actualizar LANDING-011/016 y trazabilidad sin cambios de dependencias. No hacer push ni PR hasta verificar en modo lectura Vercel, cuotas/costos y que el primer push no incurra en gasto no autorizado; registrar de forma precisa cada bloqueo y evitar afirmar publicación o validación CI sin evidencia. | MUST |
| LP-REQ-028 | Estado público seguro LANDING-018 | La Landing informativa comunica que Rutitas está en desarrollo; no hay versión pública autorizada de Android, y cualquier compilación interna solo estará disponible para testers autorizados si se aprueba. Reservas, viajes multiusuario y eliminación remota no se anuncian operativos; el aviso de privacidad conserva el estado no ratificado. No se agrega formulario, captura de datos ni proceso funcional nuevo. | MUST |
| LP-REQ-029 | Veracidad de aviso y estados Backend LANDING-019 | El aviso candidato distingue el Backend de siete endpoints reportado como desplegado/verificado en Azure con MongoDB Atlas de la disponibilidad pública y del tratamiento efectivo de datos, que requiere comprobación independiente. Distingue Android `DEMO_MODE=true`, reservas/viajes no operativos y eliminación remota pendiente. Mantiene identidad legal completa, domicilio y demás campos por confirmar; aviso borrador no ratificado; GA4/GTM apagados. | MUST |
| LP-REQ-030 | Medición consentida y SEO verificable — LANDING-020 | Si GA4 se habilita en una entrega futura, la Landing usa únicamente la propiedad/flujo confirmado `G-MKN6YXXZ8Y`, carga gtag.js solo después de consentimiento afirmativo y comunica eventos tipados de interacciones existentes, sin PII, parámetros de URL, eventos publicitarios ni duplicación vía GTM. El ID de producción permanece sin configurar mientras legal/privacidad no ratifique el aviso. La cuenta oficial tiene rol Administrador GA4; medición mejorada apagada y redacción de correo/queries guardada. La propiedad URL-prefix `https://landing-page-rutitas.vercel.app/` ya fue creada bajo la cuenta oficial con autorización; Google indica que la recopilación de datos de propiedad puede empezar al añadirla aunque siga sin verificar, sin evidencia de datos disponibles en este caso. La verificación requiere servir el HTML exacto que Google generó, preservando verificaciones existentes; sitemap/indexación solo después de verificar. El HTML conserva canonical/metadatos estáticos de Home, JSON-LD factual y `noindex` para páginas legales. No activar Analytics desde la Landing, GTM, ni configurar Vercel antes de aprobaciones. | MUST |
| LP-REQ-031 | Rendimiento local de LANDING-020 | Ejecutar Lighthouse móvil y escritorio contra el build local, registrar métricas y corregir hallazgos directos de descubrimiento/transferencia de recursos sin cambiar identidad visual ni agregar dependencias. La validación local no representa rendimiento de producción. | MUST |
| LP-REQ-032 | Cierre candidato de privacidad y revocación fiable de Analytics — LANDING-021 | Incorporar los datos de responsable comunicados por coordinación; no publicar el domicilio personal hasta autorización expresa vigente. Distinguir tratamiento actual de DEMO/futuro y documentar una propuesta ARCO con plazos sujetos a revisión legal; conservar «BORRADOR NO RATIFICADO» y el canal de eliminación web como no operativo. Corregir la transición de consentimiento para que una nueva aceptación tras revocación actualice GA4 sin recarga, sin eventos mientras esté denegado, sin doble page_view ni llamadas reales en pruebas. Mantener Measurement ID real y GTM desactivados. | MUST |
| LP-REQ-033 | Cierre factual y seguridad LANDING-FINAL-001 | El aviso y los informes distinguen infraestructura Backend reportada de tratamiento efectivo, estados locales DEMO, funciones no operativas, estado observado de GA4/Search Console y controles de acceso de Vercel. No se declara aprobación legal, publicación del candidato ni recepción de datos sin evidencia; el domicilio no se publica. Vulnerabilidades corregibles en dependencias se remedian sin cambios major ni excepciones al audit; se conserva el audit completo. | MUST |
| LP-REQ-034 | Gates de release verificados LANDING-FINAL-001 | Antes de integrar la versión candidata, registrar pruebas HTTP anónimas de producción y estado de una Preview activa (o declarar que no existe), relación del deployment actual con `main`, estado de facturación verificable y gates legales/riesgo. No inferir que la visibilidad pública del `main` significa que la rama candidata está publicada. Facturación inaccesible, falta de ratificación legal o falta de aceptación firmada bloquean merge/GA4/release. | MUST |
| LP-REQ-035 | Continuación productiva bajo gates LANDING-FINAL-001 | La descripción del PR, CI y registro de Vercel deben reflejar el head actual. GA4 real, Ready, merge y producción solo pueden ocurrir después de la aprobación humana/legal del aviso y tratamientos, confirmación de elegibilidad del uso Hobby y aceptación firmada del riesgo residual. Si falta un gate, conservar PR Draft, GA4/GTM inactivos y no desplegar. Tras autorización, verificar deployment alineado con `main`, acceso anónimo, controles de consentimiento y ausencia de datos sensibles; permitir rollback ante regresión crítica. | MUST |
| LP-REQ-036 | Inventario actualizado Backend y elegibilidad Hobby — LANDING-FINAL-001 | La documentación de privacidad coteja el `main` vigente del Backend separando código fusionado, contratos/propuestas, infraestructura reportada, despliegue realmente verificado, funciones disponibles al público y tratamiento efectivo de datos. No presenta código integrado como servicio en producción. La elegibilidad Hobby se evalúa contra los términos oficiales vigentes; la incertidumbre de uso académico se escala a soporte sin cambiar el plan ni generar cargos. | MUST |

## Requisitos no funcionales

- No modificar el stack ni la identidad visual sin justificación.
- No mostrar información confidencial en memoria o ejemplos.
- No crear formulario de privacidad/eliminación sin proceso de atención real.
- No configurar Vercel, variables remotas, dominio, facturación o producción en esta tarea.
- No hacer push. Los commits locales requieren autorización explícita; la solicitud LANDING-010 autoriza solo commits locales de los cambios identificados de LANDING-008/009.
- No ratificar textos legales.

## Escenarios

### Privacidad con datos pendientes

**Dado** que no existe en este repo confirmación de responsable, contacto, proveedores, datos reales o plazos
**Cuando** una persona visita `/privacidad`
**Entonces** encuentra el índice completo de temas requeridos, avisos explícitos de borrador y cada dato desconocido marcado para validación, sin una declaración legal presentada como definitiva.

### Eliminación sin backend

**Dado** que no hay contrato ni endpoint de eliminación en el repositorio
**Cuando** una persona visita `/eliminar-cuenta`
**Entonces** puede leer el estado y dependencias pendientes, pero no enviar datos ni recibir una falsa confirmación de borrado.

### Analítica sin consentimiento

**Dado** que no hay Measurement ID configurado o no hay consentimiento afirmativo
**Cuando** se renderiza cualquier ruta
**Entonces** no se inserta gtag.js ni se envían eventos.

### Google Play sin ficha oficial

**Dado** que `VITE_GOOGLE_PLAY_URL` está vacía o inválida
**Cuando** se renderiza la tarjeta de app
**Entonces** se mantiene «Muy pronto» y no aparece un link/botón/QR que simule una descarga.

## Fuera de alcance

Desarrollo de app/backend, funcionalidad de viajes, autenticación, captura de información personal, API de eliminación, definición de responsables/plazos/proveedores, alta de GA4, publicación de ficha Play, despliegue productivo y aprobación legal.

### Cierre informativo y separación de estados LANDING-FINAL-001

La evidencia de Landing, Backend, Android y proveedores se clasifica por separado como código integrado, infraestructura reportada/verificada, disponibilidad pública y tratamiento efectivo. Un merge o reporte de infraestructura no prueba procesamiento de datos personales. La publicación informativa puede evaluarse con Analytics/GTM apagados; el aviso legal, canal ARCO y elegibilidad económica conservan sus gates humanos aplicables.

### LP-REQ-038 — Ratificación administrativa y ARCO propuesto

Conservar una hoja única de decisión humana y procedimiento ARCO completo pero no habilitado, con plantillas y ejercicio solo ficticio. Registrar reporte de infraestructura con su procedencia y límites: Azure West US 2, Atlas AWS `us-east-1`, backups inactivos según última evidencia, imagen `v1` del 2026-11-19, sin correlación SHA/runtime; respuestas 401/404 no demuestran flujos completos ni ausencia de tratamiento. Solicitar a Mark solo hechos operacionales faltantes. La consulta Hobby requiere canal oficial adecuado; no inferir elegibilidad. Riesgo pendiente de firma; aviso no ratificado; GA4/GTM apagados; PR permanece Draft.

### LP-REQ-039 — Cierre académico y approvals proporcionadas

Para el alcance universitario, preservar todos los requisitos técnicos/funcionales/seguridad/pruebas/SDD. Las decisiones internas de coordinación pueden documentarse mediante aprobación escrita verificable (autor/rol, fecha, alcance y referencia), sin firma manuscrita, formalización empresarial ni formularios nuevos. Separar obligaciones legales y de plataforma aplicables de controles internos simplificables; el carácter académico no crea exención automática. Coordinación acepta el diseño preliminar ARCO como responsable operativo, pero no activa su canal. Mantener Hobby sujeto a respuesta, aviso sujeto a revisión legal, GA4/GTM apagados y PR Draft. Preparar cierre futuro de datos sin ejecutar borrado ni cambios de infraestructura.

### LP-REQ-040 — Conciliación de modelos Backend y tratamientos comprobados

La candidata de privacidad debe separar los campos modelados en el código de los datos que se ha comprobado que existen o se procesan en runtime. Registrar el informe técnico de Mark y la procedencia/limitaciones de infraestructura; conservar como no verificados el runtime correlacionado con la imagen, tratamientos/finalidades efectivos, retención por categoría, copias y eliminación remota. Los endpoints de Backend, Android DEMO y trabajos experimentales que no se ofrecen a usuarios no bloquean por sí mismos una Landing estática informativa; los claims públicos y la ratificación legal sí deben limitarse a evidencia confirmada. Mantener GA4/GTM inactivos y costo adicional autorizado en $0 MXN.

### LP-REQ-041 — Aviso público comprensible y prácticas actuales

La página `/privacidad` presentará una candidata en lenguaje claro enfocada en el sitio actualmente ofrecido: contacto por correo, datos técnicos que el proveedor de hosting puede procesar conforme a sus avisos generales, uso administrativo de Search Console y ausencia actual de medición de GA4/GTM. Separará Android DEMO y capacidades futuras del tratamiento actual, sin equiparar modelos/endpoints/despliegue reportado con tratamiento efectivo. Indicará finalidades, proveedores y transferencias con su estado de verificación, conservación propuesta/no confirmada, seguridad, derechos, contacto y mecanismo de cambios. Mantendrá visible `BORRADOR NO RATIFICADO`, la fecha efectiva pendiente, el procedimiento ARCO aún no habilitado, la eliminación remota no operativa y los campos jurídicos por validar. El procedimiento interno ARCO incluirá responsable por caso, folio mínimo, acceso restringido, clasificación, seguimiento, verificación proporcional, escalamiento, resolución y cierre; usar solo herramientas ya existentes y gratuitas, previa comprobación de permisos, sin crear recursos ni recopilar información innecesaria.

### LP-REQ-042 — Almacenamiento local, opciones de limitación y trazabilidad de conservación

La candidata distinguirá identidad legal del responsable de contacto operativo; describirá opciones verificables para limitar datos enviados voluntariamente, cambiar/borrar preferencias locales y el estado no habilitado de ARCO. La revisión estática cubrirá cookies, `localStorage`, `sessionStorage` y mecanismos equivalentes. La documentación mantendrá una matriz por categoría con finalidad, responsable operativo, ubicación, plazo propuesto e inicio, excepciones, capacidad de eliminación y límites de proveedores. La previsión general de hasta dos meses no se atribuirá a registros de terceros sin evidencia. Documentar el flujo ARCO ficticio con una persona asignada, seguimiento y cierre, sin datos ni interacción reales, y contrastar los artículos aplicables de la LFPDPPP vigente.
