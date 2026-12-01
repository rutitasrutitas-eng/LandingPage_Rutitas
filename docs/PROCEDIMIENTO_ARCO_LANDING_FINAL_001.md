# Procedimiento ARCO propuesto — LANDING-FINAL-001

**Estado: DISEÑO PRELIMINAR ACEPTADO POR COORDINACIÓN — NO HABILITADO NI OPERATIVO.** La aceptación escrita de coordinación consta en esta conversación (2026-12-01); no se requiere firma física. Esta decisión no sustituye revisión legal ni validación operativa.

Responsabilidad operativa: coordinación confirma que asume la operación; el Equipo de Rutitas atenderá conjuntamente los mensajes y asignará una persona responsable (dueña del caso) por solicitud. Mark, Ame y el equipo técnico apoyan en la localización, rectificación, restricción o eliminación técnica que haya sido autorizada. Esta decisión no convierte el correo en un canal habilitado ni prueba identidad.

Canal de contacto comunicado: `rutitas.rutitas@gmail.com`. Las páginas públicas deben decir únicamente «Equipo de Rutitas» y mostrar el correo oficial. No pedir contraseñas, tokens, códigos de autenticación ni documentos de identidad innecesarios por correo ordinario. No usar datos reales en el ejercicio de escritorio.

## 1. Alcance y límites

- ARCO (acceso, rectificación, cancelación y oposición) y la solicitud de eliminación de cuenta son flujos relacionados, pero no equivalentes. Una petición de eliminación no se ejecuta por recibir un mensaje.
- La baja programada de siete días solo empezaría después de que Backend confirme que recibió y validó una solicitud por el mecanismo operativo. Pulsar un botón o enviar un correo no inicia el plazo. El mecanismo remoto sigue sin estar acreditado como operativo.
- La infraestructura reportada en Azure/Atlas y la existencia de siete endpoints técnicos no prueban por sí solas qué datos personales están en producción, quién los trató o qué respuesta corresponde. No consultar ni copiar datos productivos para esta propuesta.
- La Landing no incorpora formulario ARCO. Antes de habilitar el correo como canal debe aprobarse la identidad/capacidad del responsable, control de acceso al buzón, asignación, verificación proporcional y seguimiento.

## 2. Flujo propuesto

1. **Recepción y minimización.** Coordinación revisa el buzón, registra fecha/hora y el medio de respuesta solicitado. No reenvía la cadena completa a listas amplias. Si el mensaje incluye contraseñas, tokens o datos excesivos, restringe el acceso y solicita que no se vuelvan a enviar; sigue el procedimiento interno de incidente si corresponde.
2. **Folio y asignación.** Generar un folio interno no significativo (p. ej. `ARCO-AAAA-NNNN`), guardarlo en un registro con acceso mínimo y asignar una persona dueña del caso. El registro no debe duplicar el contenido íntegro del mensaje.
3. **Clasificación.** Distinguir acceso, rectificación, cancelación, oposición, eliminación de cuenta, consulta general u otra petición. Una solicitud puede abarcar más de un derecho; la persona asignada confirma el alcance con quien solicita.
4. **Identidad y representación.** Aplicar únicamente el mecanismo proporcional que haya aprobado asesoría legal y coordinación. No aceptar el correo remitente por sí solo como prueba de identidad. No pedir contraseña, token ni identificación oficial adjunta por correo sin una base y un canal seguro aprobados. Si no hay mecanismo seguro aprobado, escalar y no declarar verificada la identidad.
5. **Suficiencia y prevención.** Revisar si se identifica a la persona, el derecho y los datos/sistema pertinentes, y si la representación está acreditada cuando aplique. Si faltan elementos, la persona responsable solicita solo la aclaración indispensable mediante el medio aprobado y registra fecha y vencimiento. Asesoría legal debe validar los requisitos y cómputos exactos antes de operar este paso.
6. **Consulta técnica acotada.** La persona asignada solicita al equipo técnico una búsqueda limitada por identificadores aprobados, en sistemas y entornos definidos. El equipo técnico devuelve alcance, evidencia y limitaciones; no decide por sí solo la procedencia legal ni realiza cambios destructivos. No usar producción hasta que se autorice un procedimiento seguro y auditable.
7. **Evaluación y decisión.** La persona con autoridad legal/operativa evalúa el derecho, excepciones aplicables, datos, terceros y respuesta. Si la petición afecta una cuenta, la baja de siete días solo puede programarse tras confirmación de Backend de una solicitud validada, cuando exista mecanismo implementado, habilitado y probado.
8. **Respuesta y ejecución.** Comunicar la determinación por el canal seguro aprobado, con alcance, motivos cuando proceda, acciones y fechas. Para rectificación, confirmar el cambio solicitado con sustento suficiente. Para cancelación/eliminación, describir datos eliminados, bloqueados o conservados bajo excepción documentada; no afirmar borrado de respaldos sin evidencia de purga/restauración.
9. **Cierre y evidencia.** Registrar folio, responsable, hitos, decisión, prueba mínima de ejecución y fecha de cierre. Restringir y conservar este expediente según el plazo que ratifique la persona responsable; no fijar en esta propuesta un plazo inventado.

### Plazos legales — control obligatorio antes de habilitar

La versión de la LFPDPPP consultada en Cámara de Diputados establece, en términos generales, plazos para comunicar la determinación y hacer efectivo un derecho cuando proceda, además de una posibilidad de ampliación justificada. La aplicabilidad, autoridad competente, cómputo, notificaciones y requisitos deben ser confirmados por asesoría legal con el texto vigente antes de activar el procedimiento. No presentar los plazos de esta nota como SLA ni compromiso actualmente operativo. Referencia: [LFPDPPP, Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf).

## 3. Plantillas internas (no enviar hasta habilitar el canal)

### A. Acuse de recepción

**Asunto:** Acuse de recepción — folio `[FOLIO]`

Hola, `[NOMBRE O TRATO PREFERIDO]`:

El Equipo de Rutitas recibió tu mensaje el `[FECHA]` y lo registró con el folio `[FOLIO]`. Este acuse confirma únicamente la recepción; no acredita identidad, no confirma que la solicitud esté completa ni inicia una eliminación de cuenta o el plazo de recuperación. La persona asignada revisará el alcance y, si hace falta, solicitará únicamente la información necesaria mediante el canal aprobado.

Por seguridad, no envíes contraseñas, tokens, códigos de verificación ni documentos personales por este correo. Contacto: `rutitas.rutitas@gmail.com`.

Equipo de Rutitas

### B. Solicitud de aclaración o verificación

**Asunto:** Información necesaria para revisar el folio `[FOLIO]`

Hola, `[NOMBRE O TRATO PREFERIDO]`:

Para continuar con la solicitud relativa a `[DERECHO/DATOS, DESCRIPCIÓN MÍNIMA]`, necesitamos `[ACLARACIÓN ESTRICTAMENTE NECESARIA]`. Para verificar identidad/representación usaremos únicamente el procedimiento y canal seguro que hayan sido aprobados; no envíes contraseña, token, código de acceso ni identificación por correo ordinario. La solicitud queda `[ESTADO Y EFECTO DEL PLAZO, VALIDADO POR ASESORÍA]` mientras se resuelve esta aclaración.

Folio: `[FOLIO]`. Equipo de Rutitas.

### C. Actualización de estado

**Asunto:** Actualización de tu solicitud — folio `[FOLIO]`

La solicitud está `[EN REVISIÓN / ESPERANDO ACLARACIÓN / ESCALADA]`. La persona responsable es `[ROL O NOMBRE INTERNO, SOLO SI SE AUTORIZA]`. Próximo paso: `[ACCIÓN]`. Fecha de actualización: `[FECHA]`. Esta comunicación no confirma eliminación ni inicia el periodo de recuperación.

### D. Resolución y cierre

**Asunto:** Resolución de tu solicitud — folio `[FOLIO]`

Determinación: `[PROCEDENTE / PARCIAL / NO PROCEDENTE / OTRA]`.

Alcance y fundamento comunicado: `[TEXTO VALIDADO POR RESPONSABLE/ASESORÍA]`.

Acción efectuada y fecha: `[DESCRIPCIÓN Y EVIDENCIA]`. Datos sujetos a excepción, bloqueo o conservación: `[CATEGORÍA, MOTIVO Y PLAZO RATIFICADO; O “NINGUNO” SI SE VERIFICÓ]`.

Para una solicitud de eliminación, el plazo de recuperación de siete días solo se informa como iniciado si existe confirmación técnica verificable de Backend de una solicitud válida. Si no existe, indicarlo expresamente y no presentar la cuenta como eliminada.

Folio: `[FOLIO]`. Equipo de Rutitas.

## 4. Ejercicio de escritorio realizado — datos completamente ficticios

**Tipo/fecha:** simulación documental realizada el 2026-12-01, sin correo real, cuentas reales, producción ni datos de personas. **Resultado:** prueba del flujo de roles/controles; no prueba el canal operativo ni la capacidad de localizar o eliminar datos reales. No es aprobación humana ni constancia de ejecución por coordinación.

1. Persona ficticia `Sofía Ejemplo`, dirección `sofia@example.invalid`, solicita acceso a datos de prueba asociados con el identificador ficticio `DEMO-USER-0042` y además pregunta cómo cerrar la cuenta.
2. Coordinación registra `DEMO-ARCO-001`, asigna una persona responsable y envía la plantilla A. El acuse dice que es recepción, no verificación ni baja.
3. La persona responsable clasifica “acceso” y separa la consulta de eliminación. Solicita la aclaración mínima con plantilla B. No pide contraseña, token ni documento por correo.
4. Equipo técnico informa, usando solo un fixture sintético, que el identificador existe en un entorno de prueba y entrega categorías y fuente simuladas; anota expresamente que no consultó Azure, Atlas ni producción.
5. La persona responsable registra la limitación: no hay evidencia suficiente para afirmar que ese conjunto represente producción. Escala el borrador de respuesta para validación legal y comunica estado con plantilla C.
6. El responsable valida la respuesta, se prueba la plantilla D con la frase “no se inició eliminación; no existe confirmación de Backend”. Se cierra el expediente ficticio y se elimina el fixture según la política de test aprobada.

**Resultado del recorrido de escritorio:**

| Control | Resultado simulado |
|---|---|
| Folio no identificable y asignación de una persona dueña del caso | PASS en el escenario documental |
| Separación entre petición ARCO y baja de cuenta | PASS; no se inicia una baja por el mensaje |
| Minimización de datos; no pedir contraseñas/tokens ni documentos por correo | PASS |
| No consultar producción ni Azure/Atlas para el caso ficticio | PASS; se usó solo una respuesta sintética de equipo técnico |
| Respuesta limitada a la evidencia y reconocimiento de datos no verificados | PASS |
| Canal de correo autenticado, método seguro de identidad, repositorio de expedientes, plazos aplicables y capacidad de resolver contra sistemas reales | NOT TESTED; requieren aprobación y preparación operativa |

Este resultado acredita únicamente que el guion documental incluye esos controles. Coordinación acepta el diseño preliminar por escrito. Para habilitarlo aún debe validar el buzón, asignación/seguimiento, método seguro de verificación, almacenamiento restringido, cómputo de plazos, escalamiento y respuesta operativa mediante una prueba ficticia conducida por coordinación. La prueba de escritorio de Codex no prueba el proceso real.
