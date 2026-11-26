# Tabla de información vs. aplicación — Clase 5

**Proyecto:** MiniModa
**Aplicación:** https://minimoda-navy.vercel.app
**Fecha de exploración:** 26/11/2026

## Comparación entre el kit de bienvenida y la aplicación

| Tema | Qué indica el kit de bienvenida | Qué se observó en la aplicación | Estado |
|---|---|---|---|
| Productos sin stock | El manual de uso indica que los productos sin stock no deben aparecer en el catálogo. | Los productos sin stock aparecen en el catálogo. Se muestran como "Sin stock" y el botón para agregarlos al carrito está deshabilitado. | DISCREPANCIA |
| Persistencia del carrito | El manual indica que los productos del carrito deben conservarse después de actualizar la página. | Al agregar un producto al carrito y actualizar la página, el producto desapareció. | DISCREPANCIA |
| Cupón de descuento | El manual y el CHANGELOG versión 0.9.1 indican que debe existir el cupón MINIMODA10, con un descuento del 10% sobre el subtotal de prendas. | Se revisó el checkout completo y no se encontró un campo para ingresar el cupón. | DISCREPANCIA |
| Ayuda | El README, el manual y el CHANGELOG indican que existe la ruta /ayuda. | El enlace de ayuda no funcionó y al ingresar directamente a /ayuda se obtuvo un error 404. | DISCREPANCIA |
| Créditos | El manual de uso y los criterios de aceptación indican que las cuotas son sin interés. | La sección Créditos muestra un interés del 10%. En el detalle de un producto se muestran tres cuotas sin interés. | DISCREPANCIA |
| Envíos | El manual indica envío gratuito en Argentina a partir de $50.000. El CHANGELOG versión 0.9.0 informa que el umbral se modificó a $80.000. | Se observaron costos de envío diferentes según el país seleccionado. No se verificó el umbral de envío gratuito. | A VERIFICAR |
| Registro: edad | Los criterios de aceptación antiguos indican una edad mínima de 18 años. El manual actual remite al rango indicado en el formulario. | Se comprobó que la edad 12 es rechazada y la edad 13 es aceptada. | DISCREPANCIA CON CRITERIO ANTIGUO |
| Registro: contraseña | Los criterios de aceptación antiguos indican un mínimo de 6 caracteres. El manual actual indica un mínimo de 8 caracteres. | En las pruebas de registro se comprobó la validación de contraseña de 8 caracteres como mínimo. | DISCREPANCIA CON CRITERIO ANTIGUO |
| Cuotas en productos | El manual indica tres cuotas sin interés. | En el producto Pantalón Cargo Explorador se observaron tres cuotas sin interés de $5.133. | COINCIDE |
| Cambios y devoluciones | El manual indica un plazo de 30 días, sujeto a condiciones. | La página informa un plazo de 30 días y condiciones para realizar cambios o devoluciones. | COINCIDE |
| Envíos internacionales | El README indica que se realizan envíos a cualquier país. | El checkout permite seleccionar distintos países y muestra costos de envío según el país elegido. | COINCIDE PARCIALMENTE |

## Observaciones adicionales

- En el catálogo se probaron filtros por edad, color y precio.
- Se comprobó que los filtros por edad y color modifican los resultados.
- Los órdenes de precio ascendente y descendente funcionaron durante la exploración.
- La opción de orden por relevancia apareció disponible, pero no se verificó su comportamiento.
- El detalle del producto Pantalón Cargo Explorador mostró stock de 9 unidades, precio de $15.400 y tres cuotas sin interés.
- En el checkout se observaron los campos de datos personales, dirección, email, país y datos de tarjeta de prueba.
- No se confirmó el comportamiento del umbral de envío gratuito porque no se realizó una compra de prueba con un subtotal que permitiera verificarlo.

## Fuentes consultadas

- README.md
- manual-de-uso.pdf
- criterios-aceptacion-sprint-14.pdf
- CHANGELOG.md
- chat-lucas-dev.png
- Exploración manual de la aplicación MiniModa.
