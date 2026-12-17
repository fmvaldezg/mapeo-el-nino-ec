// Utilidades compartidas por el mapa (index.html) y la ficha (ficha.html).
"use strict";

const COLORES = {
  // Okabe-Ito: distinguibles con daltonismo. El borde es más oscuro para que la
  // naranja (contraste < 3:1 sobre el fondo claro) tenga un contorno legible.
  ambas: { relleno: "#CC79A7", borde: "#9E4A7A" },
  reactiva: { relleno: "#E69F00", borde: "#9A6500" },
  preparacion: { relleno: "#0072B2", borde: "#00507E" },
  prioritaria: "#1A1A1A",
  seleccion: "#1A1A1A",
};

// Los códigos (reactiva, preparacion) vienen de los datos; solo cambia el nombre visible.
const NOMBRES_LISTA = { reactiva: "Recientes", preparacion: "Recurrentes" };
const NOMBRES_GRUPO = { ambas: "Ambas", reactiva: "Recientes", preparacion: "Recurrentes" };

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
