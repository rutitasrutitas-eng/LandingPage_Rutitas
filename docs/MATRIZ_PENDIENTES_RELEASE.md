# Matriz de pendientes antes de release

| Área | Estado comprobado | Pendiente | Quién debe confirmar |
| --- | --- | --- | --- |
| Código web | Rama local `feature/landing-final-001`, HEAD `e831067…`; cambios locales de contenido y pruebas sin commit. Lint, tipos, build, SDD, Vitest 24/24 y E2E 27 aprobadas/7 omitidas se ejecutaron para este árbol el 2026-12-01; detalle en `docs/pruebas.md`. | Revisión humana del diff; el CI remoto corresponde al SHA anterior, no a los cambios locales. | Equipo del proyecto |
| GitHub CI | PR #19 abierto como Draft; head remoto `e831067…`, base `main` `e869bd2…`; Actions #52 (`46715205297`) success. El estado Vercel del SHA fue success para el check, pero no implica Preview/build del árbol local. | Tras autorización de publicación, actualizar la misma rama y comprobar CI para el SHA nuevo; no crear otro PR. | Coordinación / equipo con acceso |
| Vercel / economía y elegibilidad | Evidencia de Edge previa: Hobby activo, sin método de pago/facturas visibles, uso dentro de cuotas mostradas, AI Gateway `$0.00`/Auto-reload Off; config `Only build production`. API de GitHub 2026-12-01 confirma repo público con `owner.type=User`; el conector oficial Vercel confirma el mismo repo/branch en metadata de deployment (el observado estaba CANCELED y no tuvo build). | No aplica la regla de Vercel Limits para repositorios propiedad de Git organizations. Uso académico/no comercial es compatible en principio con Hobby según la descripción de coordinación y los términos, pero no existe aprobación individual de Vercel. Falta que owner confirme conexión Login Connections/atribución del autor (`DxRxXgSo`) antes de depender de builds Hobby. Data Preferences de equipo no verificadas (403). Cuotas no son hard cap ni garantía de costo futuro. No cambiar integración/plan. | Coordinación / owner Vercel |
| Aviso de privacidad | Candidata visitante simplificada en `/privacidad`, **BORRADOR NO RATIFICADO**. Distingue Landing, mensajes voluntarios por correo, Vercel/Google actuales, GA4/GTM apagados, Android DEMO y Backend reportado (siete endpoints, sin tratamiento real confirmado). Incluye conservación propuesta de hasta 2 meses y eliminación remota no operativa. Vercel general declara que puede procesar IP, datos técnicos/telemetría; campos y retención de Rutitas no verificados. | Confirmar tratamiento del hosting/correo, identidad y capacidad legal, domicilio válido (sin publicar el particular), finalidades, datos/proveedores/ubicaciones/transferencias, conservación por categoría, mecanismo de derechos y fecha de vigencia; revisión legal final. Local: 18 unitarias de `src/App.test.tsx`, E2E privacidad/eliminación 2/2, lint, typecheck, build y SDD pasan; CI remoto no cubre este árbol. | Coordinación y asesoría legal; Mark/infra para hechos técnicos |
| Eliminación de cuenta / ARCO | Página informativa; Android DEMO borra localmente; eliminación remota NO OPERATIVA. El hilo ficticio en Gmail oficial fue verificado por coordinación: recepción externa, respuesta/acuse y cierre simulado. | El ensayo no prueba asignación individual, verificación de identidad, plazos, resguardo de casos reales ni cumplimiento frente a sistemas de producción. Antes de habilitar: ratificar responsable por caso, registro mínimo, permisos revisados, clasificación, seguimiento, verificación proporcional, escalamiento, resolución y cierre. | Coordinación; apoyo técnico; revisión legal |
| Android–Backend | Repositorios cotejados en los SHA citados; integración operativa no confirmada | Validar integración y tratamientos en entorno autorizado de pruebas | Responsables técnicos |
| Google Play | No hay URL pública oficial confirmada; conserva “Próximamente” | Entregar y verificar ficha HTTPS oficial antes de habilitar enlace | Equipo Android/publicación |
| Analytics | GA4 real no está en la configuración de Landing; última verificación: flujo web sin recolección y GTM sin etiquetas/versiones publicadas. Pruebas locales sintéticas no transmiten a Google. | Puede quedar apagado para la publicación informativa. Activación futura requiere aprobación legal/consentimiento, autorización separada y verificación de red, eventos únicos y revocación. No se necesita GTM para el alcance actual. | Coordinación y responsable legal |
| Dependabot | PR #3 (upload-artifact 6→7), #6 (TypeScript 5→7), #11 (Vite 6→8) y #12 (plugin React 4→6) permanecen abiertos; solo se observó el check Vercel `success` para esos heads, no un resultado de GitHub Actions en esta consulta. | Ninguna actualización es necesaria para terminar la Landing actual; posponerlas y tratarlas separadamente con compatibilidad y CI propios. No fusionadas ni cambiadas en esta tarea. | Mantenimiento frontend |
| SDD | Constitución ratificada técnicamente por coordinación el 2026-11-25; verificador local pasa | Ninguna ratificación interna adicional. Mantener principios y registrar solo excepciones acotadas trazables. | Coordinación |
| Accesibilidad | Teclado, foco, siete viewports y texto aumentado probados localmente | Zoom nativo, lectores de pantalla y dispositivos físicos no ejecutados | Revisión QA/accesibilidad |
| Dependencias npm | Histórico: audit reportó 11 entradas high por `picomatch@4.0.7`. LANDING-017 consultó GHSA, ahora retirado por GitHub como no vulnerabilidad; audit actual reporta 0. | Repetir el audit en CI del PR y revisar avisos nuevos; el paquete sigue transitivamente en dev/build, sin cambio de dependencias. | Responsables frontend/seguridad |
| Producción | Sin despliegues ni cambios productivos | Aprobación explícita separada y plan de reversión | Responsable de publicación |

Los estados reflejan únicamente evidencia reunida para esta integración; «pendiente» no equivale a aprobado ni a rechazado. Los bloqueos históricos de acceso Vercel/API 403 fueron superados para esta lectura de Edge del 2026-12-01; no convierten las capturas anteriores en actuales. La verificación actual se registra en `LANDING_FINAL_001.md` y `docs/pruebas.md`. El PR permanece Draft por gates legales/ARCO y elegibilidad Hobby aún sin respuesta.

## Ajuste de alcance académico — estado actual 2026-12-01

Esta tabla supersede las descripciones históricas anteriores donde discrepen. Coordinación confirma Rutitas como proyecto universitario sin finalidad comercial prevista y sin compromiso de mantenimiento post-entrega. La aplicación Android continúa DEMO. El inventario técnico de modelos de Backend fue recibido de Mark el 2026-12-01; runtime, tratamientos reales y otros pendientes se separan abajo en `docs/VALIDACIONES_PRIVACIDAD.md`. No cambia el estado de publicación ni autoriza merge/despliegue.

| Clase | Qué es necesario | Qué puede simplificarse/estado |
|---|---|---|
| Obligación legal externa (si la LFPDPPP aplica al responsable/tratamiento) | Determinar responsable, tratamiento real, finalidades, aviso y contenido legalmente requerido; atender derechos; seguridad, confidencialidad, retención y supresión según el caso. La ley en vigor enumera identidad y domicilio del responsable en aviso (art. 15) y exige medidas de seguridad (art. 18). | No hay exención automática por ser tarea académica/no comercial; asesoría debe validar la excepción de uso personal y quién es jurídicamente responsable. No publicar domicilio particular; evaluar domicilio institucional/legal válido y ratificarlo. Aviso sigue borrador. |
| Google Play (antes de una distribución/listing que cae en sus políticas) | Privacy Policy y Data Safety veraces; si hay creación de cuentas, opción de eliminación en app y recurso web externo, con eliminación de datos asociados o explicación de retenciones legítimas. | Android DEMO/no pública y eliminación remota no operativa: requisito de release aún no satisfecho; no declararlo operativo. |
| Términos externos Vercel Hobby | Uso personal/no comercial y límites de plan. | Coordinación confirma proyecto sin finalidad comercial prevista; interpretación específica para equipo universitario aún espera consulta oficial. Costo extra autorizado `$0 MXN`; sin add-ons ni upgrade. |
| Control interno | Decisiones de coordinación con trazabilidad verificable. | Riesgo técnico residual aceptado por escrito el 2026-12-01 para el SHA/CI descritos en la constancia. Firma física/formalización empresarial sustituidas por mensaje verificable con autor/rol, fecha, alcance y referencia. Coordinación acepta el diseño preliminar ARCO; operación sigue pendiente. |
| Requisitos técnicos | Pruebas funcionales, calidad, seguridad, integración y trazabilidad necesarias. | No se reducen. PR #19 sigue Draft; no merge ni despliegue hasta autorización. GA4/GTM apagados. |

### Cierre seguro al terminar el proyecto académico

1. Congelar altas/escrituras y definir fecha efectiva de cierre.
2. Usar el informe de Mark ya recibido como inventario del código; validar solo los hechos que el reporte no puede demostrar: datos/registros presentes en runtime, finalidad efectiva, correlación Git–imagen, destino de logs, otras copias/respaldos y solicitudes ARCO abiertas. Usar metadatos agregados, sin consultar valores personales.
3. Resolver retenciones legales/contractuales antes de borrar; conservar únicamente artefactos académicos anonimizados o sin datos personales.
4. Eliminar datos personales y cuentas DEMO en sistemas bajo control; coordinar expiración/purga de copias con proveedores y revisar exports/logs.
5. Revocar accesos/credenciales innecesarios y desactivar servicios cuando ya no exista obligación de retención.
6. Verificar con evidencia agregada y sanitizada que la eliminación/expiración terminó; documentar toda excepción. Confirmar que no queden recursos facturables; mantener costo adicional autorizado en `$0 MXN`.

Es una estrategia futura, no una orden de borrado ni una afirmación de que la eliminación remota actual funcione.

## LANDING-CIERRE-004 — secuencia mínima de release y borrador descriptivo de PR #19

### Secuencia de gates

1. **Push y CI remoto:** solo tras autorización independiente; publicar la rama existente sin force push y comprobar el SHA y resultados reales de Actions. Una Preview omitida por `Only build production` no cuenta como build verificado.
2. **Ratificación legal:** confirmar responsable con identidad/capacidad y domicilio legal válidos, tratamiento y finalidades de Landing/contacto/hosting, proveedores/transferencias, retenciones por categoría, mecanismo ARCO y versión/fecha del aviso.
3. **Ready for review:** revisión humana de contenido y diff, identidad Vercel/Git Login Connections cotejada por owner; mantener GA4/GTM apagados.
4. **Aprobación técnica:** checks del SHA que se fusionará en verde y revisión de riesgos aplicable. No exigir Android/Backend si no son ofrecidos ni consumidos por la Landing informativa.
5. **Merge:** autorización independiente de coordinación al PR existente.
6. **Despliegue:** la integración a `main` puede disparar el flujo normal de Vercel; confirmar elegibilidad Hobby/consumo antes. No activar Analytics/GTM.
7. **Verificación pública:** revisar HTTPS, página informativa, rutas legales, SEO, sitemap y Search Console; comprobar que no aparecen claims/funciones no operativas.
8. **Reversión:** si hay regresión, usar revert del commit de integración mediante flujo normal revisado; no alterar configuraciones de protección sin autorización.

### Texto propuesto para la descripción del PR #19

> **Alcance:** cierre técnico e informativo de la Landing estática de Rutitas. Incluye la conciliación de identidad legal pendiente frente al contacto operativo, el tratamiento técnico descrito por proveedores con límites de verificación, la preferencia de Analytics en almacenamiento local, las opciones actuales para limitar información voluntaria, una matriz propuesta de conservación y un procedimiento ARCO documentado pero no habilitado.
>
> La Landing no ofrece registro, formularios, reservas conectadas ni consumo de endpoints Backend. Android continúa en DEMO; la eliminación remota no está operativa. GA4 y GTM permanecen desactivados. El aviso es **BORRADOR NO RATIFICADO**.
>
> Las pruebas locales del nuevo cambio y el SHA correspondiente constan en `docs/pruebas.md` y el commit LANDING-CIERRE-004. El CI remoto citado anteriormente corresponde al SHA previo y no valida estos cambios; debe reejecutarse al publicarse la rama.
>
> **Pendiente antes de Ready/merge/publicación:** ratificación legal de responsable/domicilio y tratamientos, revisión final del aviso, validación operativa/legal de ARCO y comprobación del owner de Vercel de la identidad de Login Connections frente a la autoría Git. No se activa Analytics ni se cambia configuración de Vercel.
