# Aprobación legal y de eliminación pendiente

**Estado:** PENDIENTE DE REVISIÓN DEL RESPONSABLE. Este archivo es una lista interna; no es aviso legal y no constituye aprobación.

Antes de publicar `/privacidad` como aviso definitivo, la persona responsable debe confirmar y aprobar cada rubro con base en las prácticas reales de Rutitas:

- [x] Coordinación proporcionó una identidad candidata. El carácter jurídico y el régimen aplicable requieren ratificación legal. La instrucción vigente prohíbe publicar el domicilio personal; se omite de la candidata y los artefactos.
- [x] Coordinación confirmó `rutitas.rutitas@gmail.com` como contacto oficial y que el Equipo de Rutitas atenderá conjuntamente los mensajes. Falta aprobar el procedimiento operativo de derechos, designar formalmente quién los tramita y confirmar su adecuación legal.
- [ ] Datos personales que realmente recopila la app y la landing; origen, categorías y obligatoriedad.
- [ ] Revisar por separado los datos que procesa la Landing, los datos locales de Android DEMO y cualquier dato que realmente llegue a la API desplegada.
- [ ] Verificar de forma independiente si la API recibió/procesó datos de personas usuarias y cuáles; el reporte de despliegue de infraestructura no prueba tratamiento efectivo.
- [ ] Finalidades reales y base legal aplicable para cada tratamiento.
- [ ] Si, cuándo y cómo se utiliza ubicación precisa o aproximada; permisos y controles disponibles.
- [ ] Si se solicitan documentos de conductores; tipos de documentos, personal autorizado, finalidad y salvaguardas existentes.
- [ ] Ratificar el informe de infraestructura: siete endpoints Backend reportados en Azure con MongoDB Atlas; confirmar los proveedores efectivos, funciones, ubicaciones, contratos, encargados/subencargados y transferencias asociadas a datos reales.
- [ ] Confirmar por separado el estado de Vercel, Google Analytics/Tag Manager, Google Maps Platform y Google Play; no inferir activación por el código o por estar previstos.
- [ ] Sistemas, ubicación de almacenamiento, accesos y medidas técnicas/organizativas que estén implantadas y verificadas.
- [ ] Plazos reales de conservación por categoría, criterios de eliminación y excepciones justificadas.
- [ ] Ratificar o ajustar la conservación prevista de hasta 2 meses por categoría y punto inicial; mantenerla separada de los 7 días de recuperación previstos para una eliminación solicitada.
- [ ] Aprobar e implementar el procedimiento ARCO propuesto en `LANDING_021_PRIVACIDAD_ARCO.md`, designar formalmente persona/departamento responsable, identidad segura, registro/seguimiento, requisitos y respuesta. Correo no acredita identidad ni habilita eliminación de cuenta.
- [ ] Fecha de entrada en vigor/actualización y ciclo de revisión del aviso.

Antes de publicar `/eliminar-cuenta` como canal de cumplimiento, el equipo debe confirmar:

- [ ] Existe un mecanismo real y seguro para iniciar la eliminación, disponible desde fuera de la app cuando la tienda lo requiera.
- [ ] Método para verificar la titularidad de la cuenta sin pedir credenciales ni más datos de los necesarios.
- [ ] Datos que se borrarán, plazo operativo, sistemas incluidos y confirmación que recibirá la persona titular.
- [ ] Datos que podrían conservarse por obligación o motivo legítimo, justificación, acceso y plazo de retención.
- [ ] Contacto/canal atendido, responsables, tiempos de respuesta y procedimiento de escalamiento.
- [ ] Prueba end-to-end del proceso en un entorno controlado, evidencia de auditoría y manejo seguro de fallas.
- [ ] Aprobación del texto por la persona responsable del tratamiento y el equipo académico/legal.

## Analítica y tienda

- [x] Coordinación confirmó la propiedad GA4 `565238699`, flujo `G-MKN6YXXZ8Y`, y la cuenta oficial como Administradora efectiva. El 2026-11-30 se reabrieron y verificaron retención de eventos/usuario de 2 meses, reinicio con actividad nueva desactivado, Signals y datos proporcionados por usuarios desactivados, personalización publicitaria en 0/307 regiones, recogida granular de ubicación/dispositivo desactivada, medición mejorada desactivada y ocultación de correo/17 claves URL activa. El flujo indica que la recogida no está activada y no muestra datos recibidos. Esta configuración no equivale a aprobación del tratamiento ni del aviso.
- [ ] Ratificar propósito, base legal, información técnica que pueda recibir Google, retención y texto de consentimiento antes de configurar el ID real en producción. Actualmente no hay Measurement ID en la Landing ni datos recibidos.
- [ ] Antes de cualquier activación, confirmar que estos controles técnicos cumplen la decisión legal y de producto: aunque los estados se verificaron en GA4 el 2026-11-26, la consola y código no determinan por sí mismos las finalidades, base jurídica, proveedores/transferencias ni conservación de otros sistemas. No habilitar el ID real hasta aprobación legal y autorización separada.
- [ ] Cuando exista autorización legal y activación aprobada, comprobar opt-in, revocación, ausencia de PII y eventos esperados en Tag Assistant/GA4 Realtime; no se ejecutó esta validación real.
- [x] Search Console URL-prefix `https://landing-page-rutitas.vercel.app/` consultado bajo la cuenta oficial el 2026-11-30. El panel mostró `sitemap.xml` como Correcto, una página descubierta y una página indexada; no se volvió a enviar sitemap ni se solicitó indexación. La lectura no revalidó el método técnico de titularidad.
- [ ] Equipo entrega la URL pública de Google Play que corresponde a Rutitas; validar ficha, enlace y QR en Preview.

## Ratificaciones humanas pendientes para el aviso

- [ ] Confirmar la identidad legal completa, carácter y régimen aplicable del responsable; confirmar de forma expresa si el domicilio personal puede publicarse y cuál domicilio debe constar. El domicilio se omite de esta rama mientras no exista esa autorización. «Equipo de Rutitas» es responsable operativo, no entidad jurídica por sí misma.
- [ ] Ratificar el inventario y las finalidades por superficie: Landing, Android `DEMO_MODE=true` y Backend. Confirmar de forma independiente si existen datos de usuarios en el Backend desplegado; la existencia de siete endpoints no lo demuestra.
- [ ] Confirmar proveedores efectivos y sus funciones, condiciones, regiones y transferencias: Vercel; GA4 (propiedad configurada, sin colección desde la Landing); Azure/MongoDB Atlas (despliegue reportado, tratamiento de datos no verificado); Search Console (cuenta oficial accedió al panel; sitemap Correcto y 1 página indexada según la consola); Maps/Play (uso efectivo pendiente).
- [ ] Ratificar la conservación prevista de hasta 2 meses por categorías, punto inicial y excepciones; mantenerla distinta de los 7 días de recuperación que solo iniciarían tras confirmación del Backend.
- [ ] Aprobar procedimiento y plazos ARCO y designar formalmente quien los atienda. Confirmar método de verificación de identidad, seguimiento y cumplimiento de plazos. El correo oficial no inicia eliminación ni verifica identidad; la eliminación remota permanece no operativa.
- [ ] Obtener revisión legal final y autorización humana explícita antes de retirar «BORRADOR NO RATIFICADO» o publicar aviso definitivo.

**Regla de cierre:** no quitar los marcadores ni marcar ningún checkbox como aprobado hasta que la persona responsable confirme la información. No pegar secretos, credenciales, identificadores privados o datos personales en este documento.

## Solicitud única de ratificación final — LANDING-FINAL-001 (2026-12-01)

La candidata pública debe permanecer como borrador hasta que la persona responsable complete las decisiones que siguen. Para evitar aprobación tácita, marque una respuesta por punto y corrija el texto candidato si hace falta.

### Texto candidato exacto para la página

> **Responsable y contacto.** El responsable del tratamiento es **[NOMBRE LEGAL COMPLETO DE LA PERSONA O ENTIDAD]**, que actúa en calidad de **[CARÁCTER JURÍDICO / REPRESENTACIÓN]**, con domicilio en **[DOMICILIO INSTITUCIONAL AUTORIZADO PARA PUBLICACIÓN]**. El Equipo de Rutitas coordina la operación del proyecto. Para asuntos de privacidad: rutitas.rutitas@gmail.com.
>
> **Qué ocurre en cada superficie.** La Landing Page presenta información del proyecto y no ofrece registro ni formularios de cuenta. El Measurement ID real de GA4 no está configurado en producción; por ello el sitio no inicia medición de GA4. Vercel sirve los archivos del sitio; los tipos y plazos de cualquier dato técnico generado por la infraestructura deben confirmarse con el responsable. Android está en modo DEMO y los datos de ejemplo examinados se almacenan localmente en el dispositivo; no se confirmó que se transmitan al Backend. Infraestructura reportó el Backend desplegado en Azure con MongoDB Atlas y siete endpoints técnicos; no existe evidencia suficiente en esta revisión para afirmar que el público los usa o que procesan datos personales reales. Reservas, viajes multiusuario y eliminación remota de cuentas no están operativos.
>
> **Analítica opcional.** La propiedad y el flujo GA4 están configurados en Google, con controles de retención de dos meses y opciones publicitarias desactivadas, pero la consola no mostraba datos recibidos y la Landing no tiene configurado el Measurement ID real. Si Rutitas decidiera activar esa medición, deberá actualizar este aviso antes de hacerlo y solicitar consentimiento afirmativo, con opción de rechazo y revocación. No se declara aquí un tratamiento de GA4 activo.
>
> **Solicitudes de privacidad.** El Equipo de Rutitas puede contactarse en rutitas.rutitas@gmail.com. El correo no acredita por sí solo identidad ni inicia la eliminación de una cuenta. El procedimiento operativo de solicitudes, su verificación proporcional y seguimiento se publicará cuando esté formalmente aprobado y habilitado. La eliminación remota sigue pendiente; Android DEMO solo permite borrar información local del dispositivo. El plazo futuro de recuperación de siete días comenzaría únicamente después de que el Backend confirmara una solicitud válida.

Este texto no puede convertirse en aviso definitivo hasta completar el domicilio legal/publicable, precisar inventario y tratamiento, proveedores/transferencias, finalidades y bases aplicables, conservación por categoría y procedimiento ARCO. Debe aprobarlo la persona o entidad responsable y pasar revisión legal final.

### Confirmaciones que debe proporcionar coordinación en una respuesta

1. **Responsable legal y domicilio:** ¿el responsable es una persona física o una entidad? Indique denominación/nombre legal completo, carácter con que decide el tratamiento y representación aplicable. Indique el domicilio institucional que puede publicarse. Si no hay domicilio institucional, confirme que no se autoriza publicar el personal y determine con asesoría legal la dirección válida que exige el aviso.
2. **Tratamiento real, por superficie:** para Landing, Android DEMO y Backend, confirme qué categorías de datos se recaban/generan, si se transmiten y almacenan, para qué propósito y bajo qué base/consentimiento. Adjunte evidencia operativa del Backend (rutas usadas, registros/telemetría revisados por Mark/Ame); el despliegue de endpoints no basta. Confirme también si Vercel procesa registros técnicos de visitantes y su política de retención aplicable.
3. **Proveedores efectivos:** confirme qué servicios procesan datos en realidad (Vercel, Azure, MongoDB Atlas, GA4, Search Console, Google Maps Platform, Google Play u otros), su función, región, encargados/subencargados y transferencias internacionales. Distinga Search Console de la analítica de visitantes.
4. **Finalidades y conservación:** ratifique las finalidades por categoría/superficie y el fundamento aplicable. Confirme si “hasta 2 meses” es plazo vigente o solo propuesta, desde qué evento corre por categoría, qué excepciones legales existen y cómo se purgan respaldos. Este plazo no sustituye los siete días de recuperación de una eliminación solicitada.
5. **ARCO y eliminación:** confirme que el buzón oficial está efectivamente monitoreado, quién aprueba formalmente la atención, quién asigna folio y responsable por solicitud, cómo se verificará identidad de modo proporcional y seguro, cómo se dará seguimiento/escalamiento y quién responderá dentro de los plazos legales. Confirme que la eliminación remota continúa no operativa hasta las pruebas de Mark/Ame. El flujo propuesto debe alinearse con el artículo 31 de la LFPDPPP vigente y su revisión legal.
6. **Ratificación final:** confirme el texto candidato anterior tal como está o devuelva correcciones concretas; indique la fecha de entrada en vigor únicamente después de la revisión legal. La ratificación técnica de SDD no equivale a esta decisión.

Referencia primaria de plazo: artículos 15 y 31 de la [LFPDPPP publicada por la Cámara de Diputados](https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf). El artículo 31 establece como regla que la determinación se comunique en un máximo de veinte días y, si procede, se haga efectiva dentro de los quince días siguientes; permite una ampliación por un periodo igual cuando las circunstancias lo justifiquen. La aplicación al caso concreto debe confirmarla asesoría legal.
