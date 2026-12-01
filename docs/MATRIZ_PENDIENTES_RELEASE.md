# Matriz de pendientes antes de release

| Área | Estado comprobado | Pendiente | Quién debe confirmar |
| --- | --- | --- | --- |
| Código web | Integrado en rama local; lint, tipos, 17 pruebas unitarias, build y E2E reportados en `REPORTE_INTEGRACION_FINAL.md` | Revisión humana del diff y aprobación de release | Equipo del proyecto |
| GitHub CI | No ejecutado para esta rama; no hubo push | Ejecutar workflow sobre SHA revisado y registrar URL/resultado | Equipo con acceso al repositorio |
| Vercel / economía | Observación de Edge 2026-12-01: Hobby Active, cuotas visibles por debajo del límite, sin método de pago ni facturas; AI Gateway `$0.00`/Auto-reload Off; sin add-ons activos ni proyectos Priority; `Only build production`; repo y Production Branch `main` confirmados. | Elegibilidad del equipo académico bajo Hobby sigue sin respuesta de Vercel; la consulta pública requiere aprobación previa. La evidencia visible no constituye hard cap, saldo total histórico ni garantía de costo futuro. | Coordinación / administrador Vercel |
| Aviso de privacidad | Borrador visible, pendiente de aprobación | Responsable/domicilio, datos, finalidades, base/consentimiento, proveedores, medidas, conservación, derechos, contacto y entrada en vigor | Responsable legal y equipo del proyecto |
| Eliminación de cuenta | Página informativa; Android DEMO borra localmente; no se confirmó eliminación remota | Definir flujo, verificación de titularidad, endpoint, datos relacionados, respaldos/retenciones y comprobación de resultado | Responsables Android y Backend; legal |
| Android–Backend | Repositorios cotejados en los SHA citados; integración operativa no confirmada | Validar integración y tratamientos en entorno autorizado de pruebas | Responsables técnicos |
| Google Play | No hay URL pública oficial confirmada; conserva “Próximamente” | Entregar y verificar ficha HTTPS oficial antes de habilitar enlace | Equipo Android/publicación |
| Analytics | Código condicional; pruebas con ID sintético sin solicitudes a Google; no se configuró propiedad real | Confirmar propiedad, consentimiento, eventos, proveedores y texto legal | Administrador GA y responsable legal |
| SDD | Constitución ratificada técnicamente por coordinación el 2026-11-25; verificador local pasa | Ninguna ratificación interna adicional. Mantener principios y registrar solo excepciones acotadas trazables. | Coordinación |
| Accesibilidad | Teclado, foco, siete viewports y texto aumentado probados localmente | Zoom nativo, lectores de pantalla y dispositivos físicos no ejecutados | Revisión QA/accesibilidad |
| Dependencias npm | Histórico: audit reportó 11 entradas high por `picomatch@4.0.7`. LANDING-017 consultó GHSA, ahora retirado por GitHub como no vulnerabilidad; audit actual reporta 0. | Repetir el audit en CI del PR y revisar avisos nuevos; el paquete sigue transitivamente en dev/build, sin cambio de dependencias. | Responsables frontend/seguridad |
| Producción | Sin despliegues ni cambios productivos | Aprobación explícita separada y plan de reversión | Responsable de publicación |

Los estados reflejan únicamente evidencia reunida para esta integración; «pendiente» no equivale a aprobado ni a rechazado. Los bloqueos históricos de acceso Vercel/API 403 fueron superados para esta lectura de Edge del 2026-12-01; no convierten las capturas anteriores en actuales. La verificación actual se registra en `LANDING_FINAL_001.md` y `docs/pruebas.md`. El PR permanece Draft por gates legales/ARCO y elegibilidad Hobby aún sin respuesta.

## Ajuste de alcance académico — estado actual 2026-12-01

Esta tabla supersede las descripciones históricas anteriores donde discrepen. Coordinación confirma Rutitas como proyecto universitario sin finalidad comercial prevista y sin compromiso de mantenimiento post-entrega. La aplicación Android continúa DEMO; el Backend y sus datos efectivos requieren el inventario final de Mark. No cambia el estado de publicación ni autoriza merge/despliegue.

| Clase | Qué es necesario | Qué puede simplificarse/estado |
|---|---|---|
| Obligación legal externa (si la LFPDPPP aplica al responsable/tratamiento) | Determinar responsable, tratamiento real, finalidades, aviso y contenido legalmente requerido; atender derechos; seguridad, confidencialidad, retención y supresión según el caso. La ley en vigor enumera identidad y domicilio del responsable en aviso (art. 15) y exige medidas de seguridad (art. 18). | No hay exención automática por ser tarea académica/no comercial; asesoría debe validar la excepción de uso personal y quién es jurídicamente responsable. No publicar domicilio particular; evaluar domicilio institucional/legal válido y ratificarlo. Aviso sigue borrador. |
| Google Play (antes de una distribución/listing que cae en sus políticas) | Privacy Policy y Data Safety veraces; si hay creación de cuentas, opción de eliminación en app y recurso web externo, con eliminación de datos asociados o explicación de retenciones legítimas. | Android DEMO/no pública y eliminación remota no operativa: requisito de release aún no satisfecho; no declararlo operativo. |
| Términos externos Vercel Hobby | Uso personal/no comercial y límites de plan. | Coordinación confirma proyecto sin finalidad comercial prevista; interpretación específica para equipo universitario aún espera consulta oficial. Costo extra autorizado `$0 MXN`; sin add-ons ni upgrade. |
| Control interno | Decisiones de coordinación con trazabilidad verificable. | Riesgo técnico residual aceptado por escrito el 2026-12-01 para el SHA/CI descritos en la constancia. Firma física/formalización empresarial sustituidas por mensaje verificable con autor/rol, fecha, alcance y referencia. Coordinación acepta el diseño preliminar ARCO; operación sigue pendiente. |
| Requisitos técnicos | Pruebas funcionales, calidad, seguridad, integración y trazabilidad necesarias. | No se reducen. PR #19 sigue Draft; no merge ni despliegue hasta autorización. GA4/GTM apagados. |

### Cierre seguro al terminar el proyecto académico

1. Congelar altas/escrituras y definir fecha efectiva de cierre.
2. Confirmar con Mark inventario de datos reales, ubicaciones, destinatarios, respaldos y solicitudes ARCO pendientes.
3. Resolver retenciones legales/contractuales antes de borrar; conservar únicamente artefactos académicos anonimizados o sin datos personales.
4. Eliminar datos personales y cuentas DEMO en sistemas bajo control; coordinar expiración/purga de copias con proveedores y revisar exports/logs.
5. Revocar accesos/credenciales innecesarios y desactivar servicios cuando ya no exista obligación de retención.
6. Verificar con evidencia agregada y sanitizada que la eliminación/expiración terminó; documentar toda excepción. Confirmar que no queden recursos facturables; mantener costo adicional autorizado en `$0 MXN`.

Es una estrategia futura, no una orden de borrado ni una afirmación de que la eliminación remota actual funcione.
