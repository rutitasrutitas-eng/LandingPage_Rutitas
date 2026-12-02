# LANDING-FINAL-001 — DICTAMEN DE ENTREGA FINAL

**Corte:** 1 de diciembre de 2026

**Repositorio:** `rutitasrutitas-eng/LandingPage_Rutitas`

**Rama local:** `feature/landing-final-001`

**Base confirmada:** `origin/main` = `e869bd2283dca9d11b633de5b78ed30df31d72c0`
**Presupuesto adicional autorizado:** $0 MXN

## Dictamen ejecutivo

**CIERRE TÉCNICO: PASS CON BLOQUEOS DE RELEASE. Publicación de la versión candidata: BLOCKED.** La rama parte del `main` remoto actual y conserva LANDING-004 a LANDING-021. La UI, las rutas, el consentimiento sintético, el SEO local y las pruebas disponibles pasan. El lockfile recibió una corrección patch transitiva y `npm audit` reportó cero vulnerabilidades en la ejecución del SHA revisado. La verificación anónima de hoy confirma que la producción existente abre públicamente; esto no publica esta rama ni acredita todavía el contenido legal candidato.

La configuración Vercel consultada mantiene SSO Protection para URLs de despliegue, y la documentación de Vercel indica que en Hobby la protección estándar cubre Previews mientras el dominio productivo permanece público. Una petición sin sesión a la URL de producción confirmó HTTP 200. El ledger de facturación no es accesible desde el conector (`costs_not_found`), por lo que el gasto total/cargos actuales no queda verificado. AI Gateway devuelve cero filas de costo y solicitudes para este proyecto en los últimos 30 días. El aviso continúa **BORRADOR NO RATIFICADO**. No se activó GA4/GTM ni se emitieron eventos reales. El registro de Vercel del SHA revisado figura `CANCELED`, destino nulo, sin eventos de build; no hubo Preview lista ni build de esa rama.

## Estado inicial y cambios

- Rama local creada desde `origin/main` actualizado; `HEAD` al iniciar la actividad: `e869bd2283dca9d11b633de5b78ed30df31d72c0`.
- La rama remota `feature/landing-final-001` no existía al consultar `git ls-remote`; no había PR abierto para LANDING-FINAL-001 en la búsqueda de GitHub.
- Se conservaron sin seguimiento `LANDING_013.diff` y `evidence/`; las capturas bajo `evidence/landing-014/` se refrescaron durante Playwright y permanecen fuera del staging.
- Se corrigieron frases públicas/documentales que describían controles de GA4 o Search Console como no verificados después de su revisión posterior. Los hechos se expresan con fecha y límites de evidencia.
- Se añadió la trazabilidad LP-REQ-033/LFINAL-T-001, su prueba, memoria y esta adenda de cierre.
- `cross-spawn` transitivo de ESLint se actualizó de 7.0.6 a 7.1.2 solo en `package-lock.json`; no cambió `package.json` ni la versión mayor de herramientas. `npm audit` completo se mantuvo activo.

## Funcionalidad, diseño y responsive

**PASS** en la suite Playwright: navegación entre portada, privacidad y eliminación, recarga directa de rutas, menús/modales/FAQ, enlaces sociales, recursos SEO, copy de disponibilidad, comportamiento del hero y capturas escritorio/móvil. La suite prueba los viewports 1440×900, 1366×768, 768×1024, 390×844, 375×667, 320×568, 844×390 y 720×450 (este último como aproximación CSS a zoom de 200%). No se declara validación manual de todos los navegadores ni prueba integral con lector de pantalla.

**Google Play: BLOCKED/N/A.** No se confirmó URL pública de Play en esta actividad; la Landing conserva un estado informativo y no presenta descarga pública. No se consultó ni modificó Play Console.

## Resultados de calidad local

| Control | Resultado |
|---|---|
| `npm ci` | PASS; 233 paquetes instalados; audit del install: 0 vulnerabilidades. Advertencia del script de instalación de esbuild sin aprobar, sin impedir validaciones. |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm run test` | PASS; 24/24 en 4 archivos |
| `npm run test:e2e` | PASS; 27 aprobadas, 7 omitidas, 0 fallidas (34 en total) |
| `npm run build` | PASS; Vite 6.4.5, 37 módulos |
| `npm run sdd:verify` | PASS; 30 documentos y trazabilidad validada |
| `npm run test:vercel-headers` | PASS local; valida 4 rutas legales, Home y rewrite SPA. No es una respuesta HTTP real de Vercel. |
| `npm audit --json`, `npm audit --audit-level=high` | PASS; 0 vulnerabilidades reportadas en la ejecución local |
| `git diff --check`, `git diff --cached --check` | PASS |
| Gitleaks local | NOT_RUN; CLI no instalada, no se instaló. El workflow sí contiene Gitleaks y deberá ejecutarse en CI. |
| GitHub Actions para esta rama | NOT_RUN; aún no hay PR/ejecución asociada a esta rama al corte del informe. |

El resultado limpio de `npm audit` no prueba riesgo cero, no cubre todo riesgo de cadena de suministro y no constituye una aceptación humana del riesgo. La firma de la constancia por una persona responsable sigue pendiente.

## Lighthouse y accesibilidad

Lighthouse CLI 13.6.0, con Chromium local contra `vite preview` local:

| Dispositivo | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| Mobile | 98 | 100 | 100 | 100 | 2.4 s | 0 | 0 ms |

Son mediciones de laboratorio locales, no métricas de usuarios reales ni de Production. Archivos JSON quedaron fuera del repositorio, en `%TEMP%\rutitas-landing-final-001-desktop.json` y `%TEMP%\rutitas-landing-final-001-mobile.json`.

La suite automática prueba teclado, foco, aislamiento de diálogos y responsive. Las puntuaciones no certifican por sí solas WCAG 2.2 AA; no se realizó auditoría completa con lector de pantalla ni validación manual en Firefox/WebKit.

## SEO y Search Console

**PASS local** para metadatos, canonical, JSON-LD `WebSite`, `robots.txt`, `sitemap.xml`, recursos de verificación conservados y headers declarados. `npm run test:vercel-headers` valida la configuración local; no acredita headers HTTP servidos en Vercel.

En Search Console bajo la cuenta oficial, el panel de la propiedad URL-prefix mostró `sitemap.xml` como **Correcto**, una URL descubierta y una página indexada. No se volvió a enviar sitemap ni se solicitó indexación. La lectura no revalidó el método técnico de titularidad, y el estado del buscador puede cambiar. El 2026-12-01, peticiones HTTP sin sesión a producción devolvieron 200 para `/`, `/privacidad` y `/eliminar-cuenta`; las rutas SPA devuelven el shell HTML de Home y requieren JavaScript para el contenido, confirmado previamente en ventana privada. Esto acredita acceso al sitio productivo actual, no que el candidato de esta rama esté desplegado.

## GA4, consentimiento y GTM

**GA4 configuración observada, recopilación real inactiva:** Property ID `565238699`, Measurement ID `G-MKN6YXXZ8Y`; retención de usuario/eventos 2 meses, reinicio por actividad apagado, Signals apagado, datos proporcionados por usuarios apagados, personalización 0/307 regiones, ubicación/dispositivo granular apagados, medición mejorada apagada, ocultación de correo y 17 claves de parámetro activas. El flujo indicó que la recogida no está activada y que no mostraba datos recibidos. La Landing local no tiene el ID real y Vercel muestra cero variables del proyecto.

La integración de código mantiene consentimiento afirmativo como requisito y la suite sintética prueba aceptar/rechazar/revocar/reaceptar sin recarga y sin duplicación ni peticiones reales a Google. Eso no reemplaza una prueba real de GA4. No se activó Analytics en este trabajo.

**GTM:** contenedor `GTM-NFJDHQXM`; sin etiquetas en el espacio de trabajo y sin versiones en la pestaña Versiones. No se publicó ni cambió.

## Vercel, acceso y costo

Observado en modo lectura mediante el conector oficial: proyecto `landing-page-rutitas`, ID `prj_VPzi04e6hKw3Vgbfua2KesKGlhDz`, dominios Vercel esperados, `ssoProtection.enabled=true` con `deploymentType=all_except_custom_domains`, sin variables de entorno en el proyecto y `latestDeployment` del SHA de esta rama en `CANCELED`/target nulo. La producción actual es un deployment `READY`, target `production`, desde `main` en `e869bd2283dca9d11b633de5b78ed30df31d72c0`. La cuenta personal que quedó abierta en Brave no tenía acceso al panel del equipo (`404`); no se introdujeron credenciales ni se cambió de usuario. La verificación HTTP anónima confirmó 200 en el dominio productivo. El último deployment candidato está cancelado; una petición a su host devolvió la pantalla de inicio de sesión de Vercel, pero al no existir un deployment Preview activo esto no prueba por sí solo la protección efectiva de una Preview válida.

La URL `https://landing-page-rutitas.vercel.app/` fue comprobada anónimamente el 2026-12-01: HTTP 200, sin redirección a login, título “Rutitas — Tu comunidad, tu ruta”. Las rutas `/privacidad` y `/eliminar-cuenta` devolvieron 200 con el mismo shell SPA. La ventana privada utilizada antes confirmó la vista renderizada de ambas páginas. No fue necesario cambiar `Require Log In`; no se tocó ninguna configuración.

**Lectura administrativa en Edge, sesión oficial del equipo, 2026-12-01:** el equipo muestra **Hobby — Active**; Billing indica **No payment methods added** y la página Invoices dice **No Invoices**. AI Gateway muestra balance **$0.00** y **Auto-reload Off**; el reporte de uso del proyecto de los últimos 30 días mostró CDN Requests 1.5K/1M, transferencia 55.92 MB/100 GB, almacenamiento de deployments 64.62 MB/10 GB y CPU de solicitudes CDN 1s/1h. Microfrontends: “No Microfrontends Projects”; Custom Environments: 0; Priority projects: “No Priority projects”. Speed Insights Plus, Observability Plus, Web Analytics Plus, Password Protection, Preview Deployment Suffix, Flags Explorer y Flat Rate CDN aparecían desactivados. Bulk Redirects solo mostró el enlace de configuración por proyecto; no se editó. No se creó ningún recurso ni se cambió una configuración.

La cuenta no muestra actualmente medio de pago o facturas y los consumos revisados están dentro de las asignaciones Hobby observadas. Esto satisface el gate económico **para continuar con la revisión y preparación del PR**, sujeto a las condiciones del plan; no garantiza que un consumo futuro, cambios de plan/add-ons, transferencia o servicios externos no generen cargos. Los términos vigentes de Vercel limitan Hobby a uso personal o no comercial ([Hobby](https://vercel.com/docs/plans/hobby), [Términos, §4](https://vercel.com/legal/terms#hobby-plan)); coordinación debe confirmar que el uso universitario concreto cumple esos términos. La API de cargos devolvió `costs_not_found`, así que no se afirma gasto acumulado total de la cuenta igual a cero. No se hicieron llamadas a AI Gateway ni se consumieron créditos promocionales en esta revisión. La configuración `Only build production` se conserva de la verificación previa; no se generó push, Preview ni deployment en esta continuación.

## Privacidad y estado factual del producto

- Backend: infraestructura reportada por el equipo como desplegada/verificada en Azure con MongoDB Atlas, con siete endpoints técnicos existentes. No se hizo una nueva consulta al servicio ni se verificó procesamiento real de datos de usuarios.
- Android: permanece `DEMO_MODE=true`; no se comprobó integración operativa con Backend.
- Reservas y viajes multiusuario: no operativos confirmados.
- Eliminación remota: pendiente/no operativa; un correo no inicia el periodo de recuperación ni confirma una eliminación.
- GA4: flujo configurado pero no recogiendo datos según consola; el ID real no está en el código local/entorno Vercel observado.
- Google Maps/Play: no se afirman como proveedores efectivos por esta revisión.
- La candidata pública mantiene **BORRADOR NO RATIFICADO** y no incluye domicilio personal.

Pendientes legales humanos: (1) identidad jurídica completa y carácter del responsable; (2) decidir si existe domicilio institucional publicable; (3) confirmar tratamientos, finalidades y base aplicable por Landing/Android/Backend; (4) validar proveedores, contratos, regiones y transferencias; (5) ratificar plazos y excepciones de retención; (6) aprobar y operar el canal ARCO y eliminación; (7) revisión legal final y fecha de entrada en vigor.

## Archivos de la rama

Modificados: `AGENTS.md`, `.specify/memory/constitution.md`, `Memoria.md`, `docs/APROBACION_LEGAL_PENDIENTE.md`, `docs/AVISO_PRIVACIDAD_RUTITAS_BORRADOR.md`, `docs/VALIDACIONES_PRIVACIDAD.md`, `docs/matriz-trazabilidad.md`, `docs/pruebas.md`, `e2e/landing.spec.ts`, `package-lock.json`, `specs/001-landing-compliance/checklist.md`, `specs/001-landing-compliance/spec.md`, `specs/001-landing-compliance/tasks.md`, `src/App.test.tsx`, `src/LegalPages.tsx`, `src/PrivacyRutitas.tsx`. Nuevo: `LANDING_FINAL_001.md`.

Se excluyen del commit `evidence/`, `LANDING_013.diff` y cualquier archivo temporal. No se ha modificado Android, Backend, Azure, Atlas ni Play Console.

## GitHub y Preview

**Estado actualizado al 2026-12-01:** PR #19 sigue abierto Draft, no fusionado y mergeable, base `main`. El SHA funcional `4c33a7f42dc849c8cae993c492f09c864dd07198` tuvo CI run [46587348017](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46587348017) `success`. Tras el falso positivo Gitleaks en run 46591828246, el commit correctivo `4b0585fd3277ea45d8fb90a4c6cb8ae1df7e9e10` pasó el run [46592774063](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46592774063), con Gitleaks, instalación, SDD, lint, typecheck, build, Vitest, Playwright, audit y artefactos exitosos. Vercel registró ese SHA como `CANCELED`, target null; el check informó `Canceled by Ignored Build Step` y la consulta de eventos devolvió `events: []`. Esto acredita build omitido, sin Preview generada. No se cambió Vercel; `quality.yml` se activa en pull request y no en `push`.

El último SHA revisado antes de cerrar este reporte es `5ef347b8bf2df69aa26fbd02a1d0a29c6857c043`; CI run [46593510017](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46593510017) terminó `success` con todos los pasos, y Vercel lo omitió sin eventos de build (deployment `CANCELED`, target null). El PR continúa Draft. No se guardaron capturas de pantalla nuevas de los paneles; la evidencia de Vercel quedó registrada desde la sesión oficial y en sus estados de deployment/CI.

La documentación del gate económico se publicó en `dce55497d24b9aa5839353a70f44d4748472bb6e`. El CI run [46591828246](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46591828246) falló en Gitleaks por una coincidencia `generic-api-key` sobre una línea documental que describía opciones de protección de Vercel, no por una credencial. Se analizó la detección con Gitleaks 8.30.0 obtenido del release oficial y checksum verificado; el match corresponde a texto de configuración y no contiene secreto. Para conservar la historia publicada sin reescritura, se registró únicamente el fingerprint exacto en `.gitleaksignore` y se reescribió la frase para que no active la regla. La regla, workflow y otros hallazgos permanecen activos. El commit correctivo `4b0585fd3277ea45d8fb90a4c6cb8ae1df7e9e10` pasó el CI [46592774063](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46592774063), incluidos Gitleaks y todas las validaciones posteriores.

La autorización y excepción SDD cubrieron commit, push, PR Draft y CI de esta rama. El acceso anónimo al dominio productivo ya está verificado y no requirió cambios. La lectura actual confirma Hobby y ausencia de medio de pago/facturas, con uso observado dentro de cuotas; queda la confirmación humana de compatibilidad de uso con los términos Hobby y persiste `costs_not_found` en el ledger. No se hizo merge ni despliegue de esta rama; el dominio muestra la versión de `main` en SHA `e869bd2283dca9d11b633de5b78ed30df31d72c0`. Merge, activación de GA4 y release siguen bloqueados por ratificación legal y aceptación formal del riesgo residual.

## Bloqueos y siguiente paso — corte previo, actualizado en la adenda final

1. Coordinación debe confirmar que el uso universitario cumple los términos personales/no comerciales de Hobby. La inspección administrativa observó Hobby activo, sin método de pago ni facturas, sin proyectos Priority ni custom environments, complementos visibles apagados y uso reciente dentro de cuotas. `costs_not_found` impide certificar que el ledger total está vacío; mantener vigilancia de uso y no activar add-ons.
2. La publicación anónima del dominio productivo ya está verificada. Confirmar Preview en una URL de deployment activo; no existe Preview lista en la rama actual.
3. La persona responsable debe ratificar el aviso conforme a la lista consolidada vigente en `docs/APROBACION_LEGAL_PENDIENTE.md`; los datos ya comunicados no se vuelven a solicitar. La autorización de trabajo no constituye aprobación legal.
4. Una persona autorizada debe firmar la constancia de aceptación del riesgo residual adjunta; `npm audit` limpio y CI satisfactorio no equivalen a riesgo cero.
5. La infraestructura Backend fue reportada por coordinación como desplegada/verificada en Azure con Atlas y siete endpoints técnicos. GitHub confirma ahora los merges Backend PR #19 (corrección de logging; merge `e1ea487…`) y #20 (conciliación documental DELETE-001; merge `7244b16…`), con CI 91 y 92 exitosos. Esto acredita estado de código/documentación, no el SHA/worker actualmente desplegado, acceso público funcional, ni tratamiento real de datos. Android sigue DEMO; viajes/reservas no operativos; eliminación remota no acreditada. Ver la actualización final de `docs/VALIDACIONES_PRIVACIDAD.md`.
6. CI run `46587348017` corresponde a un SHA anterior; el resultado vigente para esta rama es el run `46595161348` en `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`, detallado en la adenda final.

**Decisión humana consolidada pendiente (corte previo; ver actualización final abajo):** completar la hoja de aprobación legal; firmar o rechazar la constancia de riesgo residual; y confirmar elegibilidad Hobby. No se requiere cambiar el acceso a producción: el dominio ya es público. Hasta resolverlo, PR #19 permanece Draft y no se fusiona ni activa GA4.

## Continuación de validación — 2026-12-01

- Git: rama `feature/landing-final-001`, HEAD `4c33a7f42dc849c8cae993c492f09c864dd07198`; `origin/main` `e869bd2283dca9d11b633de5b78ed30df31d72c0`; sin cambios rastreados al inicio. `LANDING_013.diff` y `evidence/` se conservaron sin seguimiento y fuera del commit.
- Acceso público: HTTP GET sin sesión a `/`, `/privacidad` y `/eliminar-cuenta` respondió 200 con el shell SPA; la revisión anónima de navegador previamente mostró el contenido renderizado y borrador/no-operativo. Host de deployment Preview asociado al SHA actual: el deployment está cancelado; responder Login no se toma como prueba de control de una Preview activa.
- Configuración leída vía API del proyecto: SSO Protection enabled (`all_except_custom_domains`), Password Protection disabled, cero variables del proyecto, proyecto y dominios esperados. No se modificó Vercel.
- Despliegues: actual Production `READY` desde `main` SHA `e869bd2283dca9d11b633de5b78ed30df31d72c0`; registro del SHA de PR `CANCELED`, target null y cero eventos de build; no hay deployment de la rama que sirva el candidato.
- Economía: la API de Billing respondió `costs_not_found`; plan/facturas/suscripciones/add-ons actuales quedan **NO VERIFICADOS**. AI Gateway (proyecto, 2026-11-01–2026-12-02 UTC) devolvió 0 filas para costo y solicitudes. No se usó AI ni crédito promocional. Vercel documenta que Hobby es gratuito, pero restringido a uso personal/no comercial; su política de uso incluida no constituye un límite presupuestario a nivel de la cuenta. La compatibilidad del proyecto académico con ese término requiere confirmación humana si existe beneficio comercial para alguna persona involucrada.
- Analytics: ID real sigue sin configurar en Vercel; pruebas sintéticas reejecutadas (ver `docs/pruebas.md`). No se hicieron requests reales a GA4 ni se activó medición.
- Dictamen: **NO-GO PARA MERGE/RELEASE** hasta la validación económica administrativa, ratificación legal y aceptación firmada del riesgo. El acceso público de `main` está confirmado, no el despliegue del branch candidato.

### Continuación de LANDING-FINAL-001 — head y PR #19 (2026-12-01)

- PR #19 se mantiene abierto en Draft, base `main`, head `feature/landing-final-001`, SHA `0b6bb4413216e6c969af653bbee42491fe50c1cb`; GitHub lo reportó mergeable y con 3/3 checks satisfactorios.
- GitHub Actions run [46594135497](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46594135497) terminó `success` en dicho SHA. El job `Verify landing page` completó Gitleaks, instalación bloqueada al lockfile, SDD, lint, typecheck, build, Vitest, Playwright, npm audit y publicación de artefactos.
- El deployment de Vercel del SHA se observó `CANCELED`, `target=null`, con errorLink de `Ignored Build Step`; no hubo Preview compilada. No se modificó Vercel.
- GET anónimo a `https://landing-page-rutitas.vercel.app/` devolvió HTTP 200 con el título “Rutitas — Tu comunidad, tu ruta”. Es la producción actual de `main`, no la rama candidata.
- Se actualizó la descripción del PR desde la sesión autenticada de GitHub en Brave después de que el conector respondiera 403. La descripción ahora registra el SHA, CI, consumo/costos observables, estados legales y gates; se verificó visualmente que PR #19 sigue Draft.
- En Edge, la sesión oficial observó Hobby Active, sin método de pago ni facturas, Usage dentro de las cuotas mostradas, AI Gateway $0.00 y Auto-reload Off. La API de facturación mantiene `costs_not_found`: no se afirma que el ledger histórico sea cero ni que los costos futuros estén garantizados. La condición de Hobby es personal/no comercial; falta confirmación de coordinación sobre la elegibilidad del uso universitario concreto.
- No se cambió configuración de Vercel, no se activó GA4/GTM y no se usaron créditos promocionales. No se guardaron capturas nuevas de las pantallas administrativas.
- Las aprobaciones del aviso, tratamientos y ARCO, la constancia firmada de riesgo residual y la confirmación de elegibilidad Hobby siguen pendientes. Por tanto, el PR permanece Draft y no procede Ready, merge, GA4 ni producción todavía.

### Cierre documental de los bloqueos — 2026-12-01

**Head y CI:** se mantiene la rama `feature/landing-final-001` en `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`, igual al head del PR #19. GitHub Actions run [46595161348](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46595161348) terminó `success` para ese SHA. El PR continúa Draft. La constancia `docs/ACEPTACION_RIESGO_RESIDUAL_LANDING_FINAL_001.md` ahora identifica este SHA y run, explica el alcance exacto de aceptación y conserva campos sin firma.

**Gitleaks:** la única excepción en `.gitleaksignore` refiere a `dce55497…:Memoria.md:generic-api-key:286`. La línea histórica describe valores booleanos/estados de configuración de protección Vercel y no contiene credencial. Se conserva esta excepción de huella única, no la regla; Gitleaks pasó en el run del SHA actual.

**Backend al corte documental anterior (supersedido):** el párrafo histórico describía `main` en `9b32a119…` y la contradicción SDD previa a PR #20. La adenda vigente de MAPS-001 registra `main` `7244b169…`, PR #19/#20 fusionados y los límites de evidencia actuales. Android continúa en DEMO; reservas/viajes no operativos y eliminación remota no acreditada.

**Hobby y costo:** los Términos oficiales de Vercel §4 dicen que Hobby solo puede usarse para fines personales o no comerciales; la guía Fair Use remite a los términos vigentes ([Términos](https://vercel.com/legal/terms), [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines)). Hobby activo y consumo dentro de cuotas fueron observados previamente, pero esa evidencia no decide si una Landing de equipo universitario satisface las condiciones. La consulta de cargos de la cuenta devolvió `costs_not_found`; no se afirma ledger vacío ni costo futuro garantizado. Se mantiene el presupuesto autorizado de $0 MXN y no se cambió plan/configuración.

**Consulta concreta preparada para soporte (no enviada):** «Somos un equipo universitario que mantiene una Landing informativa de un proyecto académico sin monetización, transacciones, clientes ni servicios de pago. ¿Este uso por un equipo universitario cumple el uso personal/no comercial permitido por la sección 4 de los Términos Hobby y las Fair Use Guidelines vigentes? ¿El carácter grupal del equipo o la accesibilidad pública de una Landing informativa cambia esa elegibilidad? Favor de confirmar sin upgrade, add-ons, consumo promocional ni cambios de facturación; el costo adicional autorizado es $0 MXN.»

**Gates restantes:** (1) respuesta de Vercel o confirmación autorizada de elegibilidad Hobby; (2) confirmación de Mark, sin PII, sobre SHA/worker desplegado y tratamiento efectivo; (3) ratificación legal final basada en prácticas comprobadas y aprobación/operación del canal ARCO; (4) aceptación firmada/rechazo de la constancia de riesgo residual. Los merges Backend #19/#20 no sustituyen estos gates. Hasta resolverlos, Landing PR #19 permanece Draft; no procede Ready, merge, GA4/GTM ni producción. Las protecciones Vercel se conservan porque el dominio productivo ya es público.

### Adenda MAPS-001 y estados separados — 2026-12-01

- **LANDING-FINAL-001:** estado técnico/informativo. Landing PR #19 sigue Draft en `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`; CI 46595161348 `success`. Sin nuevo push ni despliegue en esta adenda.
- **MAPS-001 / Backend:** GitHub muestra PR #19 merged el 2026-12-01 (`8ff1095…`, merge `e1ea487…`) y CI #91 `success`; PR #20 merged (`48bd70d…`, merge `7244b16…`) y CI #92 `success`. La aceptación favorable de Ulises fue comunicada por coordinación; GitHub acredita el merge y CI, no un despliegue de esos SHA en Azure. El cambio de logging quita la supresión global y sanitiza eventos de ciclo HTTP según el PR. No certifica privacidad integral ni Maps real.
- **Infraestructura reportada / disponibilidad / datos:** coordinación reporta Azure + MongoDB Atlas desplegados/verificados y siete endpoints técnicos. En el informe técnico de Backend, SHA de runtime, operaciones expuestas, estado del worker y tratamiento real permanecen NO VERIFICADOS. Las respuestas 401 sin credenciales, donde fueron observadas, solo acreditan conectividad/respuesta protegida. No inferir que las siete operaciones estén disponibles a usuarios ni que no haya datos personales.
- **DELETE-001:** código fusionado en Backend main y SDD reconciliada por PR #20; el worker sigue descrito como apagado por defecto/restringido a Testing; 28 pruebas Android–Backend figuran `NOT_RUN`; Azure/Atlas y la operación de eliminación no están acreditados. Por ello la página pública sigue indicando que la eliminación remota no está operativa.
- **LANDING-LEGAL-001:** aviso en borrador; la identidad y contacto comunicados no se vuelven a solicitar. Continúan solo ratificaciones del carácter/capacidad jurídica, tratamientos/finalidades efectivos por superficie, proveedores y transferencias, retención/excepciones, domicilio solo si legalmente requerido y autorizado, texto final y ARCO operativo.
- **LANDING-ANALYTICS-001:** GA4/GTM inactivos. Su activación no es requisito técnico de la publicación informativa si siguen desactivados y el aviso describe fielmente el estado.
- Los tres tracks son independientes salvo dependencia legal/funcional demostrada. No se atribuye un despliegue de Landing al estado de Backend ni se usan identificadores internos de infraestructura en la copia pública.

### Resolución puntual de pendientes — 2026-12-01

- **Soporte Hobby:** no se envió la consulta, no existe caso ni respuesta. La sesión de ayuda mostró solo una cuenta Hobby distinta de Rutitas; no se envió nada desde esa cuenta. Los [Support Terms](https://vercel.com/legal/support-terms) limitan tickets Hobby a facturación o acceso; la duda de elegibilidad debe dirigirse al [Community Forum](https://community.vercel.com/) desde el equipo oficial. Pregunta lista en `docs/CONSULTA_HOBBY_VERCEL_LANDING_FINAL_001.md`. Elegibilidad específica continúa NO VERIFICADA.
- **ARCO:** `docs/PROCEDIMIENTO_ARCO_LANDING_FINAL_001.md` contiene flujo, cuatro plantillas y simulación de escritorio con datos ficticios. Es propuesta, no canal habilitado ni prueba de ejecución real. Coordinación es responsable operativo propuesto; Equipo de Rutitas atiende conjuntamente y se recomienda asignar persona dueña por solicitud.
- **Ulises / infraestructura Backend reportada:** Azure Container Apps West US 2; MongoDB Atlas M0 Free sobre AWS Northern Virginia `us-east-1`, MongoDB 8.0.39, replica set de tres nodos; backups inactivos según última evidencia; imagen `rutitas-backend:v1`, creada el 2026-11-19, digest `4e14e03e9281b20e684f7602e3924fe6ecffbb419d2aa13cec9dcae2d02c741a`. Sin SHA Git correlacionado. Siete endpoints son inventario reportado; pruebas limitadas informaron 401 en tres GET sin autenticación y 404 en Swagger/OpenAPI, lo cual no demuestra los flujos completos ni el tratamiento de datos. Backend `main` `7244b1698dcc6c18c1b260599ef452b21ffd26c7`, PR #19/#20 fusionados y CI #91/#92; no se inspeccionó directamente Azure/Atlas. Android permanece DEMO, reservas/viajes multiusuario no operativos confirmados y eliminación remota sin evidencia operativa. Solicitar a Mark solo hechos concretos pendientes, sin repetir investigaciones generales.
- **Riesgo:** código funcional evaluado `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`; GitHub Actions #50 (`46696294771`) success en `24d6b1b0c1456fdbf8c96ad5b340b34b592c4790`, commit documental. La constancia sigue sin firma; audit/CI no equivalen a riesgo cero.
- **Estado y descripción PR:** PR #19 Draft; head remoto `24d6b1b…`. El conector de edición devolvió 403 `Resource not accessible by integration`; no se modificó el PR. Texto actualizado para edición manual se incluye abajo. Sin commit/push/merge, cambio Vercel o despliegue en esta tarea.

### LANDING-RELEASE-001 — verificación de cuenta y SEO (2026-12-01)

Esta adenda supersede únicamente los estados de facturación, configuración Vercel y Search Console de cortes anteriores; las observaciones históricas se conservan con su fecha.

- **Git y CI antes del cambio documental:** rama `feature/landing-final-001`, local y remoto en `003ab9119c12c81910330b1fc483ef5268125299`; PR #19 sigue Draft hacia `main`; Actions #51 (`46704372665`) success. La aceptación escrita del riesgo técnico corresponde a `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834` y no certifica riesgo cero. Los archivos locales pendientes son documentales; `LANDING_013.diff` y `evidence/` se excluyen.
- **Vercel, Edge en modo lectura:** equipo `rutitasrutitas-8977`, proyecto `landing-page-rutitas`, plan Hobby Active; repo conectado `rutitasrutitas-eng/LandingPage_Rutitas`; Production Branch `main`; Ignored Build Step `Only build production`; Deployment Protection muestra Require Log In + Standard Protection. El dominio de producción sigue públicamente accesible. No se modificó configuración.
- **Cuotas y facturación observadas:** no hay método de pago ni facturas; AI Gateway balance `$0.00`, Auto-reload Off. Usage de 30 días en el panel: storage `64.62 MB / 10 GB`, CDN `1.5K / 1M`, transferencia `55.92 MB / 100 GB`. Add-ons visibles desactivados; Priority projects muestra `No Priority projects`. Estos datos muestran uso dentro de cuotas Hobby, no consumo cero ni garantía de costo futuro; la API de cargos sigue respondiendo `costs_not_found`. No hubo crédito de IA ni actividad de compra.
- **Search Console:** cuenta oficial Rutitas, propiedad URL-prefix `https://landing-page-rutitas.vercel.app/`. Overview muestra una página indexada y cero no indexadas; `/sitemap.xml` figura `Correcto`, enviado 26 nov 2026, última lectura 28 nov, 1 página descubierta. No se solicitó indexación ni se modificó la propiedad. La lectura confirma esos valores de interfaz, no posiciones ni indexación de otras rutas.
- **Consulta Hobby:** permanece NO ENVIADA. El borrador de `docs/CONSULTA_HOBBY_VERCEL_LANDING_FINAL_001.md` se presenta a coordinación para aprobación antes de cualquier publicación en el foro público. No hay caso ni respuesta; la elegibilidad del uso académico grupal sigue NO VERIFICADA.
- **ARCO y privacidad:** se conserva el ejercicio de escritorio con datos ficticios, documentado como simulación. No se envió correo, no se verificó un buzón operativo ni se procesaron solicitudes reales. Coordinación mantiene la responsabilidad propuesta y deberá validar el canal y ejecutar una prueba operativa acompañada; ARCO continúa NO HABILITADO. Aviso **BORRADOR NO RATIFICADO**, domicilio personal omitido, eliminación remota **NO OPERATIVA**, GA4/GTM apagados.
- **Resultado:** preparación técnica e informativa continúa favorable, pero no se declara habilitado el release. La consulta Hobby, entrega operacional concreta de Mark y ratificación legal/operativa siguen abiertas. PR #19 permanece Draft; no Ready, merge, activación de Analytics, Preview solicitada ni despliegue por esta tarea.

#### Texto manual para actualizar la descripción del PR #19

```markdown
## Estado vigente de cierre
- Coordinación aceptó favorablemente el cierre técnico e informativo de LANDING-FINAL-001. LANDING-LEGAL-001 sigue pendiente y LANDING-ANALYTICS-001 es independiente. El aviso permanece **BORRADOR NO RATIFICADO**; GA4/GTM siguen apagados; la eliminación remota no está operativa.
- Head del PR: `24d6b1b0c1456fdbf8c96ad5b340b34b592c4790`. GitHub Actions run #50 (`46696294771`) terminó `success` en ese commit documental. Código funcional evaluado para la constancia: `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`; no atribuirle el run #50. Riesgo pendiente de firma; CI/audit no implican riesgo cero.
- Ulises reporta Azure West US 2 y MongoDB Atlas M0 Free en AWS `us-east-1`; última evidencia de backups inactivos; imagen `v1` del 2026-11-19 sin SHA Git correlacionado. Los siete endpoints son inventario técnico reportado, no prueba de flujos completos o tratamiento efectivo. Android sigue DEMO; reservas multiusuario y eliminación remota no operativas.
- La elegibilidad Hobby sigue NO VERIFICADA. La consulta no se envió porque la sesión de ayuda mostraba otra cuenta y los tickets Hobby se limitan a facturación/acceso según los términos de soporte; pregunta preparada para Community Forum.
- Procedimiento ARCO y plantillas preparados como propuesta no habilitada; requiere ratificación y asignación/operación verificable. No domicilio particular. PR permanece Draft; sin merge, Analytics/GTM, cambio Vercel ni despliegue.
```

No se logró publicar la solicitud de aclaración a Mark: el conector GitHub devolvió `403 Resource not accessible by integration`; no se intentó eludirlo. Coordinación puede transmitirle la solicitud resumida en `docs/VALIDACIONES_PRIVACIDAD.md` por el canal aprobado.
