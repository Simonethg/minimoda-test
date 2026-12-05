import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:4000";

export const options = {
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1000"]
  }
};

export default function () {
  const productos = http.get(BASE_URL + "/productos?limite=10");
  check(productos, { "Listado de productos responde 200": (r) => r.status === 200 });

  const busqueda = http.get(BASE_URL + "/productos/buscar?q=remera");
  check(busqueda, { "Busqueda de productos responde 200": (r) => r.status === 200 });

  sleep(1);
}
