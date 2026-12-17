// Mapa de áreas candidatas para mapeo colaborativo en OSM (index.html).
"use strict";

const ESTILO = "https://tiles.openfreemap.org/styles/positron";
const ECUADOR_CONTINENTAL = [[-81.1, -5.0], [-75.2, 1.45]];
const ZOOM_AREAS = 8.5; // por debajo se ven como puntos: las áreas miden de 4 a 70 km²
const ATRIBUCION_IGM = "Ortofoto: <a href=\"https://www.geoportaligm.gob.ec/\">Instituto Geográfico Militar</a> (solo referencia)";

const estado = {
  areas: null,
  resumen: null,
  porCodigo: new Map(), // codigo → propiedades de la parte «area»
  limites: new Map(), // codigo → [oeste, sur, este, norte]
  conPrioritaria: new Set(),
  grupos: new Set(["ambas", "recientes", "recurrentes"]),
  soloPrioritarias: false,
  seleccion: null,
  popupHover: null,
  popupClic: null,
};

const $ = (sel) => document.querySelector(sel);

// ---------------------------------------------------------------- geometría

function recorrerCoordenadas(geom, fn) {
  const poligonos = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  for (const poligono of poligonos) for (const anillo of poligono) for (const p of anillo) fn(p);
}

function unirLimites(a, b) {
  if (!a) return b;
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
}

function limitesDe(geom) {
  const l = [Infinity, Infinity, -Infinity, -Infinity];
  recorrerCoordenadas(geom, ([x, y]) => {
    l[0] = Math.min(l[0], x); l[1] = Math.min(l[1], y); l[2] = Math.max(l[2], x); l[3] = Math.max(l[3], y);
  });
  return l;
}

// Punto para el símbolo a escala nacional: centroide (por área) del polígono más grande.
function puntoRepresentativo(geom) {
  const poligonos = geom.type === "Polygon" ? [geom.coordinates] : geom.coordinates;
  let mejor = null;
  for (const poligono of poligonos) {
    const anillo = poligono[0];
    let a = 0, cx = 0, cy = 0;
    for (let i = 0, j = anillo.length - 1; i < anillo.length; j = i++) {
      const f = anillo[j][0] * anillo[i][1] - anillo[i][0] * anillo[j][1];
      a += f; cx += (anillo[j][0] + anillo[i][0]) * f; cy += (anillo[j][1] + anillo[i][1]) * f;
    }
    if (a !== 0 && (!mejor || Math.abs(a) > mejor.a)) mejor = { a: Math.abs(a), p: [cx / (3 * a), cy / (3 * a)] };
  }
  return mejor ? mejor.p : poligonos[0][0][0];
}

function prepararDatos(areas) {
  const centros = [];
  for (const f of areas.features) {
    const p = f.properties;
    estado.limites.set(p.codigo, unirLimites(estado.limites.get(p.codigo), limitesDe(f.geometry)));
    if (p.parte === "prioritaria") {
      estado.conPrioritaria.add(p.codigo);
    } else {
      estado.porCodigo.set(p.codigo, p);
      centros.push({ type: "Feature", properties: p, geometry: { type: "Point", coordinates: puntoRepresentativo(f.geometry) } });
    }
  }
  for (const p of estado.porCodigo.values()) p.tiene_prioritaria = estado.conPrioritaria.has(p.codigo);
  for (const c of centros) c.properties = { ...c.properties, tiene_prioritaria: estado.conPrioritaria.has(c.properties.codigo) };
  return { type: "FeatureCollection", features: centros };
}

// ---------------------------------------------------------------- mapa

const colorPorGrupo = (clave) => ["match", ["get", "grupo"],
  "ambas", COLORES.ambas[clave], "recientes", COLORES.recientes[clave], COLORES.recurrentes[clave]];

function filtroGrupos() {
  return ["in", ["get", "grupo"], ["literal", [...estado.grupos]]];
}

function aplicarFiltros(mapa) {
  const g = filtroGrupos();
  const conPrio = ["==", ["get", "tiene_prioritaria"], true];
  const esArea = ["==", ["get", "parte"], "area"];
  const esPrio = ["==", ["get", "parte"], "prioritaria"];
  const solo = estado.soloPrioritarias;
  mapa.setFilter("areas-relleno", ["all", esArea, g]);
  mapa.setPaintProperty("areas-relleno", "fill-opacity", solo ? 0.06 : (mapa.getLayer("igm") ? 0.08 : 0.35));
  mapa.setFilter("areas-borde", ["all", esArea, g]);
  mapa.setPaintProperty("areas-borde", "line-opacity", solo ? 0.45 : 1);
  mapa.setFilter("prioritaria-relleno", ["all", esPrio, g]);
  mapa.setLayoutProperty("prioritaria-relleno", "visibility", solo ? "visible" : "none");
  mapa.setFilter("prioritaria-borde", ["all", esPrio, g]);
  mapa.setFilter("centros", solo ? ["all", g, conPrio] : g);
  mapa.setFilter("etiquetas", solo ? ["all", g, conPrio] : g);
  actualizarLista();
}

function agregarCapas(mapa, centros) {
  // Las áreas van debajo de las etiquetas del mapa base.
  const primeraEtiqueta = mapa.getStyle().layers.find((l) => l.type === "symbol")?.id;
  mapa.addSource("areas", { type: "geojson", data: estado.areas });
  mapa.addSource("centros", { type: "geojson", data: centros });

  mapa.addLayer({
    id: "areas-relleno", type: "fill", source: "areas", minzoom: ZOOM_AREAS - 1,
    paint: { "fill-color": colorPorGrupo("relleno"), "fill-opacity": 0.35 },
  }, primeraEtiqueta);
  mapa.addLayer({
    id: "prioritaria-relleno", type: "fill", source: "areas", minzoom: ZOOM_AREAS - 1,
    layout: { visibility: "none" },
    paint: { "fill-color": colorPorGrupo("relleno"), "fill-opacity": 0.45 },
  }, primeraEtiqueta);
  mapa.addLayer({
    id: "areas-borde", type: "line", source: "areas", minzoom: ZOOM_AREAS - 1,
    paint: { "line-color": colorPorGrupo("borde"), "line-width": ["interpolate", ["linear"], ["zoom"], 8, 1.2, 13, 2.5] },
  });
  mapa.addLayer({
    id: "prioritaria-borde", type: "line", source: "areas", minzoom: ZOOM_AREAS - 1,
    paint: { "line-color": COLORES.prioritaria, "line-dasharray": [2, 1.5],
             "line-width": ["interpolate", ["linear"], ["zoom"], 8, 1.2, 13, 2.2] },
  });
  mapa.addLayer({
    id: "seleccion", type: "line", source: "areas", filter: ["==", ["get", "codigo"], ""],
    paint: { "line-color": COLORES.seleccion, "line-width": 4 },
  });
  mapa.addLayer({
    id: "centros", type: "circle", source: "centros", maxzoom: ZOOM_AREAS + 0.5,
    paint: {
      "circle-color": colorPorGrupo("relleno"),
      "circle-radius": ["interpolate", ["linear"], ["zoom"], 5, 6, 8, 9],
      "circle-stroke-color": "#ffffff", "circle-stroke-width": 2,
      "circle-opacity": ["interpolate", ["linear"], ["zoom"], ZOOM_AREAS - 0.5, 1, ZOOM_AREAS + 0.5, 0],
      "circle-stroke-opacity": ["interpolate", ["linear"], ["zoom"], ZOOM_AREAS - 0.5, 1, ZOOM_AREAS + 0.5, 0],
    },
  });
  mapa.addLayer({
    // Una etiqueta por área (en su parte más grande), no una por cada parte.
    id: "etiquetas", type: "symbol", source: "centros", minzoom: ZOOM_AREAS,
    layout: { "text-field": ["get", "parroquia"], "text-font": ["Noto Sans Regular"], "text-size": 13,
              "text-max-width": 8, "text-allow-overlap": false },
    paint: { "text-color": "#1A1A1A", "text-halo-color": "#ffffff", "text-halo-width": 1.6 },
  });

  for (const capa of ["areas-relleno", "prioritaria-relleno", "centros"]) {
    mapa.on("mousemove", capa, (e) => mostrarHover(mapa, e));
    mapa.on("mouseleave", capa, () => { mapa.getCanvas().style.cursor = ""; estado.popupHover?.remove(); });
    mapa.on("click", capa, (e) => {
      const codigo = e.features[0].properties.codigo;
      seleccionar(mapa, codigo, { volar: capa === "centros", lngLat: e.lngLat });
    });
  }
}

function mostrarHover(mapa, e) {
  mapa.getCanvas().style.cursor = "pointer";
  const p = estado.porCodigo.get(e.features[0].properties.codigo);
  if (!p || estado.popupClic?.isOpen()) return;
  estado.popupHover ??= new maplibregl.Popup({ closeButton: false, closeOnClick: false, className: "popup-hover", offset: 10 });
  estado.popupHover.setLngLat(e.lngLat)
    .setHTML(`<strong>${escapar(p.parroquia)}</strong><br>${escapar(NOMBRES_GRUPO[p.grupo])}<br>${miles(p.edificaciones_faltantes)} edificaciones por mapear`)
    .addTo(mapa);
}

// ---------------------------------------------------------------- selección

function seleccionar(mapa, codigo, { volar = true, lngLat = null } = {}) {
  const p = estado.porCodigo.get(codigo);
  if (!p) return;
  estado.seleccion = codigo;
  quitarIgm(mapa);
  mapa.setFilter("seleccion", ["all", ["==", ["get", "codigo"], codigo], ["==", ["get", "parte"], "area"]]);
  history.replaceState(null, "", `#${codigo}`);
  renderDetalle(mapa, p);
  for (const b of document.querySelectorAll(".lista-areas button")) {
    if (b.dataset.codigo === codigo) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
  }
  // En escritorio el detalle queda en el panel lateral: llevarlo a la vista.
  if (matchMedia("(min-width: 821px)").matches) $("#detalle").scrollIntoView({ behavior: "smooth", block: "start" });
  const l = estado.limites.get(codigo);
  if (volar) mapa.fitBounds([[l[0], l[1]], [l[2], l[3]]], { padding: 48, maxZoom: 14, duration: 900 });

  estado.popupHover?.remove();
  estado.popupClic?.remove();
  estado.popupClic = new maplibregl.Popup({ offset: 10, maxWidth: "260px", focusAfterOpen: false })
    .setLngLat(lngLat || [(l[0] + l[2]) / 2, (l[1] + l[3]) / 2])
    .setHTML(`<strong>${escapar(p.parroquia)}</strong> <span class="popup-sub">${escapar(p.canton)}, ${escapar(p.provincia)}</span>
      <p>${chipsListas(p.listas)}</p>
      <p>${miles(p.edificaciones_faltantes)} edificaciones por mapear · ${pct(p.pct_osm)} ya en OSM</p>
      <p class="popup-acciones"><a href="ficha.html?id=${encodeURIComponent(p.carpeta)}">Ver ficha</a>
      <button type="button" class="enlace" data-ir-detalle>Más datos</button></p>`)
    .addTo(mapa);
  estado.popupClic.getElement().querySelector("[data-ir-detalle]")?.addEventListener("click", () => {
    const d = $("#detalle");
    d.scrollIntoView({ behavior: "smooth", block: "start" });
    d.querySelector("h2")?.focus();
  });
}

function deseleccionar(mapa) {
  estado.seleccion = null;
  quitarIgm(mapa);
  mapa.setFilter("seleccion", ["==", ["get", "codigo"], ""]);
  estado.popupClic?.remove();
  $("#detalle").hidden = true;
  history.replaceState(null, "", location.pathname + location.search);
  for (const b of document.querySelectorAll(".lista-areas button")) b.removeAttribute("aria-current");
}

function filaDato(titulo, valor) {
  return `<div><dt>${titulo}</dt><dd>${valor}</dd></div>`;
}

function renderDetalle(mapa, p) {
  const d = $("#detalle");
  const carpeta = encodeURIComponent(p.carpeta);
  const capas = estado.resumen.ortofotos[p.carpeta] || [];
  const indices = listasDe(p.listas).map((l) =>
    `${NOMBRES_LISTA[l]}: impacto ${decimal(p[`indice_impacto_${l}`])} · brecha ${decimal(p[`indice_brecha_${l}`])}`).join("<br>");
  const tm = listasDe(p.tm_vecinos).map((id) =>
    `<a href="https://tasks.hotosm.org/projects/${encodeURIComponent(id)}">#${escapar(id)}</a>`).join(", ");
  const ortofoto = p.ortofoto_igm_toma
    ? `${escapar(String(p.ortofoto_igm_toma).slice(0, 4))} · cubren el ${pct(p.ortofotos_igm_pct)} del área`
    : "No hay ortofotos del IGM publicadas que cubran el área";

  d.innerHTML = `
    <div class="detalle-cabecera">
      <h2 tabindex="-1">${escapar(p.parroquia)}</h2>
      <button type="button" class="cerrar" aria-label="Cerrar el detalle">×</button>
    </div>
    <p class="lugar">${escapar(p.canton)}, ${escapar(p.provincia)} · código DPA ${escapar(p.codigo)}</p>
    <p>${chipsListas(p.listas)} ${p.nueva ? '<span class="chip chip-nueva">Nueva en este corte</span>' : ""}</p>
    <dl class="datos">
      ${filaDato("Por mapear", `<strong>${miles(p.edificaciones_faltantes)}</strong> edificaciones <span class="tenue">de ${miles(p.edificaciones_total)}; ${pct(p.pct_osm)} ya en OSM</span>`)}
      ${p.tiene_prioritaria ? filaDato("En el área prioritaria", `${miles(p.prioritaria_faltantes)} por mapear en ${decimal(p.prioritaria_km2)} km²`) : ""}
      ${filaDato("Prioridad", `${decimal(p.prioridad)} <span class="tenue">(puesto ${p.orden} de ${estado.resumen.totales.candidatas})</span>`)}
      ${filaDato("Índices (0–100)", indices)}
      ${filaDato("Sin vía de OSM a 100 m", pct(p.brecha_vias) + " de las edificaciones")}
      ${filaDato("Superficie", `${decimal(p.area_km2)} km²`)}
      ${filaDato("Último evento", escapar(p.ultima_fecha))}
      ${filaDato("Ortofoto del IGM más reciente", ortofoto)}
      ${filaDato("Candidata desde", escapar(p.candidata_desde))}
      ${tm ? filaDato("Proyectos del Tasking Manager cerca", tm) : ""}
    </dl>
    <div class="acciones">
      <a class="boton primario" href="ficha.html?id=${carpeta}">Ver ficha completa</a>
      <a class="boton" href="data/fichas/${carpeta}/area.geojson" download="${carpeta}_area.geojson">Área (GeoJSON)</a>
      ${p.tiene_prioritaria ? `<a class="boton" href="data/fichas/${carpeta}/area_prioritaria.geojson" download="${carpeta}_area_prioritaria.geojson">Área prioritaria (GeoJSON)</a>` : ""}
    </div>
    ${capas.length ? `
    <div class="igm">
      <label for="sel-igm">Ver una ortofoto del IGM en el mapa</label>
      <select id="sel-igm">
        <option value="">Ninguna</option>
        ${capas.map((c, i) => `<option value="${i}">${escapar(c.toma)} · ${c.resolucion ? escapar(c.resolucion) + " · " : ""}cubre ${pct(c.cobertura_pct)}</option>`).join("")}
      </select>
      <p class="ayuda">Imágenes anteriores a los eventos: sirven para ver edificaciones y vías, no daños. El IGM no declara una licencia; antes de calcar en OSM, confirma con la comunidad que se pueden usar.</p>
    </div>` : ""}`;
  d.hidden = false;
  d.querySelector(".cerrar").addEventListener("click", () => {
    const boton = document.querySelector(`.lista-areas button[data-codigo="${p.codigo}"]`);
    deseleccionar(mapa);
    boton?.focus();
  });
  d.querySelector("#sel-igm")?.addEventListener("change", (e) => {
    if (e.target.value === "") quitarIgm(mapa);
    else ponerIgm(mapa, capas[Number(e.target.value)], estado.limites.get(p.codigo));
  });
}

// ---------------------------------------------------------------- IGM

function ponerIgm(mapa, capa, l) {
  quitarIgm(mapa);
  const margen = 0.02;
  mapa.addSource("igm", {
    type: "raster", tiles: [capa.url], tileSize: 256, minzoom: 10, maxzoom: 19,
    bounds: [l[0] - margen, l[1] - margen, l[2] + margen, l[3] + margen],
    attribution: ATRIBUCION_IGM,
  });
  mapa.addLayer({ id: "igm", type: "raster", source: "igm", minzoom: 10 }, "areas-relleno");
  if (!estado.soloPrioritarias) mapa.setPaintProperty("areas-relleno", "fill-opacity", 0.08);
  if (mapa.getZoom() < 11) mapa.fitBounds([[l[0], l[1]], [l[2], l[3]]], { padding: 48, maxZoom: 14 });
}

function quitarIgm(mapa) {
  if (mapa.getLayer("igm")) mapa.removeLayer("igm");
  if (mapa.getSource("igm")) mapa.removeSource("igm");
  if (mapa.getLayer("areas-relleno") && !estado.soloPrioritarias) mapa.setPaintProperty("areas-relleno", "fill-opacity", 0.35);
}

// ---------------------------------------------------------------- panel

function renderCifras(r) {
  const t = r.totales;
  const cifras = [
    ["Áreas candidatas", miles(t.candidatas)],
    ["Edificaciones por mapear", miles(t.edificaciones_faltantes)],
    ["Recientes", miles(t.recientes)],
    ["Recurrentes", miles(t.recurrentes)],
    ["Con área prioritaria", miles(t.con_area_prioritaria)],
  ];
  $("#cifras").innerHTML = cifras.map(([n, v]) => `<div><dt>${n}</dt><dd>${v}</dd></div>`).join("");
  $("#corte").textContent = r.corte;
}

function botonArea(f, texto) {
  return `<button type="button" class="enlace" data-codigo="${escapar(f.codigo)}">${escapar(texto)}</button>`;
}

function renderNovedades(r) {
  if (!r.corte_anterior) {
    $("#novedades").innerHTML = "<p>Primer corte: todavía no hay con qué comparar.</p>";
    return;
  }
  const lugar = (f) => `${escapar(f.canton)}, ${escapar(f.provincia)}`;
  const partes = [`<p class="ayuda">Comparado con el corte del ${escapar(r.corte_anterior)}.</p>`];
  partes.push(`<h3>Nuevas (${r.nuevas.length})</h3>`);
  partes.push(r.nuevas.length
    ? `<ul class="lista-simple">${r.nuevas.map((f) => `<li>${botonArea(f, f.parroquia)} (${lugar(f)}) — ${listasDe(f.listas).map((l) => NOMBRES_LISTA[l].toLowerCase()).join(" y ")}; ${miles(f.edificaciones_faltantes)} por mapear</li>`).join("")}</ul>`
    : "<p>Ninguna.</p>");
  if (r.otra_lista.length) {
    partes.push(`<h3>Entran a otra lista (${r.otra_lista.length})</h3>`);
    partes.push(`<ul class="lista-simple">${r.otra_lista.map((f) => `<li>${botonArea(f, f.parroquia)} (${lugar(f)}) — ahora también en ${f.listas_nuevas.map((l) => NOMBRES_LISTA[l].toLowerCase()).join(" y ")}</li>`).join("")}</ul>`);
  }
  partes.push(`<h3>Dejan de ser candidatas (${r.salen.length})</h3>`);
  partes.push(r.salen.length
    ? `<ul class="lista-simple">${r.salen.map((f) => `<li>${escapar(f.parroquia)} (${lugar(f)})</li>`).join("")}</ul>
       <p class="ayuda">Ya no cumplen los mínimos (impacto, brecha o semanas con eventos), o pasaron a gran escala.</p>`
    : "<p>Ninguna.</p>");
  $("#novedades").innerHTML = partes.join("");
}

function renderGranEscala(r) {
  $("#gran-escala").innerHTML = r.gran_escala.length
    ? r.gran_escala.map((f) => `<li><strong>${escapar(f.parroquia)}</strong> (${escapar(f.canton)}, ${escapar(f.provincia)}) — unas ${miles(f.edificaciones_faltantes)} edificaciones por mapear</li>`).join("")
    : "<li>Ninguna en este corte.</li>";
}

function renderLista() {
  const filas = [...estado.porCodigo.values()].sort((a, b) => a.orden - b.orden);
  $("#lista-areas").innerHTML = filas.map((p) => `
    <li data-grupo="${escapar(p.grupo)}" data-prioritaria="${p.tiene_prioritaria}">
      <button type="button" data-codigo="${escapar(p.codigo)}">
        <span class="muestra muestra-${escapar(p.grupo)}" aria-hidden="true"></span>
        <span class="fila-texto">
          <span class="fila-nombre">${p.orden}. ${escapar(p.parroquia)}${p.nueva ? ' <span class="chip chip-nueva">nueva</span>' : ""}</span>
          <span class="fila-sub">${escapar(p.canton)}, ${escapar(p.provincia)} · ${escapar(NOMBRES_GRUPO[p.grupo])}</span>
        </span>
        <span class="fila-cifra">${miles(p.edificaciones_faltantes)}<span class="tenue"> por mapear</span></span>
      </button>
    </li>`).join("");
}

function actualizarLista() {
  let visibles = 0;
  for (const li of document.querySelectorAll("#lista-areas li")) {
    const ver = estado.grupos.has(li.dataset.grupo) && (!estado.soloPrioritarias || li.dataset.prioritaria === "true");
    li.hidden = !ver;
    visibles += ver;
  }
  $("#contador").textContent = `(${visibles} de ${estado.porCodigo.size})`;
}

// ---------------------------------------------------------------- inicio

function mostrarError(texto) {
  const e = $("#error-mapa");
  e.textContent = texto;
  e.hidden = false;
}

async function iniciar() {
  let areas, resumen;
  try {
    [areas, resumen] = await Promise.all([cargarJSON("data/areas_mapeo.geojson"), cargarJSON("data/resumen.json")]);
  } catch (err) {
    mostrarError("No se pudieron cargar los datos. Recarga la página en unos minutos.");
    console.error(err);
    return;
  }
  for (const f of areas.features) renombrarCodigos(f.properties);
  renombrarCodigos(resumen.totales);
  for (const grupo of ["nuevas", "salen", "otra_lista", "gran_escala"]) (resumen[grupo] || []).forEach(renombrarCodigos);
  estado.areas = areas;
  estado.resumen = resumen;
  const centros = prepararDatos(areas);
  renderCifras(resumen);
  renderNovedades(resumen);
  renderGranEscala(resumen);
  renderLista();
  actualizarLista();

  const mapa = new maplibregl.Map({
    container: "mapa", style: ESTILO, bounds: ECUADOR_CONTINENTAL, fitBoundsOptions: { padding: 24 },
    attributionControl: false, dragRotate: false, pitchWithRotate: false,
  });
  mapa.touchZoomRotate.disableRotation();
  mapa.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
  mapa.addControl(new maplibregl.ScaleControl({ unit: "metric" }), "bottom-right");
  mapa.addControl(new maplibregl.AttributionControl({
    compact: true,
    customAttribution: "Áreas: <a href=\"https://github.com/fmvaldezg/mapeo-el-nino-ec\">mapeo-el-nino-ec</a> (ODbL)",
  }), "bottom-right");

  mapa.on("error", (e) => {
    if (e.sourceId === "igm") mostrarError("El geoportal del IGM no respondió para esta capa. Prueba otra o más tarde.");
    else if (!mapa.isStyleLoaded()) mostrarError("No se pudo cargar el mapa base.");
    console.warn(e.error || e);
  });

  mapa.on("load", () => {
    agregarCapas(mapa, centros);
    aplicarFiltros(mapa);
    const inicial = location.hash.slice(1);
    if (estado.porCodigo.has(inicial)) seleccionar(mapa, inicial);
  });

  $("#lista-areas").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-codigo]");
    if (b) seleccionar(mapa, b.dataset.codigo);
  });
  $("#novedades").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-codigo]");
    if (b) { seleccionar(mapa, b.dataset.codigo); $("#detalle").querySelector("h2")?.focus(); }
  });
  for (const c of document.querySelectorAll("input[name=grupo]")) {
    c.addEventListener("change", () => {
      if (c.checked) estado.grupos.add(c.value); else estado.grupos.delete(c.value);
      if (mapa.loaded() || mapa.getLayer("areas-relleno")) aplicarFiltros(mapa); else actualizarLista();
    });
  }
  $("#solo-prioritarias").addEventListener("change", (e) => {
    estado.soloPrioritarias = e.target.checked;
    if (mapa.getLayer("areas-relleno")) aplicarFiltros(mapa); else actualizarLista();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && estado.seleccion && !$("#detalle").hidden) deseleccionar(mapa);
  });
  window.addEventListener("hashchange", () => {
    const c = location.hash.slice(1);
    if (estado.porCodigo.has(c) && c !== estado.seleccion) seleccionar(mapa, c);
  });
}

iniciar();
