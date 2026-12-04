# LANDING-ANALYTICS-003 — preparación controlada de activación

**Fecha:** 2026-12-04
**Rama local:** `codex/landing-analytics-003-current`
**Base conciliada:** `origin/main` — `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`
**Estado:** preparación local; GA4/GTM no activos; sin push, PR remoto, CI nuevo ni despliegue.

## Resultado de conciliación

El checkout de coordinación `feature/landing-final-001` (`2efffa2226f9036bc88da92c1253a031710db918`) es ancestro de `origin/main`. Tras el primer cotejo, `git fetch origin main` actualizó la referencia de `24efaa6` a `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e` por el merge del PR #3 de `actions/upload-artifact` (cambio solo en el workflow). `src/analytics.ts`, las pruebas y componentes de consentimiento no cambiaron entre esos SHAs. La rama local actual se creó desde el nuevo `origin/main`; el lockfile no cambia y no hay actualización de dependencias de aplicación que integrar.

El trabajo está en una rama local independiente basada directamente en main. La corrección de revocación queda en esta rama; no se modificó `feature/landing-final-001` ni sus archivos ajenos. El cambio no se puede presentar como un PR de código contra main hasta que se publique la rama: por eso no se creó PR remoto ni se pidió CI que dependa de un push.

## Corrección local

La revisión del código encontró que la revocación actual actualizaba Consent Mode y bloqueaba los eventos propios, pero no activaba el interruptor documentado por Google `window['ga-disable-' + measurementId]` para la etiqueta ya cargada. La implementación ahora activa ese interruptor al rechazar/revocar, incluso para el ID confirmado que se pasa desde el control, y lo desactiva al reaceptar con el consentimiento almacenado como `granted`. Se mantiene `send_page_view: false`, el único page view propio y el catálogo cerrado de eventos. No se usa GTM.

El interruptor previene envíos posteriores de la etiqueta en ese cliente según la documentación de Google; no retira solicitudes ya transmitidas antes de revocar ni elimina datos históricos. La prueba sintética solo verifica el estado local y no sustituye la observación de la etiqueta real.

## Evidencia local

| Comprobación | Resultado |
|---|---|
| `npm ci` | PASS; lockfile sin cambio. npm informó 0 vulnerabilidades entre 234 paquetes auditados. Aviso: `esbuild@0.25.12` tiene `postinstall` no aprobado por la política local; la compilación sí funcionó. |
| Vitest afectado (`src/analytics.test.ts`, `src/AnalyticsConsent.test.tsx`, `src/App.test.tsx`) | PASS: 23/23. Incluye rechazo, aceptación, revocación, nueva aceptación, persistencia, page view único y valores de `ga-disable` true/false. |
| Playwright sintético (`e2e/analytics-synthetic.spec.ts`, Chromium y mobile-Chromium) | PASS: 2/2; solo `G-SYNTHETIC123`, gtag interceptado localmente. Verifica `ga-disable=true` tras revocar. No envió eventos a Google. |
| `npm run lint` | PASS. |
| `npm run typecheck` | PASS. |
| `npm run build` | PASS; Vite 6.4.5. |
| `npm run sdd:verify` | PASS tras actualizar SDD: 30 documentos; 44 requisitos LP-001, 14 LP-002, 8 LP-003 y 9 LP-004 trazados. |
| `git diff --check` | PASS tras actualizar la documentación. |
| GitHub Actions / CI remoto | NOT RUN; requiere push autorizado y revisión de cualquier Preview automática. |
| DebugView / Realtime | NOT RUN; no se transmitieron eventos a la propiedad. |
| Etiqueta real, almacenamiento y solicitudes de red reales | NOT RUN; el test usa una etiqueta simulada interceptada. |

Los resultados históricos aceptados de LANDING-ANALYTICS-002 (26/26 Vitest, 37 PASS/1 SKIP E2E, 0 FAIL y validaciones de calidad locales) se conservan como evidencia de ese SHA; no se presentan como ejecución del nuevo cambio ni como CI.

## Revisión de propiedad GA4, solo lectura

Propiedad existente `Rutitas`, Property ID `565238699`, flujo/Measurement ID `G-MKN6YXXZ8Y`. En la inspección de consola se mostró la cuenta `Rutitas Universitarias`; el perfil del navegador aparecía como “Personal”, por lo que no se volvió a certificar la identidad exacta de la sesión. La pantalla mostraba que Google Signals y la recopilación de datos proporcionados por usuarios estaban desactivados. No se guardó ningún cambio.

La consola indicó que no había datos web recibidos al momento de la lectura; esto no prueba que nunca haya habido datos. Medición mejorada no pudo verificarse de nuevo. La evidencia histórica de coordinación del 2026-11-26 la registra apagada, junto con retención de usuario/eventos de dos meses, reinicio por actividad apagado, personalización publicitaria desactivada, ubicación/dispositivo granular apagados y ocultación de correo más 17 claves sensibles. Esos valores históricos deben volver a verificarse en la cuenta correcta antes de activar.

El Measurement ID real sigue vacío en `.env.example`; no está configurado en este build. GTM permanece desactivado. No se activaron propiedades, flujos, vinculación publicitaria o preferencias en esta actividad.

## Preparación DebugView / Realtime

No se confirmó la existencia de un flujo o propiedad aislados de pruebas; no se creará otro flujo ni propiedad sin autorización. DebugView requiere modo debug y solo mostrará eventos que la etiqueta real recopile; Google indica que controles de privacidad y consentimiento denegado pueden ocultarlos. Como la única propiedad confirmada es la oficial, enviar eventos de prueba a ella la contaminaría con datos de laboratorio. Antes de la prueba real, coordinación deberá escoger y autorizar por escrito una de estas opciones:

1. Confirmar que existe una propiedad/flujo de pruebas aislados ya administrados por Rutitas y autorizar su uso; o
2. Autorizar una ventana breve de prueba con eventos completamente ficticios en la propiedad oficial, aceptando que los eventos permanecerán en sus informes salvo una acción de eliminación autorizada posterior.

Con autorización, probar solo un `page_view` y las interacciones `primary_cta_click` (`cta=discover`), `faq_open` (`faq=privacy`) y `social_click` (`network=youtube`); comprobar consentimiento, duplicados y ausencia de parámetros de URL, fragmentos, referente y datos personales. Revisar DebugView y Realtime inmediatamente. No crear eventos adicionales ni solicitar borrados sin autorización.

## Aprobaciones humanas concretas pendientes

- Ratificar legalmente el aviso de privacidad y el tratamiento/finalidad de GA4, la base/consentimiento, retención aplicable, proveedor/transferencias y derechos. El aviso continúa **BORRADOR NO RATIFICADO**; identidad legal/capacidad y domicilio publicable siguen por resolver según `docs/APROBACION_LEGAL_PENDIENTE.md`. No se vuelve a pedir el correo ya confirmado.
- Confirmar en la sesión oficial que Enhanced Measurement sigue apagada y que las redacciones configuradas persisten antes de cualquier evento real.
- Autorizar por escrito uno de los dos entornos de prueba indicados arriba. Sin ello, DebugView/Realtime permanece bloqueado para no añadir datos ficticios a la propiedad oficial.
- Dar aprobación independiente para configurar la variable Production, convertir cualquier PR en Ready, fusionar y desplegar. Ninguna de esas operaciones se ejecutó.

El proceso ARCO continúa **NO HABILITADO**; la eliminación remota continúa **NO OPERATIVA**. La primera publicación informativa y la activación de Analytics son gates distintos; esta actividad no cambia ninguno de los estados legales.

## Variable y procedimiento preparados (no aplicados)

Variable prevista, alcance **Production únicamente**:

```text
VITE_GA_MEASUREMENT_ID=G-MKN6YXXZ8Y
```

No se creó en Vercel ni en archivo local. Vite incorpora `VITE_*` al bundle durante la compilación: guardar la variable no altera un build existente, y un build posterior puede empezar a cargar la etiqueta después del consentimiento. Solo tras las ratificaciones anteriores y autorización explícita: (1) añadir variable Production; (2) revisión del diff/PR y CI; (3) autorización separada de Ready/merge/deploy; (4) verificar el deployment y que antes del opt-in no haya solicitudes, que opt-in produzca un único `page_view`, que revocación active `ga-disable` y pare envíos posteriores, y que una reaceptación reanude medición sin duplicados; (5) revisar DebugView/Realtime; (6) conservar evidencia sanitizada.

**Rollback preparado:** retirar la variable Production y reconstruir/republicar una versión sin el ID, o restaurar un deployment previamente validado sin GA4. Quitar la variable por sí solo no cambia el bundle que ya está servido. Verificar tras el rollback que el HTML/JS activo no carga gtag.js. No se ejecutó rollback ni deployment.

## Borrador de PR (no creado)

**Título:** `fix(analytics): block GA4 sends after consent revocation`

**Resumen:** activa `ga-disable-<Measurement ID>` al rechazar/revocar para bloquear envíos de medición posteriores y lo retira solo después de consentimiento afirmativo; añade regresiones Vitest/E2E con ID sintético. Sin cambios a dependencias, GA4 real, GTM, Vercel o contenido legal.

**Validaciones locales de este candidato:** Vitest 23/23 focal, Playwright sintético 2/2, lint, typecheck, build, SDD y diff check. CI remoto pendiente. El PR deberá permanecer Draft hasta aprobación. Push y cualquier Preview esperan autorización expresa; no se publicó esta rama.

## Referencias oficiales

- [Google: administrar la privacidad de Google tag y `ga-disable`](https://developers.google.com/tag-platform/security/guides/privacy)
- [Google: monitorizar eventos en DebugView](https://support.google.com/analytics/answer/7201382)
- [Google: eventos de Enhanced Measurement](https://support.google.com/analytics/answer/9216061)
- [Google: actualizar el consentimiento del usuario](https://developers.google.com/tag-platform/security/guides/consent)



## LANDING-ANALYTICS-003 — revalidación de entrega final — 2026-12-04

La ejecución final del candidato en `codex/landing-analytics-003-current`, basada en `origin/main` `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`, queda ampliada en `LANDING_FINAL_DELIVERY_20261204.md` y el paquete académico externo. Resultados actuales: Vitest 25/25; E2E general 27 PASS/7 SKIP/0 FAIL; E2E focal de Analytics/consentimiento/aislamiento 10/10 PASS en escritorio y móvil; lint, typecheck, build, SDD (45 requisitos LP-001 trazados), headers, auditoría npm completa/de producción y Gitleaks PASS. Lighthouse local 13.6.0: escritorio 100/100/100/100 y móvil 98/100/100/100 (Performance/Accessibility/Best Practices/SEO). Las pruebas sintéticas interceptaron o abortaron el cargador, no hubo tráfico a Google. La captura final observó cero solicitudes de Analytics.

La tabla anterior de LANDING-ANALYTICS-003 conserva su corte histórico. Los resultados nuevos corresponden al retest final indicado aquí. GA4 real, DebugView/Realtime, CI remoto, legal, elegibilidad Hobby y producción permanecen NOT_RUN o pendientes según su naturaleza; no hubo cambios externos.
