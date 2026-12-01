# Registro único de decisiones humanas — LANDING-FINAL-001

**Estado:** decisiones pendientes registradas; la aceptación técnica del cierre LANDING-FINAL-001 ya está registrada y no se reabre aquí. Esta hoja no constituye asesoría ni aprobación legal por Codex. No se requiere firma física: una aprobación escrita y verificable de coordinación basta para decisiones internas; registrar fecha, autor/rol, decisión y referencia.

Instrucción: registrar estado y referencia a la decisión escrita, con evidencia cuando aplique. No marcar por inferencia ni usar este registro para sustituir obligaciones externas.

| Decisión | Propuesta para ratificar | Acepto | Rechazo / ajuste y evidencia |
|---|---|---|---|
| Elegibilidad Hobby | Confirmar en el canal oficial si el uso universitario, grupal y público de la Landing satisface §4 Hobby. Mantener coste adicional en $0 MXN, no contratar add-ons/upgrade. La consulta está lista pero no enviada: el intento de soporte mostró una cuenta distinta y los tickets Hobby no cubren esta pregunta; foro comunitario es el canal indicado por términos. | ☐ | |
| Responsable y capacidad | Ratificar la identidad candidata ya comunicada y su capacidad jurídica/representación para asumir el tratamiento. No volver a solicitar la identidad. El correo oficial `rutitas.rutitas@gmail.com` y “Equipo de Rutitas” como contacto operativo ya fueron confirmados. | ☐ | |
| Domicilio | No publicar domicilio particular en esta rama. Confirmar si la revisión jurídica exige domicilio y, en tal caso, indicar una dirección institucional/legal autorizada para publicación. | ☐ | |
| Tratamientos y finalidades | Validar por separado Landing, Android DEMO y Backend. La infraestructura se reporta desplegada; el tratamiento efectivo de datos personales no está acreditado. Precisar categorías, finalidades, base aplicable y si se han recibido datos reales. | ☐ | |
| Proveedores y transferencias | Ratificar cuáles proveedores tratan datos efectivamente, su función, ubicación, subencargados/contratos y transferencias. Azure/Atlas se describen abajo como reporte de infraestructura, no como prueba de procesamiento; Vercel aloja la Landing según evidencia previa. GA4/GTM permanecen apagados. | ☐ | |
| Conservación y excepciones | Confirmar el previsto “hasta dos meses” por categoría/evento; separar el periodo de recuperación de siete días (solo tras solicitud válida confirmada por Backend); definir excepciones legales, bloqueos y tratamiento de respaldos. | ☐ | |
| Procedimiento ARCO | Coordinación acepta por escrito la responsabilidad operativa y el diseño preliminar. Próximos pasos: validar buzón, asignación, seguimiento, verificación proporcional segura y prueba ficticia. Sigue no habilitado; el correo no acredita identidad. | Aceptado preliminarmente por coordinación, conversación 2026-12-01 | Validación operativa pendiente |
| Eliminación remota | Mantener sin afirmar operación. Habilitar comunicación pública únicamente después de evidencia de Android+Backend: solicitud válida confirmada, bloqueo, cancelación, eliminación, excepciones/backups y prueba integral. | ☐ | |
| Aviso de privacidad | Tras decisiones anteriores, aprobar texto y fecha de vigencia mediante revisión legal competente. Hasta entonces: BORRADOR NO RATIFICADO. | ☐ | |
| Riesgo técnico residual | Coordinación aceptó por escrito, en LANDING-RELEASE-001 (2026-12-01), el riesgo técnico descrito para el código evaluado en `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`, con CI #51 en el commit documental `003ab9119c12c81910330b1fc483ef5268125299`. CI verde y `npm audit` sin hallazgos no significan riesgo cero. No equivale a aprobación legal ni autorización de publicación. | Aceptado por escrito, 2026-12-01 | Referencia: esta conversación |

## Hechos técnicos adjuntos para ratificación factual

- Ulises/infraestructura reportó Azure Container Apps en West US 2; MongoDB Atlas M0 Free sobre AWS en Northern Virginia (`us-east-1`); última evidencia indica backups inactivos; imagen `rutitas-backend:v1`, creada el 19-11-2026, digest `4e14e03e9281b20e684f7602e3924fe6ecffbb419d2aa13cec9dcae2d02c741a`. No hay vínculo acreditado entre esa imagen y un SHA Git.
- La comprobación informada fue limitada: GET a tres rutas respondió 401 sin autenticación; Swagger/OpenAPI 404. Esto no demuestra que los siete flujos de usuario estén funcionales ni que no exista tratamiento de datos.
- Backend `main` observado en `7244b1698dcc6c18c1b260599ef452b21ffd26c7`; PR #19 MAPS y #20 conciliación DELETE fusionados/CI exitoso. El worker de eliminación sigue apagado por defecto y restringido a Testing en el código revisado; no existe evidencia de eliminación remota operativa.
- La coordinación debe ratificar si el reporte de infraestructura puede usarse en el aviso, junto con las categorías y finalidades reales. Android sigue DEMO; reservas/viajes multiusuario no operativos confirmados. GA4/GTM apagados.

## Decisiones escritas por registrar

Decisión de elegibilidad Hobby: ☐ Confirmada ☐ Rechazada ☐ Pendiente. Referencia a consulta/respuesta: `________________________`.

Aviso: ☐ Ratificado ☐ Requiere cambios ☐ Pendiente de asesoría legal. No ratificar hasta resolver aplicabilidad, responsable, domicilio publicable y tratamientos. Fecha de vigencia autorizada: `____________`.

Riesgo residual: **Aceptado por escrito** por coordinación el 2026-12-01, para código `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834` y CI #51 SHA `003ab9119c12c81910330b1fc483ef5268125299`. Aceptación técnica solamente; aviso, Hobby y release conservan sus gates.

Autor/rol verificable: `________________________`  Fecha/hora y zona: `________________`  Canal/referencia: `________________`.

La publicación productiva y la activación de GA4/GTM requieren sus autorizaciones separadas; esta hoja no las concede automáticamente. La aprobación escrita reduce formalidad interna, no la evidencia necesaria para obligaciones legales o de Google Play.
