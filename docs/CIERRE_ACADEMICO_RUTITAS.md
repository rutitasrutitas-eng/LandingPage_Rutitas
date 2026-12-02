# Cierre académico de Rutitas — guía local y retirada futura

**Fecha de preparación:** 2026-12-02
**Alcance:** Landing informativa de la entrega universitaria. No es autorización de publicación, continuidad comercial ni eliminación de recursos.

## Entrega local/controlada

La modalidad de respaldo para la exposición académica es el código fuente y la carpeta `dist/` generada localmente desde la rama y SHA aprobados. El profesor/equipo puede revisar el código o servir la versión localmente en `127.0.0.1`; no usar datos reales ni presentar una sesión local como servicio público o como entorno privado ya desplegado.

1. Registrar rama, SHA, versión de Node y resultados de calidad del paquete que se entrega.
2. En un entorno local preparado, instalar exactamente el lockfile con `npm ci`, ejecutar las comprobaciones de calidad aprobadas y generar la salida estática con `npm run build`.
3. Para una demostración web local, utilizar el servidor de desarrollo ya definido en el proyecto, limitado a `127.0.0.1` (por ejemplo `npm run dev -- --host 127.0.0.1`). Si se requiere distribución estática, entregar `dist/` junto con instrucciones para servirla localmente; no usar `file://` como sustituto de una prueba SPA.
4. Confirmar que `VITE_GA_MEASUREMENT_ID` está vacío y usar solo información ficticia. No insertar credenciales ni conectar Azure, Atlas, Backend, Google Play, Analytics o GTM.
5. Si el entorno local no está preparado o no hay autorización para usar el dominio público, entregar el código, las capturas sanitizadas y los resultados de CI/Lighthouse etiquetados por SHA y entorno; registrar que la demo local no se repitió en ese equipo.

Esta modalidad es una propuesta reproducible de laboratorio; el procedimiento de la sección siguiente y las instrucciones de empaquetado no se ejecutaron como una operación de cierre. La Landing pública actual no se vuelve privada por existir esta opción.

## Retirada después del cuatrimestre

Ejecutar solo después de una decisión escrita de coordinación que identifique responsable y alcance. No requiere mantener el proyecto como empresa ni supone que Vercel, GitHub, proveedores o respaldos borren datos automáticamente.

1. **Congelar y preservar la entrega académica:** anotar SHA final, CI, evidencias aprobadas y fecha de término; conservar únicamente el código y documentación necesarios en un repositorio/archivo controlado por el equipo. No incluir `evidence/`, diffs privados, secretos ni direcciones particulares.
2. **Cerrar accesos:** inventariar cuentas humanas y permisos de GitHub/Vercel/Google relevantes; revocar accesos de integrantes que ya no participen cuando coordinación lo autorice. No revocar identidades propietarias ni el único acceso de recuperación antes de comprobar otro owner.
3. **Sitio/hosting:** decidir por separado si se retira la URL pública. Antes de borrar el proyecto, revisar aliases, dominio, datos/telemetría y efectos en el uso Hobby; solicitar autorización para cambiar DNS, protección, proyecto o despliegues. No ejecutar `pause`, borrar proyecto ni eliminar el repositorio como parte de esta guía.
4. **Integraciones:** confirmar que GA4/GTM siguen apagados. Revisar el conector chat opaco con el administrador; no invocarlo ni exponer su clave. Desconectarlo solo cuando el proveedor, los dependientes y la reversibilidad estén documentados y coordinación lo autorice.
5. **Datos:** mantener demostraciones con datos ficticios. Si se identifica información real, localizar sistema, copias, responsables y obligación aplicable antes de borrarla; solicitar la eliminación al proveedor cuando corresponda y conservar evidencia mínima de la solicitud/resultado. No afirmar purga completa de respaldos sin confirmación del proveedor. La retención general de hasta dos meses sigue siendo una propuesta y no sustituye plazos legales o contractuales.
6. **Backend/Android:** no borrar recursos de Azure/Atlas ni claves/certificados de Play por inferencia desde el cierre de Landing. Coordinarlo separadamente con sus responsables, comprobar dependencias y costo/retención y obtener autorización específica. La eliminación remota de cuentas continúa NO OPERATIVA hasta validación integral.
7. **Cierre verificable:** registrar qué se preservó, qué acceso se retiró, cada solicitud de eliminación y sus límites, qué servicios siguen activos y cualquier bloqueo. Mantener GA4/GTM inactivos salvo nueva aprobación aplicable.

## Estado al preparar esta guía

- Proyecto universitario de un cuatrimestre; sin finalidad comercial ni compromiso de continuidad o mantenimiento indefinido.
- Landing técnicamente cerrada para revisión académica, pero PR #19 permanece Draft; no se autoriza merge ni producción en esta actividad.
- Aviso de privacidad: **BORRADOR NO RATIFICADO**. Identidad/capacidad legal, domicilio publicable si jurídicamente requerido, tratamientos efectivos, finalidades, proveedores, conservación y revisión legal siguen pendientes.
- ARCO: diseño aceptado, canal **NO HABILITADO**. Eliminación remota: **NO OPERATIVA**.
- Android: DEMO; no prometer reservas, viajes multiusuario ni servicio público.
- GA4/GTM desactivados. Costo adicional autorizado: `$0 MXN`; esto no garantiza ausencia de costos futuros de proveedores.
