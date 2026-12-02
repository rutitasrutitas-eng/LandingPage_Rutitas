# Constancia de aceptación del riesgo residual — LANDING-FINAL-001

**Estado:** ACEPTADO POR ESCRITO POR COORDINACIÓN — 2026-12-01
**SHA técnico evaluado:** `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834` (código y configuración funcional)
**SHA del CI más reciente:** `003ab9119c12c81910330b1fc483ef5268125299` (commit exclusivamente documental; no cambió el código funcional evaluado)
**PR:** [#19 Draft](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/pull/19)
**GitHub Actions:** [run #51 / 46704372665](https://github.com/rutitasrutitas-eng/LandingPage_Rutitas/actions/runs/46704372665), conclusión `success`, ejecutado en `003ab9119c12c81910330b1fc483ef5268125299`
**Fecha de corte:** 2026-12-01

La coordinación aceptó por escrito en la conversación LANDING-RELEASE-001, el 2026-12-01, los riesgos técnicos residuales descritos para el código y CI indicados, reconociendo expresamente que CI, Gitleaks y `npm audit` satisfactorios no garantizan riesgo cero. El alcance cubre la línea funcional evaluada y los cambios posteriores exclusivamente documentales. Cualquier cambio funcional nuevo requiere sus correspondientes validaciones y nueva evaluación del riesgo. **Esta aceptación no** ratifica el aviso de privacidad, no aprueba tratamientos de datos, no confirma elegibilidad de Hobby, no activa GA4/GTM ni autoriza por sí sola Ready, merge o despliegue.

## Evidencia y alcance revisados

- El código funcional se evaluó en `dd74b37…`; el CI más reciente comprobado es el run #51, `success`, en `003ab91…`, commit documental que no modificó el código funcional. Incluye Gitleaks, SDD, lint, typecheck, build, Vitest, Playwright y `npm audit`. Run #50 (`24d6b1b…`) se conserva como evidencia histórica; ninguno se atribuye a `dd74b37…`.
- La revisión aceptada de coordinación confirma los resultados técnicos del PR #19. La rama candidata sigue sin despliegue productivo; el dominio público corresponde a `main`.
- El `npm audit` de CI pasó y reportó cero vulnerabilidades en ese momento. El resultado es una observación puntual del lockfile y de la base de avisos consultada; no cubre vulnerabilidades desconocidas, futuras, de plataforma ni riesgos ajenos a paquetes.
- Las pruebas de Analytics fueron sintéticas y no usaron el Measurement ID real. GA4/GTM permanecen inactivos en la Landing.

## Excepción limitada de Gitleaks

`.gitleaksignore` contiene una sola huella histórica y específica:

```text
dce55497d24b9aa5839353a70f44d4748472bb6e:Memoria.md:generic-api-key:286
```

La detección original del run `46591828246` señaló `Memoria.md:286` en el commit `dce55497…`. Esa línea describía opciones booleanas de protección de Vercel (`ssoProtection.enabled`, alcance de la protección y estado de contraseña), un deployment cancelado y ausencia de variables visibles. La inspección del contenido confirma que no contiene valor de API key, token, contraseña ni otro secreto. Se comprobó además con Gitleaks 8.30.0 obtenido de la fuente oficial y checksum verificado: el match era un falso positivo de la regla `generic-api-key`. La redacción se corrigió en un commit posterior y se exceptuó únicamente la huella histórica exacta; la regla y los escaneos del resto del repositorio siguen activos. El run `46592774063` pasó Gitleaks y los demás controles. El run `46595161348` fue `success` en `dd74b37…` en el corte anterior; CI #50 pasó en el commit documental `24d6b1b…`; CI #51 es el run más reciente en `003ab91…`.

La excepción no debe ampliarse a otras líneas, commits o reglas. Si el contenido histórico cambia, se debe reexaminar y retirar la supresión cuando deje de ser necesaria. CI #51 también conserva Gitleaks activo; su conclusión `success` no sustituye la revisión humana del riesgo residual.

## Riesgos que quedarían aceptados

1. La cadena de suministro puede cambiar o recibir avisos entre ejecuciones; un `npm audit` limpio no equivale a ausencia total de vulnerabilidades.
2. Los tests automatizados cubren los flujos declarados, no todos los navegadores, tecnologías asistivas, condiciones de producción o errores de proveedores.
3. El comportamiento de la Landing frente a servicios reales de analítica no fue validado con la propiedad real; no se envió tráfico real y el ID sigue desactivado.
4. Backend integra ahora MAPS-001 (PR #19, merge `e1ea487…`, CI #91 success) y conciliación documental DELETE-001 (PR #20, merge `7244b16…`, CI #92 success). Coordinación reporta Azure/Atlas desplegados con siete endpoints técnicos. No se verificó que esos merges estén en el runtime, el worker DELETE, flujos accesibles al público ni tratamiento efectivo de datos personales. Android sigue en `DEMO_MODE=true`; reservas/viajes multiusuario no son funcionalidad operativa confirmada y la eliminación remota no se ofrece como operativa.
5. Vercel muestra Hobby y consumo dentro de cuotas en la observación más reciente; la respuesta `costs_not_found` impide certificar el historial íntegro de cargos. Los términos Hobby restringen el uso a personal/no comercial y no hay confirmación de elegibilidad del proyecto académico. No puede prometerse costo futuro cero.

## Registro de decisión de coordinación

No se requiere firma física ni formalización empresarial. Coordinación puede aceptar o rechazar por escrito y de manera verificable (p. ej. en esta conversación, correo oficial o comentario/revisión GitHub). Registrar la referencia y fecha; una decisión no se presume por aceptación técnica.

- [x] **Aceptado por escrito por coordinación**: exclusivamente los riesgos técnicos residuales descritos para el código `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`, sujeto a CI #51 `46704372665` en el SHA documental `003ab9119c12c81910330b1fc483ef5268125299`, entendiendo que CI/audit satisfactorios no significan riesgo cero. Referencia verificable: mensaje LANDING-RELEASE-001 en esta conversación, 2026-12-01. No constituye aprobación legal ni autorización de publicación.
- [ ] **No acepto** esos riesgos. La integración/release debe permanecer bloqueada.

**Referencia:** mensaje LANDING-RELEASE-001 en esta conversación. **Autor/rol:** DaRa — Coordinación Rutitas. **Fecha:** 2026-12-01. **Alcance:** riesgo técnico residual descrito arriba; reconoce que resultados favorables no garantizan riesgo cero.

### Alcance de esta constancia

La evaluación de código y CI se refiere al Landing SHA funcional `dd74b37f9e5ea99d6fa42236ebf901fa0eb78834`; CI #51 terminó `success` en `003ab9119c12c81910330b1fc483ef5268125299`, commit documental posterior sin cambio de código funcional. La aceptación escrita cubre cambios posteriores exclusivamente documentales; cualquier cambio de código, dependencia o configuración requiere nuevas validaciones y revisión del alcance aceptado.

### Adenda — corrección de dependencias y ratificación vigente, 2026-12-02

Coordinación ratificó por escrito la aceptación técnica residual para el código/configuración de LANDING-FINAL-001 actualizado al SHA `09019e046b46bbb4c1673f6196e300c7a64cf78b`, con GitHub Actions run #54 (`46833530957`) en `success`. El workflow ejecutó Gitleaks, SDD, lint, typecheck, build, Vitest, Playwright y Dependency audit. La corrección de lockfile incluida en ese SHA resuelve el hallazgo de `minimatch` (`11.0.4` → `11.0.10`) y `@isaacs/nonrecursive-glob-match` (`1.0.3` → `1.1.0`); CI reportó `npm audit` sin vulnerabilidades en esa ejecución. Esta aceptación escrita de DaRa — coordinación Rutitas, 2026-12-02, cubre el riesgo técnico residual del estado validado en dicho SHA y la corrección indicada. No equivale a riesgo cero.

El CI/audit verde es una observación acotada al árbol y avisos consultados en esa ejecución; no demuestra ausencia de riesgos desconocidos, futuros, de plataforma, revisión legal o proveedores. Esta adenda no aprueba el aviso, el uso Hobby, ARCO, el conector de Vercel, Ready, merge ni despliegue. El commit documental de cierre que añade esta constancia requiere su propio CI remoto; la aceptación técnica aquí registrada no debe presentarse como aprobación legal o autorización de publicación.
