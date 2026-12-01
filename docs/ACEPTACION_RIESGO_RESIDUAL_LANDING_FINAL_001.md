# Constancia de aceptación del riesgo residual — LANDING-FINAL-001

**Estado:** SIN FIRMA — decisión humana pendiente
**SHA evaluado:** `4c33a7f42dc849c8cae993c492f09c864dd07198`
**PR:** [#19 Draft](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/pull/19)
**Fecha de corte:** 2026-12-01

Esta constancia no es una aprobación legal, autorización de GA4 ni permiso de merge/publicación. Debe volver a emitirse si cambia el código o las dependencias evaluadas.

## Evidencia técnica evaluada

- GitHub Actions run [46587348017](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46587348017): `success` para el SHA indicado; incluye escaneo de secretos, instalación, SDD, lint, typecheck, build, Vitest, Playwright y `npm audit` del workflow.
- En el SHA: Vitest 24/24; Playwright 27 aprobadas, 7 omitidas, 0 fallidas; lint/typecheck/build/SDD/headers/audit y diff-check aprobados localmente. Lighthouse de laboratorio local: desktop 100/100/100/100; móvil 98/100/100/100.
- En esta continuación se reejecutó la transición sintética de Analytics: Playwright Chromium 1/1 y Vitest focal 5/5. La red a Google fue interceptada/abortada; no se usó el Measurement ID real ni se emitieron eventos reales.
- `npm audit` reportó cero vulnerabilidades en la revisión; el historial de `GHSA-fc5q-39xc-vjpf` se conserva en el reporte de seguridad y fue retirado por GitHub como no problema de seguridad. Un audit limpio es una fotografía del grafo/feed al ejecutar, no garantía de riesgo cero ni aceptación humana.

## Riesgos residuales concretos

1. **Cadena de suministro y avisos futuros:** lockfile y audit reducen riesgo, pero una dependencia, acción de GitHub, runtime o advisory nuevo puede introducir riesgo entre ejecuciones. El chequeo no demuestra ausencia de vulnerabilidades desconocidas ni cubre todos los riesgos de proveedor.
2. **Superficie de herramientas:** Vite, Vitest, ESLint y otras dependencias de desarrollo se ejecutan en CI/desarrollo; Gitleaks y permisos mínimos reducen exposición, pero no la eliminan. CI satisfactorio es evidencia de tests, no prueba de seguridad completa.
3. **Comportamiento real de Analytics:** solo se comprobó el flujo sintético. El ID real está vacío/no activo y no se inspeccionó tráfico real de GA4. No aceptar despliegue con medición hasta aprobación legal y consentimiento verificable.
4. **Backend y app:** la Landing no ha verificado tratamiento real de usuarios por el Backend. Android continúa DEMO; reservas/viajes multiusuario y borrado remoto no se consideran operativos. No usar el candidato para prometer esas capacidades.
5. **Entorno de hosting y costo:** el proyecto informa protección SSO para deployment URLs; producción actual es pública. El deployment del SHA de PR fue cancelado sin eventos de build. La lectura administrativa actual observó Hobby Active, sin medio de pago ni facturas, sin proyectos Priority/Microfrontends asignados, Custom Environments 0, add-ons toggles visibles apagados y consumos dentro de las cuotas mostradas; AI Gateway $0.00 y Auto-reload Off. La API de cargos `costs_not_found` no certifica el ledger íntegro. Hobby se limita a uso personal/no comercial y cuotas; coordinación debe confirmar la compatibilidad del uso académico, y no existe garantía de costo futuro cero.
6. **Privacidad y derecho:** aviso no ratificado, responsable legal/domicilio, tratamientos/proveedores, conservación y proceso ARCO pendiente. Ningún resultado CI valida cumplimiento jurídico.
7. **Accesibilidad/SEO:** automatización y Lighthouse cubren casos medidos, pero no sustituyen lectura con tecnología asistiva, pruebas de usuarios, todos los navegadores ni estado de indexación futuro. El contenido SPA requiere JavaScript para su renderizado.

## Controles y mitigaciones presentes

- Revisión y CI del PR #19; Gitleaks; dependencia lockfile; `npm audit` sin supresiones; permisos limitados del workflow.
- Pruebas de teclado, responsive, rutas SPA, aislamiento de modales y flujo de consentimiento; en las pruebas de Analytics se usa ID sintético y se interceptan los proveedores.
- El ID de GA4 permanece sin configurar y GTM está inactivo; no se enviaron eventos reales.
- La Landing no tiene formulario ni registro. El aviso permanece marcado como borrador y la eliminación remota como no operativa.
- No se modificó Vercel; la versión candidata no se ha desplegado. El dominio público muestra el `main` existente, no este SHA.
- Seguir observando dependencias y CI, limitar Preview al control de despliegue configurado, verificar costos/cuotas antes de una liberación y completar revisión legal independiente.

## Decisión de la persona responsable

Seleccione una opción y complete los campos. La firma no ratifica el aviso ni activa Analytics.

- [ ] **Acepto** los riesgos técnicos residuales descritos únicamente para continuar a la siguiente revisión controlada; entiendo que no es riesgo cero.
- [ ] **No acepto**; el merge/release debe permanecer bloqueado.

**Nombre y función:** __________________________________________

**Comentarios/condiciones adicionales:** __________________________

**Fecha:** ____________________  **Firma o constancia verificable:** ____________________
