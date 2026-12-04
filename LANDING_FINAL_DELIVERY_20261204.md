# LANDING-FINAL-DELIVERY-001 — entrega académica local

**Fecha de corte:** 4 de diciembre de 2026
**Dictamen:** `READY_FOR_DELIVERY_LOCAL`
**Repositorio:** `rutitasrutitas-eng/LandingPage_Rutitas`
**Rama local:** `codex/landing-analytics-003-current`
**Base probada:** `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e` (`origin/main`)
**SHA del commit de entrega:** consta en el manifiesto SHA-256 del paquete externo, generado después del commit local.
**Costo adicional generado por esta tarea:** $0 MXN; no se usaron servicios pagados, recursos cloud, despliegues ni créditos.

## A. Dictamen ejecutivo

La candidata compila y pasa la regresión local disponible. La revocación de Analytics ahora activa `ga-disable-<Measurement ID>`, la reaceptación la libera solo tras consentimiento explícito, y la carga manual de `page_view` evita duplicados. La ubicación y eventos transmitidos por la implementación se limitan a rutas/valores cerrados; query, fragmento y referente se omiten. Las pruebas con `G-SYNTHETIC123` fueron interceptadas localmente y no llegaron a Google.

La entrega está preparada **solo para presentación, revisión y demostración local**. No equivale a `READY_FOR_PRODUCTION`, `ANALYTICS_VERIFIED` ni `PRODUCTION_DEPLOYED`. No se publicó esta rama, no hay CI remoto para ella y no se activaron GA4/GTM. El aviso permanece **BORRADOR NO RATIFICADO**, ARCO **NO HABILITADO** y la eliminación remota **NO OPERATIVA**.

## B. GitHub y estado del repositorio

- Remote: `https://github.com/rutitasrutitas-eng/LandingPage_Rutitas.git`.
- Base local/remota cotejada: `origin/main` `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`.
- El árbol de trabajo se creó en una rama independiente basada en esa base. `LANDING_013.diff`, el checkout de coordinación y sus evidencias no se modificaron.
- La rama de esta entrega no se publicó y no tiene PR remoto ni ejecución de CI; por tanto `PASS_CI = NOT_RUN`.
- GitHub leído el 2026-12-04 confirma que Landing PR #19 está **CLOSED / MERGED**, con merge commit `c391ce91085e8c2c42c24bcbbfbd8224bbe6877e` del 2 de diciembre. Las notas anteriores que lo muestran Draft son cortes históricos, no el estado vigente.
- Vercel leído en modo lectura: proyecto `landing-page-rutitas`, framework Vite, repo `rutitasrutitas-eng/LandingPage_Rutitas`; deployment productivo más reciente `READY` asociado a `main` y SHA `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`. El build candidato local no está en producción.
- El estado exacto del `Ignored Build Step` no se volvió a inspeccionar en este corte; existe evidencia histórica de `Only build production`. No se cambiaron ajustes Vercel.

## C. Cambios evaluados

La funcionalidad agregada a la candidata es acotada a Analytics/consentimiento:

- Bloqueo de envíos posteriores al rechazo/revocación mediante `window['ga-disable-' + measurementId]`.
- Reanudación al reaceptar explícitamente sin reinicializar la etiqueta ni duplicar `page_view`.
- `send_page_view: false`, configuración manual de una vista y `page_referrer` vacío/ignorado.
- `page_location` se limita a `/`, `/privacidad` y `/eliminar-cuenta`; query y fragmento se descartan.
- No se admiten UTM arbitrarios. La atribución de campañas queda **BLOQUEADA** hasta que se aprueben legalmente una taxonomía cerrada y valores permitidos.
- Pruebas negativas sobre query con correo sintético, fragmento, referente, eventos tras revocación, duplicados y GTM.

No se cambió `package.json` ni `package-lock.json`, no se tocó la interfaz legal, Vercel, Android, Backend, Azure, Atlas o Google Play. El inventario de archivos y el diff completo están en el paquete ZIP.

## D. Resultado de validaciones

| Validación | Estado | Resultado medido |
|---|---|---|
| `npm ci` | PASS previo en este worktree/lockfile | 233 instalados / 234 auditados; lockfile sin cambio. Aviso de esbuild documentado abajo. |
| `npm run lint` | PASS_LOCAL | Exit 0. |
| `npm run typecheck` | PASS_LOCAL | Exit 0. |
| `npm test -- --reporter=dot` | PASS_LOCAL | 25/25, 4 archivos. |
| `npm run test:e2e` general | PASS_LOCAL parcial | 27 PASS, 7 SKIP, 0 FAIL de 34. Seis pruebas requieren el ID sintético; una recarga del hero está acotada a Chromium de escritorio. |
| Playwright sintético focal | PASS_SYNTHETIC | 10/10 PASS, 0 SKIP/FAIL; Chromium escritorio y mobile-Chromium. Cargador GA interceptado/abortado. |
| `npm run build` | PASS_LOCAL | Vite 6.4.5. JS principal 264.58 kB / 81.97 kB gzip; CSS 21.48 kB / 5.48 kB gzip. Build copiado al paquete sin ID GA4. |
| `npm run sdd:verify` | PASS_LOCAL | 30 documentos; 45 requisitos LP-001, 14 LP-002, 8 LP-003, 9 LP-004 trazados. |
| `npm run test:vercel-headers` | PASS_LOCAL | 4 rutas legales con `X-Robots-Tag`; rewrite SPA preservado y sin regla noindex en Home. No verifica HTTP remoto. |
| `npm audit --audit-level=high` | PASS_LOCAL | 0 vulnerabilidades reportadas. |
| `npm audit --omit=dev --audit-level=high` | PASS_LOCAL | 0 vulnerabilidades reportadas en dependencias de producción. |
| Gitleaks 8.30.0 `dir --redact` | PASS_LOCAL | Árbol de trabajo aprox. 2.33 MB; sin hallazgos. El escaneo no imprime secretos. |
| `git diff --check` | PASS_LOCAL | Exit 0 antes del cierre; se repite al final y después del commit. |
| GitHub Actions para esta candidata | NOT_RUN | No hubo push/PR. No se afirma CI remoto. |
| Etiqueta GA4 real / DebugView / Realtime | NOT_RUN | No se usó el ID real ni se enviaron eventos a Google. |

**Aviso de instalación:** `npm ci` mostró que el `postinstall` de `esbuild@0.25.12` no fue aprobado por la política local. No se forzó su ejecución ni se debilitó la política. El typecheck y build de Vite sí pasaron; no se realizó actualización de dependencia.

## E. Analytics: disponibilidad frente a validación

Propiedad/flujo previamente identificado: `Rutitas`, Property ID `565238699`, Measurement ID `G-MKN6YXXZ8Y`. Esta tarea no volvió a verificar el perfil de cuenta ni modificó la propiedad. El ID de producción permanece vacío en `.env.example` y no se usó en pruebas ni en el build entregado. GTM permanece apagado.

| Métrica/evento | Estado | Nota |
|---|---|---|
| `page_view` | IMPLEMENTED / PASS_SYNTHETIC | Una vista manual por carga; no validada con etiqueta real. |
| CTA primario | IMPLEMENTED / PASS_SYNTHETIC | `primary_cta_click`; `cta=discover` y `cta=project`. Descubrir no genera un evento redundante. |
| FAQ | IMPLEMENTED / PASS_SYNTHETIC | `faq_open`; valor cerrado por sección. |
| Redes sociales | IMPLEMENTED / PASS_SYNTHETIC | `social_click`; red de lista cerrada. |
| Usuarios, nuevos/recurrentes, sesiones, tiempo de interacción | PARTIAL / NOT_VALIDATED | Informes estándar GA4 podrían producir estas métricas tras activación/consentimiento; no se comprobó recogida real. |
| Dispositivo/navegador/geografía aproximada | BLOCKED / NOT_VALIDATED | No se mide desde código propio; depende de configuración y tratamiento de GA4 que no se volvió a verificar. No usar hasta ratificación. |
| Fuente/medio/canal/UTM | BLOCKED | Se omiten referrer/query; sin taxonomía UTM legalmente aprobada no se conserva valor alguno. |
| Descargas/instalaciones | NOT_IMPLEMENTED | No hay enlace público de descarga confirmado. Un clic futuro no demostraría una instalación. |
| Profundidad de scroll | NOT_IMPLEMENTED | No hay evento propio; Enhanced Measurement no se confirmó en el corte actual. |

Consentimiento: en la primera visita no se carga la etiqueta; aceptar autoriza; rechazar/revocar detiene interacciones y `ga-disable`; reaceptar reanuda sin vista duplicada; preferencia persiste. Revocar impide envíos posteriores desde el cliente, pero no elimina información ya transmitida. La suite es simulada: no prueba comportamiento interno de Google tag ni procesamiento en GA4.

## F. Seguridad y privacidad

- npm audit no reportó vulnerabilidades; ello no demuestra riesgo cero.
- Gitleaks del árbol local no detectó secretos. La excepción puntual existente en `.gitleaksignore` corresponde al fingerprint documental de una frase histórica sobre SSO, revisada como falso positivo; no es una credencial. El historial de Git se escaneó en el corte previo y la actualización actual agrega solo código/documentación descritos.
- No se escanearon imágenes Docker: esta Landing se entrega como sitio estático y no se creó/escaneó imagen en esta tarea (`NOT_APPLICABLE`).
- El repositorio público no se reprodujo como entorno de producción desde esta rama. La superficie implementada es informativa; no tiene backend/API propia.
- Aviso: BORRADOR NO RATIFICADO. Responsable legal/capacidad, tratamientos y finalidades efectivos, proveedores/transferencias, retención por categoría, derechos y revisión final requieren ratificación humana.
- El buzón/contacto operativo no convierte el proceso ARCO en habilitado. No hay formulario/endpoint ficticio. Eliminación remota NO OPERATIVA.
- La página no ofrece viajes/reservas reales ni descarga pública de Android. Android permanece DEMO; Backend/infra reportada no constituye evidencia de tratamiento real por esta Landing.
- La aceptación escrita anterior del riesgo residual cubre los SHA expresamente indicados en su constancia; no se extiende automáticamente a este candidato nuevo.

## G. Rendimiento y accesibilidad

Lighthouse CLI 13.6.0 en `http://127.0.0.1:4173/` sobre el build local (no producción), 2026-12-04 08:46–08:47 UTC: escritorio Performance 100, Accessibility 100, Best Practices 100, SEO 100; móvil emulado 98/100/100/100. LCP 0.6 s escritorio / 2.4 s móvil, CLS 0 y TBT 0 ms. El perfil Lighthouse móvil emula Moto G Power 2022 y throttling Lighthouse; escritorio usa perfil emulado de escritorio. No son dispositivos físicos ni garantía de campo.

Las pruebas Playwright revisan teclado, aislamiento de modales, foco visible, aumento de texto, rutas directas, tamaños móviles, carga/decode del hero, FAQ y enlaces. Estas verificaciones y la puntuación automática no equivalen a una certificación completa de WCAG 2.2 AA.

## H. Integración Android/Backend

La Landing funciona de forma independiente y estática; no llama al Backend. Android se describe como DEMO y la página no presenta reservas/viajes multiusuario, eliminación remota ni instalación pública como servicios operativos. La coordinación reportó infraestructura Backend en Azure/Atlas y endpoints; esta entrega no comprueba runtime, tráfico de usuarios, tratamientos, worker de eliminación ni continuidad. No se modificó Android/Backend.

## I. Producción y activación

La URL pública existente es [https://landing-page-rutitas.vercel.app/](https://landing-page-rutitas.vercel.app/). Vercel API de solo lectura reportó el 2026-12-04 último deployment productivo `READY` desde `main` SHA `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`; la versión candidata de esta rama no está publicada. No se inició Preview, build Vercel, deployment, cambio de variables ni configuración.

El flujo de publicación, revisión, smoke test y rollback está en `PROCEDIMIENTO_PUBLICACION_ROLLBACK.md` dentro del paquete. Requiere autorización independiente, revisión de elegibilidad Hobby/costos, decisiones legales y CI del SHA publicado. La configuración de `VITE_GA_MEASUREMENT_ID=G-MKN6YXXZ8Y` se describe solo como propuesta Production; guardarla modifica el próximo build. No se aplicó. GA4/GTM permanecen desactivados.

## J. SDD y archivos

Se actualizan `spec.md` (LP-REQ-046), `tasks.md`, `checklist.md`, `docs/matriz-trazabilidad.md`, `docs/pruebas.md` y `Memoria.md`; `LANDING_ANALYTICS_003_PREPARACION.md` conserva el corte anterior y añade esta revalidación. La lista exacta de archivos fuente/diff y su SHA-256 se adjunta al paquete.

## K. Evidencias

El paquete local externo `C:\Users\rafle\.codex\deliveries\LANDING_FINAL_20261204.zip` incluye capturas, build estático, logs, JSON Lighthouse, auditorías, pruebas, diff binario y manifiesto SHA-256. No incluye `node_modules`, secretos, cookies, archivo `.env`, credenciales, datos personales, `LANDING_013.diff` ni evidencia histórica ajena.

## L. Costos

Esta tarea no contrató servicios, activó facturación, creó recursos, desplegó, envió Analytics ni consumió créditos de nube/IA. Se usaron localmente herramientas y registros públicos. El estado de facturación integral no se volvió a auditar en este corte; por eso no se promete gratuidad futura ni se afirma que todos los consumos de cuenta sean cero. Ningún cargo adicional fue iniciado por estas acciones.

## M. Pendientes reales

1. **LEGAL:** ratificar el aviso y el alcance de datos/finalidades/proveedores/retención, identidad legal y derechos; afecta la publicación del aviso y cualquier Analytics real.
2. **ANALYTICS:** verificar en la propiedad oficial los controles actuales (Enhanced Measurement/redacciones), decidir campaña/UTM, autorizar un entorno aislado o eventos de prueba y obtener evidencia real DebugView/Realtime; necesario solo para activar GA4.
3. **AUTHORIZATION / EXTERNAL_DEPENDENCY:** coordinar elegibilidad Hobby y revisar que la configuración de Preview/`Only build production` continúe igual antes de push; no se verificó de nuevo el control exacto.
4. **CI:** publicar la rama solo con autorización explícita vigente y revisar GitHub Actions para el nuevo SHA; en este momento NOT_RUN.
5. **PUBLICACIÓN:** decisión humana de publicar versión informativa; el cierre local no concede permiso de merge/despliegue.
6. **ARCO / Android:** no afecta la demo local informativa si no se ofrecen cuentas ni tratamiento de usuarios reales; sí afecta cualquier distribución/operación que exija eliminación de cuentas.

## N. Próxima decisión humana

La entrega local está lista para revisión académica. Para avanzar a GitHub/Vercel se requiere una autorización explícita para publicar esta rama y revisar la Preview/CI; para producción se requieren además aprobación legal aplicable y autorización de publicación. GA4 necesita gates separados y seguirá apagado mientras falten. No se solicita ninguna acción humana para ejecutar la demo local de esta entrega.
