# Checklist de aceptación — LANDING-001

- [x] Se conserva la portada existente, su paleta, logos, mockup y modales; capturas locales revisadas.
- [x] `/privacidad` y `/eliminar-cuenta` cargan directamente y al recargar en pruebas locales.
- [x] Footer muestra enlaces de privacidad y eliminación.
- [x] Aviso de privacidad incluye todos los rubros pedidos y está marcado como borrador no ratificado.
- [x] Los hechos desconocidos se indican como pendientes; no se inventan datos ni medidas.
- [x] Página de eliminación describe el bloqueo real; no tiene formulario ni endpoint simulado.
- [x] GA4 queda desactivado sin Measurement ID válido y consentimiento explícito; integración real pendiente de configuración/verificación.
- [x] Pageview manual sin duplicado automático; no se incluyen PII ni query strings.
- [x] Google Play no muestra enlace ni QR funcional sin URL oficial válida.
- [x] `.env.example` contiene nombres de variables opcionales sin valores reales.
- [x] Rutas legales se probaron en móvil; modal probado con teclado. Movimiento reducido conserva reglas existentes de la landing.
- [x] Scripts de calidad y pruebas ejecutados; resultados en `docs/pruebas.md`.
- [x] Workflow de Pull Request definido con permisos mínimos y artefactos; falta su ejecución en GitHub y exigir el check en protección de rama.
- [x] Auditoría npm ejecutada; el escaneo Gitleaks local no se pudo ejecutar y está configurado en CI.
- [x] Estado al checklist inicial (2026-11-05): Constitución `PENDIENTE_RATIFICACION`; coordinación la ratificó técnicamente el 2026-11-25, conservando sus principios.
- [x] No se hicieron commits, push, cambios remotos de Vercel ni despliegue productivo.

## LANDING-005 — presentación (verificado localmente)

- [x] El copy presenta una propuesta universitaria y un piloto previsto, no un servicio operativo confirmado.
- [x] Los modales explican los tres pasos, el proyecto y límites actuales de seguridad/funciones.
- [x] Diez preguntas frecuentes usan `details/summary` y se verificaron con teclado en Chromium desktop/móvil.
- [x] Metadatos OG/description no prometen QR ni descarga no disponibles; Playwright confirma el favicon y las siete resoluciones.
- [x] `npm ci`, lint, typecheck, Vitest 17/17, Playwright 16 pass/2 skip, build, SDD, audit y diff whitespace: exit 0. Detalle en `docs/REPORTE_LANDING_005.md`.
- [ ] Autorización del piloto UTTT, disponibilidad pública de la app y cualquier promesa de seguridad siguen sujetas a decisión humana.

- [x] LANDING-006: integrar diseño de privacidad recibido sin alterar Home ni la función de eliminación informativa.
- [x] LANDING-006: distinguir el sitio, DEMO local y capacidades previstas; cotejar ramas/SHA Android/Backend sin afirmar tratamiento productivo.
- [x] LANDING-006: pruebas de secciones/anclas, navegación por teclado, enlaces y siete viewports; consentimiento Analytics probado aparte con ID sintético.
- [x] LANDING-006: actualizar Memoria, matriz, pruebas y documentación de validación legal; aprobación legal sigue pendiente.
- [x] LANDING-006: cotejar Backend `main` y Android feature branch con SHA; separar código observado, DEMO local y operación no confirmada.
- [x] LANDING-006: explicar categorías y capacidades con distinción local/remota y dependencia de integración Android–Backend.
- [x] LANDING-006: diferenciar baja DEMO local de eliminación remota, conservar ruta informativa y no agregar formulario.
- [x] LANDING-006: suite E2E Playwright sintética completa 18/18; solicitudes a Google interceptadas en la prueba dedicada.
- [ ] LANDING-006: aprobación legal, canal de privacidad, datos/plazos/proveedores reales y borrado remoto siguen pendientes.
- [x] LANDING-007: carga directa y reload del hero esperan `complete`, `naturalWidth > 0`, `decode()` y dimensión visible; se revisó la nueva captura desktop.
- [x] LANDING-007: se cotejaron PR Android #9/#10 abiertos y Backend PR #6 fusionado; se separaron tests simulados de las pruebas reales contra servidor, que siguen pendientes.
- [x] LANDING-007 histórico: el audit registró 11 hallazgos high mientras `GHSA-fc5q-39xc-vjpf` estaba activo; GitHub retiró el advisory el 2026-11-18 porque no era un problema de seguridad. No se hizo downgrade.
- [x] LANDING-008 preparación: ejecutados `npm audit --json`, `npm audit --omit=dev --audit-level=high`, `npm ls picomatch --all` y búsqueda del bundle de producción.
- [x] LANDING-008 preparación: GHSA y npm registry vigentes revisados; latest sigue en 4.0.7, advisory sin versión patched; no se modificaron dependencias ni se ocultó el resultado.
- [x] LANDING-008 pendiente histórico supersedido: ya no se requiere fix/aceptación por el advisory retirado; mantener auditoría de CI para avisos distintos.

## LANDING-008 — preparación local para revisión GitHub

- [x] Borrador de PR preparado con base `main` y head `feature/landing-integracion-final-local`; no publicado.
- [x] Historial LANDING-004/005/006 preservado y el diff de revisión compara contra `main`.
- [x] Reporte de seguridad y resultado fallido de `npm audit` incluidos íntegros; el riesgo residual requiere aceptación humana antes de cualquier release.
- [x] Checklist Vercel identifica verificaciones administrativas y el posible efecto del primer push; ninguna configuración remota fue modificada.
- [x] ZIP incluye reporte, capturas, diff, borrador PR, checklist, resultados, SHA y bloqueos.
- [x] CI, push, PR, merge, Preview y despliegue permanecen sin ejecutar por instrucción.
- [x] Reconciliación documental de LANDING-017: GHSA-fc5q-39xc-vjpf retirado; `npm audit --json` actual reporta 0. Ver `LANDING_017_PUBLICACION_OFICIAL.md`.
- [x] Auditoría de costo cero Vercel documenta observaciones, precios públicos y límites de evidencia; no hizo llamadas, instalaciones, cambios, despliegues ni commits.
- [x] Diagnóstico del conector oficial registra `list_teams=[]`, errores 403 de equipo/proyecto y 404 al solicitar consentimiento; no se intentó una vía alternativa.
- [ ] Completar las secciones de cuenta no verificadas con capturas manuales de Billing, Usage, AI Gateway budgets/credits y Project Git/Protection sin datos sensibles.

## Actualización de privacidad por coordinación — 2026-11-17

- [x] `/privacidad` mantiene la etiqueta de borrador no ratificado e incorpora Equipo de Rutitas como responsable operativo y `rutitas.rutitas@gmail.com` como contacto proporcionado.
- [x] El objetivo de conservación de hasta 2 meses se presenta como previsto, sujeto a revisión técnica/legal y sin afirmar implementación.
- [x] Se separa Vercel (hosting observado) del código/servicios cuya operación no fue confirmada y de los proveedores contemplados; política de costo adicional autorizado: $0 MXN, sin afirmar que los servicios sean gratuitos.
- [x] `/eliminar-cuenta` explica el plan futuro Android + Backend y la dependencia de implementación y validación por Mark y Ame; no hay formulario ni eliminación remota operativa.
- [x] Lint, typecheck, unitarias 17/17, Playwright 19 passed/1 skip, build y SDD ejecutados localmente; detalle en `docs/pruebas.md`.
- [ ] Confirmar identidad legal completa/domicilio, tratamientos y proveedores efectivos, atención/procedimiento del correo, validar retención con revisión técnica/legal y completar revisión legal final.
- [ ] Mark y Ame implementan y validan la eliminación remota antes de ofrecerla como funcional.

## LANDING-010 — consolidación local

- [x] Se inspeccionaron rama, HEAD, diffs y archivos sin seguimiento; solo se incluyeron cambios LANDING-008/009 identificados.
- [x] Validaciones locales, auditoría de dependencias y SDD registran resultados reales; no se instalaron paquetes.
- [x] Búsqueda local de patrones de secretos sin exponer valores; Gitleaks no está disponible y no se instaló.
- [x] Commits locales dentro del alcance de autorización, sin push ni otra acción remota.
- [x] Reporte `LANDING_010_RELEASE_READINESS.md` contiene hashes de commits, riesgos, bloqueos y estado de Vercel.
- [x] La política `$0 MXN` se conserva: sin AI Gateway, créditos, cambios de Vercel ni despliegues.

## LANDING-011 — seguridad y control de publicación — 2026-11-18

- [x] Verificados `npm audit --json` (11 High, exit 1), audit omit-dev (0, exit 0), `npm ls picomatch --all` y bundle reconstruido sin cadenas del paquete.
- [x] Verificado en Edge: proyecto Git conectado, production branch `main`, Ignored Build Step `Automatic`, opción PR-only disponible/no aplicada, Require Log In activo/Standard Protection y sin excepciones visibles.
- [x] Documentados escenarios push/PR y límites económicos; recomendación de mantener push detenido bajo política $0 MXN. Sin llamadas AI, instalaciones o cambios remotos.
- [x] El riesgo histórico de GHSA-fc5q-39xc-vjpf dejó de ser un hallazgo activo al retirarse el advisory el 2026-11-18; la auditoría LANDING-017 reporta 0. Otros hallazgos siguen sujetos al audit de CI.
- [ ] Confirmación administrativa del estado habilitado de Preview Branch Tracking y de un control efectivo de costo antes de publicación.
- [x] `npm run sdd:verify` (30 documentos, 22/14/8/9 requisitos trazados) y `git diff --check` exit 0 tras esta edición documental.
- [x] No hubo push, PR, merge, Preview, despliegue, cambio remoto ni commit para LANDING-011.

## LANDING-012 — configuración controlada de Vercel — 2026-11-18

- [x] En Edge se confirmó el proyecto/equipo, el repositorio conectado y la rama de producción `main`.
- [x] Único ajuste: `Ignored Build Step` `Automatic → Only build production`; guardado y persistido al recargar.
- [x] `Require Log In` y `Standard Protection` siguen activos; no hubo configuración de otra sección.
- [x] `.github/workflows/quality.yml` local no tiene `push`; conserva PR a `main`/`feature/landing-001-compliance`, `workflow_dispatch` y `npm audit`.
- [x] No se inició deployment ni se hizo push, PR, merge, commit, instalación o consumo de créditos.
- [ ] No se hizo prueba de push; el efecto esperado no está demostrado experimentalmente.
- [ ] Revisar riesgo de cuotas: deployments cancelados por Ignored Build Step pueden contar para cuotas; el ajuste no garantiza costo adicional cero.
- [ ] Ratificación SDD y revisión legal del aviso siguen pendientes antes de release. La actualización de `picomatch` se registra en LANDING-017 y no figura como bloqueo vigente.

## LANDING-013 — eliminación programada de cuentas — 2026-11-18

- [x] `/privacidad` conserva el estado **BORRADOR NO RATIFICADO** y separa la conservación general prevista de hasta 2 meses de los 7 días de recuperación.
- [x] `/eliminar-cuenta` explica la ruta Android futura, la solicitud web propuesta, el inicio de los siete días solo tras confirmación del Backend, el bloqueo de acceso normal, cancelación futura, eliminación definitiva, excepciones documentadas y respaldos por validar.
- [x] Correo `rutitas.rutitas@gmail.com` no se declara como canal de eliminación operativo; correo no prueba identidad ni inicia el plazo. No se solicita información sensible ni se implementa formulario o endpoint.
- [x] UT-LP-003/004 17/17; E2E de Landing 19 passed/1 skipped intencional en mobile; lint, typecheck, build y SDD aprobados localmente.
- [ ] Mark y Ame implementan y validan el flujo Android/Backend; confirmación del Backend inicia el plazo y ejecución de borrado debe tener evidencia.
- [x] Coordinación confirma que Mark, Ame, Ulises y la coordinación atenderán conjuntamente los mensajes recibidos en el correo oficial; la responsabilidad compartida no habilita aún el proceso.
- [ ] Asignar internamente una persona responsable por solicitud y aprobar el proceso de verificación, seguimiento, cancelación y confirmación antes de habilitar el canal web.
- [ ] El sitio es solo un recurso informativo local; hasta disponer de solicitud web funcional y validada, no presentar cumplimiento operativo de Google Play ni desplegar estas instrucciones.
- [x] Estado previo de `picomatch` actualizado en LANDING-017: advisory retirado, audit 0; la auditoría de LANDING-013 no había vuelto a ejecutar npm audit y se conserva como evidencia histórica.

- [x] El texto de ambas páginas públicas usa solo «Equipo de Rutitas» y `rutitas.rutitas@gmail.com`; no publica nombres individuales. La prueba unitaria comprueba esta condición.

## LANDING-014 — Analytics, redes, SEO y Search Console — 2026-11-19

- [x] GA4 conserva consentimiento afirmativo, rechazo y revocación; una prueba Playwright con `G-SYNTHETIC123` intercepta localmente `googletagmanager.com`, comprueba un único `page_view`, señales publicitarias desactivadas y ninguna solicitud exterior efectiva.
- [x] No se configuró el Measurement ID entregado en `.env.local`, Vercel ni prueba real; no se enviaron eventos, no se añadió GTM y no hubo consumo de créditos.
- [x] Footer muestra cinco SVG locales con contraste blanco sobre navy; los cinco enlaces (Facebook, Instagram, YouTube, X y TikTok) usan HTTPS. La página pública del canal de YouTube responde 200, muestra el título «Rutitas UTTT» y el ID coincide; el avatar no se confirmó visualmente.
- [x] HTML inicial define canonical/description/Open Graph/X para portada; rutas SPA actualizan metadatos y privacidad/eliminación usan `noindex,follow` después de ejecutar JS. El sitemap solo declara la portada; robots referencia el sitemap.
- [x] Search Console HTML se copió desde Downloads sin alterar bytes; SHA-256 coincide entre origen, `public/` y `dist/`. Preview local devolvió HTTP 200 y el cuerpo exacto. No se hizo verificación remota ni publicación.
- [x] Vitest 19/19; Playwright 27 passed/5 skips intencionales y prueba GA sintética dirigida 1/1; lint, typecheck, build, SDD, `npm audit --audit-level=high` y `git diff --check` exit 0.
- [ ] CI remoto, despliegue, publicación de sitemap y Search Console requieren autorización posterior. Las metas de rutas legales dependen de JavaScript; el HTML estático de fallback contiene metadatos de portada y no garantiza `noindex` universal para crawlers sin JS.
- [x] LANDING-017 verificó la retirada de `GHSA-fc5q-39xc-vjpf` y repitió `npm audit --json` (0 vulnerabilidades); no se modificaron dependencias.
- [x] `vercel.json` declara `X-Robots-Tag: noindex, follow` para las cuatro variantes de rutas legales y conserva el rewrite SPA; `npm run test:vercel-headers` valida localmente rutas, valores, Home y rewrite. No hay prueba HTTP de Vercel: requiere autorización de publicación y verificación posterior.
- [ ] No declarar efectividad en crawlers sin JavaScript hasta que una respuesta HTTP autorizada confirme el header en las cuatro rutas sin iniciar despliegues no aprobados.
- [x] LANDING-015 se consolidó en cinco commits locales trazables; diff-check y estado final registrados en `LANDING_015_CONSOLIDACION_FINAL.md`. Push/PR/merge/deployment no ejecutados.
- [x] LANDING-014 update: YouTube es el quinto enlace HTTPS. Canal responde 200, metadatos «Rutitas UTTT» y mismo ID; no se verificó visualmente el avatar. Ver inventario para el diff completo y conciliación del audit.

## LANDING-020 — GA4, SEO y titularidad (local)

- [x] LP-REQ-030 y tareas L20 trazadas antes del cambio funcional.
- [x] La cuenta oficial aparece como Administradora efectiva de GA4. Medición mejorada apagada; ocultación de correo y 17 claves de query guardada tras confirmación de coordinación.
- [x] GTM: la cuenta oficial ya tenía rol de administradora; contenedor muestra cero cambios/etiqueta no instalada.
- [x] Propiedad URL-prefix de Search Console creada bajo la cuenta oficial; el archivo de verificación nuevo se añadió localmente y el anterior se conserva. Sigue sin verificar porque el sitio publicado aún no sirve el nuevo archivo.
- [x] Eventos `primary_cta_click`, `faq_open` y `social_click` usan solo acciones existentes, consentimiento afirmativo y parámetros estáticos; Vitest comprueba la integración sin PII.
- [x] JSON-LD `WebSite` factual, metadatos estáticos, sitemap/robots y archivo de verificación GSC conservados; build local confirma su inclusión. Las páginas legales conservan `noindex,follow`.
- [x] Validaciones locales: lint, typecheck, Vitest 21/21, Playwright 27 aprobadas/5 omitidas intencionalmente, GA sintético E2E 1/1, build, SDD, audit 0 vulnerabilidades, headers y diff-check aprobados.
- [x] Constitución SDD ratificada por coordinación el 2026-11-25. Excepción única LANDING-020 autoriza commit, push solo a `feature/landing-020-ga4-seo`, PR a `main` y CI; no autoriza merge, Production, cambios Vercel ni activación GA4/GTM.
- [x] Lighthouse local contra build: desktop Performance 98, Accessibility 100, Best Practices 100, SEO 100; mobile 81, Accessibility 100, Best Practices 100, SEO 100. Se mejoró descubrimiento de hero y formato/tamaño de logo sin dependencias nuevas.
- [x] Archivo GSC nuevo servido en Vite Preview local con HTTP 200 y cuerpo exacto (53 bytes, SHA-256 registrado); producción aún no verificada porque no hubo despliegue de este cambio. Sitemap/indexación pendientes de verificación publicada.
- [ ] Ads, Google Signals y retención de eventos no se revisaron exhaustivamente en la consola; siguen pendientes antes de activar GA4. La revisión legal también bloquea activación y publicación productiva.

## LANDING-017 — publicación controlada — 2026-11-19

- [x] `origin/main` y HEAD coinciden con las referencias autorizadas; los cambios de trabajo anteriores y artefactos locales se preservaron.
- [x] Advisory `GHSA-fc5q-39xc-vjpf` verificado en GitHub como retirado/no es un problema de seguridad; audit actual exit 0/0; árbol de dependencia registrado sin cambiar paquetes.
- [x] Actualizadas evidencias de LANDING-011/016, documentación de seguridad, matriz, checklist y memoria sin borrar la salida High histórica.
- [ ] Vercel plan, cuotas/cargos/créditos, `Only build production`, rama y protecciones quedaron NO VERIFICADOS por 403 del conector y bloqueo de Computer Use al no poder identificar la URL de Edge.
- [ ] Push/PR/CI/deployment no ejecutados. Requieren completar el gate económico Vercel; release conserva pendientes legales, SDD y operativos.

## LANDING-021 — privacidad candidata y consentimiento — 2026-11-25

- [x] Candidata conserva la identidad comunicada por coordinación y omite el domicilio personal hasta contar con autorización expresa vigente; se conserva «BORRADOR NO RATIFICADO». La inclusión no es ratificación legal.
- [x] Distingue Landing informativa, Android `DEMO_MODE=true`, siete endpoints Backend reportados en Azure/Atlas, tratamiento efectivo no comprobado, viajes/reservas no operativos y eliminación remota pendiente.
- [x] Contacto oficial y atención conjunta del Equipo de Rutitas documentados; se recomienda responsable por solicitud. Procedimiento ARCO propuesto en `docs/LANDING_021_PRIVACIDAD_ARCO.md`; sigue no aprobado ni operativo.
- [x] Política general de hasta 2 meses permanece propuesta; plazo futuro de recuperación de 7 días empieza solo tras confirmación del Backend de solicitud validada.
- [x] GA4 ID de producción vacío y GTM desactivado; código actualiza el consentimiento al reaceptar sin recarga y bloquea eventos propios cuando estado `denied`.
- [x] Validación afectada: Vitest 23/23; E2E sintética 2/2 (Chromium/mobile-Chromium); lint, typecheck, build, SDD (30 docs; 32 requisitos LP; trazabilidad 14/8/9), y `git diff --check` aprobados. npm audit no repetido al no cambiar dependencias; CI pendiente.
- [ ] Inspeccionar en GA4 retención/reset, Signals, personalización, datos del usuario y recolección; bloqueado por falta de navegador Edge controlable. No activar nada mientras no se revise.
- [ ] CI de GitHub del nuevo SHA: no hay ejecución. PR #15 fue cerrado/fusionado externamente a las 20:49:51 UTC desde el SHA anterior `0a236f2` hacia `887486d`; el commit L21 `38f689d` quedó en la rama después del merge y no está en `main`. Se requiere decisión humana para continuar la revisión; no crear otro PR ni hacer otro push en esta tarea.
- [ ] Ratificación humana/legal de carácter del responsable, tratamientos, finalidades/bases, proveedores/transferencias, retención, ARCO y aviso final.
- [ ] Mark y Ame implementan/prueban eliminación remota; no se ofrece canal por email como operativo.
- [ ] No merge, producción, GA4/GTM, cambios Vercel ni gastos adicionales en esta tarea.

## LANDING-FINAL-001 — validación de entrega (2026-11-30)

- [x] Se creó `feature/landing-final-001` desde `origin/main` actualizado; `LANDING_013.diff` y `evidence/` permanecen fuera del staging.
- [x] El aviso candidato conserva «BORRADOR NO RATIFICADO», no publica domicilio y diferencia Backend reportado/desplegado de tratamiento efectivo, Android DEMO y funciones no operativas.
- [x] GA4 reabierto en modo lectura bajo la cuenta oficial: retención evento/usuario 2 meses; reset, Signals, datos de usuario, personalización 0/307 regiones, ubicación/dispositivo granular y medición mejorada apagados; redacción de correo y 17 claves activa. Flujo sin recogida/datos; ID real no configurado localmente ni en variables Vercel.
- [x] Search Console, cuenta oficial: panel muestra sitemap correcto y 1 página indexada; no se volvió a enviar sitemap ni se solicitó indexación.
- [x] Vercel: equipo Hobby, repositorio correcto, `Only build production`, `Require Log In`/Standard Protection activos para dominios no personalizados, sin variables de entorno del proyecto. La URL `.vercel.app` no se ha verificado accesible públicamente sin sesión.
- [x] `cross-spawn` transitivo de ESLint actualizado solo en `package-lock.json` de 7.0.6 a 7.1.2; `npm audit --audit-level=high` reporta 0. No se usa excepción de audit.
- [ ] La consulta actual de facturación completa no está disponible; no afirmar que el gasto real total de la cuenta sea cero. Antes de un deployment, confirmar el gate económico en Vercel.
- [ ] Publicación requiere identificar al responsable jurídico y completar/revisar tratamientos, finalidades, proveedores/transferencias, retención y procedimiento ARCO; revisión legal final y firma humana de riesgo residual.
- [x] Estado al corte 2026-11-30: acceso público no comprobado y posible cambio de protección sin ejecutar. **Supersedido por la prueba anónima del 2026-12-01:** el dominio productivo responde 200 sin iniciar sesión; no se cambió configuración. Ver checklist de continuación abajo.

## LANDING-FINAL-001 — continuación de cierre (2026-12-01)

- [x] `https://landing-page-rutitas.vercel.app/` comprobado sin sesión: HTTP 200 y título esperado. `/privacidad` y `/eliminar-cuenta` también devuelven HTTP 200; el shell SPA requiere JavaScript para el contenido, confirmado previamente en ventana privada.
- [x] Proyecto leído sin cambios: SSO protection enabled, password protection disabled, no variables visibles. El dominio productivo es público; no se cambió `Require Log In`.
- [x] Deployment de `4c33a7f…`: `CANCELED`, target null, eventos de build vacíos. No hay Preview activa para probar su protección. Producción actual: `READY` desde `main` `e869bd2…`; la rama candidata no está desplegada.
- [x] CI del PR #19 para `4c33a7f…` PASS (run 46587348017). El PR permanece Draft.
- [x] CI del commit correctivo `4b0585f…` PASS (run 46592774063); Gitleaks y todos los pasos posteriores finalizaron success. El deployment Vercel ligado a este SHA fue omitido por `Only build production` (`CANCELED`, sin eventos de build); no hay Preview.
- [x] CI más reciente del SHA documental `5ef347b…` PASS (run 46593510017). Vercel omitió la compilación de rama por `Ignored Build Step` (deployment cancelado, cero eventos de build).
- [x] Prueba de consentimiento con ID sintético: E2E Chromium 1/1 y Vitest focal 5/5; solicitudes a proveedores bloqueadas o sintéticas, sin ID real.
- [x] Lectura administrativa en Edge/sesión oficial (2026-12-01): Hobby Active, sin método de pago y sin facturas; AI Gateway $0.00 / Auto-reload Off; uso de 30 días debajo de las cuotas Hobby observadas; Priority projects y Microfrontends sin proyectos, Custom Environments 0, add-ons toggles apagados. API de cargos sigue `costs_not_found`, así que no certificar ledger total vacío ni cero gasto acumulado.
- [ ] Coordinación debe confirmar que el uso universitario cumple las condiciones personales/no comerciales de Hobby. La evidencia no garantiza que uso futuro, cambios de plan/add-ons o servicios externos no generen cargos.
- [ ] Completar la hoja de aprobación legal, ratificar aviso y aprobar/operar ARCO. La eliminación remota permanece no operativa.
- [ ] Firmar o rechazar la constancia de aceptación del riesgo residual. CI y audit sin vulnerabilidades no equivalen a riesgo cero.
- [ ] Mantener PR #19 Draft; no merge, GA4/GTM ni despliegue hasta cerrar gates.
- [ ] Eliminación remota sigue no operativa; Android continúa DEMO; reservas y viajes multiusuario no se ofrecen.

## LANDING-FINAL-001 — cierre de bloqueos documentales (2026-12-01)

- [x] Constancia de riesgo actualizada al SHA `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834` y CI `46595161348` (`success`); firma/decisión humana sigue pendiente.
- [x] Excepción `.gitleaksignore` cotejada con el contenido del commit histórico: únicamente texto de configuración booleana, sin credencial; excepción exacta y no global; Gitleaks aprobó en el CI del head actual.
- [x] Inventario Backend actualizado a `main` `9b32a119defcea1b559ee201a178c032142e3415`: DELETE-001 code merged (#7), contrato recurrente no implementado (#12), Maps mock (#13). Se distingue código de despliegue/uso público/tratamiento real.
- [x] Hoja legal reducida a ratificaciones pendientes; identidad candidata y contacto `rutitas.rutitas@gmail.com` se registran como información ya proporcionada, sin solicitarlos de nuevo. El aviso sigue BORRADOR NO RATIFICADO.
- [x] Términos Hobby actuales revisados: §4 limita uso a personal/no comercial. La elegibilidad del equipo/proyecto académico no queda resuelta por la pantalla Hobby ni por el uso dentro de cuotas; consulta exacta a soporte documentada, no enviada.
- [ ] Mark debe reconciliar la SDD DELETE-001 que aún señala “no iniciado/no ejecutado” con el código fusionado, confirmar SHA/worker en Azure y si hubo tratamiento real (sin datos personales).
- [ ] Confirmación de elegibilidad Hobby o respuesta escrita de soporte; aceptar solo si no requiere gasto/cambio de plan.
- [ ] Ratificación legal final basada en tratamientos y proveedores comprobados.
- [ ] Aceptación o rechazo escrito y verificable de coordinación para la constancia de riesgo residual vigente.
- [ ] Mantener PR #19 Draft, GA4/GTM inactivos, protecciones Vercel actuales y sin merge/producción hasta cumplir los gates.

### Continuación productiva condicional — 2026-12-01

- [x] CI del head `0b6bb4413216e6c969af653bbee42491fe50c1cb` terminó `success` en run `46594135497`, incluidos Gitleaks, SDD, lint, typecheck, build, Vitest, Playwright y audit.
- [x] El deployment Vercel del head quedó `CANCELED`, target nulo, por `Only build production`; no hubo Preview compilada. No se cambió configuración.
- [x] La URL productiva respondió HTTP 200 sin sesión; el contenido de esta rama no está desplegado.
- [x] Se actualizó la descripción del PR #19 usando la sesión de GitHub en Edge/Brave después del 403 del conector; el PR permanece Draft.
- [ ] Coordinación confirma que el uso universitario es no comercial y compatible con Hobby; la API de cargos no permite revisar el ledger (`costs_not_found`).
- [ ] Ratificación del texto y tratamiento legal por persona responsable; el aviso sigue BORRADOR NO RATIFICADO y el canal ARCO/remoto no está operativo.
- [ ] Firma humana de aceptación/rechazo del riesgo residual para el SHA evaluado; resultados CI/audit no significan riesgo cero.
- [ ] GA4 real, Ready, merge y producción solo después de cerrar los gates anteriores; GTM permanece apagado.

### Adenda de coordinación final — MAPS-001 / separación de tracks (2026-12-01)

- [x] Verificado en GitHub: Backend PR #19 MAPS-001 merged (`e1ea487…`), CI #91 success; Backend PR #20 conciliación DELETE-001 merged (`7244b16…`), CI #92 success.
- [x] Registrado por separado el reporte de coordinación sobre Azure/Atlas y siete endpoints técnicos. No se declaró que los SHA de esos PR estén desplegados, que todas las operaciones sean públicas o que exista procesamiento personal efectivo.
- [x] Actualizados los documentos de privacidad: DELETE-001 en código y SDD reconciliada, pero worker/runtime/end-to-end no acreditados; `/eliminar-cuenta` sigue indicando que no está operativo.
- [x] Separados LANDING-FINAL-001 (técnico/informativo), LANDING-LEGAL-001 (ratificación y ARCO) y LANDING-ANALYTICS-001 (activación real, mantenida apagada).
- [ ] Coordinación confirma elegibilidad del proyecto académico bajo Hobby sin aceptar un plan/add-on; respuesta de soporte si persiste duda.
- [ ] Responsable ratifica aviso, responsable/capacidad, tratamientos/finalidades, proveedores/transferencias, conservación/excepciones y ARCO operativo.
- [x] Coordinación aceptó por escrito el riesgo técnico residual en LANDING-RELEASE-001 (2026-12-01); aceptación no equivale a riesgo cero, aprobación legal ni autorización de release.
- [ ] Mantener Landing PR #19 como Draft hasta cerrar estos gates. Sin GA4/GTM, cambios Vercel ni uso de créditos.

### Continuación administrativa — LANDING-FINAL-001 (2026-12-01)

- [x] Preparar la consulta Hobby y registrar el bloqueo: sesión de ayuda mostraba otra cuenta; términos limitan tickets Hobby a facturación/login; sin caso ni respuesta. Canal recomendado: foro comunitario con cuenta oficial.
- [x] Documentar flujo ARCO, cuatro plantillas y recorrido de escritorio enteramente ficticio; pruebas operativas de canal/identidad/producción NO EJECUTADAS; estado NO HABILITADO.
- [x] Incorporar reporte Ulises (Azure West US 2, Atlas AWS `us-east-1`, backups inactivos según última evidencia, imagen `v1` del 2026-11-19) y sus límites; SHA runtime y hechos operacionales de Mark aún pendientes.
- [x] Actualizar constancia de riesgo: código `dd74b37…`, CI #51 `46704372665` en commit documental `003ab91…`; coordinación aceptó por escrito el riesgo técnico acotado en LANDING-RELEASE-001 (2026-12-01), sin equivalencia a riesgo cero ni aprobación legal.
- [x] Consolidar decisiones en hoja única; no repetir identidad/contacto ni divulgar domicilio particular.
- [ ] Coordinación envía la consulta por foro oficial y registra respuesta; elegibilidad Hobby sigue no verificada.
- [ ] Mark confirma únicamente SHA/runtime, categorías/finalidades y estados efectivos pendientes; sin investigación general nueva.
- [ ] Ratificación legal y validación operativa ARCO. La aceptación escrita del riesgo técnico acotado está registrada y no significa riesgo cero. PR #19 queda Draft; GA4/GTM apagados y producción sin autorizar.

### LANDING-CIERRE-003 — adenda de evidencia y simplificación de privacidad (2026-12-01)

- [x] Corregir titularidad GitHub con API oficial: `rutitasrutitas-eng` es `owner.type=User`, repo público; no inferir organización por el namespace.
- [x] Confirmar en metadatos del conector oficial Vercel que proyecto/equipo tienen conectado `rutitasrutitas-eng/LandingPage_Rutitas`; el SHA `e831067…` figura en un deployment `CANCELED` por Ignored Build Step, sin target/build verificado.
- [x] Recalcular Hobby: no aplica la restricción documentada para Git organizations; uso académico no comercial es favorable en términos, pero no equivale a aprobación individual. La correspondencia del autor `DxRxXgSo` con owner Hobby/Login Connections sigue pendiente de confirmar por el owner.
- [x] Registrar las prácticas generales Vercel para IP, telemetría y retención de logs separadas de lo verificado en Rutitas; Team Data Preferences devolvió 403 y no se cambió. Se recomienda revisión del owner y opt-out de entrenamiento de modelos si coordinación lo decide.
- [x] Simplificar la candidata visitante `/privacidad`; mantenerla BORRADOR NO RATIFICADO, domicilio particular omitido, tratamientos/plazos/proveedores con estados diferenciados, GA4/GTM apagados y eliminación remota NO OPERATIVA.
- [x] Registrar la recepción/respuesta/cierre del correo de prueba ficticia, confirmada por coordinación; no repetir búsqueda/envío. El ensayo no confirma asignación individual, identidad, plazos ni proceso completo.
- [x] Preparar registro ARCO mínimo, ACL restringida, dueña por caso, clasificación, seguimiento, verificación proporcional, escalamiento, resolución y cierre en el procedimiento existente; aún NO HABILITADO.
- [x] Validación local afectada (2026-12-01): `npm run lint`, `npm run typecheck`, Vitest focal 18/18, Playwright focal 2/2 escritorio+móvil, `npm run build`, `npm run sdd:verify` (30 documentos/71 requisitos) y `git diff --check` pasan. `git diff --cached --check` se registra al cierre; npm audit/Lighthouse y suites completas no repetidos por ausencia de cambios asociados.
- [ ] Owner confirma identidad Git conectada/autoría antes de depender de builds Hobby; elegibilidad específica académica no ratificada por Vercel.
- [ ] Coordinación/asesoría valida identidad/capacidad y domicilio legal, tratamientos efectivos, finalidad, proveedores/transferencias, retención por categoría, mecanismo ARCO, plazos y revisión final del aviso.
- [ ] PR #19 permanece Draft. Los cambios locales aún no tienen commit/CI; no push, Ready, merge, despliegue, GA4/GTM, cambio Vercel ni gasto/créditos en esta actividad.

### LANDING-CIERRE-004 — armonización legal, ARCO y conservación (2026-12-02)

- [x] Separar en `/privacidad` la identidad jurídica pendiente del contacto operativo Equipo de Rutitas; no publicar nombre candidato ni domicilio particular.
- [x] Documentar opciones verificables para limitar lo que se envía y borrar preferencias locales; avisar que el proceso formal ARCO sigue no habilitado.
- [x] Revisar el almacenamiento de la aplicación: solo lectura de clave local de consentimiento en el código examinado; sin cookies/sessionStorage/IndexedDB/Cache Storage encontrados en el alcance de búsqueda.
- [x] Preparar matriz de conservación por categoría; mantener los dos meses como propuesta, sin atribuirlos a logs/respaldos de terceros.
- [x] Contrastar LFPDPPP vigente (reforma 14-11-2025), arts. 2, 15, 28, 29 y 31; separar los plazos legales de los internos.
- [x] Documentar simulación ARCO ficticia con dueña de caso, seguimiento y cierre, sin interacción ni datos reales.
- [ ] Owner coteja manualmente Vercel Login Connections con la autoría Git de `e831067…`; no cambiar conexión/autoría ni configuración.
- [ ] Ratificar identidad/capacidad y domicilio legal publicable, contenido y tratamientos aplicables; ARCO continúa NO HABILITADO.
- [ ] PR #19 sigue Draft. No push, Ready, merge, despliegue, activación de GA4/GTM ni cambios Vercel en LANDING-CIERRE-004.

### Ajuste de alcance académico — LANDING-FINAL-001 (2026-12-01)

- [x] Registrar decisión escrita de coordinación: proyecto universitario sin finalidad comercial prevista y sin mantenimiento postentrega.
- [x] Reemplazar firma física/formalización empresarial interna por evidencia escrita y verificable de coordinación; no bajar las exigencias técnicas, funcionales, de pruebas, seguridad o SDD.
- [x] Registrar coordinación como responsable operativo ARCO y aceptación del diseño preliminar; canal, asignación/seguimiento, verificación segura y prueba de coordinación aún pendientes antes de habilitarlo.
- [x] Separar obligaciones legales/políticas externas condicionales de aprobaciones internas; no presumir exención académica, no publicar domicilio particular.
- [x] Preparar estrategia de cierre y eliminación futura de datos en la matriz existente; no se borraron datos ni se alteró infraestructura.
- [ ] Consulta Hobby por Vercel Community; respuesta pendiente. Aviso/legal final pendiente; la constancia de riesgo residual fue aceptada por escrito con alcance técnico acotado.
- [x] Observación de solo lectura 2026-12-01: Hobby, configuración del proyecto y uso dentro de las cuotas visibles; Search Console indica sitemap Correcto y una URL indexada. No garantiza costo futuro ni confirma elegibilidad contractual.
- [ ] Solicitar confirmación de elegibilidad Hobby solo después de aprobación humana; completar bajo coordinación la prueba operativa ARCO. El ejercicio de escritorio no habilita el canal.

### LANDING-CIERRE-005 — preflight y ratificación interna ARCO (2026-12-02)

- [x] Registrar la ratificación escrita de coordinación sobre controles internos ARCO y dejar explícito que el canal continúa NO HABILITADO.
- [x] Conciliar los dos documentos legales pendientes sin publicar domicilio ni convertir el borrador en aviso ratificado.
- [x] Consultar repo/PR/workflow GitHub y controles Vercel accesibles por API de solo lectura; registrar fuentes y límites.
- [ ] Verificar en Edge Login Connections/autoría, Ignored Build Step, facturación, métodos de pago, add-ons/Priority, auto-reload, cuotas y Data Preferences. Ventana detectada minimizada; no se alteró nada.
- [ ] Push condicionado: no ejecutar hasta cotejar todos los gates remotos requeridos y la identidad autora. PR #19 continúa Draft.

### LANDING-ANALYTICS-003 — preparación de activación controlada (2026-12-04)

- [x] Conciliar con `origin/main` `2b98aa1548dd6e7fb3192accb4450c4f4ea2518e`; el consentimiento previo y sus pruebas ya estaban en main.
- [x] Activar `ga-disable-<ID>` al revocar/rechazar y liberarlo solo al reaceptar con consentimiento afirmativo.
- [x] Validar el cambio con Vitest focal 23/23, Playwright sintético 2/2, lint, typecheck, build, SDD y `git diff --check`.
- [x] Preparar propuesta de variable Production, activación, verificación y rollback sin aplicarla.
- [ ] Reconfirmar Enhanced Measurement y redacciones en la sesión oficial de GA4.
- [ ] Ratificar legalmente el aviso, finalidad/base y tratamiento/transferencias aplicables a GA4.
- [ ] Aprobar el uso de un stream de pruebas aislado existente o autorizar eventos ficticios en la propiedad oficial; DebugView y Realtime siguen NOT_RUN.
- [ ] Autorizar push, cualquier Preview, CI remoto y apertura del Draft PR.
- [ ] Autorizar separadamente la variable Production, Ready/merge y despliegue; GA4/GTM continúan apagados.

### LANDING-FINAL-DELIVERY-001 — entrega académica local (2026-12-04)

- [x] Revalidar calidad local (Vitest 25/25; E2E general 27 PASS/7 SKIP/0 FAIL; sintética 10/10; lint/typecheck/build/SDD/headers/npm audit PASS).
- [x] Generar capturas y build estático sin ID de Analytics; verificar carga y decodificación del hero y ausencia de solicitudes GA.
- [x] Registrar Lighthouse de laboratorio, controles de seguridad, límites y estados PASS_LOCAL/PASS_SYNTHETIC/NOT_RUN.
- [x] Preparar paquete académico con informe, guion, guía de demo, matriz de métricas, instrucciones locales, build, logs y manifiesto SHA-256.
- [ ] No declarar GA4 real, DebugView/Realtime, CI candidato, aviso legal, Hobby o despliegue como verificados; son gates independientes.

### LANDING — CIERRE DEFINITIVO GA4 (preparación local)

- [x] Comprobar en la configuración de `gtag` 5,184,000 segundos y `cookie_update: false`; no afirmar duración real de cookie emitida sin cargar la etiqueta de Google.
- [x] Probar aceptación, rechazo inicial, revocación, reaceptación y persistencia con ID sintético; bloquear solicitudes externas y comprobar ausencia de eventos posteriores a revocación.
- [x] Actualizar el aviso candidato con propósito, datos técnicos/seudónimos, consentimiento, cookie de 60 días, retención GA4 de dos meses y controles publicitarios apagados; conservar BORRADOR NO RATIFICADO.
- [x] Documentar y ejecutar solo en escritorio el escenario ARCO sintético de Landing; sin correo real, sistemas reales ni borrado; ARCO sigue NO HABILITADO.
- [ ] Dejar pendientes la identidad/capacidad legal, vía legal de domicilio/contacto y marco aplicable/ratificación final.
- [ ] Mantener GA4 Production y GTM apagados; no desplegar ni alterar Vercel en esta actividad.

### DARA-LANDING-CLOSE-001 — consolidación local de dependencias (2026-12-09)

- [x] Fijar la base vigente de `main` y conservar el checkout de origen.
- [x] Confirmar peer dependencies/engines y generar el lockfile mediante npm, sin flags que omitan conflictos.
- [x] Ejecutar regresión local afectada, auditoría y escaneo de secretos; registrar versiones y resultados reales.
- [x] Revisar el build local en navegador y verificar que no cargue GA4/GTM.
- [x] Crear commit local, patch reproducible desde la base y SHA-256 de los entregables.
- [x] Mantener PR #6/#12/#22 sin cambios remotos; documentar recomendación de cierre tras revisión humana.
