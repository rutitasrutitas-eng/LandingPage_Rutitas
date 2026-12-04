# Procedimiento ARCO propuesto — LANDING-FINAL-001

**Estado: DISEÑO PRELIMINAR ACEPTADO POR COORDINACIÓN — NO HABILITADO NI OPERATIVO.** La aceptación escrita de coordinación consta en esta conversación (2026-12-01); no se requiere firma física. Esta decisión no sustituye revisión legal ni validación operativa.

Responsabilidad operativa: coordinación confirma que asume la operación; el Equipo de Rutitas atenderá conjuntamente los mensajes y asignará una persona responsable (dueña del caso) por solicitud. Mark, Ame y el equipo técnico apoyan en la localización, rectificación, restricción o eliminación técnica que haya sido autorizada. Esta decisión no convierte el correo en un canal habilitado ni prueba identidad.

**Ratificación de controles internos — coordinación, 2026-12-02:** quedan aceptadas, para organización interna, la supervisión por coordinación, atención conjunta del Equipo de Rutitas, revisión diaria del buzón, asignación de una persona responsable por solicitud, seguimiento en el hilo restringido del correo oficial, registro mínimo de folio/fechas/estado/responsable, minimización, acceso solo autorizado, escalamiento a coordinación/asesoría competente y documentación de resolución/cierre. Esta ratificación no acredita que los permisos estén configurados o verificados, no define por sí sola un mecanismo seguro de identidad ni plazos/conservación legales y **no habilita ARCO**.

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

La consulta del texto vigente de la LFPDPPP (última reforma DOF 14-11-2025) confirmó: el artículo 15 exige que el aviso incluya identidad y domicilio del responsable y opciones para limitar uso/divulgación; el artículo 28 enumera el contenido de una solicitud, incluido un medio para notificaciones y elementos de acreditación; el artículo 29 dispone designar a una persona o departamento que tramite solicitudes; y el artículo 31 establece comunicar la determinación en un máximo de 20 días y, si procede, hacerla efectiva dentro de los 15 días siguientes, con una sola ampliación por periodo igual cuando las circunstancias lo justifiquen. Los días se entienden hábiles conforme al artículo 2, fracción VIII. La aplicabilidad al responsable concreto, requisitos de identidad/representación, cómputo, avisos, excepciones y efecto de solicitudes incompletas requieren revisión legal. Estos plazos legales no son un SLA interno y no se presentan como proceso operativo de Rutitas. No se habilita el canal hasta validar un medio seguro para recibir los elementos que la ley requiera. Fuente oficial: [LFPDPPP, Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf).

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

**Tipo/fecha:** simulación documental realizada el 2026-12-01, sin correo real, producción ni datos de personas. **Resultado:** prueba del flujo de roles/controles; no prueba la capacidad de localizar o eliminar datos reales. Una prueba de correo separada se registra en la sección 5. No es aprobación legal ni constancia de operación completa.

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

Este resultado acredita únicamente que el guion documental incluye esos controles. Coordinación aceptó el diseño preliminar y asume la responsabilidad operativa propuesta. La prueba de correo real con datos ficticios solo acredita recepción, respuesta y cierre simulado; no habilita el proceso completo.

## 7. Última prueba documental de escritorio — LANDING-CIERRE-004 — 2026-12-02

Escenario exclusivamente ficticio, sin correo, buzón, producción ni datos de personas: el folio `ARCO-DEMO-20261202-01` recibe una solicitud sintética de acceso. Coordinación (rol supervisor ficticio) asigna a una única persona dueña del caso (rol `R1`); el registro mínimo contiene folio, fecha, tipo de derecho, estado y responsable, sin nombre, email ni copia del cuerpo. `R1` registra una actualización de seguimiento con fecha y un próximo paso, consulta un fixture local inventado y documenta que no representa datos de producción. Coordinación revisa la respuesta, registra la decisión simulada, comunica el cierre en la plantilla de prueba y marca el fixture para eliminación al terminar el ejercicio. No se envió ni respondió un correo y no se repitió el intercambio externo previamente verificado.

| Control documental | Resultado |
|---|---|
| Persona responsable individual asignada y rol de supervisión identificado | PASS en el escenario ficticio |
| Seguimiento y próximo paso registrados con fechas, usando solo metadatos mínimos | PASS en el escenario ficticio |
| Decisión y cierre documentados; fixture local marcado para eliminación | PASS en el escenario ficticio |
| Identidad real, cumplimiento de plazos, acceso efectivo al buzón/registro y resolución de derechos contra sistemas reales | NOT TESTED; requiere habilitación legal y operativa |

Esta revisión de escritorio acredita coherencia del procedimiento escrito, no operación real. ARCO permanece **NO HABILITADO**.

## 5. Controles mínimos listos para ratificar antes de habilitar

La propuesta evita contratar herramientas. Usar el buzón oficial existente y, solo si ya existe un espacio institucional adecuado, una hoja/archivo existente con acceso restringido. Antes de registrar un caso, coordinación debe comprobar los permisos efectivos del archivo y del buzón; no crear cuentas, formularios ni servicios nuevos. Si no hay almacenamiento restringido disponible, mantener el seguimiento en el hilo de correo con acceso limitado y no copiar información a un documento compartido.

### Registro mínimo propuesto

| Campo | Regla de minimización |
|---|---|
| Folio aleatorio/no significativo | No incluir nombre, correo, ID de cuenta ni derecho en el folio. |
| Fecha de recepción y estado | Registrar solo marcas de tiempo y etapa necesaria. |
| Tipo de solicitud | Acceso, rectificación, cancelación, oposición, eliminación de cuenta o consulta. |
| Persona responsable asignada | Una persona dueña por caso; suplente solo si es indispensable. |
| Hitos y fechas de seguimiento | Acuse, aclaración, verificación, escalamiento, decisión, respuesta y cierre. |
| Verificación | Registrar estado/método aprobado y fecha; no guardar documentos, contraseñas, tokens o evidencia de identidad en la hoja. |
| Resultado/excepción | Categoría y referencia a decisión; detalle necesario solo en el hilo restringido. |

No copiar el cuerpo completo del correo ni duplicar datos identificables en el registro. No fijar vencimientos internos antes de que asesoría valide los plazos legales y el cómputo aplicable.

### Requisitos operativos pendientes antes de habilitar

La ratificación interna de coordinación (2026-12-02) cubre supervisión, revisión diaria, responsable por caso, hilo restringido, registro mínimo, minimización, acceso autorizado, escalamiento y cierre. Antes de habilitar el canal aún deben: (1) comprobar efectivamente los permisos del buzón y cualquier registro; (2) definir un método seguro y proporcional de identidad/representación validado legalmente; (3) confirmar quién puede emitir la determinación y los plazos legales/cómputos; (4) aprobar conservación y excepciones; y (5) probar el proceso operativo de punta a punta sin datos reales. La aceptación de controles internos no demuestra que se hayan configurado ni ejecutado. Hasta satisfacer estos puntos y recibir ratificación legal/operativa de habilitación, el procedimiento permanece **NO HABILITADO**.

## 6. Prueba de correo con cuentas autorizadas — 2026-12-01

La coordinación verificó desde la cuenta oficial `rutitas.rutitas@gmail.com` el hilo sintético recibido de una cuenta externa autorizada. En la misma conversación se observó la respuesta oficial que acusa recibo, reporta revisión y cierre del ejercicio ficticio, y aclara que no se consultaron, modificaron ni eliminaron datos reales. No se buscaron conversaciones ajenas.

**Resultado:** recepción externa, respuesta/acuse y cierre simulado verificados. La conversación no acredita asignación de responsable individual, verificación de identidad, cumplimiento de plazos, resguardo/seguimiento de casos reales ni capacidad de efectuar derechos contra sistemas de producción. No es habilitación del canal ARCO ni de eliminación remota. No repetir el envío/búsqueda; completar únicamente la ratificación de los controles de la sección 5.

## 7. Simulación acotada de derechos de la Landing — 2026-12-04

**Alcance:** ejercicio de escritorio con datos ficticios; exclusivo para una solicitud relacionada con la Landing. No se envió correo, no se abrió el buzón, no se consultaron sistemas reales y no se ejecutó eliminación. Este ejercicio no reutiliza ni reemplaza la prueba externa del 2026-12-01.

**Caso sintético:** `ARCO-DEMO-20261204-01`; solicitante ficticia `Persona Ejemplo`; dirección ficticia `persona@example.invalid`; objeto ficticio `LANDING-CONTACT-TEST-01`. La solicitud simulada pide acceso y rectificación de un mensaje de contacto de prueba. Ninguno de esos datos representa una persona, cuenta o mensaje real.

| Paso | Acción simulada | Resultado |
|---|---|---|
| Recepción y alcance | Clasificar como solicitud de privacidad sobre un mensaje ficticio de la Landing; mantenerla separada de una baja Android. | PASS documental; sin correo real. |
| Folio y asignación | Registrar únicamente folio, fecha de ejercicio, tipo, estado y rol de la persona dueña del caso. | PASS documental; no se copió cuerpo de mensaje. |
| Acuse y seguimiento | Preparar acuse de recepción y actualización con siguiente paso, sin afirmar verificación o resolución. | PASS documental; plantillas, no enviadas. |
| Identidad y búsqueda | Detener la consulta porque no existe un método seguro ratificado para verificar identidad; no consultar producción ni pedir documentos por correo ordinario. | PASS como control de bloqueo; verificación real NOT_RUN. |
| Resolución simulada | Preparar una respuesta que dice que no se encontró ni alteró un registro real y que no se inició eliminación. Cerrar solo el fixture. | PASS documental; sin cambios en datos. |

**Límites:** el ensayo valida la secuencia y la minimización del guion, no la recepción del buzón, la identidad del solicitante, plazos legales, acceso a datos, resolución efectiva ni capacidad de borrar registros. La operación ARCO de la Landing continúa **NO HABILITADA**. Para habilitarla faltan las decisiones legales enumeradas en el aviso, un método seguro de verificación ratificado, confirmación de permisos/acceso operativo y aprobación final del procedimiento. La eliminación remota de cuentas Android sigue siendo independiente y no operativa.
