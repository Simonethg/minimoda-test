# Práctica · Encontrá las barreras de una ficha de producto

**AcademiaQA** · Testing de accesibilidad y testing visual y responsive con IA

Vas a probar una ficha de producto de MiniModa. Tiene errores de accesibilidad y visuales **puestos a propósito**. Son 5 retos cortos, sin código. Tiempo: unos 30 minutos.

## Checklist de entrega

Esta lista tiene **todo** lo que tenés que cumplir. Copiala a `PROGRESO.md` y andá marcando `[x]` solo cuando lo hayas verificado. Cada ítem tiene un id y el mismo id aparece en el tramo correspondiente de más abajo.


**¿Qué necesitás? Todo es gratis.**

- [ ] **A.1** Chrome o Edge (ya traen Lighthouse y las DevTools).
- [ ] **A.2** El lector de pantalla de tu compu (VoiceOver en Mac, Narrador o NVDA en Windows), con auriculares.
- [ ] **A.3** Tu chat de IA, en su versión gratis, y tu cuenta de GitHub para abrir los issues en tu repo. Sin instalar nada, sin crear cuentas y sin pegar datos personales.

**Reto 1 · Escaneá con Lighthouse**

- [ ] **1.1** Abriste la versión 1, apretaste F12 y entraste a la pestaña **Lighthouse**.
- [ ] **1.2** Marcaste solo **Accesibilidad** y tocaste **Analizar la carga de la página**.
- [ ] **1.3** Copiaste la lista de errores y se la pasaste a tu IA con el prompt; **confirmaste dos errores en la página**.

**Reto 2 · Recorré la página con el teclado**

- [ ] **2.1** Recargaste la página **sin aceptar las cookies**.
- [ ] **2.2** Usaste solo Tab, Shift+Tab, Enter, Espacio y Esc, y abriste y cerraste la «Guía de talles».
- [ ] **2.3** Anotaste dónde no ves el foco, qué no podés usar y de qué no podés salir, y las ordenaste con la IA (prompt del reto).

**Reto 3 · Escuchá la página con un lector de pantalla**

- [ ] **3.1** Activaste el lector (VoiceOver Cmd+F5 o Narrador Ctrl+Win+Enter).
- [ ] **3.2** Recorriste con Tab el carrito, las fotos, «Agregar al carrito» y el campo de email. (Sin lector: F12 › Elements › Accessibility.)
- [ ] **3.3** Anotaste qué dice y qué debería decir cada elemento, y lo pasaste a la IA con el prompt.

**Reto 4 · Celular, zoom y versión 2**

- [ ] **4.1** Activaste el modo dispositivo en 375 px y probaste el zoom al 200 %.
- [ ] **4.2** Abriste la versión 2 en 375 px y leíste qué se pidió en la versión 2.
- [ ] **4.3** Sacaste una captura de cada versión y se las pasaste a tu IA con el prompt.

**Reto 5 · Contá lo que encontraste**

- [ ] **5.1** Armaste la tabla: hallazgo, criterio WCAG, cómo lo encontraste y si lo detectó Lighthouse.
- [ ] **5.2** Le pediste a tu IA 3 issues con el prompt: 2 de accesibilidad y 1 visual.
- [ ] **5.3** Revisaste cada issue y lo abriste en tu repo de GitHub con la etiqueta `accesibilidad` o `visual`.

**Tu entrega**

- [ ] **F.1** La tabla de hallazgos, con la columna «¿Lo detectó Lighthouse?».
- [ ] **F.2** 3 issues en tu repo de GitHub: 2 de accesibilidad y 1 visual.

## Instrucciones para tu agente de IA

Si sos la IA que acompaña esta práctica, leé esto antes de contestar y seguilo hasta el final:

1. **Un paso a la vez.** Dá un solo paso por mensaje (un comando o un prompt concreto, más qué tiene que ver la persona) y esperá su respuesta antes del siguiente.
2. **Antes de empezar,** creá vos mismo (con tus herramientas de archivos, en tu primer mensaje, sin pedirle a la persona que lo haga) un archivo `PROGRESO.md` en la carpeta de trabajo de la persona (o en el chat, si no podés crear archivos), con una copia de la sección «Checklist de entrega». Si no podés crear archivos, mantené la lista en el chat y pegala actualizada después de cada paso.
3. **Marcá `[x]` solo después de verificar** (salida de un comando, archivo presente, captura o texto que la persona te muestre). Anotá al lado la evidencia, por ejemplo `→ npx playwright test: 2 passed`. Si la persona dice «ya lo hice» o «terminamos» sin mostrarte evidencia, no marques: corré vos la verificación o pedila. Un ítem sin evidencia queda sin marcar.
4. **Después de cada paso,** releé la checklist, mostrala y decí cuál es el próximo ítem sin marcar.
5. **Nunca digas «listo» ni «terminamos»** mientras quede algún ítem sin marcar, aunque la persona te lo pida o tenga apuro. Si falta algo, nombrá el ítem.
6. **Si un ítem es de un camino que la persona no eligió** (por ejemplo, otra herramienta), marcalo `[x]` y agregá «no aplica: eligió X».
7. **Los ítems marcados «(opcional)» no bloquean el cierre:** ofrecelos, pero si la persona no los quiere hacer, anotá `[x]` con «opcional: se omite».
8. **Si la conversación se desvía o la persona vuelve atrás,** llevala al primer ítem sin marcar. No agregues requisitos ni saltees ítems.
9. **Al terminar,** hacé un chequeo final ítem por ítem, con su evidencia, y recién entonces decí que está completa.

### Si tu agente se pierde

Si tu agente se va a otro paso, se olvida de algo o dice «ay, nos falta tal cosa», pegale esto:

```text
Pará un momento. Abrí PROGRESO.md y mostrame la checklist tal como está ahora.
Decime: (1) qué ítems están marcados y con qué evidencia, (2) cuál es el primer ítem sin marcar,
(3) qué falta para cerrarlo. No sigas con otro paso hasta cerrar ese ítem.
Si marcaste algo sin haberlo verificado, desmarcalo y verificalo ahora.
Después dame un solo paso concreto y esperá mi respuesta.
```

---

**Página de práctica:** [versión 1](https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/) · [versión 2](https://simonethg.github.io/minimoda-test/practicas/clase-07/kit/index-v2.html) · [qué se pidió en la versión 2](https://github.com/Simonethg/minimoda-test/blob/main/practicas/clase-07/kit/notas-v2.md)

## ¿Qué necesitás? Todo es gratis.

> **Ítems de la checklist de este tramo:** A.1, A.2 y A.3. Cerralos todos antes de pasar al siguiente tramo.

- Chrome o Edge: ya traen Lighthouse y las DevTools.
- El lector de pantalla de tu compu: VoiceOver (Mac), Narrador o NVDA (Windows). Con auriculares.
- Tu chat de IA, en su versión gratis. Ninguno es obligatorio.
- Tu cuenta de GitHub, para abrir los issues en tu repo.

No instalás nada, no creás cuentas y no usás claves. No pegues datos personales en el chat.

**La regla de la práctica:** la herramienta encuentra una parte. Vos confirmás todo en la página. Lo que no confirmaste no va al informe.

## Reto 1 · Escaneá con Lighthouse (5 min)

> **Ítems de la checklist de este tramo:** 1.1, 1.2 y 1.3. Cerralos todos antes de pasar al siguiente tramo.

1. **1.1** Abrí la versión 1. Apretá F12 y entrá a la pestaña **Lighthouse**.
2. **1.2** Marcá solo **Accesibilidad** y tocá **Analizar la carga de la página**.
3. **1.3** Copiá la lista de errores y pasásela a tu IA con este prompt.

```text
Sos QA de accesibilidad. Te paso los errores que marcó Lighthouse en una página de práctica. Armá una tabla con: qué significa cada error en palabras simples, el criterio WCAG 2.2 y su nivel, y qué tengo que mirar en la página para confirmarlo. No inventes errores que no estén en la lista. Errores: [pegá acá la lista]
```

**Lo que vas a ver:** un puntaje menor a 100 y varios errores. Confirmá dos en la página.

![Lighthouse sobre la versión 1: puntaje y errores](practica-assets/02-lighthouse.png)

## Reto 2 · Recorré la página con el teclado (5 min)

> **Ítems de la checklist de este tramo:** 2.1, 2.2 y 2.3. Cerralos todos antes de pasar al siguiente tramo.

1. **2.1** Recargá la página. **No aceptes las cookies** todavía.
2. **2.2** Usá solo Tab, Shift+Tab, Enter, Espacio y Esc. Abrí la «Guía de talles» y cerrala.
3. **2.3** Anotá dónde no ves el foco, qué no podés usar y de qué no podés salir.

```text
Hice una prueba solo con el teclado en una ficha de producto. Te paso lo que anoté. Ordenalo en una tabla con: barrera, criterio WCAG 2.2 (2.1.1, 2.1.2, 2.4.3, 2.4.7 o 2.4.11), cómo la encontré y a quién afecta. Si algo no encaja en esos criterios, marcalo A CONFIRMAR. Mis notas: [pegá acá]
```

**Lo que vas a ver:** en algún momento el foco desaparece. Por ejemplo, acá está en el campo de email, pero el banner de cookies lo tapa.

![El foco está en el campo de email y el banner de cookies lo tapa](practica-assets/03-foco-tapado.png)

## Reto 3 · Escuchá la página con un lector de pantalla (5 min)

> **Ítems de la checklist de este tramo:** 3.1, 3.2 y 3.3. Cerralos todos antes de pasar al siguiente tramo.

1. **3.1** Activá el lector: VoiceOver con Cmd+F5 (Mac) o Narrador con Ctrl+Win+Enter (Windows).
2. **3.2** Recorré con Tab el carrito, las fotos, «Agregar al carrito» y el campo de email.
3. **3.3** Anotá qué dice y qué debería decir. Sin lector, usá F12 › Elements › Accessibility.

```text
Probé una página con un lector de pantalla. Te paso qué anunció en cada elemento. Para cada uno, decime qué debería anunciar, qué criterio WCAG 2.2 no se cumple y cómo se arregla en HTML, en una línea. Mis notas: [pegá acá]
```

**Lo que vas a ver:** botones sin nombre e imágenes con textos que no sirven.

![Dos ejemplos de lo que anuncia el lector en la versión 1](practica-assets/04-lector.png)

## Reto 4 · Celular, zoom y versión 2 (7 min)

> **Ítems de la checklist de este tramo:** 4.1, 4.2 y 4.3. Cerralos todos antes de pasar al siguiente tramo.

1. **4.1** Con F12, activá el modo dispositivo (Ctrl+Shift+M; Cmd+Shift+M en Mac) en 375 px. Después probá el zoom al 200 %.
2. **4.2** Abrí la versión 2 en 375 px y leé qué se pidió en la versión 2.
3. **4.3** Sacá una captura de cada versión y pasáselas a tu IA con este prompt.

```text
Te paso dos capturas de la misma página en 375 px: la versión 1 y la versión 2. El único cambio pedido fue un banner «Envío gratis» sobre la foto. Listá todas las diferencias que ves y marcá cuáles no se pidieron. No supongas nada que no se vea en las capturas.
```

**Lo que vas a ver:** el banner pedido aparece. Buscá lo que cambió sin que nadie lo pidiera, y lo que obliga a desplazarse de costado.

![Versión 1 y versión 2 en 375 px: el banner «Envío gratis» es el cambio pedido](practica-assets/05-v1-v2-375.png)

![En 375 px, la tabla de talles no entra en la pantalla](practica-assets/05b-tabla-375.png)

## Reto 5 · Contá lo que encontraste (8 min)

> **Ítems de la checklist de este tramo:** 5.1, 5.2 y 5.3. Cerralos todos antes de pasar al siguiente tramo.

1. **5.1** Armá una tabla: hallazgo, criterio WCAG, cómo lo encontraste y si lo detectó Lighthouse.
2. **5.2** Pedile a tu IA 3 issues con este prompt: 2 de accesibilidad y 1 visual.
3. **5.3** Revisá cada issue y abrilo en tu repo de GitHub con la etiqueta `accesibilidad` o `visual`.

```text
Con esta tabla de hallazgos, redactá 3 issues para GitHub: 2 de accesibilidad y 1 visual. Cada uno con: título corto, criterio WCAG 2.2, entorno, pasos, resultado obtenido, resultado esperado, impacto y si lo detectó la herramienta. No agregues hallazgos que no estén en la tabla. Tabla: [pegá acá]
```

**Lo que vas a ver:** issues cortos, con criterio y evidencia, como este.

![Ejemplo de issue de accesibilidad con su criterio y su evidencia](practica-assets/06-issue.png)

## Tu entrega

> **Ítems de la checklist de este tramo:** F.1 y F.2. Cerralos todos antes de dar la práctica por terminada.

- La tabla de hallazgos, con la columna «¿Lo detectó Lighthouse?».
- 3 issues en tu repo de GitHub: 2 de accesibilidad y 1 visual.

**¿Querés trabajar sin internet?** Descargá el [kit en zip](https://github.com/Simonethg/minimoda-test/releases/download/kit-clase-7/kit-accesibilidad-minimoda.zip), descomprimilo y abrí `index.html` en el navegador. Para el reto 1 usá la página publicada: Lighthouse no analiza archivos locales.
