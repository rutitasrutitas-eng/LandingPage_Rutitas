# Hoja única de ratificación humana — LANDING-FINAL-001

**Estado:** pendiente de decisiones y firmas; completar por la persona con autoridad. La aceptación técnica del cierre LANDING-FINAL-001 ya está registrada y no se reabre aquí. Esta hoja no constituye asesoría ni aprobación legal por Codex.

Instrucción: marcar una opción, indicar evidencia cuando se solicite y firmar solo quien tenga autoridad. No marcar por inferencia.

| Decisión | Propuesta para ratificar | Acepto | Rechazo / ajuste y evidencia |
|---|---|---|---|
| Elegibilidad Hobby | Confirmar en el canal oficial si el uso universitario, grupal y público de la Landing satisface §4 Hobby. Mantener coste adicional en $0 MXN, no contratar add-ons/upgrade. La consulta está lista pero no enviada: el intento de soporte mostró una cuenta distinta y los tickets Hobby no cubren esta pregunta; foro comunitario es el canal indicado por términos. | ☐ | |
| Responsable y capacidad | Ratificar la identidad candidata ya comunicada y su capacidad jurídica/representación para asumir el tratamiento. No volver a solicitar la identidad. El correo oficial `rutitas.rutitas@gmail.com` y “Equipo de Rutitas” como contacto operativo ya fueron confirmados. | ☐ | |
| Domicilio | No publicar domicilio particular en esta rama. Confirmar si la revisión jurídica exige domicilio y, en tal caso, indicar una dirección institucional/legal autorizada para publicación. | ☐ | |
| Tratamientos y finalidades | Validar por separado Landing, Android DEMO y Backend. La infraestructura se reporta desplegada; el tratamiento efectivo de datos personales no está acreditado. Precisar categorías, finalidades, base aplicable y si se han recibido datos reales. | ☐ | |
| Proveedores y transferencias | Ratificar cuáles proveedores tratan datos efectivamente, su función, ubicación, subencargados/contratos y transferencias. Azure/Atlas se describen abajo como reporte de infraestructura, no como prueba de procesamiento; Vercel aloja la Landing según evidencia previa. GA4/GTM permanecen apagados. | ☐ | |
| Conservación y excepciones | Confirmar el previsto “hasta dos meses” por categoría/evento; separar el periodo de recuperación de siete días (solo tras solicitud válida confirmada por Backend); definir excepciones legales, bloqueos y tratamiento de respaldos. | ☐ | |
| Procedimiento ARCO | Ratificar coordinación como responsable operativo propuesto, asignar una persona por solicitud, aprobar método proporcional y canal seguro de verificación, folio/seguimiento y respuesta. El procedimiento y sus plantillas son propuesta; el correo no acredita identidad. | ☐ | |
| Eliminación remota | Mantener sin afirmar operación. Habilitar comunicación pública únicamente después de evidencia de Android+Backend: solicitud válida confirmada, bloqueo, cancelación, eliminación, excepciones/backups y prueba integral. | ☐ | |
| Aviso de privacidad | Tras decisiones anteriores, aprobar texto y fecha de vigencia mediante revisión legal competente. Hasta entonces: BORRADOR NO RATIFICADO. | ☐ | |
| Riesgo técnico residual | Aceptar o rechazar la constancia por separado. Se refiere al código evaluado en `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`; CI #50 corrió en el commit documental posterior `24d6b1b0c1456fdbf8c96ad5b340b34b592c4790`, sin cambios funcionales. CI verde y `npm audit` sin hallazgos no significan riesgo cero. | ☐ | |

## Hechos técnicos adjuntos para ratificación factual

- Ulises/infraestructura reportó Azure Container Apps en West US 2; MongoDB Atlas M0 Free sobre AWS en Northern Virginia (`us-east-1`); última evidencia indica backups inactivos; imagen `rutitas-backend:v1`, creada el 19-11-2026, digest `4e14e03e9281b20e684f7602e3924fe6ecffbb419d2aa13cec9dcae2d02c741a`. No hay vínculo acreditado entre esa imagen y un SHA Git.
- La comprobación informada fue limitada: GET a tres rutas respondió 401 sin autenticación; Swagger/OpenAPI 404. Esto no demuestra que los siete flujos de usuario estén funcionales ni que no exista tratamiento de datos.
- Backend `main` observado en `7244b1698dcc6c18c1b260599ef452b21ffd26c7`; PR #19 MAPS y #20 conciliación DELETE fusionados/CI exitoso. El worker de eliminación sigue apagado por defecto y restringido a Testing en el código revisado; no existe evidencia de eliminación remota operativa.
- La coordinación debe ratificar si el reporte de infraestructura puede usarse en el aviso, junto con las categorías y finalidades reales. Android sigue DEMO; reservas/viajes multiusuario no operativos confirmados. GA4/GTM apagados.

## Decisión y firmas

Decisión de elegibilidad Hobby: ☐ Confirmada ☐ Rechazada ☐ Pendiente. Evidencia/respuesta: `________________________`.

Aviso: ☐ Ratificado ☐ Requiere cambios ☐ Pendiente de asesoría legal. Fecha de vigencia autorizada: `____________`.

Riesgo residual: ☐ Aceptado ☐ Rechazado ☐ Pendiente. SHA técnico: `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`. SHA del CI #50: `24d6b1b0c1456fdbf8c96ad5b340b34b592c4790`.

Nombre/cargo de quien decide: `________________________________`  Firma: `________________`  Fecha: `____________`.

La publicación productiva y la activación de GA4/GTM requieren sus autorizaciones separadas; esta hoja no las concede automáticamente.
