# Decisiones legales pendientes — LANDING-FINAL-001

**Estado:** pendiente de revisión y ratificación humana. Este documento es una hoja interna; no constituye aprobación ni aviso legal definitivo.
**Corte técnico inicial:** 2026-12-01. La subsección de actualización al final registra el estado posterior de Backend; no usar el SHA histórico como head vigente.

## Información ya proporcionada — no volver a solicitar

- Coordinación ya comunicó la identidad candidata del responsable y autorizó incorporar esa identidad en la candidata. Debe ratificarse su **carácter legal/capacidad**; no se vuelve a pedir el dato de identidad.
- El contacto oficial ya confirmado es `rutitas.rutitas@gmail.com`; el **Equipo de Rutitas** atenderá conjuntamente los mensajes y se recomienda asignar una persona responsable por caso. No se vuelve a pedir el correo.
- La conservación general de hasta **dos meses** y la eliminación programada con **siete días de recuperación**, contados solo después de que Backend confirme una solicitud validada, son decisiones de coordinación para el borrador. Su aplicación a categorías concretas, respaldos y excepciones aún requiere validación técnica/legal.
- El presupuesto adicional autorizado continúa en **$0 MXN**. Esta decisión no modifica los términos de terceros.

El domicilio personal ya se comunicó con anterioridad, pero la instrucción vigente de `AGENTS.md` para esta rama ordena no publicarlo ni replicarlo sin autorización expresa vigente específica. Por ello se omite de este documento y de las páginas. No se solicita nuevamente el domicilio: solo queda por decidir si se autoriza su publicación en la versión pública o se utilizará un domicilio institucional apropiado, si la revisión legal determina que debe publicarse.

## Ratificaciones concretas todavía requeridas

1. **Responsable del tratamiento.** Confirmar que la identidad candidata ya comunicada es quien asumirá legalmente la responsabilidad, su carácter/representación y el texto público definitivo. «Equipo de Rutitas» describe la coordinación operativa y no sustituye por sí mismo la identificación jurídica.
2. **Tratamientos por superficie y finalidades.** Ratificar, usando evidencia del equipo, qué datos efectivamente procesa cada superficie y para qué: Landing, Android DEMO, Backend y Analytics. Confirmar si el Backend ha recibido datos reales de usuarios. La Landing no ofrece registro ni formularios y GA4/GTM están apagados; el aviso de Vercel indica que puede recibir IP y telemetría, pero faltan los datos técnicos, finalidad y retención específicos de Rutitas. La presencia de código en `main` o el reporte de infraestructura no responde esto.
3. **Proveedores y transferencias efectivos.** Confirmar función, región/ubicación, contrato/encargo, subproveedores y transferencias de cada proveedor que trate datos reales. Vercel aloja la Landing; su aviso describe posible recepción de IP/telemetría, pero falta confirmar su aplicación concreta al proyecto. Coordinación reporta Backend en Azure/Atlas, con siete endpoints técnicos, pero el SHA activo y el tratamiento personal efectivo no están verificados; GA4 está configurado pero sin medición de la Landing; GTM no tiene etiquetas/versiones publicadas observadas; MAPS mock no demuestra uso de mapas real. Search Console y Google Play deben describirse según su función real, sin presentarlos como procesadores de datos de la app si no corresponde.
4. **Conservación y eliminación.** Aprobar el plazo general previsto de hasta dos meses por categoría, desde qué evento se cuenta, retención de copias/respaldos y excepciones justificadas. Mantenerlo separado del período de recuperación de siete días. El código DELETE-001 está integrado y su documentación SDD fue conciliada en Backend PR #20; ello no acredita worker activo, despliegue con SHA identificable ni validación funcional end-to-end. La eliminación remota no debe anunciarse como disponible hasta que exista esa evidencia.
5. **Derechos y canal ARCO.** Formalizar el flujo atendido por el equipo: persona asignada por solicitud, acuse/seguimiento, método proporcional de verificación de identidad, plazo/respuesta, escalamiento y salvaguardas. El buzón está confirmado, pero el procedimiento todavía no se considera habilitado. Un correo no prueba identidad ni inicia la baja.
6. **Revisión legal final.** La persona responsable o asesoría competente debe validar el texto, régimen aplicable, derechos, transferencias, plazos, excepciones, fecha de vigencia y publicación del domicilio. Hasta entonces, conservar «BORRADOR NO RATIFICADO».

## Estado técnico que limita las afirmaciones públicas

- **Landing:** página informativa sin formulario de cuenta. La verificación pública observada corresponde al contenido de `main`, no al candidato del PR #19.
- **Android:** la última configuración de producto registrada mantiene `DEMO_MODE=true`; sus ejemplos locales no prueban transmisión a Backend.
- **Backend:** GitHub confirma PR #19 MAPS-001 fusionado (CI #91 success) y PR #20 con conciliación DELETE-001 fusionado (CI #92 success), además de PR #7 DELETE-001 y PR #13 MAPS mock. Coordinación reporta infraestructura desplegada/verificada en Azure/Atlas y siete endpoints. Esta actividad no inspeccionó Azure/Atlas: SHA runtime, operaciones completas disponibles al público, worker y tratamiento real permanecen NO VERIFICADOS.
- **Reservas/viajes recurrentes:** PR #12 añadió una propuesta contractual marcada no implementada/no desplegada; no anunciarlos como funcionalidad.
- **Eliminación remota:** PR #20 ya reconcilió la documentación con el código DELETE-001 integrado. La propia documentación vigente conserva aceptación integral NO-GO, worker deshabilitado por defecto/restringido a Testing y despliegue/validación real pendientes. `/eliminar-cuenta` debe seguir diciendo que el mecanismo remoto no está operativo.
- **GA4/GTM:** controles de privacidad de la propiedad observados y reportados el 2026-11-26; el flujo indicaba que la recogida no estaba activada, el ID real está vacío en la Landing y no se observó versión/tag publicado en GTM. Mantener ambos inactivos hasta aprobación legal separada.

## Constancia de decisión

La coordinación debe responder a los seis puntos anteriores, referenciando evidencia operacional en los puntos 2–5. No marcar aprobación por inferencia a partir de CI, código fusionado, contratos o reportes históricos. El aviso permanece **BORRADOR NO RATIFICADO** hasta la ratificación legal final.

## Ratificaciones humanas consolidadas — actualización 2026-12-01

Datos ya comunicados y no solicitados de nuevo: identidad candidata del responsable, contacto oficial, operación conjunta del correo por Equipo de Rutitas, conservación general prevista de hasta dos meses, recuperación de siete días tras confirmación válida de Backend, Android DEMO y presupuesto adicional autorizado de $0 MXN.

Solo se requiere decidir/confirmar: (1) capacidad jurídica y texto de responsable; (2) si el domicilio debe constar y cuál domicilio institucional/legal publicable corresponde —el domicilio personal no se replica en esta rama sin autorización pública específica—; (3) tratamientos/finalidades y datos efectivamente procesados por Landing, Android y Backend, incluyendo si existen usuarios/datos reales; (4) proveedores, contratos/subencargados y transferencias efectivas; (5) base/consentimientos y retenciones/excepciones/backups por categoría; (6) aprobación legal del texto y fecha de vigencia; (7) asignación de responsable por solicitud y aprobación/operación del flujo ARCO. El canal no queda operativo por confirmar el correo: requiere instrucciones, verificación proporcional, folio, seguimiento, plazos y prueba del procedimiento.

Los estados de entrega son independientes: **LANDING-FINAL-001** cierra lo técnico/informativo; **LANDING-LEGAL-001** mantiene el aviso y ARCO pendientes; **LANDING-ANALYTICS-001** mantiene GA4/GTM inactivos. La analítica no bloquea la primera publicación informativa si permanece apagada, sujeto a la ratificación legal necesaria para publicar cualquier aviso aplicable.

## Hoja única de decisión

La lista consolidada, propuestas y casillas para aceptación/rechazo se mantiene en [HOJA_RATIFICACION_LANDING_FINAL_001.md](HOJA_RATIFICACION_LANDING_FINAL_001.md). No duplicar decisiones aquí. El [procedimiento ARCO propuesto](PROCEDIMIENTO_ARCO_LANDING_FINAL_001.md) incluye flujo, plantillas y ejercicio de escritorio ficticio; permanece NO HABILITADO hasta ratificación y prueba operativa autorizada.

### Hechos de infraestructura reportados posteriormente por Ulises

Coordinación/infraestructura reportó Container Apps en Azure West US 2 y MongoDB Atlas M0 Free en AWS Northern Virginia (`us-east-1`); última evidencia indicaba backups inactivos. La imagen informada es `rutitas-backend:v1`, creada el 19-11-2026, digest `4e14e03e9281b20e684f7602e3924fe6ecffbb419d2aa13cec9dcae2d02c741a`. No se proporcionó correlación verificable de esa imagen con un SHA de Git. Las peticiones anónimas observadas a tres rutas dieron 401 y Swagger/OpenAPI dio 404; esto no acredita flujos autenticados completos ni tratamiento efectivo. No inferir ausencia de datos personales.

Backend `main` vigente revisado en GitHub: `7244b1698dcc6c18c1b260599ef452b21ffd26c7`; PR #19 MAPS-001 y PR #20 de conciliación DELETE-001 aparecen fusionados con CI exitoso. El código revisado mantiene el worker de baja apagado por defecto y limitado a Testing; Android continúa DEMO. Nada de lo anterior prueba que el runtime Azure corresponda a esos merges. La eliminación remota sigue sin estar acreditada como operativa. Referencias y límites están ampliados en `docs/VALIDACIONES_PRIVACIDAD.md`.

## Alcance académico y decisiones proporcionadas — 2026-12-01

Coordinación confirma que Rutitas es un proyecto universitario sin finalidad comercial prevista y sin compromiso de mantenimiento posterior a la entrega. Esto simplifica controles **internos**; no declara inaplicable la ley ni las políticas de distribución. La aceptación interna de riesgos/decisiones podrá constar por respuesta escrita verificable de coordinación, sin firma física ni formalización empresarial. La aceptación preliminar del diseño ARCO ya está comunicada; el flujo sigue no habilitado hasta validar buzón, asignación, seguimiento, verificación y prueba ficticia.

### Obligaciones externas frente a controles internos

| Tipo | Requisito/decisión | Estado/alcance Rutitas |
|---|---|---|
| Legal externo, condicionado a aplicabilidad | Si una persona física o moral privada determina y realiza tratamiento de datos personales, validar aplicabilidad de la LFPDPPP, responsable correcto, aviso, finalidades, medios ARCO, seguridad, confidencialidad, conservación y eliminación. El carácter académico/no comercial por sí solo no resuelve la aplicabilidad; la excepción legal de uso personal es estrecha y no debe presumirse para un servicio destinado a usuarios. | La calificación jurídica y tratamientos efectivos siguen para revisión legal. El aviso continúa BORRADOR NO RATIFICADO. La ley vigente identifica como contenido mínimo del aviso la identidad y domicilio del responsable (art. 15) y exige medidas de seguridad (art. 18); no publicar domicilio particular sin autorización. Solicitar asesoría para determinar alternativa publicable legalmente válida, como domicilio institucional si procede. |
| Política externa de Google Play, al distribuir una app en Play | Mantener política de privacidad válida y accesible, Data Safety exacta y coherente; si la aplicación permite crear cuentas, debe ofrecer ruta en-app y recurso web funcional para pedir eliminación de cuenta y datos asociados. Las excepciones de conservación se deben explicar. | La app sigue DEMO/no pública; no afirmar cuenta/endpoint operativo. Antes de publicar debe existir mecanismo real Android+Backend y enlace externo funcional. |
| Condición contractual externa de hosting | Los términos Hobby de Vercel limitan su uso a personal/no comercial; el uso debe mantenerse dentro de sus límites y términos vigentes. | Coordinación confirma ausencia de finalidad comercial; la consulta Hobby sigue pendiente para aclarar el uso académico grupal. Sin upgrade/add-ons y costo adicional autorizado `$0 MXN`. |
| Control interno simplificable | Firma física, formalización empresarial, formularios internos redundantes y auditorías generales repetidas. | Sustituidos por aprobación escrita/verificable de coordinación con autor/rol, fecha, alcance y referencia en documentos existentes. No se exige firma húmeda. |
| Control interno que se conserva | Trazabilidad SDD mínima necesaria, CI y controles técnicos de seguridad/calidad proporcionales al release. | No se reducen pruebas, criterios funcionales ni seguridad. PR #19 permanece Draft hasta autorización correspondiente. |

### Cierre académico y eliminación segura al terminar el uso

Plan propuesto, sin ejecutarlo ahora: (1) fijar fecha de fin y congelar nuevas altas/envíos; (2) inventariar con Mark los datos/sistemas reales y atender solicitudes ARCO o retenciones legales pendientes; (3) separar y conservar solo entregables académicos no personales necesarios; (4) tras autorización y vencimientos aplicables, borrar datos personales de Atlas/otros almacenes y clientes DEMO, coordinar purga/expiración de copias con proveedores y revisar logs/exports; (5) revocar credenciales y accesos técnicos cuando no sean necesarios; (6) verificar la eliminación mediante evidencia agregada/sanitizada y registrar excepciones/retención; (7) desactivar servicios cloud/proyectos o renovaciones solo después de verificar que no queda obligación de retención, y comprobar que no queden recursos facturables; (8) conservar únicamente código, especificaciones y evidencia sin PII. No se altera hoy Azure, Atlas, Android, Landing ni Play Console.

La estrategia requiere inventario real de Mark y revisión legal sobre plazos, respaldos y excepciones; la previsión general de dos meses no sustituye ese análisis y no debe confundirse con los siete días de recuperación de una solicitud de baja.

Fuentes oficiales revisadas el 2026-12-01: [LFPDPPP vigente, Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf); [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311); [Google Play Account Deletion Requirements](https://support.google.com/googleplay/android-developer/answer/13327111); [Vercel Hobby Terms](https://vercel.com/legal/terms#hobby-plan).
