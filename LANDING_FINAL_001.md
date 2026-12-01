# LANDING-FINAL-001 — DICTAMEN DE ENTREGA FINAL

**Corte:** 30 de noviembre de 2026

**Repositorio:** `rutitasrutitas-eng/LandingPage_Rutitas`

**Rama local:** `feature/landing-final-001`

**Base confirmada:** `origin/main` = `e869bd2283dca9d11b633de5b78ed30df31d72c0`
**Presupuesto adicional autorizado:** $0 MXN

## Dictamen ejecutivo

**CIERRE TÉCNICO LOCAL: PASS CON BLOQUEOS DE RELEASE. Publicación en producción: BLOCKED.** La rama de trabajo parte del `main` remoto actual y conserva la historia de LANDING-004 a LANDING-021. La UI, las rutas legales, el consentimiento sintético, el SEO local y las pruebas disponibles pasan. El lockfile recibió una corrección patch transitiva y `npm audit` reporta cero vulnerabilidades en esta ejecución.

No se afirma que la Landing sea públicamente accesible: Vercel `Require Log In`/Standard Protection sigue activo para los dominios predeterminados. La lectura completa actual de facturación no estuvo disponible, así que no se declara gasto total de la cuenta igual a cero. El aviso continúa **BORRADOR NO RATIFICADO**. No se activó GA4/GTM ni se emitieron eventos reales. Tras el push se creó un registro de deployment cancelado por `Ignored Build Step`; la evidencia disponible indica que no se ejecutó un build ni se produjo una Preview lista.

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

En Search Console bajo la cuenta oficial, el panel de la propiedad URL-prefix mostró `sitemap.xml` como **Correcto**, una URL descubierta y una página indexada. No se volvió a enviar sitemap ni se solicitó indexación. La lectura no revalidó el método técnico de titularidad, y el estado del buscador puede cambiar. La protección actual de Vercel impide afirmar acceso público anónimo a la URL.

## GA4, consentimiento y GTM

**GA4 configuración observada, recopilación real inactiva:** Property ID `565238699`, Measurement ID `G-MKN6YXXZ8Y`; retención de usuario/eventos 2 meses, reinicio por actividad apagado, Signals apagado, datos proporcionados por usuarios apagados, personalización 0/307 regiones, ubicación/dispositivo granular apagados, medición mejorada apagada, ocultación de correo y 17 claves de parámetro activas. El flujo indicó que la recogida no está activada y que no mostraba datos recibidos. La Landing local no tiene el ID real y Vercel muestra cero variables del proyecto.

La integración de código mantiene consentimiento afirmativo como requisito y la suite sintética prueba aceptar/rechazar/revocar/reaceptar sin recarga y sin duplicación ni peticiones reales a Google. Eso no reemplaza una prueba real de GA4. No se activó Analytics en este trabajo.

**GTM:** contenedor `GTM-NFJDHQXM`; sin etiquetas en el espacio de trabajo y sin versiones en la pestaña Versiones. No se publicó ni cambió.

## Vercel, acceso y costo

Observado en modo lectura: equipo Hobby, proyecto `landing-page-rutitas`, repositorio `rutitasrutitas-eng/LandingPage_Rutitas`, `Only build production` guardado. `Require Log In` y Standard Protection están activos para los dominios predeterminados; no se observó dominio personalizado. La lista de variables del proyecto estaba vacía. No se alteró la configuración. Después del push, Vercel mostró un registro de deployment para la rama y el SHA de esta entrega con estado `CANCELED`, destino `null`; la consulta de eventos no mostró eventos de build. GitHub reportó `Canceled by Ignored Build Step` y el bot de Preview marcó `1 Skipped Deployment`. Esto es evidencia de build omitido, no de una Preview compilada ni una comprobación de consumo completo de la cuenta.

El sitio no se verificó como accesible anónimamente en `https://landing-page-rutitas.vercel.app/`. Para hacer público ese dominio es necesario decidir sobre `Require Log In`. Desactivarlo debilita materialmente una protección de autenticación y requiere confirmación explícita en el momento de cambiarla. No se ejecutó ese cambio. Alternativamente, coordinación debe aportar un dominio público ya autorizado y confirmar su titularidad/costo.

El plan Hobby y `Only build production` fueron observados; la API de facturación actual no devolvió el detalle de costos (`costs_not_found`) y no se consultó una factura actualizada por otra vía. Por ello el gate de costo cero para todo posible despliegue público es **PARTIAL/BLOCKED**, no una garantía. Durante esta actividad no se consumieron créditos promocionales ni AI Gateway ni se registraron cargos originados por una acción de Codex.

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

**Estado actualizado al 2026-12-01:** commit `ddf6af17a48ace69fbc8b62085493f30218e3453` publicado en `feature/landing-final-001`; PR Draft #19 hacia `main`: https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/pull/19. El workflow `Quality and security checks` (run [46586890383](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46586890383)) terminó `success` para ese SHA; el job `Verify landing page` concluyó exitosamente. Incluye Gitleaks, instalación limpia, SDD, lint, typecheck, build, Vitest, Playwright, `npm audit` y publicación de artefactos según `quality.yml`. El check `Vercel Preview Comments` pasó; el estado de deployment indicó `Canceled by Ignored Build Step`, sin eventos de build observados. El PR permanece Draft. El workflow `quality.yml` se activa en pull request y no tiene activador `push`.

La autorización y excepción SDD cubrieron commit, push, PR Draft y CI de esta rama. La publicación final sigue bloqueada por decisiones legales, acceso público de Vercel y confirmación completa del costo. No se hizo merge ni despliegue productivo.

## Bloqueos y siguiente paso

1. Coordinación debe resolver el acceso anónimo público: confirmar al momento cualquier cambio que quite `Require Log In`, o proporcionar dominio público aprobado.
2. Verificar por una vía administrativa el gasto/uso de Vercel antes de deployment; Hobby no garantiza por sí solo que todo uso permanezca dentro de cuota.
3. Responsable humano debe aprobar el inventario/prácticas y ratificar legalmente el aviso. No se infiere de la autorización de trabajo.
4. Una persona autorizada debe firmar aceptación informada del riesgo residual de dependencias/entorno; `npm audit` limpio no es riesgo cero.
5. Obtener revisión técnica actual de integración Android/Backend y de eliminación antes de describir esos servicios como operativos.
6. CI remoto para `ddf6af1` está PASS; antes de cerrar la revisión, confirmar los checks del último SHA si se actualiza la rama.

**Solicitud consolidada de decisión humana:** aprobar el responsable/domicilio institucional publicable y el aviso con tratamientos reales; confirmar un canal ARCO/eliminación que opere; resolver `Require Log In` para el dominio de producción; confirmar las condiciones económicas antes de build/deploy productivo; y firmar la aceptación del riesgo residual. Hasta entonces: **NO APROBADA PARA PRODUCCIÓN**.
