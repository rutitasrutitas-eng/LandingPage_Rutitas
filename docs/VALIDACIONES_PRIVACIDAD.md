# Validaciones obligatorias del aviso de privacidad Rutitas

## Actualización de configuración GA4 — 2026-11-26

Inspección autenticada en la cuenta oficial de Rutitas, con lectura salvo los cuatro ajustes expresamente autorizados por coordinación. La evidencia visual se observó en la consola; no se guardaron capturas ni datos de sesión en el repositorio.

| Control | Resultado observado tras reabrir |
|---|---|
| Propiedad / flujo | Propiedad `565238699`, flujo web Rutitas Landing Page, Measurement ID `G-MKN6YXXZ8Y`, URL `https://landing-page-rutitas.vercel.app/` |
| Retención de eventos / usuarios | 2 meses / 2 meses |
| Borrar por actividad nueva | Desactivado |
| Google Signals / datos proporcionados por usuarios | Desactivados / desactivados |
| Personalización de anuncios | 0 de 307 regiones permitidas |
| Recogida granular ubicación/dispositivo | Desactivada |
| Medición mejorada | Desactivada |
| Ocultación | Correo activa; 17 claves de parámetro URL |
| Recogida del flujo | La consola indica que no está activada y no muestra datos recibidos |
| GTM `GTM-NFJDHQXM` | Workspace sin etiquetas; contenedor sin versiones publicadas observadas |
| Vinculaciones publicitarias inspeccionadas | Google Ads, AdMob, AdSense, Ad Manager, Display & Video 360 y Floodlight: sin vinculaciones completadas |
| Landing local | `.env.example` mantiene `VITE_GA_MEASUREMENT_ID=` vacío; el código requiere ID válido y consentimiento. No se inspeccionó Vercel en esta revisión. |

La configuración de retención de GA4 no confirma la política general de retención de Rutitas ni demuestra que no haya existido tratamiento anterior. No se activaron Analytics/GTM ni se generaron eventos reales. El aviso continúa BORRADOR NO RATIFICADO; su aprobación legal y la confirmación de finalidades/proveedores permanecen pendientes.

**Estado:** Borrador técnico, no ratificado. Fecha de revisión de repositorios: 17 de noviembre de 2026.

## Verificación técnica histórica en GitHub (solo lectura)

**Corte consultado:** 2026-11-17. Se consultaron PR metadata, diff/archivos en sus SHA de cabecera, rama `main` y check-runs públicos. Las referencias describen código disponible, no una integración operativa ni tratamiento de datos en producción.

### Android

- `main` está en `df87c74b3baea7cc8779019a01a50fd1091d0f4d`.
- [PR #9 — autenticación Backend, Fase A](https://github.com/rutitasrutitas-eng/Rutitas_App/pull/9) sigue **abierto, no fusionado**. Base `main` (`df87c74…`), head `feature/android-backend-phase-a` (`75eb7ca58886fea3f0de13597b6e88b676556849`). El código añade Retrofit/auth, almacenamiento del token, manejo inicial de sesión y pantallas de Backend.
- [PR #10 — perfil, rutas y errores](https://github.com/rutitasrutitas-eng/Rutitas_App/pull/10) sigue **abierto, no fusionado** y depende del PR #9. Base `feature/android-backend-phase-a` (`75eb7ca…`), head `feature/android-backend-phase-b` (`36422554f6880f1a18545d8b1ce83aaed2af9303`). El código añade operaciones de perfil/rutas, pantallas, recuperación de sesión y manejo 401/409/429/503 y Retry-After.
- `android/app/build.gradle.kts` en ambos heads conserva `DEMO_MODE=true`; la URL por defecto para la capa Backend es `https://example.invalid/api/v1/`. La existencia de Retrofit y pantallas conectadas en ramas de PR no implica que las use el flujo predeterminado de la app.
- Los bodies de PR reportan 48 pruebas instrumentadas para #9 y 58 para #10. Check-runs publicados: [Actions #44005616215](https://github.com/rutitasrutitas-eng/Rutitas_App/actions/runs/44005616215) con tres jobs exitosos en PR #9, y [Actions #44020645292](https://github.com/rutitasrutitas-eng/Rutitas_App/actions/runs/44020645292) con tres jobs exitosos en PR #10. La consulta de estado combinado de ambos SHA devolvió `pending`; por ello no se afirma que el estado global requerido de cada PR esté aprobado.
- Las pruebas Android revisadas construyen respuestas HTTP mediante interceptores `OkHttp` y usan `https://example.invalid/api/v1/`; por ejemplo, [BackendRoutesRateLimitTest](https://github.com/rutitasrutitas-eng/Rutitas_App/blob/36422554f6880f1a18545d8b1ce83aaed2af9303/android/app/src/androidTest/java/mx/edu/uttt/rutitas/BackendRoutesRateLimitTest.kt) y [BackendErrorHandlerTest](https://github.com/rutitasrutitas-eng/Rutitas_App/blob/36422554f6880f1a18545d8b1ce83aaed2af9303/android/app/src/androidTest/java/mx/edu/uttt/rutitas/BackendErrorHandlerTest.kt) de PR #10. Sirven para probar lógica del cliente y errores simulados, **no** hacen solicitudes al Backend Rutitas. `DEMO_MODE` se verifica en el [build.gradle.kts del head #10](https://github.com/rutitasrutitas-eng/Rutitas_App/blob/36422554f6880f1a18545d8b1ce83aaed2af9303/android/app/build.gradle.kts).
- El texto del PR #10 deja pendientes las pruebas de los siete endpoints contra un entorno HTTPS autorizado. No encontramos evidencia de llamadas Android–Backend reales ni las ejecutamos.

### Backend

- `main` está en `a95e62e2f0f9fbde46af0144c9fb89c858670c94`; [PR #6 de contrato](https://github.com/rutitasrutitas-eng/Rutitas_BackEnd/pull/6) está **fusionado** en ese commit.
- El Backend mantiene código para los siete endpoints de registro/login/logout, perfil propio GET/PATCH y rutas GET/listado/detalle. La fusión de PR #6 actualizó documentación/contrato; por sí sola no conecta ni valida el cliente Android.
- Los tres check-runs de [Actions #44020116632](https://github.com/rutitasrutitas-eng/Rutitas_BackEnd/actions/runs/44020116632) aparecen exitosos para el SHA de `main`. Son verificaciones de CI del Backend, no pruebas de comunicación Android–servidor.
- El README de esa versión declara que todavía no hay un entorno HTTPS y MongoDB de pruebas autorizado y desplegado. No se localizaron resultados que acrediten los siete endpoints consumidos desde Android contra un servidor real. No se hicieron llamadas a un servicio remoto durante esta revisión.
- La revisión previa de controladores en el mismo SHA no encontró operaciones de viajes/reservas ni `DELETE` de cuenta. La baja DEMO local no demuestra borrado en Backend.

### Qué está y qué no está verificado

| Estado | Evidencia |
| --- | --- |
| Código disponible para revisión | Cambios de Android en PR #9/#10; Backend y contrato en `main` tras PR #6. |
| Integrado en `main` de Android | No: ambos PR Android siguen abiertos. |
| `DEMO_MODE` | `true` en los heads Android #9 y #10. |
| Pruebas simuladas del cliente | Bodies de PR reportan 48 y 58 pruebas instrumentadas; test sources usan interceptores/respuestas fabricadas. CI publica jobs exitosos, pero el estado combinado de cada SHA fue `pending`. |
| Pruebas funcionales contra servidor real | No confirmadas en evidencia consultada; PR #10 las lista como pendientes. No se ejecutaron aquí. |
| Servicio Android–Backend operativo en producción | No demostrado. |
| Aviso legal | Continúa como borrador pendiente de validación humana; no se cambia a definitivo. |

La captura anterior de Android `feature/integracion-android-ci-cd` (`4b2ea8d10f4dbc94830db515a65dd3d00c6a66ad`) queda como **cotejo histórico**, no como referencia vigente de la integración en PR.

### Landing y analítica — corte histórico del 2026-11-17

- Landing local: no contiene formulario de registro. Analytics requiere ID válido y consentimiento afirmativo.
- No se verificó Measurement ID real, propiedad GA4 ni envío a servicio externo. Las pruebas con ID sintético interceptan las solicitudes externas.

## Decisiones de coordinación para el borrador — 2026-11-17

Estas decisiones actualizan el contenido, pero no sustituyen la validación del tratamiento real ni la aprobación legal.

| Tema | Información indicada por coordinación | Estado y límite |
|---|---|---|
| Responsable operativo | Equipo de Rutitas | Indicado para operación del proyecto; no identifica al responsable legal completo ni a la entidad jurídica. |
| Contacto | `rutitas.rutitas@gmail.com` | Mostrado como enlace `mailto:`; no se verificó administración del buzón ni procedimiento de atención. La Landing no recibe ni almacena solicitudes. |
| Conservación prevista | Hasta 2 meses | Propuesta sujeta a revisión técnica y legal; punto inicial, categorías, respaldos y excepciones por validar. No se afirma que esté implementada. |
| Eliminación | Se desarrollará un botón Android y mecanismo seguro en Backend | Futuro, no operativo. Mark y Ame deben implementar y validar; el borrado DEMO actual es local y no acredita eliminación remota. |
| Política económica | Costo adicional autorizado de $0 MXN | Restricción de Rutitas, no garantía de gratuidad de terceros. No activar servicios con costo potencial sin resolver compatibilidad con esta política. |

### Proveedores: uso comprobado y posibilidades

| Proveedor | Clasificación para este borrador | Evidencia/límite |
|---|---|---|
| Vercel | En uso para alojar la Landing | El sitio y proyecto Vercel existen. Esto no acredita que aloje el Backend ni datos de cuenta. |
| Google Analytics | Código opcional integrado; uso real no confirmado | No se verificó ID GA4 real, propiedad ni recolección activa. La prueba sintética intercepta solicitudes. |
| MongoDB Atlas | Contemplado / pendiente | Hay repositorios MongoDB en el Backend revisado; no se confirmó clúster, cuenta ni conexión Atlas operativa. |
| Microsoft Azure | Contemplado / pendiente | No se presenta como proveedor activo del servicio; confirmar recursos y configuración antes de describir uso. |
| Google Maps Platform | Contemplado / pendiente | No se confirmó uso/transmisión en la app operativa; permisos Android no prueban uso del proveedor. |
| Google Play | Previsto para distribución / pendiente | No se confirmó ficha pública ni distribución activa de la aplicación. |

La matriz anterior separa código/configuración de servicios activados, tratamiento de datos y contratos. Corresponde al corte del 2026-11-17; no debe leerse como la última información de infraestructura. La confirmación de despliegue posterior se registra aparte abajo. Los datos de tratamiento y contratos continúan pendientes.

## Informe posterior de infraestructura — 2026-11-19

Coordinación informó que infraestructura reportó el despliegue y verificación de los siete endpoints del Backend en Microsoft Azure con MongoDB Atlas. Esta es información recibida de coordinación; no se inspeccionaron recursos Azure/Atlas ni se hicieron solicitudes HTTP en esta actualización.

| Hecho | Estado y límite |
|---|---|
| API Backend | Despliegue/verificación de siete endpoints reportados por infraestructura: registro, login/logout, perfil propio GET/PATCH y catálogo/listado/detalle de rutas, según el contrato revisado. Esto describe infraestructura y endpoints técnicos, no disponibilidad de producto al público. |
| Proveedores | Microsoft Azure y MongoDB Atlas se clasifican como infraestructura del Backend **reportada como desplegada/en uso**. Contratos, regiones, subencargados, transfers y servicios exactos continúan por confirmar con evidencia del equipo. Vercel aloja la Landing. |
| Tratamiento de datos | El despliegue no demuestra si hubo solicitudes de usuarios reales ni qué datos se recibieron, consultaron, registraron o almacenaron. Se requiere comprobación separada de tráfico autorizado y registros/configuración de datos, sin exponer información personal. |
| Android | El último cotejo documentado de Android (2026-11-17) muestra `DEMO_MODE=true`; PR #9/#10 y pruebas del cliente no prueban integración real contra la API. Confirmar de nuevo SHA/estado antes de una decisión de release. |
| Reservas y viajes multiusuario | No se incluyen como funciones operativas confirmadas. Los endpoints de catálogo de rutas no prueban reservas ni coordinación de viajes. |
| Eliminación remota | Sigue pendiente/no operativa; los siete endpoints reportados son de autenticación, perfil y catálogo, no constituyen el mecanismo de baja. El flujo Android/Backend requiere implementación y validación de Mark y Ame. |

La condición de borrador permanece. Este informe no confirma categorías reales de datos personales ni sustituye la revisión legal.

## Actualización LANDING-021 — 2026-11-25

Coordinación comunicó identidad para la candidata pública. Por instrucción vigente, el domicilio personal se omite de las páginas públicas candidatas y de este documento hasta recibir autorización expresa de publicación. El carácter legal y el régimen aplicable siguen pendientes de ratificación. No se replica información personal en esta matriz interna.

| Tema | Estado candidato / evidencia | Pendiente |
|---|---|---|
| Contacto y atención | `rutitas.rutitas@gmail.com` confirmado como contacto oficial. Coordinación confirma atención conjunta del Equipo de Rutitas; se recomienda responsable asignado por caso. | Designar formalmente quién tramita ARCO; aprobar identidad segura, folio, seguimiento y respuesta. El email por sí mismo no prueba identidad. |
| ARCO | Candidata propone asunto «Solicitud de privacidad — Rutitas», descripción mínima, acuse, asignación, verificación segura, registro y respuesta. Incluye referencia a plazos LFPDPPP arts. 28–31 sujeta a revisión. | Proceso no aprobado ni operativo; confirmar régimen aplicable, requisitos exactos, identidad y cómputo legal. Fuente revisada: Cámara de Diputados, LFPDPPP, https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf. |
| Analytics | El código local requiere consentimiento, admite revocación y reaceptación sin recarga, y bloquea eventos propios con estado denied. El ID real sigue vacío; no se activa GA4/GTM. | La consola Edge no pudo consultarse: ventana minimizada sin reactivación disponible por la herramienta y navegador automatizado Edge no disponible. Retención, reset, Signals, publicidad, datos de usuario y estado de recopilación son **NO VERIFICADOS**. |
| Eliminación | Continúa no operativa remotamente. Email no inicia plazo; los siete días empezarían tras confirmación Backend de una solicitud validada. | Mark/Ame deben implementar y validar Android/Backend; coordinación debe habilitar un canal externo real y proceso seguro. |
| Dato legal | Los hechos indicados se incorporaron a una candidata con advertencia BORRADOR NO RATIFICADO. | Ratificación legal, finalidades/datos por superficie, proveedores y transferencias, retención y aprobación final. |

La revisión normativa consultó el texto vigente publicado por la Cámara de Diputados. La candidata no afirma cumplimiento ni constituye asesoría legal.

## Cotejo inicial del Backend `main` — LANDING-FINAL-001 (2026-12-01; supersedido parcialmente)

Consulta de solo lectura a GitHub. Rama `main` observada en `9b32a119defcea1b559ee201a178c032142e3415`. Esto es evidencia de historial/código fuente; no se consultaron Azure, MongoDB Atlas, logs, datos de usuarios ni endpoints de producción.

| Cambio integrado | Evidencia en GitHub | Qué permite afirmar | Qué no demuestra |
|---|---|---|---|
| PR #7 `feat(backend): Durable account deletion DELETE-001`, merge `071b9484e50fcc227c2f91c346754c711d8c121e`, head `b1edfca0a27081f17edb01943d9dbeb9d7c00b9b` | Código y pruebas de eliminación programada en PR; descripción reporta CI Run #66 con 4/4 jobs y 184/184 resultados combinados, sin despliegue. | Hay una implementación de eliminación durable integrada a Backend `main`; el PR documenta suspensión, recuperación/cancelación y worker restringido por configuración/entorno. | No confirma que Azure ejecute este SHA, que el worker esté habilitado, que la API esté expuesta, que Mark/Ame hayan realizado prueba end-to-end en el entorno real, ni que se hayan eliminado datos reales. |
| PR #12 `docs(recurring): contract reconciliation and DEC-09 evidence`, merge `e354111ed2d5500e54d2ca39c329d950d7b56d23`, head `41ce2b8965524085b19c4928f99bd761d90bb5b5` | Solo artefactos/documentos SDD y OpenAPI candidato v0.3. El cuerpo dice Gate SDD-1 no aprobado, escenarios oficiales `NOT_RUN`, sin implementación, migraciones, HTTP/MongoDB ni despliegue. | Hay un contrato/propuesta de 14 operaciones de salidas recurrentes y reservas. | No existe evidencia de endpoints de reservas/viajes funcionales o utilizables. No anunciar la propuesta como función del producto. |
| PR #13 `feat(maps): implement isolated MAPS-001 mock API`, merge `9b32a119defcea1b559ee201a178c032142e3415`, head `85d5b5bee39454306793f4dd388cbbc96771526b` | Controlador de mapas y `MockMapsProvider`; el cuerpo especifica proveedor simulado, sin consumo Azure Maps, datos reales ni despliegue productivo; GitHub Actions figuraba pendiente de verificación en la descripción del PR. | Código de API de mapas mock integrado a `main`; sus resultados son simulados. | No demuestra un proveedor Google Maps/Azure Maps real, ubicaciones/trayectos de usuarios ni servicio público activo. |

### Distinciones vigentes para el aviso

- **Código en `main`:** el Backend incluye los cambios fusionados anteriores además del contrato histórico de identidad/rutas. Es disponibilidad de código fuente.
- **Infraestructura:** Azure y MongoDB Atlas fueron reportados como entorno desplegado por coordinación/infraestructura. Esta revisión no verificó el deployment actual, SHA, worker, conectividad, disponibilidad, tráfico o logs.
- **Funciones públicas:** no se verificó que el público pueda usar la API; Landing sigue informativa. Android se mantiene `DEMO_MODE=true` según el último cotejo de cliente registrado, sin llamadas reales acreditadas.
- **Tratamiento efectivo:** NO VERIFICADO. Ni código, merge, configuración de proveedor ni reporte de despliegue prueban por sí mismos que se hayan recibido/procesado datos personales.
- **Eliminación:** el código DELETE-001 integrado es un avance nuevo y debe reconocerse. Sin embargo, `specs/014-backend-delete-001/spec.md`, `tasks.md` y `docs/BACKEND_DELETE_001.md` que siguen en `main` continúan declarando `implementación no iniciada`/`verificación no ejecutada` y mantienen gates pendientes. Esta contradicción requiere reconciliación de Mark; además, falta confirmar despliegue y prueba funcional autorizada antes de cambiar la página pública.

Las fuentes del corte inicial son [Backend main](https://github.com/rutitasrutitas-eng/Rutitas_BackEnd/commit/9b32a119defcea1b559ee201a178c032142e3415), [PR #7](https://github.com/rutitasrutitas-eng/Rutitas_BackEnd/pull/7), [PR #12](https://github.com/rutitasrutitas-eng/Rutitas_BackEnd/pull/12) y [PR #13](https://github.com/rutitasrutitas-eng/Rutitas_BackEnd/pull/13). La subsección siguiente actualiza lo que cambió después, sin borrar el corte histórico.

## Actualización verificada de MAPS-001 y DELETE-001 — 2026-12-01

Consulta de GitHub realizada en esta continuación. Los merges y checks se verificaron directamente; la aceptación de Ulises y el estado de infraestructura Azure/Atlas son información entregada por coordinación, no una inspección directa de esos servicios.

| Evidencia vigente | Verificado | Límite de la evidencia |
|---|---|---|
| Backend PR #19, head `8ff109592274c6e5ac90de6a133a7927ff3c66a2`, merge `e1ea487d99df923a6ff01ccb372e1e9c9cc668cd` | `merged`; Actions run #91 (`46687584860`) `success`. El PR modifica el logging global para recuperar observabilidad y sanitiza eventos/campos definidos en su cambio. | No demuestra despliegue de ese SHA en Azure, operación de Maps real ni certificación integral de privacidad. La prueba local 303/303 es reportada en el cuerpo del PR/coordinación, no repetida aquí. |
| Backend PR #20, head `48bd70dd4711808b96b7f506f3089732668aa4af`, merge `7244b1698dcc6c18c1b260599ef452b21ffd26c7` | `merged`; Actions run #92 (`46689921787`) `success`. Ocho documentos concilian DELETE-001 con el código integrado por PR #7 e inventarían datos modelados. | Los documentos dicen que el worker está deshabilitado por defecto/restringido a Testing, despliegue Azure/Atlas no comprobado y aceptación integral NO-GO; no equivale a eliminar cuentas en producción. |
| Estado informado por coordinación/infraestructura | Azure Container App + MongoDB Atlas reportados como desplegados/verificados; siete endpoints técnicos reportados. | No consultamos Azure/Atlas ni verificamos SHA del contenedor, rutas expuestas, telemetría, datos, ni solicitudes de usuarios en esta continuación. |

### Estados que deben mantenerse separados

- **Código disponible:** Backend `main` integra autenticación/perfil/rutas, DELETE-001, MAPS mock y documentos conciliados; el contrato recurrente sigue siendo propuesta, sin operación confirmada.
- **Infraestructura reportada:** Azure y Atlas, con siete endpoints, según coordinación/infraestructura. No atribuir el código fusionado actual al contenedor sin correlación de SHA/imagen.
- **Funcionalidad utilizable por público:** no verificada. Los 401 sin credenciales son solo evidencia de conectividad y rechazo anónimo; no prueban flujos completos.
- **Android:** `DEMO_MODE=true` reportado; no hay prueba Android→Backend real. Viajes/reservas multiusuario no están operativos.
- **Datos personales reales:** desconocido/no verificado. El inventario de código muestra categorías potenciales; no acredita documentos existentes ni ausencia de tratamiento.
- **Eliminación:** la implementación DELETE-001 está en código; el worker está apagado por defecto en la SDD actualizada, las pruebas Android–Backend siguen NOT_RUN y no existe validación end-to-end de entorno real. Mantener `/eliminar-cuenta` como no operativa.
- **MAPS:** el cambio de logging conserva observabilidad con saneamiento específico. MAPS mock está aislado por configuración; no hay Azure Maps/Google Maps real acreditado.

La página de privacidad candidata ya expresa que el equipo reporta el Backend desplegado con siete endpoints, a la vez que aclara que no se ha confirmado acceso público ni tratamiento personal efectivo. No cambiar ese texto a “sin Backend” ni a “servicio completamente operativo”. No divulgar identificadores internos de recursos en el sitio público.

### Próximas confirmaciones técnicas específicas

Mark/infraestructura debe comunicar (sin PII, tokens, valores de configuración ni capturas de datos): SHA/versión de imagen realmente activa, inventario de operaciones efectivamente desplegadas, estado del worker, evidencia de prueba funcional autorizada y si existen categorías de datos personales reales procesadas. Si no existe esa evidencia, mantener esos ítems NO VERIFICADOS; no pedir una redacción/deploy nuevo únicamente para completar esta Landing.

Se intentó solicitar a Mark esta conciliación mediante comentario de solo contexto en el PR #7; GitHub rechazó la operación con `403 Resource not accessible by integration`. No se intentó eludir el permiso. La solicitud concreta, sin datos personales ni secretos, queda para que coordinación la transmita por el canal aprobado.

## Auditoría de dependencias — actualización del 2026-11-17

> **Nota posterior (LANDING-017, 2026-11-19):** las cifras y el estado del advisory descritos en esta sección corresponden exclusivamente a la consulta del 2026-11-17. GitHub retiró `GHSA-fc5q-39xc-vjpf` el 2026-11-18 como no problema de seguridad; `npm audit --json` local del 2026-11-19 reportó 0 vulnerabilidades. Se conserva la evidencia histórica sin mantener este advisory como riesgo activo. El árbol de herramientas aún contiene `picomatch@4.0.7`; revisar el audit de CI por otros avisos.

`npm audit --audit-level=high` consultado el 2026-11-17 terminó con **exit 1 y 11 entradas de severidad alta** en el árbol transitivo, agrupadas alrededor de `picomatch@4.0.7`, `fdir`, `tinyglobby`, Vite/Vitest y las herramientas TypeScript-ESLint. El advisory [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) identifica ReDoS por patrones extglob repetidos, afecta `picomatch <=4.0.7` y a la hora de consultar aún no lista versión corregida.

El árbol está en dependencias de desarrollo/build; no se encontró `picomatch` en dependencias runtime directas de la Landing. Esto no convierte el hallazgo en resuelto: un proceso local/CI que procese patrones no confiables puede ser relevante. `npm audit fix --force` propone degradar Vitest a `3.1.4` como cambio major; no se ejecutó ni se aplicó override/downgrade por la ausencia de versión corregida declarada y el riesgo de incompatibilidad. Se requiere una actualización compatible cuando el advisory publique un fix y volver a correr `npm ci`, pruebas, build y audit.

## Pendientes restantes tras LANDING-021 — 2026-11-25

- [x] Coordinación proporcionó la identidad para la candidata. El domicilio personal no se publica ni replica en esta rama mientras no exista autorización expresa vigente. La ratificación del carácter legal y régimen aplicable sigue pendiente.
- [x] Coordinación confirmó el correo oficial `rutitas.rutitas@gmail.com` y su atención conjunta por el Equipo de Rutitas. [ ] Designar responsable formal por solicitud, aprobar verificación/seguimiento y habilitar proceso ARCO; la Landing no recibe solicitudes.
- [ ] Inventario de datos exacto de Android y Backend: obligatorios, opcionales y sensibles.
- [ ] Cotejar de nuevo ramas/SHA de Android y Backend al preparar una versión legal para aprobación.
- [ ] Determinar uso verdadero de permisos de ubicación y cámara, fotos, documentos y datos de viajes.
- [ ] Finalidades primarias y secundarias con consentimiento aplicable.
- [ ] Confirmar en uso efectivo y por sistema proveedores, funciones, ubicación, transferencias y subencargados. Vercel aloja la Landing; Azure/Atlas son infraestructura Backend reportada, sin tratamiento efectivo verificado; GA4 configurado pero sin medición desde la Landing; GTM no habilitado; Maps/Play pendientes de confirmar como proveedores efectivos.
- [ ] Validar técnicamente/legalmente la previsión de hasta 2 meses, inicio, categorías, respaldos y excepciones.
- [ ] Mark y Ame deben implementar y validar el botón de Android y el mecanismo seguro en Backend; definir protocolo de identidad/respuesta y probar el borrado remoto antes de presentarlo como disponible.
- [ ] Medidas de seguridad efectivamente implementadas; no declarar certificaciones inexistentes.
- [ ] Fecha de entrada en vigor, control de cambios y aprobación humana del responsable.
- [ ] Concordancia con etiquetas Data safety de Google Play y aviso resumido dentro de la app (funciones futuras; alcance Android por confirmar).
- [ ] Revisar si usuarios menores de edad pueden registrarse y, de ser así, medidas y consentimientos aplicables.

## Fuentes externas de referencia (consultadas nov 2026)

Estas referencias fueron entregadas dentro del paquete; Codex no las revisó como asesoría legal ni las usa para declarar cumplimiento. Deben verificarse por la persona responsable antes de ratificar el texto.

- https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf — LFPDPPP publicada por Cámara de Diputados, texto vigente consultado el 2026-11-25; arts. 28–31 referidos por la propuesta ARCO, con aplicabilidad pendiente de revisión legal.
- https://support.google.com/googleplay/android-developer/answer/10144311 — política de privacidad accesible y Data safety.
- https://support.google.com/googleplay/android-developer/answer/13327111 — enlace web de eliminación y mecanismo dentro de app.
- https://legal.blablacar.com/es-mx/privacy-policy/ — categorías por comunidad/viajes.
- https://privacycenter.didiglobal.com/MX/privacy-notice/e092a6655fadcc7f615083bd284e1a22/es_MX — referencia sector transporte; no copiar texto ni asumir tratamientos de DiDi.

## Revalidación de consolas — LANDING-FINAL-001 (2026-11-30)

Esta adenda registra observaciones posteriores, separadas de los informes históricos. Se revisó en modo lectura bajo la cuenta oficial de Rutitas cuando correspondía.

| Superficie | Estado observado | Límite de lo que demuestra |
|---|---|---|
| Backend / Azure / Atlas | Se conserva el reporte previo de infraestructura: siete endpoints desplegados/verificados en Azure con MongoDB Atlas. | No se inspeccionaron los recursos ni tráfico de producción en esta actividad; la infraestructura y el contrato de endpoints no prueban tratamiento efectivo de datos personales ni disponibilidad pública. |
| Android | El estado reportado/documentado continúa `DEMO_MODE=true`, con almacenamiento local de DEMO. | No se probaron llamadas reales Android→Backend. Viajes multiusuario/reservas siguen sin operación confirmada. |
| Eliminación | El mecanismo remoto continúa pendiente/no operativo. | El correo no inicia el plazo de recuperación ni confirma identidad o eliminación. No hay endpoint/formulario público confirmado. |
| GA4 | Propiedad 565238699 / flujo `G-MKN6YXXZ8Y`; retención usuario/eventos 2 meses; reset con nueva actividad apagado; Signals, datos de usuario, ads en 0/307 regiones, ubicación/dispositivo granular y medición mejorada apagados; ocultación de correo y 17 parámetros activa. | El flujo indicó que la recogida no está activada y no mostró datos recibidos. La Landing local y las variables del proyecto Vercel no contienen el ID real. La configuración no acredita ausencia de actividad histórica ni aprueba finalidad/base legal. |
| Search Console | La cuenta oficial pudo consultar la propiedad `https://landing-page-rutitas.vercel.app/`; el panel mostraba `sitemap.xml` Correcto y una página indexada. | No se reenvió sitemap ni se solicitó indexación. La lectura del panel no revalidó método de verificación ni garantiza accesibilidad pública actual. |
| Google Tag Manager | Contenedor `GTM-NFJDHQXM`; no hay etiquetas en el workspace y la pestaña Versiones indica que no existe ninguna versión. | No se publicó ni modificó el contenedor. La observación no equivale a auditoría de cada permiso del producto Google. |
| Vercel | Plan Hobby, proyecto/repo correctos, `Only build production`; `Require Log In` y Standard Protection activos para dominios predeterminados; lista de variables del proyecto vacía. | La URL `.vercel.app` no fue verificada como accesible sin sesión. La consulta actual completa de Billing no estuvo disponible; no se afirma saldo total/cargos de la cuenta iguales a cero. |

El proyecto no activa Analytics/GTM ni transmite eventos reales desde la Landing en esta revisión. Las páginas legales se mantienen como **BORRADOR NO RATIFICADO**. La nota sobre `Require Log In` y falta de acceso público corresponde a la observación histórica del 30-11 y queda supersedida por la prueba anónima HTTP 200 del 01-12; no se modificó protección.

## Corte final MAPS-001 / DELETE-001 — 2026-12-01

Esta adenda es el estado más reciente de Backend revisado para LANDING-FINAL-001; las fechas anteriores se conservan como evidencia histórica.

- GitHub confirma Backend PR #19 MAPS-001 merged: head `8ff109592274c6e5ac90de6a133a7927ff3c66a2`, merge `e1ea487d99df923a6ff01ccb372e1e9c9cc668cd`, CI run #91 (`46687584860`) `success`. El PR elimina la supresión global de logging y aplica sanitización de eventos/campos definidos. No equivale a certificación de privacidad integral ni despliegue Azure. La aceptación favorable de Ulises la reportó coordinación; no se encontró en el timeline como review de GitHub.
- GitHub confirma Backend PR #20 de conciliación DELETE-001 merged: head `48bd70dd4711808b96b7f506f3089732668aa4af`, merge `7244b1698dcc6c18c1b260599ef452b21ffd26c7`, CI run #92 (`46689921787`) `success`. Backend main ahora apunta a `7244b1698dcc6c18c1b260599ef452b21ffd26c7`. La SDD reconcilia el código fusionado mediante PR #7; su estado integral sigue NO-GO, worker apagado por defecto/restringido a Testing, 28 escenarios Android–Backend `NOT_RUN` y estado Azure/Atlas no verificado en ese reporte.
- Coordinación/infraestructura reporta Azure + MongoDB Atlas desplegados/verificados y siete endpoints técnicos. No se consultaron Azure/Atlas, ni se correlacionó el runtime con los merges, ni se revisaron tráfico/datos. Los siete endpoints son inventario reportado; el acceso real de usuarios no está confirmado. Una respuesta 401 anónima solo acredita una respuesta protegida, no el flujo completo.
- **Tratamiento efectivo de datos personales:** no verificado, no “inexistente”. El código/documentación describe categorías posibles, pero no prueba que estén presentes ni que nunca se hayan procesado datos reales.
- **Android:** `DEMO_MODE=true` según estado de coordinación; no hay integración Android–Backend real acreditada. Viajes y reservas multiusuario no operativos.
- **Eliminación:** implementación DELETE-001 en código y documentación conciliada; worker/runtime y prueba de extremo a extremo no acreditados. La página pública `/eliminar-cuenta` permanece informativa y debe decir que el mecanismo remoto no está operativo.
- **MAPS:** mock restringido a configuración de prueba; no hay proveedor real de mapas acreditado.
- Tracks independientes: LANDING-FINAL-001 (cierre técnico/informativo); LANDING-LEGAL-001 (ratificación legal y operación ARCO); LANDING-ANALYTICS-001 (activación y validación real de GA4). GA4 ID real y GTM siguen inactivos. Mantener aviso **BORRADOR NO RATIFICADO**.

## Reporte de infraestructura comunicado por Ulises — actualización 2026-12-01

Esta sección registra información posterior comunicada por infraestructura y la separa de las verificaciones de GitHub/producción realizadas por Landing. No implica una inspección directa de Azure o Atlas en esta actividad.

| Elemento | Dato reportado | Límite y evidencia pendiente |
|---|---|---|
| Azure | Azure Container Apps, región West US 2; servicio reportado como desplegado y verificado. | No se inspeccionó el portal ni se cotejó configuración, logs o tráfico. No se obtuvo SHA Git del contenedor en ejecución. |
| Imagen | `rutitas-backend:v1`, creada 2026-11-19; digest SHA-256 `4e14e03e9281b20e684f7602e3924fe6ecffbb419d2aa13cec9dcae2d02c741a`. | Dato del informe de infraestructura; no demuestra que la revisión actual de Backend main sea la imagen activa. |
| MongoDB Atlas | M0 Free; proveedor cloud AWS, región Northern Virginia `us-east-1`; MongoDB 8.0.39; replica set de tres nodos. | Según la última evidencia reportada, backups estaban inactivos. Se requiere confirmación actual de configuración y decisión sobre respaldo/recuperación; no se consultó Atlas ni se leyeron datos. |
| Endpoints | Infraestructura reportó siete endpoints técnicos. Prueba limitada informada: tres GET sin autenticación devolvieron 401; Swagger/OpenAPI devolvieron 404. | 401 demuestra rechazo de esa solicitud anónima; 404 no prueba inexistencia de contrato. No se acreditan escenarios autenticados completos, disponibilidad pública funcional ni tratamiento real. |
| Datos personales | Tratamiento efectivo, categorías, finalidades y existencia de usuarios reales: **NO VERIFICADOS**. | Requiere respuesta factual de Mark y evidencia proporcional; no inferir “no hay tratamiento”. No se hizo investigación general nueva. |
| Eliminación | Backend main incluye implementación y conciliación documental DELETE-001; GitHub confirma PR #20 merged y CI #92 success. Worker apagado por defecto y restringido a Testing en el código revisado. | Sin correlación del runtime, habilitación, prueba end-to-end ni evidencia de datos/respaldos purgados. Eliminación remota no operativa a efectos de comunicación pública. |

### Entrega técnica de Mark recibida — 2026-12-01

Se recibió `Rutitas_LANDING_FINAL_001_Tratamientos_Conservacion.md`; se incorpora aquí sin volver a solicitar el inventario de código. El informe describe el Backend `main` `7244b1698dcc6c18c1b260599ef452b21ffd26c7`, siete endpoints técnicos, los modelos `users`, `routes`, `revoked_tokens` y `account_deletion_jobs`, y categorías de campos de logs. Son estructuras del código, no evidencia de registros existentes en Atlas ni de datos personales efectivamente recibidos o almacenados.

El mismo informe reproduce datos comunicados por infraestructura: Azure Container Apps West US 2, revisión `ca-rutitas-a-api--vcum59s` reportada saludable con 100 % de tráfico, imagen `rutitas-backend:v1` del 19-11-2026 con digest `sha256:4e14e03e9281b20e684f7602e3924fe6ecffbb419d2aa13cec9dcae2d02c741a`; Atlas M0 sobre AWS `us-east-1`, MongoDB 8.0.39 y tres nodos. No se ha correlacionado el digest con el SHA de `main`. Respaldos inactivos es el estado de la última evidencia, no prueba de que no existan otras copias ni confirma su estado actual.

### Pendientes operativos separados

- **Runtime:** correlación Git–digest/imagen vigente y comprobación no mutante de operaciones ejecutadas; las respuestas anónimas 401/404 no prueban el flujo completo.
- **Tratamientos efectivos:** confirmar si hay usuarios/datos reales, origen, finalidades, categorías y destinos usando metadatos agregados, sin consultar valores personales. Este estado permanece **NO VERIFICADO**, no “sin tratamiento”.
- **Conservación:** los hasta 2 meses son una previsión general no ratificada; no se acreditan plazos productivos por categoría, TTL o purga.
- **Respaldos:** inactivos según la última evidencia comunicada; inventariar otras copias/snapshots/exportaciones y acordar la política de recuperación.
- **Eliminación:** DELETE-001 existe en código, pero worker/runtime y prueba E2E real no acreditados; mecanismo remoto **NO OPERATIVO**.

PR #21 experimental está separado del producto: 14 operaciones aisladas para Testing, no registradas en el `Program` del producto, no desplegadas y sin incorporación al inventario de disponibilidad pública. PRs abiertos Draft no se tratan como integrados o desplegados.

La lectura de GitHub al corte 2026-12-01 también mostró PR #21 de Mark como Draft (head real `5662085f1f691cbb88d07d52b5eb7f715f86deef`, base Backend `main` `7244b1698dcc6c18c1b260599ef452b21ffd26c7`) y PRs #15–18 en revisión Draft. Estos cambios pendientes no son parte del `main` confirmado ni prueban despliegue; no se extrapola el texto de sus descripciones como evidencia de operación.

## Canal Hobby de Vercel y materiales ARCO — 2026-12-01

- La sesión oficial de Vercel Community mostró el perfil `rutitasrutitas-8977`. La consulta preparada se ingresó en el formulario de nuevo tema, pero `Create topic` permaneció deshabilitado; no se publicó y no existe URL, número de caso o respuesta. La causa exacta del control deshabilitado no quedó visible. No se intentó sortearlo. La documentación vigente indica que Hobby es para uso personal/no comercial; el plan visible y el propósito académico no resuelven por sí solos la elegibilidad de este equipo. Todos los clientes pueden usar Community; los tickets Hobby se limitan a facturación o acceso/registro. La cuenta de Rutitas debe publicar manualmente cuando el formulario permita hacerlo. Fuentes oficiales y pasos en `docs/CONSULTA_HOBBY_VERCEL_LANDING_FINAL_001.md`.
- El procedimiento, plantillas y prueba de escritorio ARCO están en `docs/PROCEDIMIENTO_ARCO_LANDING_FINAL_001.md`, como borrador no habilitado. Coordinación es responsable operativo propuesto y se recomienda una persona dueña por caso; equipo técnico apoya. El buzón no se considera canal operativo solo por existir.
- **Prueba externa de correo, resultado parcial:** el conector de Gmail disponible estaba autenticado en una cuenta distinta del buzón oficial. La búsqueda acotada por folio, identificador sintético y solicitante ficticia encontró dos mensajes coincidentes en `Enviados` dirigidos al buzón oficial; se leyó únicamente uno y confirmó que el cuerpo usa datos ficticios y que no solicita acceso ni cambios de producción. Esto acredita el envío desde la cuenta remitente, no la recepción en el buzón Rutitas. El acceso del conector al buzón oficial no está disponible; la pestaña directa de Gmail mostró un error de carga y no se usó para buscar en una cuenta distinta. No se enviaron acuse ni resolución y no se revisaron conversaciones ajenas. **Recepción, asignación, seguimiento y cierre operativos: NO VERIFICADOS.** Para completar, coordinación debe abrir el buzón oficial y confirmar que el hilo correspondiente está recibido; solo entonces se puede responder en ese mismo hilo con el texto ficticio autorizado.
- La política de privacidad de Vercel informa que puede recibir direcciones IP y telemetría al usarse sus servicios. Eso describe una práctica del proveedor, no confirma qué campos o logs están configurados o retenidos para Rutitas. Véase el [aviso de privacidad de Vercel](https://vercel.com/legal/privacy-notice); falta confirmar la aplicación concreta, finalidad, retención y condiciones contractuales del proyecto antes de ratificar la candidata.
- La hoja única de decisiones y aceptación/rechazo está en `docs/HOJA_RATIFICACION_LANDING_FINAL_001.md`. La constancia diferencia SHA funcional `dd74b37…` y CI #51 ejecutado en el commit documental `003ab91…`; coordinación aceptó por escrito el riesgo técnico residual el 2026-12-01, sin que equivalga a aprobación legal o autorización de release.

## LANDING-CIERRE-002 — comprobación del ensayo de correo ARCO — 2026-12-01

La pestaña oficial de Gmail abierta en `mail.google.com` mostró la conversación ficticia `[ARCO-TEST] EXTERNO-DEMO-2026-12-01-001 — solicitud ficticia` con etiqueta **Recibidos** en la cuenta oficial `rutitas.rutitas@gmail.com`. En el hilo se comprobó:

- El mensaje sintético del remitente externo fue recibido el 1-12-2026.
- La cuenta oficial respondió en el mismo hilo; los encabezados visibles muestran `rutitas.rutitas@gmail.com` como remitente y el buzón de prueba externo como destinatario.
- La respuesta confirma recepción, indica que el Equipo registró y revisó la solicitud ficticia, y declara cerrado el ejercicio. Aclara que no se consultaron, modificaron ni eliminaron datos reales y que no es verificación de identidad ni solicitud de eliminación.

**Resultado del ensayo de correo:** recepción, acuse y resolución/cierre simulados comprobados en el hilo. El mensaje combina acuse y cierre; no existe evidencia aparte de asignación de una persona responsable por caso. Esto **no habilita ni valida integralmente ARCO**: siguen pendientes la asignación trazable de responsable, verificación proporcional de identidad, resguardo/seguimiento de casos reales, plazos y revisión legal. No se consultaron otros mensajes ni se ejecutaron acciones en Backend.

## LANDING-CIERRE-001 — resultado local — 2026-12-01

- GitHub confirma PR #19 abierto y Draft, rama `feature/landing-final-001` con head `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1`, base `main` `e869bd2283dca9d11b633de5b78ed30df31d72c0`, sin conflicto reportado. Actions run #52 (`46715205297`) terminó `success` para ese SHA. El árbol local contiene cambios sin commit posteriores a ese head; no están cubiertos por el CI remoto.
- La Landing informativa no consume endpoints Backend ni ofrece registros, reservas o viajes multiusuario. Por ello, la falta de correlación del SHA de runtime, presencia de datos reales, retención efectiva por categoría, respaldo actual o estado del worker de eliminación no es una dependencia funcional directa de esta Landing. Deben mantenerse separados como pendientes para los tratamientos futuros y no afirmarse como hechos públicos. La ratificación legal de lo que sí procesa la Landing y la revisión del aviso siguen siendo necesarias.
- Para el sitio actual: el código no incluye ID real de GA4; la última comprobación de consola indicó recolección web desactivada, y GTM sin etiquetas/versiones publicadas. No se hicieron llamadas a GA4/GTM. Puede mantenerse GA4 y GTM fuera de la primera entrega informativa. Si se activa Analytics después de autorización, la integración directa existente es suficiente para los eventos limitados: consentimiento denegado por defecto, aceptación explícita, revocación que bloquea solicitudes posteriores, eventos estáticos sin PII y auditoría de red con ID sintético; no se necesita GTM para ese alcance.
- Validaciones locales tras corregir aserciones documentales de privacidad: ver `docs/pruebas.md`. La ejecución de CI #52 es evidencia únicamente del SHA remoto e831; no incluye los cambios locales sin commit.

## Ajuste de alcance académico — actualización 2026-12-01

Coordinación confirma ausencia de finalidad comercial prevista y de compromiso de mantenimiento postentrega. Para decisiones internas no se requiere firma física ni constitución empresarial; una aprobación escrita verificable y referenciada basta. Esto no cambia requisitos de seguridad ni convierte el mensaje en aprobación legal. Coordinación asume la responsabilidad operativa ARCO y acepta el diseño preliminar; el flujo está **NO HABILITADO** hasta validar buzón, persona asignada por caso, seguimiento, verificación segura y prueba ficticia operada por coordinación.

La entrega informativa debe distinguir: **externo y condicional** — LFPDPPP si aplica al responsable/tratamiento real; contenido del aviso (incluidos identidad y domicilio legalmente válidos), seguridad, derechos, retención y supresión; obligaciones de Google Play si se distribuye una app con creación de cuentas; términos contractuales Hobby de Vercel — frente a **interno simplificable** — firmas físicas, formalización empresarial y formularios redundantes. No se presume exención por el carácter universitario. No se publica domicilio particular. Referencias oficiales y el plan de cierre académico están en `docs/APROBACION_LEGAL_PENDIENTE.md` y `docs/MATRIZ_PENDIENTES_RELEASE.md`.

### Comprobación de consolas LANDING-RELEASE-001 — 2026-12-01

Lectura visual con la sesión autorizada: Vercel Hobby; Billing sin método de pago ni facturas visibles; AI Gateway `$0.00`, Auto-reload Off; consumo mostrado dentro de cuotas; proyecto vinculado al repositorio esperado, Production Branch `main`, `Ignored Build Step: Only build production` y Standard Protection/Require Log In. Esto no es un hard cap ni garantía de costo futuro. En Search Console oficial, `/sitemap.xml` aparece Correcto (enviado 2026-11-26, leído 2026-11-28; una URL descubierta) y se muestra una URL indexada. No se guardaron capturas en el repositorio ni se alteró configuración. No se verificó tratamiento real de datos del Backend ni se hizo prueba de correo ARCO; el recorrido documentado es de escritorio y ARCO sigue **NO HABILITADO**.

Se actualiza el estado CI/riesgo: el run #51 (`46704372665`) es `success` en el SHA documental `003ab9119c12c81910330b1fc483ef5268125299`; el código funcional evaluado continúa `dd74b37…`. Coordinación aceptó por escrito el riesgo técnico acotado en LANDING-RELEASE-001 (2026-12-01); no requiere firma física y no significa riesgo cero ni aprobación legal. LANDING-FINAL-001 técnico favorable; LANDING-LEGAL-001 pendiente; LANDING-ANALYTICS-001 separado; GA4/GTM apagados.

### LANDING-CIERRE-003 — titularidad, proveedor de hosting y límites del aviso — 2026-12-01

- **GitHub:** la API oficial de repositorio devolvió `owner.login=rutitasrutitas-eng`, `owner.type=User`, `visibility=public`, `private=false` y rama predeterminada `main`. Se corrige la referencia previa a “organización”.
- **Vercel:** conector oficial, equipo `rutitasrutitas-8977`, proyecto `landing-page-rutitas`, deployment Git metadata: repo `LandingPage_Rutitas`, namespace `rutitasrutitas-eng`, branch `feature/landing-final-001`, SHA `e831067…`; estado CANCELED por Ignored Build Step, target null. El namespace de Vercel no determina el tipo del propietario; corresponde al usuario GitHub. El deployment no es evidencia de build ejecutado.
- El commit SHA consultado en GitHub se atribuye al login `DxRxXgSo`. Vercel documenta que el autor del commit debe corresponder al owner Hobby mediante Login Connections. No se verificó esa relación. La lectura de información del equipo Vercel respondió 403; no se intentó eludir el control. Quedan sin verificar la identidad Git conectada del owner, la preferencia efectiva de datos y la configuración de tratamiento a nivel del proyecto.
- **Vercel, práctica general:** su Privacy Notice enumera IP, ciudad/país derivados de IP, información de dispositivo/navegador, actividad de solicitudes, logs y telemetría. Su documentación indica runtime logs Hobby de 1 hora y build logs con retención indefinida; no prueba que una Landing estática genere runtime logs ni qué campos se registren para Rutitas. Retención de mensajes Gmail, ubicación efectiva, subencargados/transferencias concretas y condiciones contractuales específicas de Rutitas no verificados. El DPA publicado se aplica a clientes Pro/Enterprise; no se presume vigente para este equipo Hobby.
- **Entrenamiento IA Vercel:** la documentación vigente dice que Hobby está optado por defecto para entrenamiento con código, chats de agentes, telemetría de build/deployment/errores y estadísticas agregadas; la opción opt-out en Team Settings aplica hacia delante, no retroactivamente. Hobby no puede excluir mejoras de producto ajenas a entrenamiento. El estado de Rutitas no se pudo leer por 403; no se modificó. Recomendación para el owner: revisar y excluir el entrenamiento de modelos si no desea compartir código/telemetría para tal propósito, entendiendo el alcance residual.
- **ARCO:** el hilo externo ficticio en el buzón oficial fue verificado por coordinación: recepción, respuesta/acuso y resolución/cierre simulado. No acredita asignación individual, identidad, plazos, resguardo de casos reales ni ejecución de derechos. Se actualizó `docs/PROCEDIMIENTO_ARCO_LANDING_FINAL_001.md` con campos mínimos, uso de almacenamiento existente únicamente tras validar ACL y lista operativa concreta para ratificación. El canal continúa NO HABILITADO.
- **Fuentes oficiales consultadas:** [LFPDPPP vigente](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf); [Vercel Limits](https://vercel.com/docs/limits); [colaboración Hobby](https://vercel.com/docs/deployments/troubleshoot-project-collaboration); [Privacy Notice Vercel](https://vercel.com/legal/privacy-notice); [retención de logs](https://vercel.com/docs/logs/runtime); [DPA Vercel](https://vercel.com/legal/dpa); [preferencias de entrenamiento](https://vercel.com/changelog/updates-to-terms-of-service-march-2026); [Términos Hobby](https://vercel.com/legal/terms#hobby-plan). Revisadas el 2026-12-01.
- No se consultaron mensajes ajenos, valores personales de producción, ni Azure/Atlas; no se hicieron cambios en Vercel/Google ni acciones de facturación. No se hizo commit, push, PR, merge o despliegue.

## LANDING-CIERRE-004 — almacenamiento del navegador y conservación por categoría — 2026-12-02

### Inspección estática de almacenamiento

La búsqueda del código de la aplicación (`src/`, `public/` e `index.html`, excluyendo tests) encontró únicamente el acceso a `window.localStorage` en `src/analytics.ts`, bajo la clave `rutitas.analytics-consent`. El componente lee esa clave al renderizarse; `localStorage` puede conservar el valor entre visitas hasta que la aplicación lo sobrescriba o la persona borre los datos del sitio. La interfaz que permite responder y guardar la preferencia solo se muestra cuando hay un Measurement ID válido. El repositorio no configura actualmente el ID real y GA4/GTM permanecen apagados; no se observó transmisión de esta preferencia. La búsqueda no encontró uso de cookies, `sessionStorage`, IndexedDB ni Cache Storage en el código de la aplicación revisado. Es una inspección estática acotada: no acredita el comportamiento interno de Vercel, Google, extensiones del navegador ni otras bibliotecas en producción.

### Matriz de conservación propuesta

Los plazos de dos meses son propuestas de Rutitas pendientes de validación técnica/legal; el plazo debe definirse por categoría. No se asigna ese periodo a registros o respaldos de terceros sin control/evidencia. No se eliminó información en esta actividad.

| Categoría | Finalidad | Responsable operativo | Ubicación | Plazo propuesto / inicio | Excepciones | Capacidad efectiva de eliminación | Limitaciones y estado |
|---|---|---|---|---|---|---|---|
| Correos de contacto | Responder consultas voluntarias | Equipo de Rutitas; persona por mensaje por asignar al operar | Buzón oficial de Google, según coordinación | Hasta 2 meses desde cierre de la consulta, propuesta no ratificada | Bloqueo/retención legal aplicable, si se determina | No probado; depende de controles y papelera/retención del buzón | Política efectiva del buzón y copias de proveedor no verificadas |
| Solicitudes ARCO | Tramitar derechos y dar seguimiento | Coordinación supervisa; persona asignada por caso | Se propone el hilo restringido del buzón; registro mínimo existente solo tras validar permisos | Hasta 2 meses desde cierre, propuesta no ratificada; cómputo sujeto a ley | Obligación de bloqueo, litigio o conservación legal que resulte aplicable | No probado; canal ARCO no habilitado | ACL, mecanismo de identidad, plazos y borrado del proveedor deben validarse |
| Evidencia de resolución | Acreditar decisión y acciones realizadas | Responsable del caso y coordinación | Mismo expediente restringido; no duplicar mensajes | Hasta 2 meses desde cierre, propuesta no ratificada | Bloqueo/plazo legal o contractual validado | No probado; requiere definir qué evidencia mínima conservar | No guardar documentos de identidad; límites del proveedor desconocidos |
| Registros técnicos de alojamiento | Seguridad, operación y diagnóstico del sitio, según controles del proveedor | Vercel controla registros de plataforma; Rutitas debe confirmar alcance disponible | Plataforma Vercel; región/destinos concretos no verificados | **No definido por Rutitas**; no aplicar automáticamente los 2 meses | Obligaciones del proveedor/contrato que resulten aplicables | Rutitas no ha probado capacidad de borrar logs de plataforma | Prácticas generales del proveedor no demuestran campos, retención ni generación en este proyecto |
| Preferencia local del navegador | Recordar estado de consentimiento de Analytics preparado | Persona visitante controla su navegador; Rutitas mantiene el código | `localStorage` del dispositivo/navegador de la persona | Hasta sobrescritura o borrado por la persona; no es la política general de 2 meses | Ninguna definida para el valor local | La persona puede borrar datos del sitio en el navegador; no se probó en todos los navegadores | Lectura local encontrada; no se observó transmisión; Analytics real desactivado |
| Datos de pruebas académicas | Verificar interfaz y lógica con fixtures no reales | Equipo técnico de Rutitas | Entorno local de pruebas; ubicación compartida no asumida | Propuesta: eliminar fixture al finalizar cada prueba/ejercicio | No conservar datos identificables reales en pruebas | No se verificó limpieza universal de todo equipo; el ejercicio documental marca el fixture para eliminación | En esta prueba se usaron valores ficticios; no se consultó producción |

La tabla es inventario/propuesta y no prueba tratamientos efectivos, retención configurada o capacidad de supresión. Requiere ratificación antes de presentar el aviso como definitivo.

### Comparación para revisión manual de Login Connections (sin cambios)

| Campo | Valor/evidencia a cotejar |
|---|---|
| Cuenta propietaria del proyecto Vercel Hobby | Equipo/proyecto mostrado: `rutitasrutitas-8977` / `landing-page-rutitas`; el propietario efectivo que satisface los términos debe confirmarlo en su sesión |
| Usuario GitHub vinculado en Login Connections | **Pendiente de comprobación manual por el propietario**; no inferirlo por el namespace del repositorio |
| Autor legítimo del commit evaluado | El SHA `e831067fc787a19bd6d1bdc5a8ed64bda3dbd3d1` aparece atribuido en la evidencia consultada a `DxRxXgSo`; cotejar el autor con la identidad GitHub conectada, sin reescribir autoría |
| Repositorio conectado | `rutitasrutitas-eng/LandingPage_Rutitas` (API/repositorio público y metadatos de deployment coincidentes en evidencia previa) |
| Rama de producción | `main` (confirmación de dashboard fechada 2026-12-01; no revisada de nuevo en esta tarea) |
| Ignored Build Step | `Only build production` (confirmación de dashboard fechada 2026-12-01; no revisada de nuevo en esta tarea) |

No se usó Edge para alterar Vercel; la cuenta principal abierta no es evidencia nueva de Login Connections. No hubo cambios, deployments ni consumo de servicios.
