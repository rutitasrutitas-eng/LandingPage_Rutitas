# Estrategia y casos de prueba — LANDING-001

## LANDING-018 — preflight local de lanzamiento — 2026-11-19

| Control | Comando | Resultado |
|---|---|---|
| Vitest | `npm run test -- --reporter=dot` | Exit 0; 19/19 pasaron en 2 archivos. |
| Playwright | `npm run test:e2e` | Exit 0; 27 pasaron, 5 omitidas de 32: cuatro pruebas que requieren el ID sintético de Analytics y la foto hero exclusiva de escritorio en mobile-chromium. |
| Lint / tipos | `npm run lint`; `npm run typecheck` | Ambos exit 0, sin warnings de ESLint ni errores TS. |
| Build | `npm run build` | Exit 0; Vite 6.4.5, 37 módulos. |
| Headers locales | `npm run test:vercel-headers` | Exit 0; 4 rutas legales, rewrite SPA conservado y Home sin regla noindex. No es comprobación HTTP en Vercel. |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos, 28 requisitos 001 y 14/8/9 requisitos 002/003/004 trazados. |
| Dependencias | `npm audit --audit-level=high` | Exit 0; cero vulnerabilidades. No se cambiaron paquetes ni lockfile. |
| Diff / secretos | `git diff --check`; búsqueda local de formatos comunes de secretos | Sin errores de whitespace ni coincidencias. Gitleaks no está instalado; esta búsqueda no sustituye ese escaneo. Git mostró solo advertencias LF/CRLF. |

No se ejecutaron `npm ci`, GitHub Actions, solicitudes HTTP de producción, push, PR, merge o deployment durante la línea base local. Revalidación Edge del 2026-11-19: equipo Hobby, sin tarjeta ni invoices, AI Gateway $0/Auto-reload Off; no hay proyectos Priority asociados; `Only build production` y rama `main` confirmados. El API de cargos del conector respondió 403, por lo que el ledger separado no se consultó. Vercel documenta que Hobby debe pasar a Pro para elevar un proyecto y que el precio aplica por proyecto; el control sin proyectos no presenta cargo actual. No se modificó configuración ni se consumieron créditos.

> **Conciliación de seguridad LANDING-017 (2026-11-19):** las corridas fechadas abajo que registraron 11 avisos High de `GHSA-fc5q-39xc-vjpf` son evidencia histórica del estado de la base de advisories en esas fechas. GitHub retiró el advisory el 2026-11-18; la auditoría local posterior (`npm audit --json`) terminó exit 0 con 0 vulnerabilidades. El paquete `picomatch` sigue transitivamente instalado, pero no se presenta aquel GHSA como hallazgo activo. Ejecutar y registrar de nuevo el audit de CI para este PR.

## LANDING-010 — revalidación antes de consolidación local — 2026-11-18

| Control | Comando | Resultado |
|---|---|---|
| Unitarias | `npm run test -- --reporter=dot` | Exit 0; 17/17 pasaron en 2 archivos. |
| E2E | `npm run test:e2e` | Exit 0; 23 pasaron, 3 omitidas intencionalmente en 26 casos: pruebas que requieren el ID sintético de Analytics (dos proyectos) y la comprobación desktop-only de la foto hero en móvil. No se configuró ID ni se envió telemetría. |
| Lint / tipos | `npm run lint`; `npm run typecheck` | Ambos exit 0; ESLint sin warnings y TypeScript sin errores. |
| Build | `npm run build` | Exit 0; `tsc -b`, Vite 6.4.5 y bundle completados. |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos, 21 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004 con trazabilidad. |
| Dependencias | `npm audit --audit-level=high` | **Exit 1; 11 hallazgos high** de GHSA-fc5q-39xc-vjpf (`picomatch`) en rutas de herramientas de desarrollo/build. `npm audit fix --force` propone downgrade breaking a Vitest 3.1.4; no se aplicó. Aceptación humana continúa pendiente. |
| Dependencias de producción | `npm audit --omit=dev --audit-level=high` | Exit 0; 0 vulnerabilidades. |
| Diff | `git diff --check` | Exit 0; Git emitió avisos de normalización LF/CRLF en Markdown. |
| Búsqueda local de secretos | Gitleaks | No ejecutado: binario ausente. Revisión por patrones de formatos de credenciales sobre 20 archivos modificados/sin seguimiento: cero coincidencias. No sustituye Gitleaks. |

No se ejecutó `npm ci` ni se instalaron paquetes. CI, push, PR, merge, Preview, despliegue, llamadas AI Gateway, créditos y consumo de servicios externos no se ejecutaron.

## Actualización coordinada del aviso — 2026-11-17

Ejecución local para los cambios de copy de `/privacidad`, `/eliminar-cuenta`, pruebas y trazabilidad. No se instalaron paquetes ni se ejecutaron llamadas externas, CI o despliegues.

| Control | Comando | Resultado |
|---|---|---|
| Unitarias | `npm run test -- --reporter=dot` | Exit 0; 17/17 pruebas en 2 archivos. UT-LP-003/004 verifican contacto, responsable operativo, proveedores/estado, retención prevista, costo autorizado y baja remota no operativa. |
| E2E Chromium desktop/móvil | `npm run test:e2e -- e2e/landing.spec.ts` | Exit 0; 19 pasaron, 1 omitida por ser la comprobación de foto hero exclusiva de escritorio en mobile-chromium. Incluye lectura responsive de `/privacidad`, navegación legal, recarga, FAQ, Analytics y fotografías en las rutas correspondientes. |
| Lint | `npm run lint` | Exit 0; ESLint sin warnings. |
| Tipos | `npm run typecheck` | Exit 0. |
| Build | `npm run build` | Exit 0; `tsc -b` y Vite 6.4.5 completaron. |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos, 20 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004 con trazabilidad. |
| Espacios en diff | `git diff --check` | Exit 0 tras retirar líneas en blanco finales en dos documentos editados. |
| Auditoría npm | No ejecutada en esta tarea | No se modificaron dependencias; el hallazgo LANDING-008 permanece sin alteración y su aceptación formal sigue pendiente antes de release. |

La primera reejecución unitaria después de añadir el contacto a `/eliminar-cuenta` detectó que el correo aparecía en dos enlaces accesibles (explicación y sección de contacto), por lo que `getByRole` era ambiguo. La aserción se ajustó para comprobar ambos enlaces `mailto:`; la ejecución final se reporta abajo.

CI, lectura de servidor real, activación de GA, publicación legal y eliminación remota no se probaron. El test E2E usa la configuración local de pruebas; no transmite datos a un proveedor.

Las secciones de corridas individuales LANDING-005/006 y la primera integración preservan resultados históricos de su ejecución. Para la rama integrada, la verificación más reciente LANDING-007 que aparece a continuación prevalece, especialmente para el resultado vigente de `npm audit`.

## LANDING-008 — revalidación para paquete local — 2026-11-17

Tras el punto de entrada aceptado `8544401a6ab4713aded5e3024ee9fcdc58793472`, se ejecutó nuevamente: lint exit 0; typecheck exit 0; Vitest 17/17; Playwright sin ID 23 pasaron/3 skip; Playwright con `G-SYNTHETIC123` 25 pasaron/1 skip; build exit 0 (Vite 6.4.5); SDD exit 0 (30 documentos; requisitos 18/14/8/9); `git diff --check` exit 0. Playwright regeneró las capturas desktop/móvil de Home, FAQ y privacidad. `npm audit --audit-level=high` **falló con exit 1 y 11 high**; se conserva deliberadamente el hallazgo documentado en `docs/REPORTE_SEGURIDAD_DEPENDENCIAS.md`. No hubo ejecución de GitHub Actions ni despliegue.

## Revisión de dependencias LANDING-008 — 2026-11-17

- `npm audit --json`: comando exit 1; 11 high, 0 critical/moderate/low. El único advisory raíz es GHSA-fc5q-39xc-vjpf sobre `picomatch@4.0.7`, propagado a los paquetes consumidores del toolchain dev/build.
- `npm audit --omit=dev --audit-level=high`: exit 0, 0 vulnerabilidades.
- `npm ls picomatch --all`: exit 0; rutas bajo Vite/Vitest. Árbol ampliado confirma ruta por `typescript-eslint`.
- `npm view picomatch version dist-tags --json`: `latest=4.0.7`. GHSA declara `<=4.0.7` afectado y ninguna versión patched; no existe fix compatible que aplicar.
- `npm run build`: exit 0. `rg -n -i "picomatch|fdir|tinyglobby" dist`: sin coincidencias. No se corrieron Vitest/E2E porque el árbol no cambió; la auditoría y build sí se ejecutaron.
- No se usó `npm audit fix --force`, no se cambió lockfile y no se añadieron excepciones de CI. Detalle de exposición, mitigación y decisión pendiente en `docs/REPORTE_SEGURIDAD_DEPENDENCIAS.md`.

## Verificación correctiva LANDING-007 — foto del hero y cotejo remoto — 2026-11-17

La captura previa de escritorio se hacía inmediatamente tras `page.goto('/')`, mientras el `<img>` del hero declara `decoding="async"`; no esperaba carga ni decodificación. Se añadió una regresión Playwright para abrir `/` directamente, exigir `complete`, `naturalWidth > 0`, `decode()` resuelto y caja visible, recargar y repetir las aserciones. Las capturas de Home ahora esperan ese estado.

El cotejo remoto actualizado de Android/Backend, incluidos estado y SHA de PR, CI publicado, uso de `DEMO_MODE=true`, pruebas con interceptores HTTP y falta de evidencia de servidor real, está en `docs/VALIDACIONES_PRIVACIDAD.md`. No se ejecutó ningún test contra servicio remoto.

Resultados de la revalidación después de LANDING-007: lint/typecheck/build y SDD exit 0; Vitest 17/17; Playwright sin ID: 23 pasaron y 3 omitidas (2 casos de Analytics sin ID, más el caso exclusivo de captura desktop omitido en mobile); Playwright con `G-SYNTHETIC123`: 25 pasaron y 1 omitida (solo el test desktop omitido en mobile). La prueba dirigida de carga/reload en Chromium desktop pasó 1/1 y produjo `landing-home-desktop-decoded.png`. `npm audit --audit-level=high` terminó exit 1: 11 hallazgos high agrupados por la transitiva `picomatch@4.0.7`; advisory sin versión corregida declarada. No se alteraron dependencias. `npm ci` no se repitió porque esta corrección no modifica manifiesto ni lockfile; la integración previa lo había completado con exit 0.

## Revalidación integrada LANDING-004/005/006 — 2026-11-17

En `feature/landing-integracion-final-local`, después de integrar los commits `6dcb89df1f4d8bb73818b6d678818956d785afc0` y `fc43246bb401a9991114376ca78665cc922a6ebb`: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run sdd:verify` y `npm audit --audit-level=high` terminaron con exit 0; Vitest 17/17. `npm run test:e2e` sin ID ejecutó 24 casos (22 pasaron y 2 se omitieron intencionalmente por faltar un ID); con `VITE_GA_MEASUREMENT_ID=G-SYNTHETIC123`, 24/24 pasaron. El test dedicado intercepta Google Tag Manager; no se utilizó ID ni propiedad reales. Build Vite 6.4.5: JS 255.68 kB (79.25 kB gzip), CSS 20.88 kB (5.35 kB gzip). `npm audit` informó 0 vulnerabilidades. SDD: 30 documentos y trazabilidad de 17/14/8/9 requisitos. No hubo CI remoto, Preview, push ni despliegue. Ver `docs/REPORTE_INTEGRACION_FINAL.md` y `docs/REPORTE_ACCESIBILIDAD_INTEGRACION.md`.

## LANDING-005 — presentación y preguntas frecuentes — 2026-11-17

Ejecución independiente en `feature/landing-005-presentacion`, basada en LANDING-004. `npm ci` instaló el lockfile sin cambios (243 paquetes auditados, cero vulnerabilidades reportadas). `npm run lint`, `npm run typecheck`, `npm run build`, `npm run sdd:verify`, `npm audit --audit-level=high` y `git diff --check` terminaron con exit 0. Build Vite 6.4.5: JS 245.76 kB (76.41 kB gzip), CSS 15.28 kB (4.02 kB gzip).

- Vitest: 17/17 pruebas pasadas.
- Playwright sin ID de Analytics: 16 pasadas y 2 omitidas intencionalmente (un caso dedicado por proyecto porque no había Measurement ID sintético configurado).
- Playwright cubre siete resoluciones, CTA/modales, menú móvil, privacidad/eliminación y recarga. FAQ: diez preguntas, `summary` alcanzable con Tab, apertura con Enter, Tab/Shift+Tab cíclico del diálogo, Escape y foco restaurado.
- `720×450` representa aproximadamente 200% de zoom CSS en una ventana 1440×900; no se modificó el zoom nativo ni se probaron dispositivos físicos.
- Revisión de contenido: Backend `main` SHA `a95e62e2f0f9fbde46af0144c9fb89c858670c94`, Android `feature/integracion-android-ci-cd` SHA `4b2ea8d10f4dbc94830db515a65dd3d00c6a66ad`. El código revisado no acredita operación para usuarios reales ni integración Android–Backend.
- Esta corrida no valida Google Play real, Analytics real, CI remoto, Vercel Preview, publicación ni aprobación legal.

## LANDING-006 — contraste técnico, privacidad y Analytics — 2026-11-17

En `feature/landing-006-aviso-privacidad`, después del ajuste de preferencia Analytics al footer: `npm ci` exit 0 (243 paquetes, 0 vulnerabilidades); lint/typecheck exit 0; Vitest 16/16; Playwright sin ID 16 pass/2 skip; Playwright con `VITE_GA_MEASUREMENT_ID=G-SYNTHETIC123` 18/18 pass; build exit 0; SDD exit 0 (30 documentos, requisitos 14/14/8/9); `npm audit --audit-level=high` exit 0 con 0 vulnerabilidades; `git diff --check` exit 0.

El test sintético tuvo un fallo reproducible antes de corregir el control flotante: tras consentir/rechazar, la preferencia fija se superponía al enlace legal en 320×568 y agotaba el click. El control ahora vive dentro del footer; el texto ampliado y los enlaces continúan alcanzables sin overflow. La suite sintética completa pasa y el test dedicado intercepta solicitudes de `googletagmanager.com`; no hubo envío externo de Analytics. No se configuró ID real.

La revisión solo lectura cotejó Android feature `4b2ea8d10f4dbc94830db515a65dd3d00c6a66ad` y Backend main `a95e62e2f0f9fbde46af0144c9fb89c858670c94`. No se ejecutaron builds de Android/Backend, pruebas contra base de datos ni llamadas a servicios remotos. La ficha Play, zoom nativo, dispositivo físico, CI, Preview y aprobación legal no fueron verificados.

## Unitarias

- UT-LP-001: render de la portada.
- UT-LP-002: footer contiene enlaces legales.
- UT-LP-003: aviso de privacidad incluye secciones y marcas pendientes.
- UT-LP-004: eliminación explica proceso pendiente y no muestra formulario.
- UT-LP-005: Google Play no ofrece enlace/QR con URL ausente o inválida.
- UT-LP-006: Analytics no carga sin Measurement ID válido y consentimiento; la ruta enviada no contiene datos personales.

## Integración

- IT-LP-001: desde Inicio se navega a Privacidad.
- IT-LP-002: desde Inicio se navega a Eliminación de cuenta.
- IT-LP-003: recarga directa de ambas rutas mediante servidor de SPA.
- IT-LP-004: app renderiza con y sin variables opcionales.
- IT-LP-005: solo URL válida configurada alimenta el link de Play/QR.

## Seguridad

- SEC-LP-001: escaneo de secretos Gitleaks en CI.
- SEC-LP-002: no enviar nombre, email, tokens, query privada ni identificador personal a Analytics.
- SEC-LP-003: enlaces externos HTTPS y sin target inseguro.
- SEC-LP-004: `npm audit --audit-level=high` en lockfile.
- SEC-LP-005: no se ofrece borrado sin autenticación/proceso.
- SEC-LP-006: no se recaban datos mediante formularios sin proceso autorizado.

## Visual/accesibilidad

- UI-LP-001: viewport móvil y navegación de rutas.
- UI-LP-002: escritorio conserva la portada.
- UI-LP-003: foco, Escape y recorrido por teclado.
- UI-LP-004: portada y todos sus modales permanecen.

## Ejecución local — 2026-11-05

Entorno: Windows, Node.js 24.20.0, npm, Chromium de Playwright; Vite 6.4.5 desde el lockfile.

| Control | Comando | Resultado |
|---|---|---|
| Instalación reproducible | `npm ci` | Aprobado. |
| Lint | `npm run lint` | Aprobado, cero warnings. |
| Tipos | `npm run typecheck` | Aprobado. |
| Unitarias/integración React | `npm run test` | 11/11 aprobadas. |
| Navegador, desktop y Pixel 7 | `npm run test:e2e` | 9 aprobadas; 1 omitida porque el ancho responsive se corre solo en móvil. |
| Build | `npm run build` | Aprobado; Vite 6.4.5. |
| SDD/trazabilidad | `npm run sdd:verify` | Aprobado: 12 documentos requeridos, 10 requisitos trazados. |
| JSON/YAML | Node JSON.parse; paquete YAML temporal para análisis sintáctico | `package.json`, `vercel.json` y los dos archivos YAML válidos. |
| Diff whitespace | `git diff --check` | Aprobado; solo avisos de normalización CRLF de Git. |
| Dependencias | `npm audit --audit-level=high` | Exit 0 para umbral alto; npm reporta 10 alertas moderadas vinculadas a `minimatch` (GHSA-g3hv-75wg-m249). `--force` propone cambio mayor de ESLint; no aplicado. |

## No ejecutado / pendiente

- Gitleaks local: no se ejecutó; Docker no está instalado y la ejecución local del binario no quedó disponible. El workflow de CI sí contiene el escaneo con imagen/versionado digest fijado, pendiente de una corrida remota.
- No se ejecutó el workflow en GitHub, ni se activó protección de rama.
- No se creó Preview ni se probó una URL desplegada. `vercel.json` contiene el fallback SPA; la confirmación del host requiere Preview.
- No se verificaron eventos en Tag Assistant/GA4 Realtime porque no hay Measurement ID ni propiedad confirmados.
- No se probó una ficha de Google Play porque el equipo no proporcionó URL pública.
- No es posible validar visualmente tablets físicas; se capturaron y revisaron screenshots Playwright en escritorio y Pixel 7 emulados, además del test legal a 320 px.

Una comprobación local no acredita eventos reales de GA4 ni la ficha Play, aprobación legal, controles remotos de GitHub o una publicación de Vercel.

## LANDING-006 — vista y borrador de privacidad — 2026-11-16

Entorno: Windows, Node.js v24.20.0, npm 11.19.0, Vite 6.4.5, Playwright Chromium y mobile-Chromium. Sin credenciales ni conexión a Backend/Android.

| Control | Comando | Resultado |
|---|---|---|
| Instalación reproducible | `npm ci` | Exit 0; 242 paquetes añadidos, 243 auditados, 0 vulnerabilidades. npm mostró aviso informativo de `esbuild@0.25.12` con postinstall aún no aprobado; no se aprobó ni se modificó el lockfile. |
| Lint | `npm run lint` | Exit 0, sin warnings. |
| Tipos | `npm run typecheck` | Exit 0 en ejecución final. La primera ejecución final detectó una opción `exact` no soportada por los tipos locales de Testing Library; se reemplazó por una aserción DOM y luego tipos/build pasaron. |
| Unitarias e integración React | `npm run test` | 16/16 en 2 archivos en la última ejecución. |
| Navegador | `npm run test:e2e` | 14 pasaron, 2 omitidas intencionalmente por falta de `VITE_GA_MEASUREMENT_ID` (prueba de Analytics activo se ejecutó por separado). Dos proyectos: Chromium y mobile-Chromium. |
| Analytics activo con ID sintético | `$env:VITE_GA_MEASUREMENT_ID='G-ABC1234567'; npx playwright test e2e/modal-analytics-isolation.spec.ts --project=chromium --project=mobile-chromium` | 6/6 pasaron; no se envían eventos ni solicitudes a Google Tag Manager. |
| Build | `npm run build` | Exit 0; TypeScript y Vite 6.4.5 generaron `dist/`. |
| Especificación y trazabilidad | `npm run sdd:verify` | Exit 0; 30 documentos, 11 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004 con trazabilidad. |
| Dependencias | `npm audit --audit-level=high` | Exit 0; 0 vulnerabilidades. |
| Responsive del aviso | E2E `privacy page remains readable across the accepted viewport sizes` | Siete tamaños: 1440×900, 1366×768, 768×1024, 390×844, 375×667, 320×568 y 844×390; anclas y targets válidos, sin overflow horizontal, en Chromium y mobile-Chromium. |
| Teclado y foco | E2E `legal links navigate...` | Skip-link alcanzable con Tab y lleva foco al `main`; indicador visible con contorno navy y halo amarillo; enlaces del índice, Inicio y eliminación funcionan. |
| Rutas | E2E `legal links navigate...` | `/privacidad` desde footer, acceso directo/recarga y `/eliminar-cuenta` con recarga; no se agregó formulario. |
| Evidencia visual | Capturas Playwright locales | `test-results/landing006_privacidad_escritorio.png` y `test-results/landing006_privacidad_movil.png`, full page, carpetas ignoradas por Git. |

En una ejecución exploratoria de la suite E2E completa con el ID sintético, la barra de consentimiento bloqueó clics de casos que no la descartan y dos casos expiraron. No se considera esa ejecución evidencia aprobada; la suite obligatoria sin ID pasó y los casos específicos de Analytics activo pasaron con el ID sintético. No se activó GA real.

## No ejecutado / pendiente en LANDING-006

- Zoom nativo real del navegador, dispositivos físicos, Preview Vercel y CI remoto.
- Verificación independiente de los repositorios Android y Backend, sus SHA actuales y tratamientos reales. Los detalles funcionales incluidos provienen del paquete suministrado y permanecen pendientes de cotejo.
- Consentimiento/eventos de una propiedad GA4 real, contratación o transmisiones de proveedores, despliegue de Backend/Android, eliminación de cuenta remota y revisión/aprobación legal.
- No se modificaron dependencias, `vercel.json`, configuración remota ni producción. No se hizo push ni PR.

## LANDING-004 — línea base y primera revalidación (histórica) — 2026-11-16

**Base limpia:** `main` y `origin/main` en `0481387180eab973b7c0416b073099638a3f7328`; working tree limpio antes de editar. Node `v24.20.0`, npm `11.19.0`. La rama de corrección se creó desde esa base.

| Fase | Comando | Resultado |
|---|---|---|
| Línea base | `npm ci` | Exit 0, 243 paquetes auditados, 0 vulnerabilidades. npm avisó que `esbuild` tiene un install script no aprobado; la instalación, tests y build completaron sin aprobarlo manualmente. |
| Línea base | `npm run lint`; `npm run typecheck`; `npm run build`; `npm run sdd:verify`; `npm audit --audit-level=high` | Todos exit 0. |
| Línea base | `npm run test` | 14/14 pasadas. |
| Línea base | `npm run test:e2e` | 8/8 pasadas: 4 pruebas por proyecto Chromium y mobile-chromium. |
| Revalidación tras cambios | `npm ci` | Exit 0; mismo lockfile; 0 vulnerabilidades; mismo aviso informativo de install script de esbuild. |
| Revalidación tras cambios | `npm run lint`; `npm run typecheck`; `npm run build`; `npm run sdd:verify`; `npm audit --audit-level=high` | Todos exit 0; build Vite 6.4.5; SDD 27 documentos, 10/14/8/6 requisitos 001–004; audit 0 vulnerabilidades. |
| Revalidación tras cambios | `npm run test` | 16/16 pasadas en 2 archivos. Incluye consentimiento UI de Analytics: inicialmente no inserta script, rechazar se conserva y no carga GA, permite abrir preferencias y aceptar. La prueba usa un ID sintético en entorno de test y no transmite eventos. |
| Revalidación tras cambios | `npm run test:e2e` | 8/8 pasadas (4 por Chromium y mobile-chromium). Home comprobada en 7 viewports de aceptación más 720×450 (equivalencia CSS aproximada de zoom 200% en 1440×900). Sin scroll/recorte horizontal, texto inspeccionado >=12 CSS px, teclado/menú/modal, rutas legales y recarga verificados. |

Capturas E2E desktop 1440×900 y móvil 390×844 se generan en `test-results/` (ignoradas por Git). 320×568 conserva una sola pantalla después de permitir wrap en el tagline. El zoom se representó ajustando el viewport CSS; no se controló el zoom global del navegador. No se corrieron pruebas en dispositivo físico, Preview Vercel, Play real ni eventos GA4 reales.

## LANDING-004 — corrección final de aislamiento y accesibilidad — 2026-11-16

La revisión final detectó que `AnalyticsConsent` era hermano de `.site-shell` y, por tanto, seguía fuera de `inert`; además, su z-index superaba el backdrop. Se colocó Analytics dentro del shell, se elevó el backdrop y se reforzó la restitución de foco. El shell ahora usa alto mínimo y puede desplazarse cuando el texto ampliado excede el viewport.

| Control | Ejecución | Resultado |
|---|---|---|
| Analytics con entorno sintético | `$env:VITE_GA_MEASUREMENT_ID='G-ABC1234567'; npx playwright test e2e/modal-analytics-isolation.spec.ts --project=chromium --project=mobile-chromium` | 6/6 E2E pasadas: aislamiento, foco, restauración, contraste y texto ampliado en Chromium y mobile-chromium. La prueba bloquea toda solicitud a Google Tag Manager; no envía eventos. |
| CI local sin ID GA | `npm run test:e2e` | Exit 0: 12/12 pasaron, 2 omitidas intencionalmente (una por proyecto) porque no hay `VITE_GA_MEASUREMENT_ID`; la integración se ejecuta aparte con un ID sintético. |
| Zoom / texto ampliado | E2E `home content remains reachable when text is enlarged` | Estilo de prueba duplica el tamaño computado de los textos a 320×568; permite scroll vertical y verifica CTA/modal/enlace legal alcanzables y sin overflow horizontal. Zoom real del navegador no se ejecutó. |
| Contraste foco | E2E `visible focus ring contrasts with light and dark surfaces` | `:focus-visible` se activa mediante Tab; comprueba navy de contorno, halo amarillo y razón de contraste calculada >=3:1 sobre fondo claro/oscuro. |

| Lint | `npm run lint` | Exit 0, ESLint sin warnings. |
| Tipos | `npm run typecheck` | Exit 0. |
| Unitarias | `npm run test` | Exit 0, 16/16 en 2 archivos. |
| Build | `npm run build` | Exit 0, Vite 6.4.5; TypeScript y bundle completados. |
| SDD | `npm run sdd:verify` | Exit 0; 27 documentos, 10/14/8/9 requisitos 001–004 trazados. |
| Dependencias | `npm audit --audit-level=high` | Exit 0; 0 vulnerabilidades reportadas. |

Dos ejecuciones iniciales de E2E fallaron por detalles del test de indicador de foco: foco programático en vez de modalidad teclado y transición CSS aún activa. Se cambió la prueba a Tab/Shift+Tab y se desactivó la transición solo en ese test. En la prueba de aislamiento, la expectativa de retorno se ajustó al botón del menú (el disparador de navegación desaparece al cerrar el menú móvil); la ampliación de texto activa el CTA por Enter para no depender de un click bajo el banner de consentimiento. Tras esos ajustes, la prueba dirigida y la suite normal pasan con los recuentos arriba. Estos fallos fueron de aserciones/automatización; no se detectó una regresión funcional adicional.

El zoom nativo del navegador no se ejecutó; el entorno de Playwright headless no expuso un control fiable de esa preferencia. Se verificaron viewports CSS reducidos y una prueba de estrés con el tamaño calculado de texto duplicado. No se ejecutaron CI remoto, Preview, dispositivo físico, Play real ni eventos GA4 reales.

## Revalidación de liberación — LANDING-002 — 2026-11-05

| Control | Resultado real | Nota |
|---|---|---|
| Instalación | `npm ci` aprobado al inicio (antes del override); después el `npm ci` directo en OneDrive falló dos veces con `EBUSY` al eliminar archivos bloqueados de `node_modules`. `npm install` reparó el árbol y una copia temporal limpia de `package.json` + `package-lock.json` ejecutó `npm ci` con exit 0. | La limitación es de bloqueo de archivos en Windows/OneDrive; el lock actual se instaló reproduciblemente fuera de esa carpeta. |
| Dependencias | `npm ls minimatch --all` muestra `minimatch@11.0.4` compartido por ESLint 10 y typescript-eslint; `npm ls minimatch --omit=dev` no encuentra dependencia de producción. | La rama afectada anterior era `10.2.6`, solo de desarrollo. |
| Auditoría | `npm audit` | Exit 0, 0 vulnerabilidades tras override. |
| Lint / tipos / unitarias | `npm run lint`, `npm run typecheck`, `npm run test` | Aprobados; Vitest 11/11. |
| E2E / build / SDD | `npm run test:e2e`, `npm run build`, `npm run sdd:verify` | E2E 9 aprobadas y 1 omitida por variante desktop-only; build aprobado; verificador ahora incluye specs 001/002. |
| Git diff | `git diff --check` | Exit 0. |

Gitleaks no se ejecutó localmente porque Docker no está instalado; no hay workflow LANDING-001 en la rama remota, por tanto el control no se pudo lanzar en Actions sin publicar la rama. El workflow local de LANDING-002 quedó configurado para escanear el historial completo con `--redact`, antes de instalar dependencias.

## LANDING-011 — seguridad y control de publicación — 2026-11-18

No se cambió código de producto ni dependencias. No se ejecutó instalación, no se consumieron créditos y no se hicieron solicitudes a AI Gateway. La lectura de Vercel fue desde Edge en modo de solo lectura.

| Control | Comando/medio | Resultado real |
|---|---|---|
| Auditoría completa | `npm audit --json` | Exit 1; 11 High, 0 Critical/Moderate/Low; el mismo advisory aparece por distintas rutas del árbol. |
| Árbol de producción | `npm audit --omit=dev --audit-level=high --json` | Exit 0; 0 vulnerabilidades. |
| Árbol de `picomatch` | `npm ls picomatch --all` | Exit 0; `picomatch@4.0.7` transitivo bajo Vite/fdir/tinyglobby y Vitest. |
| Build/bundle | `npm run build`; `rg -n -i "picomatch|fdir|tinyglobby" dist` | Build exit 0 (Vite 6.4.5, 36 módulos; JS 257.49 kB; CSS 20.88 kB). Sin coincidencias textuales en dist recién generado. |
| Fuente y configs | `rg` en `src`, `scripts`, `vite.config.ts`, `vitest.config.ts` | Sin usos explícitos de globs de visitante; no prueba todos los caminos internos del toolchain. |
| Dashboard | Edge: Git, Production/Preview environments, Build and Deployment, Deployment Protection | Repo Git esperado, producción `main`, Ignored Build Step `Automatic`, PR-only disponible/no elegido, Require Log In activo/Standard Protection, excepciones sin dominios listados. `All unassigned branches` visible; estado del checkbox Branch Tracking Preview no concluyente. Sin cambios. |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos, 22 requisitos 001 y trazabilidad para 14/8/9 requisitos 002/003/004. |
| Formato de diff | `git diff --check` | Exit 0. Git mostró avisos CRLF próximos en dos archivos; sin errores de whitespace. |

El advisory GitHub sigue indicando versiones corregidas `None` al 2026-11-18. No se aplicó downgrade, override ni supresión. Se recomienda mantener bloqueado el release hasta corregir o aceptar formalmente el riesgo High. Con `Automatic`, el primer push puede iniciar Preview; la protección de acceso no evita creación/uso de recursos. No hay push, PR, merge, Preview, despliegue o CI remoto para esta entrega. Ver `LANDING_011_SEGURIDAD_Y_RELEASE.md`.

## LANDING-012 — configuración controlada de Vercel — 2026-11-18

| Control | Medio/comando | Resultado real |
|---|---|---|
| Vercel proyecto/equipo | Edge, modo de lectura salvo el único ajuste autorizado | Proyecto `landing-page-rutitas`, equipo `rutitasrutitas-8977`; plan Hobby visible. |
| Ignored Build Step | Settings → Build and Deployment | `Automatic` cambió a `Only build production`; confirmación de actualización y valor persistido tras recarga. No se inició deployment. |
| Git / producción | Settings → Git y Environment → Production | Repo `rutitasrutitas-eng/LandingPage_Rutitas`; rama de producción `main`. |
| Protección | Settings → Deployment Protection | `Require Log In` activo; `Standard Protection` seleccionado. |
| Workflow | Lectura local de `.github/workflows/quality.yml` | PR hacia `main`/`feature/landing-001-compliance` y `workflow_dispatch`; sin evento `push`; `npm audit` presente. Ninguna ejecución CI nueva. |
| Pruebas de producto | No repetidas | No hubo cambios de código; no son necesarias para el único cambio remoto de configuración. No se probó con push/PR/deployment por restricción. |
| SDD / diff | `npm run sdd:verify`; `git diff --check` | SDD exit 0: 30 documentos, 23 requisitos 001 y trazabilidad 14/8/9 para 002/003/004. Diff-check exit 0; solo avisos Git de conversión LF/CRLF. |

Vercel documenta que builds omitidos por Ignored Build Step quedan cancelados y que tales deployments cuentan para cuotas. No se midió consumo. La configuración no garantiza costo cero ni prueba el efecto real de un push. Persisten el riesgo High `picomatch`, la ratificación pendiente de la Constitución SDD y pendientes de revisión legal. Detalle: `LANDING_012_CONTROL_PUBLICACION.md`.

## LANDING-013 — eliminación programada de cuentas — 2026-11-18

| Control | Resultado real |
|---|---|
| Vitest (`npm run test -- --reporter=dot`) | Exit 0; 2 archivos de prueba, 17/17 tests. Incluye texto de privacidad y eliminación, 7 días, Backend confirma, excepciones, email no operativo y ausencia de formulario. |
| Playwright (`npm run test:e2e -- e2e/landing.spec.ts`) | Exit 0; 19 passed, 1 skipped intencionalmente en mobile-chromium para el caso desktop-only de fotografía. Las rutas legales se probaron en chromium y mobile-chromium; lectura de privacidad conserva siete viewports. |
| Lint (`npm run lint`) | Exit 0; sin warnings de ESLint. |
| Typecheck (`npm run typecheck`) | Exit 0. |
| Build (`npm run build`) | Exit 0; Vite 6.4.5, 36 módulos. JS 260.75 kB, CSS 20.88 kB. |
| SDD (`npm run sdd:verify`) | Exit 0; 30 documentos, 24 requisitos 001 y trazabilidad para 14/8/9 requisitos 002/003/004. |
| Diff (`git diff --check`) | Exit 0; Git informó avisos de conversión LF/CRLF en archivos documentales preexistentes; sin errores de whitespace. |
| Seguridad / red | No se instalaron/actualizaron dependencias, no se ejecutó AI Gateway ni se consumieron créditos; no se hizo auditoría npm nueva. El riesgo High de `picomatch` permanece abierto conforme al reporte previo. |

Sin CI remoto, push, PR, merge, commit, Preview, despliegue, cambio Vercel, backend/app ni solicitudes reales. Los tests prueban copy/rutas locales, no la implementación del Backend ni la política de Google Play en una publicación.

### LANDING-013 — addendum de responsabilidad y privacidad pública

Las pruebas unitarias UT-LP-003/004 comprueban que las páginas públicas usan solo «Equipo de Rutitas» y el correo oficial, sin nombres individuales. Coordinación confirmó la atención compartida internamente; sigue no habilitado el canal para eliminación hasta aprobar verificación y seguimiento. No se hizo prueba de correo real.

## LANDING-014 — Analytics, redes, SEO y Search Console — 2026-11-19

Entorno local Windows, Node/npm ya instalados, Vite 6.4.5, Chromium y mobile-Chromium de Playwright. No se instalaron ni actualizaron paquetes.

| Control | Comando/medio | Resultado real |
|---|---|---|
| Lint | `npm run lint` | Exit 0, sin warnings. |
| Tipos | `npm run typecheck` | Exit 0. Una primera corrida detectó una llamada incorrecta a `querySelectorAll` en la aserción de pruebas; se corrigió y typecheck pasó. |
| Unitarias | `npm run test -- --reporter=dot` | 19/19 en 2 archivos. Una primera corrida encontró la misma aserción mal usada (`within(...).querySelectorAll`); se cambió a consultar el elemento DOM y pasó. |
| Playwright | `npm run test:e2e` | 27 passed, 5 skipped intencionales, 0 failed; 32 tests en Chromium y mobile-Chromium. Omisiones: prueba sintética GA separada (2 proyectos), aislamiento de Analytics sin variable (2 proyectos) y fotografía desktop-only en mobile-Chromium. |
| GA4 sintético | `$env:LANDING_E2E_GA_SYNTHETIC='1'; npx playwright test e2e/analytics-synthetic.spec.ts --project=chromium` | 1/1 passed con `G-SYNTHETIC123`; petición a gtag interceptada y atendida localmente con respuesta mock, consentimiento otorgado/revocado, un `page_view`, señales de publicidad deshabilitadas y sin GTM. No llegó solicitud a Google. |
| Diseño responsive/fotografía | E2E `home keeps approved content...`; captura de landing | Viewports de aceptación existentes: 7 resoluciones y viewport adicional de zoom CSS. Home mantiene su criterio de una pantalla. Hero decodificado y capturas `evidence/landing-014/landing-home-{desktop,mobile}.png`; revisión visual manual detectó y corrigió SVG negros en footer por SVG blancos, verificación repetida por test y captura. |
| Rutas, sociales y SEO | E2E LANDING-014 y ajuste de canal | Cinco enlaces HTTPS exactos (Facebook, Instagram, YouTube, X, TikTok), navegables por teclado; cinco SVG locales. Página del canal YouTube respondió HTTP 200, título público «Rutitas UTTT», mismo ID que la URL; avatar no verificado visualmente. Privacidad/eliminación noindex en metadata SPA y canónicos propios. Robots/sitemap revisados; sitemap solo incluye portada. |
| Search Console local | Build y preview local | El archivo de `public/` se copió a `dist/` con SHA-256 idéntico al origen (`E2A8335CC2E0C53494BA450C479DE8176EEED44F20016A855758BFE7EEB10057`); `http://127.0.0.1:4174/googlee72a4fcd7bd338a1.html` respondió HTTP 200 con cuerpo exacto. No se consultó/verificó propiedad remota. |
| Build | `npm run build` | Exit 0; Vite 6.4.5, 37 módulos, JS 263.67 kB y CSS 21.48 kB tras habilitar YouTube. |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos, 25 requisitos 001 y trazabilidad 14/8/9 para 002/003/004. |
| Dependencias | `npm audit --audit-level=high` | Exit 0, 0 vulnerabilidades según el audit local ejecutado el 2026-11-19. No se cambiaron dependencias. LANDING-017 confirmó que `GHSA-fc5q-39xc-vjpf` fue retirado por GitHub Advisory Database como no problema de seguridad; las 11 alertas High previas se conservan como evidencia histórica, no como riesgo activo. |
| Formato | `git diff --check` | Exit 0; sin errores. |

Las páginas `/privacidad` y `/eliminar-cuenta` actualizan `noindex,follow` mediante JavaScript. El HTML SPA inicial contiene los metadatos estáticos de la portada; no se garantiza que crawlers sin JavaScript interpreten el `noindex` dinámico. Google no ha verificado el archivo y el sitemap no se ha publicado. No se configuró el ID real `G-MKN6YXXZ8Y`, no se activó GTM ni se cambió Vercel. No hubo CI remoto, push, PR, merge, commit o despliegue.

### Addendum de YouTube — 2026-11-19

La URL suministrada por coordinación (https://www.youtube.com/channel/UCNam3EUfsyTzmWEb5AViW2A) se consultó en modo público: HTTP 200 y metadatos de canal `Rutitas UTTT`, con el ID indicado en la ruta. Se activó como el quinto enlace HTTPS. No se hizo verificación visual independiente del avatar. Después del cambio se repitieron las validaciones: Vitest 19/19; Playwright 27 passed/5 skipped intencionales; prueba GA sintética 1/1; lint, typecheck, build, SDD y diff-check exit 0. Build: Vite 6.4.5, 37 módulos, JS 263.67 kB, CSS 21.48 kB. `npm audit` no se repitió porque no cambiaron dependencias; su último resultado de LANDING-014 base fue exit 0/0 vulnerabilidades. Sin operaciones de publicación.

## LANDING-015 — consolidación local y headers de indexación — 2026-11-19

| Control | Ejecución | Resultado real |
|---|---|---|
| Unitarias | `npm run test -- --reporter=dot` | Exit 0; 2 archivos, 19/19 pruebas aprobadas. |
| E2E | `npm run test:e2e` | Exit 0; 27 aprobadas, 5 omitidas intencionalmente, 0 fallidas (32 en Chromium y mobile-Chromium). Las omisiones corresponden a IDs GA sintéticos/aislamiento que se ejecuta en prueba separada y a la regresión de fotografía solo escritorio. |
| Prueba GA sintética dirigida | `$env:LANDING_E2E_GA_SYNTHETIC='1'; npx playwright test e2e/analytics-synthetic.spec.ts --project=chromium` | 1/1 aprobada en la validación de LANDING-014; no se envió solicitud a Google. |
| Configuración Vercel declarativa | `npm run test:vercel-headers` | Exit 0; cuatro patrones legales, valor `noindex, follow`, Home sin regla y rewrite intacto. No prueba respuesta HTTP del host. |
| Lint / Typecheck | `npm run lint`; `npm run typecheck` | Ambos exit 0. |
| Build | `npm run build` | Exit 0; Vite 6.4.5, 37 módulos; JS 263.67 kB, CSS 21.48 kB. |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos, 26 requisitos 001 y trazabilidad de 14/8/9 requisitos 002/003/004. |
| Dependencias | `npm audit --audit-level=high` | Exit 0; el audit reportó 0 vulnerabilidades el 2026-11-19. Las 11 entradas High anteriores se explican por la retirada oficial del advisory el 2026-11-18; sin cambios a dependencias. |
| Formato | `git diff --check` | Exit 0, sin errores; Git mostró avisos de normalización LF/CRLF en dos documentos preexistentes. |

No hubo CI remoto ni respuesta HTTP de Vercel. Los headers están declarados en el repositorio y la prueba solo inspecciona configuración local; comportamiento tras rewrite, respuesta desplegada y resultado en crawlers quedan sin verificar. Cinco commits locales trazables; no se hizo push, PR, merge, Preview o despliegue.

## LANDING-017 — preflight de publicación — 2026-11-19 (resultado histórico)

| Control | Comando/medio | Resultado real |
|---|---|---|
| Git y `main` | `git status`, `git rev-parse`, `git fetch origin main` | Rama `feature/landing-integracion-final-local`; HEAD `f1cefb4a28e3a700e234720c799949ce0615d8a3`; `origin/main` sigue `80ef7b1388aa709dbef692154c66b0c5a9966715`. Sin cambios tracked; se conservaron sin seguimiento `evidence/` y `LANDING_013.diff`. |
| Advisory | Página oficial GitHub Advisory Database | `GHSA-fc5q-39xc-vjpf` aparece **Withdrawn**, retirado el 2026-11-18 porque no es un problema de seguridad. Se conservan los registros anteriores como históricos, no como hallazgo activo. |
| Auditoría actual | `npm audit --json` | Exit 0; 0 info/low/moderate/high/critical, 283 dependencias contabilizadas. |
| Árbol de paquete | `npm ls picomatch --all` | Exit 0; `picomatch@4.0.7` sigue como dependencia transitiva de Vite/fdir/tinyglobby/Vitest. Sin cambios al manifiesto o lockfile. |
| Vercel | Conector oficial + Microsoft Edge, solo lectura | El conector devolvió HTTP 403 por falta de autorización al scope del equipo. Computer Use se detuvo porque no pudo determinar con confianza la URL activa de Edge. No se evadió el bloqueo; plan, cargos/uso/cuotas/créditos, conexión Git, rama productiva, `Only build production`, protección y previews actuales **NO VERIFICADOS**. |
| Publicación | GitHub/Vercel | No hubo push, PR, CI, Preview, merge, deployment ni cargos conocidos. El gate económico impidió la publicación. |

En la fecha de esa inspección, la publicación quedó **BLOQUEADA por falta de verificación actual de Vercel/costo cero**. Esa conclusión fue supersedida por la revalidación de Edge de LANDING-018 que se documenta en `LANDING_018_LANZAMIENTO.md`: panel Priority sin proyectos asignados y gate económico satisfecho solo para push controlado y PR Draft. Aviso legal, eliminación de cuenta, ratificación SDD, Analytics/Search Console y headers HTTP conservan sus gates separados.

## LANDING-020 — GA4, interacciones y SEO (2026-11-25)

| Control | Ejecución | Resultado real |
|---|---|---|
| Titularidad GA4 | Consola web bajo la cuenta oficial | Cuenta «Rutitas Universitarias», propiedad `565238699`, Measurement ID `G-MKN6YXXZ8Y`, flujo y URL esperados. La cuenta oficial aparece como Administradora efectiva. No hay datos recibidos. |
| GTM | Consola web, lectura | `GTM-NFJDHQXM`; la cuenta oficial ya tenía acceso de Administradora. Sin etiqueta instalada/cambios pendientes en la vista consultada. No se publicó. |
| Search Console | Consola web bajo la cuenta oficial; propiedad autorizada; Vite Preview local | No había propiedad al inicio. Se creó el prefijo `https://landing-page-rutitas.vercel.app/`; Google ofreció un archivo HTML nuevo, copiado a `public/` sin borrar el archivo previo. El build incorpora ambos sin alteración. Tras la corrección, Vite Preview local respondió a la ruta nueva con HTTP 200, `text/html`, 53 bytes y el token exacto (SHA-256 `6B59D173822D769D76AE611CE4BB080778288DFD7D1004D5CB14EB88F88965CA`). La propiedad sigue sin verificar remotamente; sitemap e indexación no ejecutados. La última observación de Production antes de esta rama era SPA, token incorrecto. Google indica que la colección puede comenzar desde crear propiedad, antes de verificarla; no comprobamos informes/datos concretos de Rutitas. |
| Interacciones consentidas | Vitest con ID sintético | Eventos `primary_cta_click`, `faq_open` y `social_click` solo después de consentimiento; parámetros enumerados y estáticos. No se usan identificadores personales, texto introducido por visitantes ni parámetros de URL. |
| GA4 sintético E2E | `$env:LANDING_E2E_GA_SYNTHETIC='1'; npm run test:e2e -- e2e/analytics-synthetic.spec.ts` | 2/2 aprobadas en Chromium y mobile-Chromium; ID `G-SYNTHETIC123`, solicitud gtag interceptada localmente, `page_view` único, Consent Mode y señales publicitarias desactivadas, sin GTM y sin solicitud a Google. |
| SEO estructurado | Playwright sintético | JSON-LD de tipo `WebSite` parseable, con nombre, URL, idioma y descripción de proyecto factual. Se conservan canonical/description/Open Graph/Twitter estáticos, sitemap solo Home, robots y archivo GSC existente. Páginas legales continúan `noindex,follow` por metadatos SPA y headers declarados localmente. |
| Ajustes de recogida GA4 | Consola web, cambios autorizados | Medición mejorada desactivada; ocultación de correo y 17 claves de query guardada. No se habilitaron funciones publicitarias en esta tarea; revisión exhaustiva de Ads/Google signals queda no verificada. |
| HTTP real | `Invoke-WebRequest` a producción | Home 200/canonical esperado/sin Measurement ID; legales 200 + `X-Robots-Tag: noindex, follow`; sitemap/robots 200; archivo GSC viejo 200. Nueva URL GSC 200 pero el cuerpo es la SPA, no el token descargado. |
| No activación | Revisión local y de consola | `.env.example` conserva `VITE_GA_MEASUREMENT_ID=` vacío. No se configuró el ID real ni se cargó GTM; no hubo eventos GA desde la Landing. La propiedad GSC sí fue creada por autorización, pero permanece sin verificar remotamente. |

Revalidación final tras los cambios de rendimiento: `npm run lint`, `npm run typecheck`, `npm run test` (**21/21**), `npm run test:e2e` (**27 aprobadas, 5 omitidas intencionalmente, 0 fallidas**), ejecución sintética dirigida (**2/2**), `npm run build`, `npm run sdd:verify`, `npm run test:vercel-headers`, `npm audit --audit-level=high` (0 vulnerabilidades reportadas en esta ejecución) y `git diff --check` terminaron con exit 0. La primera E2E utilizó un Preview local viejo que ya ocupaba el puerto y falló; se cerró y la repetición completa con el servidor Vite administrado por Playwright pasó. No se ejecutó `npm ci`; las dependencias y lockfile no cambiaron.

Lighthouse CLI 13.6.0 ejecutado con Chromium local contra Vite Preview: escritorio Performance 100, Accessibility 100, Best Practices 100, SEO 100; móvil 98, 100, 100 y 100 respectivamente. LCP observado: 0.6 s desktop y 2.4 s mobile; CLS 0 y TBT 0 ms en ambas capturas. Reports JSON en `%TEMP%\rutitas-landing020-lighthouse\desktop-final.json` y `mobile-final.json`, fuera del repositorio. Se corrigió la imagen de marca de 634,149 B a WebP 28,342 B con PNG de fallback (ahorro 605,807 B, aproximadamente 95.5 %) y se añadieron preloads responsivos para la foto hero. Las cifras son mediciones locales y no predicen de forma garantizada Production.

La prueba sintética verifica lógica local, no recepción en la propiedad real ni consentimiento legal aprobado. GSC sirve exactamente el token en el build local, pero verificación Google, sitemap e indexación requieren despliegue/publicación y confirmación. La propiedad GSC puede iniciar procesamiento desde su creación según Google; no se confirma que haya informes/datos de Rutitas. Retención GA4, Google Signals y personalización publicitaria no se pudieron inspeccionar en esta sesión; no activar el ID real hasta revisar esos ajustes y completar la aprobación legal.

## LANDING-021 — consentimiento y candidata ARCO (2026-11-25)

| Control | Ejecución | Resultado real |
|---|---|---|
| Vitest afectado | `npm run test -- --reporter=dot src/App.test.tsx src/analytics.test.ts src/AnalyticsConsent.test.tsx` | Exit 0; 3 archivos, **23/23 pruebas aprobadas**. Cubre visita sin preferencia, rechazo, opt-in, revocación, reaceptación sin recarga, persistencia, eventos bloqueados, `page_view` único y contenido de aviso/canal. |
| E2E GA sintético | `$env:LANDING_E2E_GA_SYNTHETIC='1'; npm run test:e2e -- e2e/analytics-consent.spec.ts` | Exit 0; **2/2** (Chromium y mobile-Chromium). ID `G-SYNTHETIC123`; solicitudes a Google interceptadas/abortadas; prueba confirma cero eventos propios durante `denied`, ninguna nueva solicitud de colección tras revocación y persistencia tras recarga. No hay datos transmitidos a GA4 real. |
| Lint / Typecheck | `npm run lint`; `npm run typecheck` | Ambos exit 0. |
| Build | `npm run build` | Exit 0; Vite 6.4.5, 37 módulos; JS 264.17 kB (gzip 81.71 kB), CSS 21.48 kB (gzip 5.48 kB). |
| SDD | `npm run sdd:verify` | Exit 0; 30 documentos; 32 requisitos LP, 14 L002, 8 L003, 9 L004 con trazabilidad. |
| Formato | `git diff --check` | Exit 0; sin whitespace errors. Git emitió avisos LF/CRLF en archivos de texto, sin cambio de contenido por el chequeo. |
| Auditoría de dependencias | No reejecutada | LANDING-021 no modifica `package.json` ni `package-lock.json`; el resultado anterior de `npm audit` no se presenta como ejecución actual. CI del PR repetirá sus controles normales. |
| GA4 consola | Computer Use, solo lectura, intento sin éxito | NO VERIFICADO: Edge estaba minimizado y la integración de navegador informó Edge no disponible. No se cambiaron preferencias ni se activó medición. Retención, reset, Signals, personalización, user-provided data y recopilación quedan pendientes. |

## LANDING-021 — recuperación desde main y revalidación (2026-11-25)

| Control | Ejecución | Resultado observado |
|---|---|---|
| Fuente remota y rama | `git fetch origin main`; rama nueva basada en main SHA `887486d504e3f1985d9327dde226f9e7879537b9`; recuperación local `git cherry-pick --no-commit` de `38f689d` y del respaldo documental `c74a9ab` | Sin conflictos. No se reescribió la rama anterior. `evidence/` y `LANDING_013.diff` permanecen sin seguimiento y excluidos. |
| Domicilio | Búsqueda de marcadores de domicilio en archivos de trabajo y revisión de las superficies candidatas | No se encontró domicilio personal en el árbol de trabajo. Las referencias históricas que señalaban autorización para publicarlo se corrigieron; PR/branch remotos anteriores no se reescriben. |
| Consentimiento (E2E sintético) | `$env:LANDING_E2E_GA_SYNTHETIC='1'; $env:VITE_GA_MEASUREMENT_ID='G-SYNTHETIC123'; npm run test:e2e -- --workers=4` | Exit 0; **33 aprobadas, 0 fallidas, 1 omitida** de 34 instancias. Se cubren rechazo inicial, aceptación, revocación, nueva aceptación sin recarga, persistencia, deduplicación y no emisión/solicitudes de colección tras revocar. La omitida es la regresión de captura/carga de foto, configurada solo para desktop; se ejecutó en Chromium desktop. La etiqueta y solicitudes externas usaron ID sintético/intercepción, nunca el flujo real. |
| Vitest | `npm run test` | Exit 0; **24/24** pruebas, 4 archivos. |
| Lint / Typecheck | `npm run lint`; `npm run typecheck` | Ambos exit 0. |
| Build | `npm run build` | Exit 0; Vite 6.4.5, 37 módulos. ID de producción sin configurar. |
| SDD / headers | `npm run sdd:verify`; `npm run test:vercel-headers` | Ambos exit 0; SDD: 30 documentos y trazabilidad; headers: 4 rutas legales, rewrite SPA conservado. Son comprobaciones locales, no HTTP de producción. |
| Dependencias | `npm audit --audit-level=high` | Exit 0; el audit actual reportó **0 vulnerabilidades**. Esto no equivale a riesgo cero ni constituye aceptación humana de riesgos. No hubo cambios a dependencias/lockfile. |
| Diff | `git diff --check`; `git diff --cached --check` | Ambos exit 0; sin errores de whitespace. |
| Search Console, recurso público | `Invoke-WebRequest` de `https://landing-page-rutitas.vercel.app/google2565d67923084a99.html` y comparación SHA-256 con el archivo local | HTTP 200, `text/html; charset=utf-8`, 53 bytes; SHA-256 coincide exactamente (`6B59…65CA`). Esto solo acredita el recurso HTTP; no acredita verificación de propiedad ni envíos a Search Console. |
| Consolas GA4/Search Console | Computer Use autorizado | La herramienta detuvo la inspección porque no pudo determinar con suficiente confianza la URL del navegador activo. Se respetó el bloqueo; no hubo workaround ni cambios. Titularidad/verificación GSC, sitemap, indexación y controles de GA4 siguen **NO VERIFICADOS**. ID real vacío y GTM apagado. |
| Push, GitHub Actions y Vercel | Push normal de `feature/landing-021-privacidad-consentimiento` al SHA `bde7f10dd16483533ec26d280a8d63fa18b884a5`; consulta de runs y status combinado | Push aceptado. Cero workflow runs de Actions para el SHA; solo status Vercel `success`, sin detalle para afirmar que hubo build u omisión. El conector no pudo crear el PR Draft (403) y `gh` no está instalado; el workflow `pull_request` no se dispara hasta crear el PR. Sin merge ni despliegue manual. |
| PR #16 y CI inicial | GitHub PR #16; ejecución [45756697489](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/45756697489) | Coordinación confirmó el PR; lectura actual confirma abierto, Draft, base `main`, head/SHA `bde7f10dd16483533ec26d280a8d63fa18b884a5`. La ejecución del workflow `Quality and security checks` terminó `success`. Esto valida el SHA inicial, no el próximo commit documental. |

En las primeras corridas completas de Playwright se detectó que las pruebas generales heredaban el diálogo de consentimiento inicial y que dos aserciones buscaban texto anterior. Se cambió el preestado E2E general a rechazo explícito y se alinearon las aserciones con el copy actual; la corrida final es la registrada arriba. Las pruebas específicas de Analytics conservan un contexto limpio para cubrir el primer consentimiento.

La primera corrida dirigida encontró tres aserciones desactualizadas/accesibilidad mal seleccionada y una actualización `granted` duplicada durante interacción. Se corrigieron el selector de test y la lógica para actualizar consentimiento solo al entrar de nuevo al estado concedido; la corrida final anterior pasa. No se ejecutó la suite completa local de Vitest/E2E porque el alcance pidió repetir solo las pruebas afectadas. Tras el push, PR #15 ya aparecía fusionado desde el SHA anterior; la API de GitHub devolvió cero Actions runs para `38f689d`. El estado de Vercel fue `Canceled by Ignored Build Step`, sin build. No se afirma CI aprobado para LANDING-021. Sin Lighthouse porque estos cambios no alteran diseño, carga visual ni SEO.

## LANDING-021 — controles GA4 reabiertos y persistencia — 2026-11-26

| Control | Método | Resultado observado |
|---|---|---|
| Retención de datos | Consola GA4; se guardó la retención de usuario autorizada y luego se navegó fuera y se reabrió el apartado | Eventos 2 meses; usuario 2 meses; el reinicio al registrar actividad nueva aparece apagado. Guardar quedó deshabilitado tras guardar. |
| Personalización y recogida | Consola GA4; “No permitir ninguno” y “Aplicar”; luego se salió y reabrió | `0 de 307` regiones permitidas; recogida granular de ubicación/dispositivo apagada. Signals y datos proporcionados por usuarios siguen desactivados. |
| Flujo web y ocultación | Detalles del flujo reabiertos | Medición mejorada apagada; ocultación indica correo activo y 17 claves de parámetro URL. Consola muestra recogida web no activada y ningún dato recibido. |
| GTM | Cuenta oficial; contenedor `GTM-NFJDHQXM`; se abrieron workspace y pestaña Versiones | No hay etiquetas en el workspace y el contenedor “no tiene ninguna versión”; no se observó versión publicada. |
| Vinculaciones | Consola GA4, solo lectura | Google Ads, AdMob, AdSense, Ad Manager, Display & Video 360 y Floodlight muestran cero vinculaciones completadas. No se modificaron. |
| Landing | Revisión estática de código/configuración local | `.env.example` deja `VITE_GA_MEASUREMENT_ID` vacío; `src/analytics.ts` exige ID válido y consentimiento. No se inspeccionó la variable de producción de Vercel. |
| Transmisión y despliegue | Observación de consola | No se activó GA4/GTM, no se enviaron eventos reales, no se accedió a Vercel ni Search Console y no se inició despliegue. |

Esta actualización supersede los estados **NO VERIFICADOS** de la consola GA4 registrados para el intento del 25-11-2026; esos registros son históricos. La comprobación no representa una prueba de recepción de datos, no prueba ausencia de tratamientos anteriores y no sustituye la aprobación legal. La retención de GA4 no ratifica la conservación general propuesta para otras superficies de Rutitas.

## LANDING-FINAL-001 — cierre de revisión local (2026-11-30)

| Control | Ejecución | Resultado real |
|---|---|---|
| Estado Git | `git fetch origin main`; inspección de rama/HEAD/status | Rama `feature/landing-final-001`, base `origin/main` y HEAD inicial `e869bd2283dca9d11b633de5b78ed30df31d72c0`. `evidence/` y `LANDING_013.diff` estaban sin seguimiento antes de la revisión y se excluyen. No hay cambios remotos publicados para esta actividad. |
| Dependencia | `npm ci`; `npm ls cross-spawn --all`; `npm audit --json`; `npm audit --audit-level=high` | `cross-spawn` transitivo de ESLint pasó de 7.0.6 a 7.1.2 por corrección patch en el lockfile; `package.json` no cambió. Instalación limpia: 233 paquetes; audit reportó 0 vulnerabilidades. No se usó `--force`, downgrade ni excepción. El script de instalación de esbuild no se aprobó; no impidió build o pruebas. |
| Unitarias | `npm run test` | 4 archivos; **24/24 aprobadas**, 0 fallidas. |
| E2E | `npm run test:e2e` | **27 aprobadas, 7 omitidas, 0 fallidas** (34 casos). Las omisiones son las condiciones previstas por la suite, incluida la ruta sintética de GA4 fuera de esta ejecución general. No se cuentan como aprobadas. |
| Calidad y build | `npm run lint`; `npm run typecheck`; `npm run build` | Los tres comandos terminaron con exit 0. Build Vite 6.4.5; 37 módulos. El ID GA real permanece vacío. |
| SDD y headers | `npm run sdd:verify`; `npm run test:vercel-headers` | Ambos exit 0. SDD valida 30 documentos y la trazabilidad vigente. La prueba local valida cuatro rutas legales, valores `X-Robots-Tag` declarados, Home y rewrite SPA; no es una respuesta HTTP de Vercel. |
| Formato y audit | `npm audit --audit-level=high`; `git diff --check`; `git diff --cached --check` | Audit 0 vulnerabilidades; ambos diff-check exit 0. Audit limpio no equivale a riesgo cero ni a aceptación humana. |
| Lighthouse local | Lighthouse CLI 13.6.0 con Chromium instalado, contra `vite preview` local | Escritorio: Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 0.6 s, CLS 0, TBT 0 ms. Móvil: 98/100/100/100; LCP 2.4 s, CLS 0, TBT 0 ms. JSON de laboratorio en `%TEMP%\rutitas-landing-final-001-desktop.json` y `...-mobile.json`; no son datos de usuarios ni Production. |
| Escaneo de secretos | Gitleaks local | No ejecutado: CLI no está instalada. No se instaló herramienta. El workflow de GitHub incluye Gitleaks, pero no se ejecutó en el SHA de esta rama. |
| Consolas | Edge / GA4, GSC, GTM, Vercel, solo lectura | Resultados actuales resumidos en `LANDING_FINAL_001.md`. No se emitieron eventos GA4, no se activó GTM, no hubo Preview/deployment ni cambio de configuración. |
| CI / publicación | GitHub | No hay CI para esta rama hasta crear el PR. `gh` CLI no está instalada. Ningún commit o push de LANDING-FINAL-001 se había realizado al momento de esta evidencia. |

Las capturas automatizadas refrescadas por Playwright permanecen en `evidence/landing-014/` sin seguimiento y no se añaden al commit por la excepción documentada. No se afirma validación manual de Firefox/WebKit ni conformidad WCAG completa.

### Actualización remota posterior al push — 2026-12-01

La fila “CI / publicación” anterior es evidencia histórica del momento de la validación local y queda supersedida por esta actualización:

| Control | Ejecución | Resultado observado |
|---|---|---|
| PR | GitHub PR [#19](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/pull/19) | Draft, rama `feature/landing-final-001` hacia `main`; commit `ddf6af17a48ace69fbc8b62085493f30218e3453`. |
| GitHub Actions | Workflow [run 46586890383](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46586890383), job `Verify landing page` | Estado `completed`, conclusión `success` en el SHA señalado. El workflow ejecuta los controles de Gitleaks, dependencias, SDD, lint, typecheck, build, Vitest, Playwright y npm audit definidos en `quality.yml`. No se atribuyen conteos de pruebas de CI que el resumen de ejecución no expuso. |
| Check de Vercel en PR | Checks del PR #19 | `Vercel Preview Comments` pasó. El status de deployment fue `Canceled by Ignored Build Step`; el registro de Vercel quedó `CANCELED`, destino `null`, sin eventos de build observados. GitHub mostró `1 Skipped Deployment`. No hubo Preview compilada ni deployment de producción observado. |
| Costos | Evidencia disponible para el proyecto | Plan Hobby observado previamente; no se observó build para este SHA ni hubo consumo de créditos de IA. La lectura completa de facturación no estuvo disponible, por lo que no se declara que el gasto total de la cuenta sea cero. |

El PR sigue Draft. El éxito de CI no equivale a aprobación legal, aceptación del riesgo residual ni autorización para fusionar/publicar.

### Continuación de LANDING-FINAL-001 — 2026-12-01

| Control | Ejecución | Resultado observado |
|---|---|---|
| Consentimiento GA sintético | `$env:LANDING_E2E_GA_SYNTHETIC='1'; npx playwright test e2e/analytics-consent.spec.ts --project=chromium` | Exit 0; 1/1 aprobada. El test usa `G-SYNTHETIC123`; intercepta/aborta solicitudes a Google. No usa el Measurement ID real ni mide propiedad real. |
| Vitest focal | `npx vitest run src/AnalyticsConsent.test.tsx src/analytics.test.ts` | Exit 0; 2 archivos, 5/5 aprobadas. |
| Producción HTTP | GET anónimo a `/`, `/privacidad`, `/eliminar-cuenta` | Cada URL devolvió HTTP 200 con shell SPA y título “Rutitas — Tu comunidad, tu ruta”. La confirmación del contenido renderizado proviene de la prueba previa en ventana privada. No es el código del candidato: production está en `main` SHA `e869bd2283dca9d11b633de5b78ed30df31d72c0`. |
| Deployment Vercel | API oficial de proyecto/deployments y eventos del SHA `4c33a7f…` | Registro `CANCELED`, target null; `list_deployment_events(builds=1)` devolvió 0 eventos. No hay Preview activa para probar su autenticación. Producción actual `READY` desde main. |
| Protección | API de configuración del proyecto | SSO protection enabled (`all_except_custom_domains`), password protection disabled, variables visibles 0. La URL de producción es pública en prueba HTTP; no se alteró la configuración. |
| Costos / AI Gateway | Edge, sesión oficial del equipo, Billing/Invoices/Usage y ventanas de add-ons (lectura 2026-12-01); métricas AI Gateway del proyecto 2026-11-01–2026-12-02 UTC | Hobby activo; no hay métodos de pago ni facturas. AI Gateway saldo $0.00, Auto-reload Off, y API sin filas de costo/solicitudes. Uso de 30 días: deployment storage 64.62 MB/10 GB; CDN requests 1.5K/1M; fast data transfer 55.92 MB/100 GB; CDN CPU 1s/1h. Priority projects y Microfrontends sin proyectos; Custom Environments 0. Add-ons con interruptores estaban desactivados. Bulk Redirects remite a configuración por proyecto, no se cambió. La API de cargos devolvió `costs_not_found`; esto no es el ledger de facturación y no garantiza costo $0 futuro. |
| GitHub | PR #19 / run 46587348017 | PR abierto Draft, no fusionado, head `4c33a7f…`; CI `completed/success`. |
| CI adicional y estado Vercel | PR #19 / run 46592774063, SHA `4b0585fd3277ea45d8fb90a4c6cb8ae1df7e9e10` | Todos los pasos del workflow pasaron: Gitleaks, instalación, SDD, lint, typecheck, build, Vitest, Playwright, audit y artefactos. Vercel check: `Canceled by Ignored Build Step`; deployment `dpl_BuG4NKVzLGLdo8GLFoMQaaCeE3AY` `CANCELED`, target null y eventos de build vacíos. Sin Preview generada. |
| CI de cierre documental | PR #19 / run 46593510017, SHA `5ef347b8bf2df69aa26fbd02a1d0a29c6857c043` | Todos los pasos pasaron. Vercel lo omitió por `Ignored Build Step`: deployment `dpl_5oDCXuRUt12eXi9tDYkPf5A88RBE` `CANCELED`, target null y eventos de build vacíos. No hubo Preview ni build. No se guardó captura de la vista Billing; los valores se transcribieron de la sesión oficial de solo lectura. |
| CI de actualización documental | PR #19 / run 46591828246 (`failure`) y run 46592774063 (`success`) | El run 46591828246 falló solo en Gitleaks: `generic-api-key` marcó una anotación de configuración Vercel en `Memoria.md:286`; la revisión con Gitleaks 8.30.0 del release oficial y checksum verificado confirmó que era texto de configuración, no una credencial. Se conservó el historial y se añadió únicamente el fingerprint histórico exacto a `.gitleaksignore`, cambiando la redacción para futuros commits. El run 46592774063 en SHA `4b0585fd3277ea45d8fb90a4c6cb8ae1df7e9e10` pasó Gitleaks, instalación, SDD, lint, typecheck, build, Vitest, Playwright, audit y publicación de evidencias. No se omitió el control. |

Los anteriores estados de “acceso público no probado”, “no CI” y “economía administrativa pendiente” en filas históricas quedan supersedidos por esta continuación. No hubo llamada real a GA4, cambio de configuración Vercel, Preview activa, merge ni despliegue del candidato. La revisión del equipo fue de solo lectura y no consumió créditos de IA.

## LANDING-FINAL-001 — actualización remota de CI y acceso (2026-12-01)

| Control | Ejecución/evidencia | Resultado |
|---|---|---|
| CI del head | GitHub Actions [run 46594135497](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46594135497), SHA `0b6bb4413216e6c969af653bbee42491fe50c1cb` | `success`; job completo. Gitleaks, SDD, lint, typecheck, build, Vitest, Playwright y npm audit finalizaron satisfactoriamente. No se atribuyen cantidades de CI no expuestas por la ejecución. |
| Vercel rama candidata | `get_deployment` del SHA indicado | `CANCELED`, destino nulo y enlace de estado `Ignored Build Step`; no se generó Preview compilada. No se cambió configuración. |
| Producción anónima | GET sin sesión a `https://landing-page-rutitas.vercel.app/` | HTTP 200 y título esperado. Corresponde a la producción actual, no a la rama candidata. |
| PR | GitHub PR #19 | Abierto Draft, `feature/landing-final-001` → `main`. La descripción se corrigió en la UI autenticada después del 403 del conector y se comprobó que conserva Draft. |
| Economía | Edge en sesión oficial; consulta de cargos por conector | Hobby activo, sin método de pago/facturas observadas; Usage bajo cuotas mostradas; AI Gateway $0.00/Auto-reload Off. El API de cargos devuelve `costs_not_found`; total histórico y costo futuro no quedan certificados. Falta confirmar compatibilidad del uso universitario con la restricción personal/no comercial de Hobby. |

No se guardaron capturas nuevas de las pantallas de administración. La evidencia anterior de pruebas unitarias/e2e y Lighthouse sigue identificada como local; esta revalidación remota no vuelve a contar esas suites. El PR permanece Draft. Ratificación legal/ARCO, constancia humana de riesgo y elegibilidad Hobby faltan; no ejecutar GA4, Ready, merge ni producción hasta cerrarlos.

### Cierre LANDING-FINAL-001 — reconciliación de gates, 2026-12-01

| Validación documental | Resultado |
|---|---|
| Head y CI previo | SHA remoto `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`; GitHub Actions run `46595161348` `success` para el mismo SHA. No se inventa un conteo de tests que el resumen del run no expone aquí. |
| Gitleaks | Excepción exacta cotejada con la línea histórica y los commits de corrección; línea contiene estados booleanos de protección Vercel, no una credencial. El run `46595161348` terminó `success`; la regla no está deshabilitada. |
| Backend `main` | Lectura GitHub en `9b32a119defcea1b559ee201a178c032142e3415`; PR #7/#12/#13 y documentos actuales revisados. No se ejecutaron endpoints, servicios, tests nuevos de Backend ni consultas de datos. |
| Términos Hobby | Términos oficiales revisados en línea: uso Hobby personal/no comercial. La elegibilidad del equipo universitario sigue sin respuesta oficial; la consulta se preparó, no se envió. |
| Validación local tras estos cambios | Solo documentación/SDD. `npm run sdd:verify`: exit 0; 30 documentos, 36 requisitos LP-001 y trazabilidad verificados. `git diff --check` y `git diff --cached --check`: exit 0 tras corregir espacios finales; no había cambios staged. No se repiten suites de aplicación porque no se modificó código funcional. |

Las conclusiones de aplicación continúan respaldadas por el CI del SHA indicado. Esta adenda no significa que se hayan vuelto a ejecutar Vitest, Playwright, build, npm audit, pruebas contra Backend o una Preview.
# LANDING-FINAL-001 — actualización documental MAPS-001 — 2026-12-01

Alcance: solo documentación/trazabilidad, sin cambios de React, pruebas, configuración, lockfile o dependencias.

- `npm run sdd:verify`: PASS. Resultado real: 30 documentos, 36 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004 con trazabilidad.
- `git diff --check`: PASS.
- `git diff --cached --check`: PASS (staging vacío al ejecutar).
- No se volvieron a ejecutar Vitest, Playwright, lint, typecheck, build, audit ni Lighthouse: esta actualización no modifica código ni dependencias. Evidencia funcional previa sigue siendo la del head `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`, respaldada por GitHub Actions run `46595161348` (`success`); Vitest 24/24 y Playwright 27 aprobadas, 7 omitidas, 0 fallidas son las cifras ya registradas para la base validada, no nuevas ejecuciones en este corte.
- Los merges Backend PR #19/#20 y Actions #91/#92 se consultaron directamente en GitHub. No se consultaron recursos Azure/Atlas ni se ejecutaron pruebas contra infraestructura.
- Tras el commit/push autorizado de esta actualización documental, GitHub Actions debe ejecutar sobre el nuevo SHA; el resultado se anotará en el paquete de entrega, sin otro commit creado solo para copiar métricas históricas.

## LANDING-CIERRE-001 — validación local dirigida — 2026-12-01

El árbol local se encuentra en la rama `feature/landing-final-001`, cuyo HEAD base es `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1`. Los cambios de trabajo de esta actividad no tienen commit y no están incluidos en el CI remoto #52.

| Control | Resultado real | Observación |
|---|---|---|
| `npm run lint` | PASS, exit 0 | ESLint sin warnings. |
| `npm run typecheck` | PASS, exit 0 | `tsc --noEmit`. |
| `npm run test` | PASS, 24/24; 4 archivos | Se actualizaron aserciones que aún exigían la descripción previa del Backend, para comprobar separación entre despliegue reportado, modelos y tratamiento real, además del aviso de IP/telemetría de Vercel. |
| `npm run test:e2e` | PASS, 27 aprobadas, 7 omitidas, 0 fallidas; 34 totales | Las omisiones corresponden a pruebas sintéticas de Analytics que requieren `LANDING_E2E_GA_SYNTHETIC=1` (4 casos entre Chromium/escritorio y móvil), aislamiento modal que requiere `VITE_GA_MEASUREMENT_ID` sintético (2 casos), y una regresión de captura/reload del hero diseñada solo para Chromium de escritorio (1 caso móvil). No se configuró el ID real ni se enviaron solicitudes a Google. Las pruebas sintéticas omitidas no se cuentan como aprobadas; su evidencia separada previa se conserva en el historial. |
| `npm run build` | PASS, exit 0 | Vite 6.4.5 generó `dist`; ningún paquete o lockfile fue modificado. |
| `npm run sdd:verify` | PASS, exit 0 | 30 documentos; 39, 14, 8 y 9 requisitos en las cuatro especificaciones con trazabilidad. |
| `git diff --check` | PASS, exit 0 | Solo advertencias de conversión LF/CRLF de PowerShell en cuatro Markdown, sin errores de whitespace. |
| `git diff --cached --check` | PASS, exit 0 | No hay cambios staged. |

En el primer intento Vitest falló 1 aserción y Playwright falló 2 casos por buscar literalmente el copy antiguo. Se corrigieron las expectativas para verificar el contenido vigente, sin quitar casos ni relajar sus criterios; la ejecución final completa pasó. No se repitieron `npm audit`, Lighthouse ni el test sintético aislado: no hubo cambios de dependencias ni necesidad técnica para volverlos a ejecutar. No se inició Preview, deployment ni Analytics real.

GitHub confirma PR #19 Draft, remoto `e831067…` hacia `main` `e869bd2…`; Actions run #52 (`46715205297`) es `success` en el SHA remoto. Este run no valida las ediciones locales sin commit de LANDING-CIERRE-001.

## LANDING-CIERRE-002 — Analytics sintético — 2026-12-01

Se ejecutaron los seis escenarios E2E de Analytics que estaban omitidos en la corrida completa anterior, con `G-SYNTHETIC123`; el Measurement ID real permaneció vacío. El primer filtro ejecutó cuatro escenarios y dejó dos pruebas de aislamiento modal omitidas porque su guard requiere también la variable sintética en el proceso de Playwright. Se repitieron esos dos escenarios con el valor sintético y ambos pasaron.

| Escenario | Resultado | Aislamiento |
|---|---|---|
| Consentimiento sintético: rechazo, aceptación, revocación, reaceptación, persistencia, evento único y solicitudes tras revocar | 2/2 PASS (Chromium y móvil) | `google-analytics.com` y `googletagmanager.com` fueron interceptados/abortados. No se transmitieron eventos a Google. |
| Integración GA4 sintética: opt-in, una vista de página, revocación y ausencia de GTM | 2/2 PASS (Chromium y móvil) | La única carga de `gtag.js` fue servida por la ruta local interceptada de Playwright; no hubo solicitud externa efectiva. |
| Aislamiento de los controles Analytics mientras un diálogo está abierto | 2/2 PASS (Chromium y móvil) | No se observó solicitud externa; los controles quedaron inertes detrás del diálogo. |

En consecuencia, los seis casos omitidos relativos a Analytics en el E2E completo cuentan ahora con ejecución local sintética satisfactoria. Permanece omitido el caso del hero diseñado para Chromium de escritorio al ejecutarse en móvil; esa omisión no corresponde a Analytics. No se activaron GA4/GTM ni se llamó a endpoints reales.

## LANDING-RELEASE-001 — observación de Vercel y Search Console (2026-12-01)

Esta es evidencia de inspección visual de solo lectura, no una prueba automatizada de la aplicación:

- Vercel: equipo `rutitasrutitas-8977`, proyecto `landing-page-rutitas`, plan Hobby. Billing mostró ausencia de método de pago y facturas. AI Gateway mostró `$0.00` y Auto-reload Off. Usage (30 días): storage 64.62 MB/10 GB; CDN 1.5K/1M; transferencia 55.92 MB/100 GB. Los valores están dentro de cuotas mostradas, no constituyen límite monetario duro ni garantía de costo futuro; la API de cargos había respondido `costs_not_found`.
- Configuración de proyecto: repo `rutitasrutitas-eng/LandingPage_Rutitas`, Production Branch `main`, Ignored Build Step `Only build production`, Standard Protection y Require Log In. No se cambió configuración ni se inició deployment.
- Search Console, propiedad URL-prefix oficial: `/sitemap.xml` en estado Correcto, enviado 2026-11-26, leído 2026-11-28, una URL descubierta; vista general muestra una URL indexada. No se solicitó indexación en esta revisión.
- Evidencia visual: observación y transcripción de la UI autenticada; no se guardó captura sanitizada como archivo.
- Pruebas de aplicación: no se repitieron lint, typecheck, Vitest, Playwright, build, npm audit o Lighthouse porque el delta es exclusivamente documental. La aceptación ARCO continúa siendo un ejercicio de escritorio; no se envió correo ni se completó prueba operativa del buzón.

## LANDING-CIERRE-003 — aviso público y trazabilidad — 2026-12-01

Cambios de texto en `/privacidad`, aserciones unitarias/E2E y documentación interna sobre Hobby, Vercel/privacidad y ARCO. No se modificó configuración ni dependencias.

| Comprobación | Resultado | Detalle |
|---|---|---|
| `npm run lint` | PASS | ESLint, exit 0. |
| `npm run typecheck` | PASS | TypeScript, exit 0. |
| `npx vitest run src/App.test.tsx` | PASS | 18/18 tests, una suite. |
| `npm run test:e2e -- --grep "privacy and account deletion distinguish local DEMO code from remote service"` | PASS | 2/2 (Chromium y mobile-Chromium), ruta de privacidad/eliminación. |
| `npm run build` | PASS | Vite 6.4.5, exit 0; `dist` generado. |
| `npm run sdd:verify` | PASS | 30 documentos; requisitos trazados: 40+14+8+9 = 71. |
| `git diff --check` | PASS | Exit 0; advertencias de normalización LF/CRLF de PowerShell, sin whitespace errors. |
| `git diff --cached --check` | PASS | Sin errores; no hay archivos staged. |

La primera ejecución tras el cambio encontró expectativas unitarias y E2E que buscaban copy antiguo; se ajustaron para verificar el contenido actual sin retirar escenarios ni debilitar criterios. Las ejecuciones finales anteriores arriba son satisfactorias. No se repitieron la suite Vitest completa, E2E completa, `npm audit`, Lighthouse o pruebas Analytics sintéticas porque no hubo cambios en dependencias, medición ni lógica Analytics. El ID real sigue desactivado, GTM apagado, sin solicitudes Google, deploy, costo ni créditos. CI #52 continúa siendo la única evidencia remota y cubre SHA `e831067…`, no estos cambios locales.

## LANDING-CIERRE-004 — corrección factual de privacidad y trazabilidad — 2026-12-02

Alcance probado: nueva redacción de identidad/contacto, opciones de limitación y almacenamiento local en la candidata pública; aserciones para evitar que la identidad candidata se publique; y descripción de `localStorage`. La inspección estática y el ensayo ARCO documental no acceden a datos reales.

| Validación | Resultado | Evidencia |
|---|---|---|
| `npm run lint` | PASS | Exit 0. |
| `npm run typecheck` | PASS | Exit 0. |
| `npm run test -- --reporter=dot` | PASS | Vitest: 24/24, 4 archivos. Primera ejecución detectó 1 expectativa con texto anterior; se corrigió la expectativa y la suite final pasó. |
| `npm run test:e2e -- --grep "privacy and account deletion distinguish local DEMO code from remote service"` | PASS | Playwright: 2/2, Chromium y mobile-Chromium. Primera ejecución detectó 2 aserciones con texto anterior; tras actualizar el test, ambos proyectos pasan. |
| `npm run build` | PASS | Vite 6.4.5, exit 0. |
| `npm run sdd:verify` | PASS | Exit 0; 30 documentos, 41 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004 (72 requisitos trazados). |
| `git diff --check` / `git diff --cached --check` | PASS | Exit 0, sin whitespace errors; repetir antes de commit. |

No se ejecutó `npm audit`, Lighthouse, CI remoto ni pruebas contra servicios externos: las dependencias, medición, build runtime remoto y diseño no cambiaron. El PR #19 remoto continúa con el SHA previo y CI anterior; esta validación es local y no lo actualiza. Analytics/GTM permanecen apagados, no se transmitieron datos, no hubo cambio de Vercel, push, merge o despliegue.

## LANDING-CIERRE-005 — preflight y ratificación interna ARCO — 2026-12-02

Cambios solo documentales. No se repitieron lint, typecheck, Vitest, Playwright, build, audit ni Lighthouse porque no cambió código, dependencias ni superficie ejecutable.

| Comprobación | Resultado | Evidencia |
|---|---|---|
| `npm run sdd:verify` | PASS | 30 documentos; 42 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004 (73 trazados). |
| `git diff --check` / `git diff --cached --check` | PASS | Exit 0, sin errores de whitespace; no hay cambios staged. |
| GitHub remoto | PASS parcial | Repo público, default `main`, PR #19 Draft; head remoto `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1`. El PR aún describe `dd74b37…`; no se actualizó su cuerpo. |
| GitHub Actions | PASS en head remoto anterior | Workflow #52 (`46715205297`) terminó `success` para `e831067…`, no para el árbol local/HEAD `29f2d99…`. Workflow usa `ubuntu-latest`; runner estándar gratuito para repo público según docs oficiales. La cuota de artifacts/cache y facturación global no se inspeccionaron. |
| Vercel | INCOMPLETO | API read-only confirma Hobby, repo conectado y deployment production READY. Para el head remoto `e831067…` figura deployment `CANCELED` con target nulo, sin evidencia de build terminado. Edge no accesible porque la ventana está minimizada. Sin acciones remotas. |

Coordinación ratificó por escrito los controles organizativos ARCO el 2026-12-02. No se comprobaron ACL, método seguro de identidad, plazos ni retención legal; ARCO continúa NO HABILITADO. La conservación prevista de hasta dos meses sigue como propuesta y no se atribuye a hosting, proveedores o respaldos.

Fuentes oficiales consultadas para costo de runners: [GitHub Actions billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage) y [Choosing the runner for a job](https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/choose-the-runner-for-a-job). La gratuidad de runner estándar en repos públicos no prueba que toda la cuenta, el almacenamiento de artefactos o integraciones externas estén libres de cargos.

## LANDING-ANALYTICS-003 — validación de revocación e integración local (2026-12-04)

| Control | Ejecución | Resultado |
|---|---|---|
| `npm ci` | Instalación desde lockfile en worktree independiente | PASS; 233 paquetes instalados/234 auditados, 0 vulnerabilidades reportadas por la instalación. El lockfile no cambió. npm avisó que `esbuild@0.25.12` tiene un `postinstall` no aprobado por la política local; Vite build sí funcionó. |
| Vitest afectado | `npm test -- --reporter=dot src/analytics.test.ts src/AnalyticsConsent.test.tsx src/App.test.tsx` | PASS: 3 archivos, 23/23 pruebas. Comprueba `ga-disable` al rechazo/revocación, su liberación al reaceptar, consentimiento/persistencia y una sola `page_view`. |
| Playwright sintético | `LANDING_E2E_GA_SYNTHETIC=1 npm run test:e2e -- e2e/analytics-synthetic.spec.ts` | PASS: 2/2, Chromium y mobile-Chromium; ID `G-SYNTHETIC123`, gtag interceptado localmente. Ningún evento se transmitió a Google. |
| Lint / typecheck / build | `npm run lint`; `npm run typecheck`; `npm run build` | PASS en los tres; Vite 6.4.5. |
| SDD / diff | `npm run sdd:verify`; `git diff --check` | PASS: SDD registra 30 documentos y 44 requisitos LP-001, 14 LP-002, 8 LP-003 y 9 LP-004; diff check exit 0. |
| CI remoto | GitHub Actions para candidato | NOT_RUN; no hubo push. Requiere autorización del push y de una Preview automática asociada. |
| Google real | Solicitudes de etiqueta real, DebugView y Realtime | NOT_RUN. No se activó el ID real ni se enviaron eventos; pruebas locales sintéticas no prueban recepción/procesamiento real. |

La revisión de la consola GA4 fue de solo lectura. Propiedad/flujo mostrados: `565238699` / `G-MKN6YXXZ8Y`; Google Signals y recopilación de datos proporcionados por usuarios aparecían apagados. Enhanced Measurement no pudo revalidarse; existe evidencia histórica del 2026-11-26 que lo registró apagado. La pantalla no mostraba datos recibidos al momento de consulta, sin demostrar ausencia de historial. El perfil de navegador indicaba “Personal”, por lo que la identidad de la sesión oficial no se reconfirmó. No se guardó ningún ajuste externo.

## LANDING-FINAL-DELIVERY-001 — regresión final del candidato local — 2026-12-04

Base reproducida: `origin/main` `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`; rama local `codex/landing-analytics-003-current`. El lockfile no cambió. No se hizo push, PR, merge, despliegue ni cambio remoto.

| Validación | Resultado actual | Alcance/evidencia |
|---|---|---|
| `npm ci` | PASS, ejecutado previamente en este worktree/lockfile; 233 instalados/234 auditados; lockfile sin cambio | npm reportó 0 vulnerabilidades. `esbuild@0.25.12` mostró aviso de `postinstall` no aprobado por política local; no se usaron opciones force/legacy. |
| `npm run lint` | PASS | Exit 0. |
| `npm run typecheck` | PASS | Exit 0. |
| Vitest (`npm test -- --reporter=dot`) | PASS 25/25; 4 archivos | `resultados/vitest.log`. |
| Playwright general (`npm run test:e2e`) | PASS 27; SKIP 7; FAIL 0; 34 casos | Seis casos necesitan el ID sintético y se omiten en esta corrida general; el séptimo prueba recarga del hero solo en Chromium escritorio. Suite sintética se ejecutó aparte. |
| Playwright Analytics/consentimiento/modal con ID sintético | PASS 10/10; SKIP 0; FAIL 0 | Escritorio/móvil; `G-SYNTHETIC123`; cargador interceptado/abortado; sin medición transmitida. Verifica consentimiento, revocación, reaceptación, una `page_view`, eventos cerrados, URL/referrer saneados y aislamiento modal. |
| `npm run build` | PASS | Vite 6.4.5; build estático externo sin ID GA4. JS 264.58 kB (81.97 kB gzip); CSS 21.48 kB (5.48 kB gzip). |
| `npm run sdd:verify` | PASS | 30 documentos; 45 requisitos LP-001, 14 LP-002, 8 LP-003 y 9 LP-004 trazados. |
| `npm run test:vercel-headers` | PASS | 4 rutas legales; SPA rewrite preservado; portada sin noindex. Es validación local de configuración, no HTTP de Vercel. |
| `npm audit --audit-level=high` | PASS | Cero vulnerabilidades reportadas en la auditoría completa. |
| `npm audit --omit=dev --audit-level=high` | PASS | Cero vulnerabilidades reportadas en dependencias de producción. |
| Gitleaks 8.30.0 `dir --redact` | PASS | Árbol de trabajo actual, ~2.33 MB; ningún leak. Informe JSON sin hallazgos en paquete externo. `.gitleaksignore` mantiene una excepción documental exacta ya cotejada como falso positivo, no una credencial. |
| `git diff --check` | PASS antes del cierre final | Repetir tras últimos documentos/commit. |
| Lighthouse CLI 13.6.0 local | PASS, laboratorio | Escritorio 100/100/100/100; móvil emulado 98/100/100/100 (Performance/Accessibility/Best Practices/SEO). LCP 0.6/2.4 s; CLS 0; TBT 0 ms. Se midió `http://127.0.0.1:4173/`, no producción. |
| CI candidato, etiqueta real, DebugView/Realtime | NOT_RUN | Sin push ni tráfico real de Analytics. |

Capturas locales finales de home, cómo funciona, seguridad, FAQ, privacidad y eliminación a 1440×900 y 390×844; el capturador esperó `decode()` del hero y registró 0 solicitudes GA. Logs y JSON Lighthouse están en el ZIP `LANDING_FINAL_20261204.zip`.



## LANDING — CIERRE DEFINITIVO GA4 (2026-12-04)

Base de trabajo: `origin/main` `0d2b903923ab67725718b1b69d3f1d3f5954783c`; rama local `codex/landing-ga4-60-days`. No se incorporó el laboratorio UTM ni se modificaron Vercel/GitHub.

| Validación | Resultado | Alcance |
|---|---|---|
| `npm ci` | PASS; 233 paquetes añadidos, 234 auditados, 0 vulnerabilidades reportadas | Lockfile sin cambios. npm mostró aviso de `esbuild@0.25.12` con postinstall no aprobado por política local; no se aprobó ni ejecutó manualmente. |
| `npm test -- --reporter=dot src/analytics.test.ts src/AnalyticsConsent.test.tsx src/App.test.tsx` | PASS; 3 archivos, 25/25 pruebas | Incluye config de cookie, aceptación, rechazo, revocación/reaceptación, persistencia y texto del aviso. |
| `$env:LANDING_E2E_GA_SYNTHETIC='1'; npm run test:e2e -- e2e/analytics-consent.spec.ts` | PASS; 2/2 (Chromium y mobile-Chromium) | ID `G-SYNTHETIC123`. Playwright interceptó/bloqueó endpoints Google; antes del consentimiento y tras rechazo inicial no hubo solicitudes; después de aceptar solo se intentó cargar la etiqueta interceptada. Tras revocar no hubo nuevas solicitudes de medición; la reaceptación no duplicó `page_view`. No hubo transmisión a Google. |
| Configuración de cookie | PASS de configuración local | Objeto `gtag` incluye `cookie_expires=5,184,000` y `cookie_update=false`, invocado tras consentimiento. La cookie que emitiría la etiqueta real no fue observada ni validada. |
| `npm run lint` | PASS | Exit 0. |
| `npm run typecheck` | PASS | Exit 0. |
| `npm run build` | PASS | Vite 6.4.5; artefactos estáticos generados localmente. |
| `npm run sdd:verify` | PASS | 30 documentos; 48 requisitos 001, 14 requisitos 002, 8 requisitos 003 y 9 requisitos 004. |
| `git diff --check` | PASS | Sin errores de whitespace. |
| Ejercicio de escritorio ARCO Landing | PASS documental, no operativo | Caso totalmente ficticio en `docs/PROCEDIMIENTO_ARCO_LANDING_FINAL_001.md`; no hubo correo, acceso a sistemas ni datos reales. Canal ARCO sigue NO HABILITADO. |

NOT_RUN: suite Vitest completa, E2E completa, audit separada, etiqueta GA real, duración observada de una cookie Google, DebugView, Tiempo real, recepción de eventos, Vercel Production env, deployment/Preview y operación externa de derechos. GA4/GTM permanecen apagados y no se hizo commit, push, merge ni deployment.

### DARA-LANDING-CLOSE-001 — validación local de tooling (2026-12-09)

Base verificada: `origin/main` `8ca9450e771f0eb34ca5ff7a998b5a536f13cf69`; rama local independiente `fix/landing-dependencies-consolidated`. Se actualizaron solo herramientas de desarrollo y trazabilidad: Vite 6.4.5→8.4.0, `@vitejs/plugin-react` 4.7.0→6.3.1, TypeScript 5.7.3→5.9.3. React, ESLint, Vitest, Testing Library, workflows y código de la aplicación no cambiaron. Plugin React 6 requiere Vite 8; Vitest 5.1 admite Vite 6.4/7/8; TypeScript 5.9.3 satisface el peer de typescript-eslint 8.74 (`>=4.8.4 <6.1`). Node local 24.20.0; npm 11.19.0; el proyecto Vercel fue reportado por su API con Node 26.x.

| Control | Resultado local | Alcance |
|---|---|---|
| `npm install` fijado + `npm ci` | PASS; 227 paquetes instalados, 228 auditados, 0 vulnerabilidades | No se usaron flags force/legacy. |
| `npm ls vite @vitejs/plugin-react typescript vitest typescript-eslint` | PASS | Árbol válido; versiones únicas esperadas. |
| Lint / typecheck / build | PASS | Build Vite 8.4.0; JS 262.29 kB (81.65 kB gzip), CSS 21.17 kB (5.42 kB gzip). |
| Vitest | PASS 26/26; 4 archivos | XML JUnit en paquete externo. |
| Playwright completo | PASS 27; SKIP 7; FAIL 0 | Seis pruebas requieren ID sintético y se omitieron por seguridad en corrida general; la séptima valida recarga del hero solo en Chromium escritorio. |
| Playwright sintético (Analytics/consentimiento/modal) | PASS 10/10; SKIP 0 | Chromium y móvil; `G-SYNTHETIC123`; la suite bloquea/intercepta requests y no envía datos a Google. |
| Headers / SDD | PASS | 4 patrones legales; rewrite SPA preservado; 30 documentos y los requisitos trazados según el verificador. |
| `npm audit` completa / producción | PASS; 0/0 vulnerabilidades | 253 dependencias registradas (prod 4, dev 250, optional 29, peer 8 según npm audit). |
| Gitleaks 8.30.1 | PASS; sin hallazgos | Escaneo del directorio completo, ~2.50 MB, con configuración/excepciones existentes. |
| `git diff --check` / `git fsck --full` | PASS | fsck reportó objetos dangling existentes en el almacenamiento Git compartido; exit 0 y sin errores de integridad. |
| Preview local | PASS_LAB_ONLY | Título correcto, enlaces/secciones presentes, consola sin errores, sin script Google ni `window.gtag`; `body.scrollWidth` igual al viewport; capturas de escritorio/móvil/FAQ/privacidad. |
| CI remoto / Vercel deployment / costo remoto | NOT_RUN | Prohibidos por alcance; no se hizo push, Preview, deployment ni cambio de configuración. La API Vercel reporta Node 26.x; los settings actuales de Ignored Build Step no se confirmaron desde Edge. |

La actualización de Vite sustituye la pareja incompatible de PR #12 y #22; Plugin React 6.3.1, un parche posterior a 6.3.0, incorpora el ajuste para Vite 8.4. TypeScript 5.9.3 evita el rango no compatible de PR #6 sin saltar a TypeScript 7. No se modificó workflow ni se hizo CI remoto. GA4/GTM siguen apagados; no se configuró Measurement ID real. El dictamen es PASS_LOCAL / listo para revisión, no CI remoto ni autorización de merge. SDD-1 permanece NO APROBADO.
