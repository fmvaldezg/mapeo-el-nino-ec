// Utilidades compartidas por el mapa (index.html) y la ficha (ficha.html).
"use strict";

const COLORES = {
  // Okabe-Ito: distinguibles con daltonismo. El borde es más oscuro para que la
  // naranja (contraste < 3:1 sobre el fondo claro) tenga un contorno legible.
  ambas: { relleno: "#CC79A7", borde: "#9E4A7A" },
  recientes: { relleno: "#E69F00", borde: "#9A6500" },
  recurrentes: { relleno: "#0072B2", borde: "#00507E" },
  prioritaria: "#1A1A1A",
  seleccion: "#1A1A1A",
};

const NOMBRES_LISTA = { recientes: "Recientes", recurrentes: "Recurrentes" };
const NOMBRES_GRUPO = { ambas: "Ambas", ...NOMBRES_LISTA };

// Transición: los cortes anteriores usan los códigos «reactiva» y «preparacion».
// Se traducen al cargar, así el sitio funciona con datos viejos y nuevos.
// Cuando todos los cortes publicados usen los códigos nuevos, se puede borrar.
const CODIGOS_ANTERIORES = { reactiva: "recientes", preparacion: "recurrentes" };

function renombrarCodigos(o) {
  if (!o || typeof o !== "object") return o;
  for (const clave of Object.keys(o)) {
    // Claves como «reactiva» (totales) o «indice_impacto_reactiva».
    const m = clave.match(/^(.*_)?(reactiva|preparacion)$/);
    if (!m) continue;
    const nueva = (m[1] || "") + CODIGOS_ANTERIORES[m[2]];
    if (!(nueva in o)) o[nueva] = o[clave];
    delete o[clave];
  }
  for (const campo of ["listas", "listas_nuevas"]) {
    if (!(campo in o)) continue;
    const valor = o[campo];
    const lista = listasDe(valor).map((c) => CODIGOS_ANTERIORES[c] || c);
    o[campo] = Array.isArray(valor) ? lista : lista.join("; ");
  }
  if (o.grupo in CODIGOS_ANTERIORES) o.grupo = CODIGOS_ANTERIORES[o.grupo];
  return o;
}

// Formato de las fichas: espacio fino como separador de miles y coma decimal.
function miles(n) {
  if (n === null || n === undefined || n === "") return "—";
  return Math.round(Number(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function decimal(n, digitos = 1) {
  if (n === null || n === undefined || n === "") return "—";
  return Number(n).toFixed(digitos).replace(".", ",");
}

function pct(n) {
  if (n === null || n === undefined || n === "") return "—";
  return `${Math.round(Number(n))}\u00A0%`;
}

function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function listasDe(valor) {
  if (Array.isArray(valor)) return valor;
  return String(valor || "").split(";").map((s) => s.trim()).filter(Boolean);
}

function chipsListas(listas) {
  return listasDe(listas)
    .map((l) => `<span class="chip chip-${escapar(l)}">${escapar(NOMBRES_LISTA[l] || l)}</span>`)
    .join(" ");
}

// Solo carpetas como «120154_pimocha»: evita que ?id= apunte a otra ruta.
const CARPETA_VALIDA = /^\d{6}_[a-z0-9_]+$/;

async function cargarJSON(ruta) {
  const r = await fetch(ruta);
  if (!r.ok) throw new Error(`${ruta}: ${r.status}`);
  return r.json();
}
