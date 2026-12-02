# Informe API y pruebas de carga — Clase 06

**API:** MiniModa API 1.0.0 — modo `con-defectos`  
**Entorno:** `http://localhost:4000`  
**Herramientas:** Postman, CLI y k6  
**Ejecución:** API y k6 en la misma computadora.

## 1. Casos de prueba

Los resultados esperados de estos casos se definieron tomando como referencia el contrato OpenAPI de MiniModa API 1.0.0. Las pruebas se ejecutan contra la instancia local.

### CP-01 — Consulta de un producto inexistente (Negativo)

- **Endpoint:** GET `/productos/{id}`
- **Solicitud:** consultar un ID de producto inexistente, por ejemplo `9999`.
- **Resultado esperado:** HTTP 404.
- **Referencia del contrato:** `paths./productos/{id}.get.responses.404`
- **Objetivo:** comprobar que la API responde correctamente cuando se consulta un producto que no existe.

### CP-02 — Búsqueda con menos de 2 caracteres (Negativo)

- **Endpoint:** GET `/productos/buscar`
- **Parámetro:** `q=x`
- **Resultado esperado:** HTTP 400.
- **Referencia del contrato:** `paths./productos/buscar.get.responses.400`
- **Objetivo:** comprobar que la API rechaza búsquedas que no cumplen la longitud mínima establecida.

### CP-03 — Búsqueda con el valor mínimo permitido (Límite)

- **Endpoint:** GET `/productos/buscar`
- **Parámetro:** `q=re`
- **Resultado esperado:** HTTP 200.
- **Referencia del contrato:** `paths./productos/buscar.get.parameters.q.schema.minLength` y `paths./productos/buscar.get.responses.200`
- **Objetivo:** verificar que la API acepta una búsqueda que contiene exactamente los 2 caracteres mínimos permitidos.

### CP-04 — Crear un carrito, agregar un producto y consultarlo (Secuencia)

1. **Primera solicitud:** POST `/carritos`
   - Resultado esperado: HTTP 201.

2. **Segunda solicitud:** POST `/carritos/{carritoId}/items`
   - Cuerpo: `{"productoId": 3, "cantidad": 1}`
   - Resultado esperado: HTTP 201.

3. **Tercera solicitud:** GET `/carritos/{carritoId}`
   - Resultado esperado: HTTP 200.

- **Referencias del contrato:** `paths./carritos.post.responses.201`, `paths./carritos/{carritoId}/items.post.responses.201` y `paths./carritos/{carritoId}.get.responses.200`.
- **Objetivo:** comprobar que se puede crear un carrito, agregarle un producto y consultar su contenido.

### CP-05 — Repetición de un pedido con la misma clave (Idempotencia)

- **Endpoint:** POST `/pedidos`
- **Precondición:** disponer de un carrito creado con un producto.
- **Encabezado:** `Idempotency-Key: clase6-001`
- **Cuerpo:**

```json
{
  "carritoId": "{{carritoId}}",
  "email": "ana@ejemplo.com",
  "tarjeta": "4111111111111111"
}
```

- **Ejecución:** enviar la solicitud dos veces, sin modificar el encabezado ni el cuerpo.
- **Resultado esperado:** la segunda solicitud debe devolver el mismo pedido, sin crear uno nuevo. El contrato describe este comportamiento mediante la respuesta de repetición y el encabezado `Idempotent-Replayed`.
- **Referencia del contrato:** `paths./pedidos.post.parameters` y `paths./pedidos.post.responses.201`.
- **Objetivo:** verificar que repetir una solicitud con la misma clave no genere pedidos duplicados.

### CP-06 — Estructura de una respuesta de error (Formato)

- **Endpoint:** GET `/productos/buscar`
- **Parámetro:** `q=x`
- **Resultado esperado:** HTTP 400 y una respuesta con la estructura definida para el esquema `Error`.
- **Campos esperados:** `codigo`, `mensaje` y `detalles`.
- **Referencias del contrato:** `paths./productos/buscar.get.responses.400` y `components.schemas.Error`.
- **Objetivo:** comprobar que las respuestas de error respetan el formato establecido en el contrato.

## 2. Resultados de la colección

**Estado:** pendiente de documentar la ejecución de la colección por CLI (Paso 4).

- **Comando ejecutado:** pendiente de registrar.
- **Resultado de la ejecución:** pendiente de registrar.
- **Salida:** `resultados/coleccion.txt`.

## 3. Issues

Registrar aquí los issues creados en el repositorio de GitHub.

- **Issue API 1:** pendiente de completar con número y título.
- **Issue API 2:** pendiente de completar con número y título.
- **Issue de rendimiento:** pendiente de crear con la etiqueta `performance`, debido al incumplimiento del umbral p95 en la corrida de 20 VU.

## 4. Preguntas para el equipo

Registrar aquí los comportamientos que el contrato OpenAPI no define claramente y que requieren confirmación del equipo.

- Pendiente de completar con las dudas identificadas durante la revisión del contrato y las pruebas.

## 5. Carga y conclusión

### Perfil de carga

| Campo | Valor |
|---|---|
| Endpoint | GET `/productos/buscar` (parámetro `q=remera`) |
| Rampa | De 0 a 20 usuarios virtuales en 10 segundos |
| Sostenido | 30 segundos |
| Bajada | 5 segundos |
| Pausa entre iteraciones | 1 segundo |
| Usuarios | 1, 5 y 20 VU |
| Objetivo | p(95) < 300 ms y menos de 1 % de errores |
| Entorno | k6 y API en la misma computadora: `http://localhost:4000` |

### Resultados de las corridas

| Corrida | p90 | p95 | Tasa de error | Solicitudes por segundo | Umbrales |
|---|---:|---:|---:|---:|---|
| 1 VU | 61.43 ms | 61.73 ms | 0 % | 0.94904 | Cumple |
| 5 VU (línea base) | 58.2 ms | 62.8 ms | 0 % | 4.051012 | Cumple |
| 20 VU | 402.42 ms | 412.84 ms | 0 % | 12.697336 | Falla p95 |

**Origen de las métricas:**

- p90 y p95: sección `HTTP`, métrica `http_req_duration`.
- Tasa de error: sección `HTTP`, métrica `http_req_failed`.
- Solicitudes por segundo: sección `HTTP`, métrica `http_reqs`.
- Cumplimiento: sección `THRESHOLDS`.

### Conclusión

Con 1 VU se obtuvo un p95 de 61.73 ms y con 5 VU un p95 de 62.8 ms. Ambas corridas cumplieron el umbral establecido de p95 menor a 300 ms. Con 20 VU, el p95 aumentó a 412.84 ms, superando el umbral de rendimiento.

La tasa de errores fue de 0 % en las tres ejecuciones. Las solicitudes por segundo aumentaron de 0.94904 con 1 VU a 4.051012 con 5 VU y 12.697336 con 20 VU.

Los resultados muestran que, bajo la carga de 20 VU, aumentó considerablemente el tiempo de respuesta, aunque no se produjeron errores HTTP según las métricas de k6.

### Hipótesis y pruebas propuestas

**Hipótesis 1: límite de recursos de la API.**

La API podría alcanzar un límite de recursos al aumentar la concurrencia.

- **Prueba propuesta:** repetir la corrida de 20 VU mientras se monitorea el consumo de CPU y memoria del proceso Node.js.
- **Objetivo:** comprobar si el aumento del consumo de recursos coincide con el incremento de los tiempos de respuesta.

**Hipótesis 2: competencia por recursos de la computadora.**

k6 y la API podrían competir por los recursos de la misma computadora.

- **Prueba propuesta:** ejecutar k6 desde otro equipo y mantener la API en el equipo original.
- **Objetivo:** comparar los tiempos de respuesta para comprobar si la separación de los procesos mejora el rendimiento.

### Límites

Como k6 y la API se ejecutaron en la misma computadora:

- No podemos determinar con precisión cuánto del tiempo de respuesta corresponde a la API y cuánto a la competencia por recursos del equipo.
- No podemos afirmar que estos resultados representen el rendimiento en producción.
- No podemos establecer la cantidad máxima de usuarios reales que soportaría la API.
- No podemos atribuir exclusivamente a la API el aumento del p95 sin realizar pruebas adicionales.