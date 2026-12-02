
// Importamos únicamente módulos propios de k6.
import http from 'k6/http';
import { check, sleep } from 'k6';

// URL base configurable mediante variable de entorno.
// Si no se proporciona, utiliza la API local.
const BASE_URL = __ENV.BASE_URL || 'http://localhost:4000';

// Cantidad de usuarios virtuales configurable.
// Por defecto, utiliza 20 usuarios.
const VUS = Number(__ENV.VUS || 20);

// Configuración de la carga y los umbrales.
export const options = {
  stages: [
    { duration: '10s', target: VUS },
    { duration: '30s', target: VUS },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
  },
};

// Ejecución de la búsqueda de productos.
export default function () {
  const response = http.get(
    `${BASE_URL}/productos/buscar?q=remera`
  );

  // Comprobamos el código HTTP y la estructura de la respuesta.
  check(response, {
    'estado 200': (r) => r.status === 200,
    'productos es una lista': (r) => {
      try {
        return Array.isArray(r.json('productos'));
      } catch (error) {
        return false;
      }
    },
  });

  // Pausa de un segundo entre iteraciones.
  sleep(1);
}
