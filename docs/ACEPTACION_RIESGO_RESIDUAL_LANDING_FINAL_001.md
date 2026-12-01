# Constancia de aceptación del riesgo residual — LANDING-FINAL-001

**Estado:** PENDIENTE DE ACEPTACIÓN HUMANA — sin firma
**SHA evaluado:** `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`
**PR:** [#19 Draft](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/pull/19)
**GitHub Actions:** [run 46595161348](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46595161348), conclusión `success`, head SHA coincidente
**Fecha de corte:** 2026-12-01

Esta decisión, si se firma, acepta solamente los riesgos técnicos residuales descritos para el SHA y CI indicados y permite continuar con el gate humano de release. **No** ratifica el aviso de privacidad, no aprueba tratamientos de datos, no acepta la elegibilidad de Hobby, no activa GA4/GTM ni autoriza por sí sola Ready, merge o despliegue.

## Evidencia y alcance revisados

- El CI del SHA indicado terminó `success`; se verificó el run real por GitHub Actions. Incluye Gitleaks, SDD, lint, typecheck, build, Vitest, Playwright y `npm audit`. Este resultado no demuestra riesgo cero ni sustituye pruebas de uso real.
- La revisión aceptada de coordinación confirma los resultados técnicos del PR #19. La rama candidata sigue sin despliegue productivo; el dominio público corresponde a `main`.
- El `npm audit` de CI pasó y reportó cero vulnerabilidades en ese momento. El resultado es una observación puntual del lockfile y de la base de avisos consultada; no cubre vulnerabilidades desconocidas, futuras, de plataforma ni riesgos ajenos a paquetes.
- Las pruebas de Analytics fueron sintéticas y no usaron el Measurement ID real. GA4/GTM permanecen inactivos en la Landing.

## Excepción limitada de Gitleaks

`.gitleaksignore` contiene una sola huella histórica y específica:

```text
dce55497d24b9aa5839353a70f44d4748472bb6e:Memoria.md:generic-api-key:286
```

La detección original del run `46591828246` señaló `Memoria.md:286` en el commit `dce55497…`. Esa línea describía opciones booleanas de protección de Vercel (`ssoProtection.enabled`, alcance de la protección y estado de contraseña), un deployment cancelado y ausencia de variables visibles. La inspección del contenido confirma que no contiene valor de API key, token, contraseña ni otro secreto. Se comprobó además con Gitleaks 8.30.0 obtenido de la fuente oficial y checksum verificado: el match era un falso positivo de la regla `generic-api-key`. La redacción se corrigió en un commit posterior y se exceptuó únicamente la huella histórica exacta; la regla y los escaneos del resto del repositorio siguen activos. El run `46592774063` pasó Gitleaks y los demás controles. El run más reciente `46595161348` también terminó `success` en `dd74b37…`.

La excepción no debe ampliarse a otras líneas, commits o reglas. Si el contenido histórico cambia, se debe reexaminar y retirar la supresión cuando deje de ser necesaria.

## Riesgos que quedarían aceptados

1. La cadena de suministro puede cambiar o recibir avisos entre ejecuciones; un `npm audit` limpio no equivale a ausencia total de vulnerabilidades.
2. Los tests automatizados cubren los flujos declarados, no todos los navegadores, tecnologías asistivas, condiciones de producción o errores de proveedores.
3. El comportamiento de la Landing frente a servicios reales de analítica no fue validado con la propiedad real; no se envió tráfico real y el ID sigue desactivado.
4. Backend integra ahora MAPS-001 (PR #19, merge `e1ea487…`, CI #91 success) y conciliación documental DELETE-001 (PR #20, merge `7244b16…`, CI #92 success). Coordinación reporta Azure/Atlas desplegados con siete endpoints técnicos. No se verificó que esos merges estén en el runtime, el worker DELETE, flujos accesibles al público ni tratamiento efectivo de datos personales. Android sigue en `DEMO_MODE=true`; reservas/viajes multiusuario no son funcionalidad operativa confirmada y la eliminación remota no se ofrece como operativa.
5. Vercel muestra Hobby y consumo dentro de cuotas en la observación más reciente; la respuesta `costs_not_found` impide certificar el historial íntegro de cargos. Los términos Hobby restringen el uso a personal/no comercial y no hay confirmación de elegibilidad del proyecto académico. No puede prometerse costo futuro cero.

## Formulario para la persona responsable

Elija una opción; escriba personalmente su nombre y función. No se precompleta firma, identidad ni fecha.

- [ ] **Acepto** exclusivamente los riesgos técnicos residuales descritos para `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834` y el CI `46595161348`, entendiendo que CI/audit satisfactorios no significan riesgo cero. Esta aceptación no constituye aprobación legal ni autorización de publicación.
- [ ] **No acepto** esos riesgos. La integración/release debe permanecer bloqueada.

**Nombre y función:** __________________________________________

**Condiciones o comentario:** ___________________________________

**Fecha:** ____________________  **Firma o constancia verificable:** ____________________

### Alcance de esta constancia

La evaluación de código y CI se refiere a Landing SHA `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834` y run `46595161348`. Los cambios posteriores preparados en LANDING-FINAL-001 son exclusivamente documentales; antes de cualquier merge, GitHub debe completar CI en el head actualizado. Si aparece cualquier cambio de código, dependencia o configuración, esta aceptación debe revisarse para el SHA resultante. No se ha completado ni firmado por el asistente.
