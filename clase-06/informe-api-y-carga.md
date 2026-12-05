# Informe de pruebas API y rendimiento — MiniModa

**Proyecto:** MiniModa  
**Práctica:** Clase 6 — Testing de API y pruebas de carga  
**API:** `http://localhost:4000`  
**Modo:** `con-defectos`  
**Fecha:** 30 de noviembre de 2026  
**Estado:** Pruebas funcionales y pruebas de carga completadas.

---

## 1. Objetivo

Evaluar el funcionamiento de la API MiniModa mediante pruebas funcionales y de validación, identificando comportamientos incorrectos respecto al contrato OpenAPI. También se evaluó el rendimiento de los endpoints de consulta de productos mediante pruebas de carga con k6.

## 2. Entorno de pruebas

- API local: `http://localhost:4000`.
- Documentación OpenAPI: `http://localhost:4000/openapi.json`.
- Herramientas: Postman, Newman y k6.
- Modo de ejecución: `con-defectos`.
- Colección: MiniModa - Clase 6 API.
- Pruebas de carga: 30 segundos por escenario.

## 3. Resultados de pruebas funcionales

| Caso | Descripción | Resultado |
|---|---|---|
| CP-01 | Cantidad inválida (0) | FALLIDO — La API respondió 201 en lugar de 400. |
| CP-02 | Carrito inexistente | APROBADO — Respondió 404 con estructura de error. |
| CP-03 | Límite mínimo de productos | APROBADO — Devolvió exactamente un producto. |
| CP-04 | Consultar carrito | FALLIDO — `precioUnitario` se devolvió como texto en lugar de número. |
| CP-05 | Idempotencia | APROBADO — La segunda solicitud devolvió el mismo pedido `p-5` y la cabecera `Idempotent-Replayed: true`. |
| CP-06 | Producto inexistente | FALLIDO — Respondió 200 con `producto: null` en lugar de 404. |
| CP-07 | Búsqueda de productos | APROBADO — Respondió 200 y cumplió la estructura esperada. |

**Resumen:** cuatro casos aprobados y tres casos con defectos.

## 4. Defectos identificados

### DEF-01 — Aceptación de cantidad inválida

**Caso:** CP-01  
**Endpoint:** `POST /carritos/{carritoId}/items`  
**Resultado esperado:** HTTP 400 Bad Request.  
**Resultado obtenido:** HTTP 201 Created.  
**Descripción:** La API permite agregar un producto con cantidad igual a cero, aunque la cantidad debe ser como mínimo uno.

### DEF-02 — Tipo de dato incorrecto en `precioUnitario`

**Caso:** CP-04  
**Endpoint:** `GET /carritos/{carritoId}`  
**Resultado esperado:** `precioUnitario` como número.  
**Resultado obtenido:** `"precioUnitario": "9800"`.  
**Descripción:** El contrato OpenAPI representa el campo como numérico, pero la API devuelve el valor como texto.

### DEF-03 — Producto inexistente devuelve respuesta incorrecta

**Caso:** CP-06  
**Endpoint:** `GET /productos/{id}`  
**Resultado esperado:** HTTP 404 Not Found.  
**Resultado obtenido:** HTTP 200 OK con `{"producto": null}`.  
**Descripción:** La API no informa correctamente cuando se consulta un producto que no existe.

## 5. Prueba de idempotencia

Se creó un pedido utilizando el carrito `c-6` y la clave `Idempotency-Key: clase6-006`.

La primera solicitud devolvió HTTP 201 Created y creó el pedido `p-5`. La segunda solicitud se envió con exactamente el mismo cuerpo y la misma clave. También devolvió HTTP 201, con la cabecera `Idempotent-Replayed: true`, el mismo identificador `p-5` y la misma fecha de creación.

**Resultado:** APROBADO. Se comprobó que repetir la solicitud no creó un pedido duplicado.

## 6. Conclusión de pruebas funcionales

De los siete casos ejecutados, cuatro fueron aprobados y tres presentaron resultados incorrectos respecto al contrato o a las expectativas de la prueba.

Los defectos identificados corresponden a la validación de cantidades, el tipo de dato del precio unitario y la consulta de productos inexistentes.

## 7. Pruebas de rendimiento

**Estado:** Completadas con k6.

Se evaluaron los endpoints `GET /productos?limite=10` y `GET /productos/buscar?q=remera`, durante 30 segundos por escenario.

| Usuarios virtuales | Solicitudes | Checks aprobados | Errores HTTP | Promedio | p95 |
|---:|---:|---:|---:|---:|---:|
| 1 | 56 | 56 | 0% | 49,67 ms | 181,07 ms |
| 5 | 288 | 288 | 0% | 26,55 ms | 62,44 ms |
| 20 | 902 | 902 | 0% | 177,86 ms | 414,63 ms |

**Umbrales establecidos:** tasa de errores HTTP inferior al 1% y p95 inferior a 1000 ms. Los tres escenarios cumplieron ambos umbrales.

Los resultados detallados se encuentran en `k6/resultados/resumen-1vu.json`, `k6/resultados/resumen-5vu.json` y `k6/resultados/resumen-20vu.json`. También se generó el informe visual `k6/resultados/informe-carga.html`.

## 8. Conclusión general

Las pruebas funcionales permitieron identificar tres defectos: aceptación de cantidades inválidas, tipo de dato incorrecto en `precioUnitario` y respuesta incorrecta para productos inexistentes. Los otros cuatro casos fueron aprobados, incluida la comprobación manual de idempotencia.

Las pruebas de carga con 1, 5 y 20 usuarios virtuales registraron 0% de errores HTTP y cumplieron los umbrales establecidos. En el escenario de 20 usuarios, el percentil 95 fue de 414,63 ms, inferior al límite de 1000 ms.

En conclusión, la API presenta los tres defectos funcionales documentados, pero tuvo un comportamiento satisfactorio en las pruebas de rendimiento realizadas en el entorno local.
