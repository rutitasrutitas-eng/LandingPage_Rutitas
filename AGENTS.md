# AGENTS — Rutitas Landing

## Autoridad

- Sigue `.specify/memory/constitution.md`; fue ratificada por coordinación el 25-11-2026. La ratificación es técnica y no sustituye aprobaciones legales.
- La especificación activa es `specs/001-landing-compliance/spec.md`. Antes de cada cambio, enlaza su requisito y tarea en `tasks.md`/`docs/matriz-trazabilidad.md`.
- Conserva React/Vite, identidad visual, portada y comportamiento válidos. No reemplaces el proyecto ni elimines contenido por simplificación.

## Alcance

- El repo contiene una landing estática; no asumir backend, app operativa, endpoint de eliminación, canal legal, GA4 o ficha Google Play.
- No inventes responsable, contacto, datos tratados, finalidades, proveedores, medidas de seguridad, retención, app ID, propiedad GA4 ni estado operativo.
- Marca datos desconocidos como `[PENDIENTE DE VALIDACIÓN DEL EQUIPO]` y páginas legales como borrador no ratificado.
- No recolectes datos de visitantes mediante formularios sin proceso real autorizado.

## Seguridad y ejecución

- No añadas secretos, cookies de sesión o datos personales a Git, pruebas, logs, memoria o artefactos. **Excepción LANDING-021 limitada:** coordinación autorizó incluir la identidad comunicada en la candidata y el correo oficial. La publicación del domicilio personal no está autorizada en esta rama; omítelo de páginas, documentos, memoria, pruebas, logs y artefactos hasta una autorización expresa vigente. El aviso permanece no ratificado.
- No habilites Analytics sin ID válido y consentimiento afirmativo; no envíes PII.
- Mantén Google Play inactivo hasta tener URL HTTPS real de Play.
- No agregues/actualices dependencias sin justificación en plan, lockfile y auditoría.
- Ejecuta solo tareas y pruebas del plan; no inicies ni implementes backend o app móvil.

## Finalización

- Una tarea documental/código termina cuando satisface el criterio de aceptación y guarda prueba reproducible, o registra el bloqueo y la evidencia faltante.
- Actualiza `Memoria.md`, `docs/matriz-trazabilidad.md`, checklist y pruebas con resultados reales.
- Por regla general, esta guía no autoriza commits, push, cambios en dashboard/configuración de Vercel ni despliegues. Excepción LANDING-020, ratificada el 25-11-2026: autorizó el commit inicial, push solo de `feature/landing-020-ga4-seo`, PR a `main`, CI normal y Preview solo si Vercel la genera dentro del plan gratuito sin cambiar configuración. **Ampliación LANDING-021, autorizada por coordinación el 25-11-2026:** permite recuperar en `feature/landing-021-privacidad-consentimiento` los cambios de privacidad candidata/ARCO y ciclo de consentimiento, crear commits trazables, push únicamente de esta rama, abrir un nuevo PR Draft hacia `main`, ejecutar CI y usar Preview gratuita si está disponible. No se reutiliza PR #15, ya fusionado externamente. Se excluyen `evidence/`, `LANDING_013.diff` y archivos ajenos. Ninguna excepción autoriza merge, producción, cambio de Vercel, activación GA4/GTM, ni elimina aprobación legal o de riesgo pendientes. No es autorización permanente. **Excepción LANDING-FINAL-001, autorizada el 30-11-2026:** permite cambios trazados, commit, push solo de `feature/landing-final-001`, PR a `main` y CI; merge/producción únicamente tras acreditar todos los gates técnicos, económicos y legales. No ratifica el aviso ni firma la aceptación de riesgo, no autoriza desactivar `Require Log In`, cambiar Vercel, activar GA4/GTM antes de validar aprobación/consentimiento, publicar domicilios o alterar Backend/Android/Azure/Atlas/Play. Se excluyen `LANDING_013.diff`, `evidence/` y archivos ajenos del commit. No es autorización permanente.
- **Ampliación LANDING-FINAL-001, autorizada por coordinación el 2026-12-01:** ratifica el alcance de la rama `feature/landing-final-001` y permite, solo si resulta indispensable, cambiar la protección de acceso a nivel del proyecto para hacer público exclusivamente el dominio de producción, conservando protegidos Preview/desarrollo y sin tocar otros proyectos/equipo. La comprobación anónima confirmó que `https://landing-page-rutitas.vercel.app/` ya responde; por ello no se cambió configuración. Si se requiriese una confirmación de seguridad interactiva, se presenta a coordinación antes de aceptarla. El merge, GA4 y despliegue siguen sujetos a los gates técnicos, legales, económicos y de riesgo; esta excepción no ratifica aviso, no firma aceptación de riesgo, no habilita GA4/GTM por sí sola ni autoriza publicar domicilios. Se excluyen `LANDING_013.diff`, `evidence/` y archivos ajenos; no es autorización permanente.
- **Ampliación LANDING-FINAL-001, autorizada por coordinación el 2026-12-01:** permite actualizar la evidencia documental del gate Vercel mediante Edge/sesión oficial, añadir esos resultados a SDD y reporte, crear un commit trazable, hacer push únicamente de `feature/landing-final-001`, actualizar el PR #19 conservándolo Draft y ejecutar/revisar CI normal. La lectura de billing/usage es solo de lectura. Se excluyen `LANDING_013.diff`, `evidence/` y archivos ajenos; no autoriza activar pagos, GA4/GTM, cambiar configuraciones Vercel, ni saltarse los gates legales o de aceptación de riesgo. Merge/producción solo cuando se acrediten todos los gates; excepción de una sola actividad.
- **Ampliación LANDING-FINAL-001, autorizada por coordinación el 2026-12-01:** permite completar condicionalmente la continuación productiva en la rama existente: probar la etiqueta real GA4 únicamente tras ratificación legal/privacidad, actualizar el PR #19, ejecutar CI, marcarlo Ready, fusionar a `main` y comprobar producción solo cuando todos los gates técnico, económico, legal y de riesgo estén satisfechos. Permite rollback de producción si se detecta regresión crítica. No se permite aprobar el aviso, firmar el riesgo, declarar elegible Hobby ni activar GA4 por inferencia. Mantener GTM inactivo; no desplegar antes de las aprobaciones; excluir `LANDING_013.diff`, `evidence/` y archivos ajenos. Excepción de una sola actividad.
