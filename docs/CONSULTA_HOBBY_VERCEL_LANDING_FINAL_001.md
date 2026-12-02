# Consulta de elegibilidad de Vercel Hobby — LANDING-FINAL-001

**Estado: NO PUBLICADA; elegibilidad específica NO VERIFICADA.** La sesión oficial accedió a Vercel Community, pero el formulario dejó deshabilitado el botón `Create topic`. No hay URL, número de caso ni respuesta de Vercel.

## Bloqueo concreto

Revisión de fuentes oficiales al 2026-12-01:

- El plan Hobby es gratuito y está dirigido a proyectos personales; sus términos limitan el uso a personal/no comercial. Las cuotas del plan no deciden si un equipo universitario satisface esa condición.
- Vercel Support Terms ofrecen el foro comunitario a todos los clientes y lo señalan como canal de discusión para Hobby. Los tickets Hobby se aceptan para facturación o problemas de acceso/registro, no como canal garantizado para una interpretación general de elegibilidad.
- Community se basa en Discourse. El código de conducta requiere participación respetuosa, prohíbe eludir restricciones, limita la publicación de información privada/confidencial y establece edad mínima de 16 años. La sesión anterior identificó el perfil del equipo Rutitas. No se encontró una explicación oficial pública del motivo concreto por el que el botón `Create topic` quedó deshabilitado.

El texto preparado se ingresó en el formulario, pero `Create topic` permaneció deshabilitado; no se envió ni publicó la consulta. No se verificó si faltaba confirmar el correo, completar onboarding, seleccionar categoría u otro requisito. No se deben tratar esas posibilidades como causa comprobada ni sortear el control.

### Acción manual concreta

Coordinación debe iniciar sesión en Community con la cuenta oficial, abrir el perfil y comprobar si el correo del perfil está verificado y si hay pasos de bienvenida/aceptación comunitaria pendientes; después, abrir la categoría Help, completar los campos requeridos y verificar si `Create topic` se habilita. Si continúa deshabilitado, guardar una captura sanitizada del formulario (sin datos de perfil ni información financiera) y solicitar ayuda a moderación por un canal comunitario permitido. Solo si el problema es realmente de acceso/registro, los Support Terms permiten intentar un ticket Hobby sobre ese problema. La pregunta de elegibilidad debe ir al foro; no hay constancia de caso ni respuesta. No seleccionar Upgrade, Priority ni add-ons y no compartir datos internos del proyecto.

## Texto listo para enviar

> Somos un equipo universitario que mantiene una Landing informativa de un proyecto académico sin monetización, transacciones, clientes ni servicios de pago. ¿Este uso por un equipo universitario cumple el uso personal/no comercial permitido por la sección 4 de los Términos Hobby y las Fair Use Guidelines vigentes? ¿El carácter grupal del equipo o la accesibilidad pública de una Landing informativa cambia esa elegibilidad? Favor de responder sin recomendar un upgrade, add-on, consumo promocional ni cambio de facturación. El costo adicional autorizado por el proyecto es $0 MXN.

No incluir IDs internos, datos financieros, nombres personales ni capturas de la cuenta en la publicación.

## Fuente y alcance

- [Vercel Support Terms](https://vercel.com/legal/support-terms), revisados el 2026-12-01: Community Forum disponible para todas las cuentas; los tickets Hobby se admiten para asuntos de billing o login/registration.
- [Vercel Hobby Plan](https://vercel.com/docs/plans/hobby), [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) y [Terms of Service, sección 4 — Hobby Plan](https://vercel.com/legal/terms#hobby-plan), revisados el 2026-12-01: Hobby es gratuito con límites de uso y está restringido a uso personal/no comercial. La cuenta/plan visible o consumo dentro de cuotas no constituye respuesta vinculante sobre la elegibilidad de Rutitas.
- [Vercel Community Code of Conduct](https://community.vercel.com/opt/code-of-conduct), revisado el 2026-12-01: participación respetuosa, no publicar información confidencial, y no eludir restricciones comunitarias.

**Conclusión:** elegibilidad específica **NO VERIFICADA**. El gate Hobby no se considera resuelto por este documento. Presupuesto autorizado permanece `$0 MXN`; no se modificó plan, configuración ni facturación.

## Revisión documental adicional — 2026-12-01

La lectura de documentación oficial encontró una limitación técnica relevante y una aparente tensión entre páginas oficiales:

- [Vercel Limits](https://vercel.com/docs/limits), sección “Connecting a project to a Git repository”, dice que Vercel no admite conectar un proyecto de un equipo Hobby a repositorios propiedad de organizaciones Git.
- [Troubleshoot project collaboration](https://vercel.com/docs/deployments/troubleshoot-project-collaboration) dice que la colaboración es gratuita para repositorios públicos y, para equipos Hobby, explica restricciones de colaboración en repositorios privados y validación del autor de commits.
- **Afirmación histórica corregida por LANDING-CIERRE-003:** una revisión anterior asumió por el nombre del namespace que `rutitasrutitas-eng` era una organización GitHub. La API no se había consultado entonces; la observación de repo conectado no acreditaba tipo de propietario ni una excepción de Vercel.
- Los [Términos de Vercel, §4](https://vercel.com/legal/terms#hobby-plan) y las [Fair Use Guidelines](https://vercel.com/docs/limits/fair-use-guidelines) siguen limitando Hobby a uso personal/no comercial. El uso universitario no comercial descrito por coordinación es favorable para ese criterio, pero no responde la restricción separada sobre titularidad del repositorio Git.

**Dictamen histórico sustituido por la adenda CIERRE-003:** el razonamiento anterior sobre un repositorio propiedad de una organización se basaba en la inferencia errónea del namespace. La adenda posterior usa la respuesta API (`owner.type=User`) y vuelve a evaluar Hobby; consúltese esa conclusión para el estado actual. Las observaciones económicas previas permanecen con su fecha y no son garantía de costo futuro.

La consulta Community anterior sigue sin publicarse (`Create topic` deshabilitado). No se afirma que Vercel haya aprobado específicamente a Rutitas.

## Adenda LANDING-CIERRE-003 — titularidad, conexión y elegibilidad reevaluadas (2026-12-01)

Esta adenda corrige la conclusión anterior que llamó organización GitHub a `rutitasrutitas-eng`; se conserva esa línea previa únicamente como historial del error.

- **GitHub, API de repositorio consultada en modo lectura:** `GET https://api.github.com/repos/rutitasrutitas-eng/LandingPage_Rutitas` devuelve `owner.login=rutitasrutitas-eng`, `owner.type=User`, `visibility=public`, `private=false`, `default_branch=main`. El namespace no es una organización.
- **Vercel, conector oficial de solo lectura:** el proyecto `landing-page-rutitas` en `rutitasrutitas-8977` se relaciona con el deployment Git de rama `feature/landing-final-001`, SHA `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1`, y metadatos `githubOrg=rutitasrutitas-eng`, `githubRepo=LandingPage_Rutitas`. El valor `githubOrg` es el namespace/propietario del repo en la metadata; no contradice `owner.type=User`. El deployment consultado está `CANCELED`, target nulo, debido a Ignored Build Step; no demuestra build/Preview.
- **Límite de identidad:** GitHub atribuye ese SHA a `DxRxXgSo`. La documentación de Vercel exige para desplegar bajo Hobby que el autor del commit coincida con el owner del equipo Hobby mediante Login Connections. No se pudo verificar esa correspondencia: la lectura de `GET /v2/teams/{teamId}` devolvió 403; no se intentó cambiar de identidad ni tocar preferencias. Hace falta que coordinación/owner confirme de manera visual la conexión de GitHub y que el autor que publique sea el propietario Hobby asociado.
- **Términos:** la restricción de Vercel Limits que prohíbe conectar Hobby a repositorios propiedad de Git organizations **no aplica según la metadata oficial actual**, porque GitHub marca al propietario como User. La guía de colaboración indica que colaborar en repos públicos es gratuito. La cláusula Hobby exige uso personal o no comercial; coordinación describe Rutitas como proyecto académico sin finalidad comercial. Esto hace que el caso parezca compatible documentalmente, pero no es una decisión específica o aprobación individual de Vercel.
- **Costo:** esta corrección no altera la observación histórica de Hobby/uso dentro de cuotas/sin método de pago o facturas visibles; esas lecturas no son un hard cap ni garantía de costo futuro. No se cambió plan, configuración ni conexión, no se creó deployment y no se consumieron créditos.

**Dictamen Hobby:** ya no hay bloqueo de titularidad por organización GitHub; la elegibilidad de uso no comercial es favorable según la descripción de coordinación y los términos, con confirmación contractual individual ausente. Para un push controlado/CI puede planificarse sin cambiar infraestructura; antes de depender de un nuevo build Vercel, el owner debe confirmar la conexión Git/identidad autora. El costo adicional `$0 MXN` se mantiene como política del proyecto; Vercel no ofrece aquí una garantía de costo futuro.

### Preferencias de datos de Vercel — solo lectura

El Privacy Notice de Vercel describe que puede procesar IP, ubicación aproximada derivada de IP, información de navegador/dispositivo, solicitudes, logs, telemetría y datos de uso. Vercel documenta runtime logs de una hora en Hobby y build logs conservados indefinidamente; eso es una regla general de plataforma, no prueba de que esta Landing estática genere runtime logs ni de los campos/retención efectivos del proyecto. Las condiciones de localización/transferencias y la configuración concreta de Rutitas no se pudieron confirmar. El Data Processing Addendum publicado está formulado para cuentas Pro/Enterprise; no se presume que cubra este equipo Hobby.

Vercel documenta que el plan Hobby está optado por defecto para uso de datos en entrenamiento de modelos de IA (código, chats de agentes, telemetría de builds/deployments/errores y estadísticas agregadas), con exclusión voluntaria desde Team Settings → Data Preferences. La exclusión se aplica a usos futuros y no revierte información ya compartida; Hobby no permite excluir la mejora de productos que no use entrenamiento de modelos. La opción del equipo Rutitas **NO VERIFICADA**: el endpoint de lectura de equipo devolvió 403 y no se cambió nada. **Recomendación:** el owner revise Data Preferences y opte por exclusión de entrenamiento si coordinación no desea ese uso de código/telemetría; esto no equivale a opt-out de todos los usos de datos de Vercel.

Fuentes oficiales revisadas el 2026-12-01:

- [Vercel Limits — conexión de repositorios y retención de logs](https://vercel.com/docs/limits)
- [Vercel Troubleshoot project collaboration — colaboración pública y atribución de autor Hobby](https://vercel.com/docs/deployments/troubleshoot-project-collaboration)
- [Términos de Vercel, §4 Hobby](https://vercel.com/legal/terms#hobby-plan)
- [Vercel Privacy Notice](https://vercel.com/legal/privacy-notice)
- [Vercel Logs — retención por plan](https://vercel.com/docs/logs/runtime)
- [Vercel DPA](https://vercel.com/legal/dpa)
- [Cambios de Terms — preferencias de entrenamiento IA](https://vercel.com/changelog/updates-to-terms-of-service-march-2026)
- [LFPDPPP vigente, Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf)

### Campos para cotejo manual de Login Connections — LANDING-CIERRE-004 (2026-12-02)

No se volvió a inspeccionar ni modificar la sesión de Vercel. El propietario deberá comparar en su pantalla estos valores antes de depender de builds de Hobby:

| Campo | Referencia de trabajo | Estado |
|---|---|---|
| Owner/proyecto Hobby | `rutitasrutitas-8977` / `landing-page-rutitas` | Observado en dashboard el 2026-12-01; owner debe confirmar el usuario efectivo |
| Usuario GitHub conectado | El que aparezca en Login Connections y satisfaga los términos de atribución | Pendiente de lectura manual del propietario |
| Autoría de commit | `DxRxXgSo` para SHA `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1` según evidencia anterior | Comparar identidad; no cambiar autor, vínculo o historial para simular coincidencia |
| Repositorio conectado | `rutitasrutitas-eng/LandingPage_Rutitas` | Coincide en evidencia de API/deployment previa |
| Rama de producción | `main` | Confirmada en dashboard 2026-12-01; no revisada de nuevo |
| Ignored Build Step | `Only build production` | Confirmado en dashboard 2026-12-01; no revisado de nuevo |

Si la identidad GitHub conectada y autoría no coinciden, detenerse antes de depender de un nuevo build de producción y solicitar revisión de Vercel; no cambiar conexiones ni reescribir commits dentro de esta tarea.

### LANDING-CIERRE-005 — lectura parcial del preflight (2026-12-02)

| Control | Evidencia actual | Estado |
|---|---|---|
| Equipo/plan | Conector oficial Vercel reporta el equipo `rutitasrutitas-8977` como Hobby. | Verificado por API de solo lectura |
| Proyecto/repositorio | `landing-page-rutitas` conectado a `rutitasrutitas-eng/LandingPage_Rutitas`; API GitHub indica repo público, propietario tipo User y default `main`. | Verificado |
| Deployment productivo consultado | Estado `READY`, target `production`, branch `main`, SHA `e869bd2283dca9d11b633de5b78ed30df31d72c0`. | Verificado como registro; no prueba todas las rutas HTTP |
| Deployment de feature | Para SHA `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1`: `CANCELED`, target nulo; sin evidencia de build completado. | Verificado en API |
| AI Gateway | Consulta de uso de 30 días devolvió filas/serie vacías. | Verificado solo en el resultado consultado; no es un ledger de costos |
| Billing | Endpoint de costos respondió `costs_not_found`. | No verificado; no permite afirmar cero cargos |
| Login Connections/autoría | Edge se identificó, pero la ventana estaba minimizada y no se pudo inspeccionar. | No verificado |
| Ignored Build Step y reglas | El conector no expone el valor actual; evidencia visual del 2026-12-01 es histórica. | No verificado en este preflight |
| Métodos de pago, facturas, add-ons/Priority, auto-reload/cuotas y Data Preferences | No expuestos por la consulta disponible; Edge no accesible. | No verificado |

GitHub confirmó repositorio público y PR #19 Draft. El workflow de `main` escucha `pull_request` hacia `main`/`feature/landing-001-compliance` y `workflow_dispatch`, no `push`; usa `ubuntu-latest`. La documentación oficial GitHub indica que los runners hosted estándar son gratuitos para repos públicos. Esto cubre los minutos estándar del workflow, no almacenamiento, Vercel u otros servicios.

**Gate de push: incompleto/bloqueado.** No se cotejó Login Connections con la autoría del commit y no se pudieron verificar configuraciones/billing actuales de Vercel. La autorización condicional no permite publicar mientras falten estos controles. Intervención puntual: coordinación debe restaurar/maximizar la ventana autenticada de Edge y avisar cuando quede visible. No cambiar identidad, ajustes, historial o servicios. No se creó Preview ni hubo push en esta tarea.
