// Muestra data/fichas/<id>/ficha.md como HTML (ficha.html?id=<carpeta>).
"use strict";

async function mostrarFicha() {
  const main = document.getElementById("ficha");
  const id = new URLSearchParams(location.search).get("id") || "";
  if (!CARPETA_VALIDA.test(id)) {
    main.innerHTML = '<h1>Ficha no encontrada</h1><p>Vuelve al <a href="./">mapa</a> y elige un área.</p>';
    return;
  }
  const base = `data/fichas/${id}/`;
  let texto;
  try {
    const r = await fetch(base + "ficha.md");
    if (!r.ok) throw new Error(r.status);
    texto = await r.text();
  } catch {
    main.innerHTML = '<h1>Ficha no encontrada</h1><p>Puede que el área ya no sea candidata en este corte. Vuelve al <a href="./">mapa</a>.</p>';
    return;
  }

  main.innerHTML = DOMPurify.sanitize(marked.parse(texto), { ADD_ATTR: ["target"] });

  // Los enlaces y la imagen de la ficha son relativos a su carpeta.
  const relativo = (url) => url && !/^([a-z]+:|#|\/)/i.test(url);
  for (const img of main.querySelectorAll("img[src]")) {
    if (relativo(img.getAttribute("src"))) img.src = base + img.getAttribute("src");
    img.loading = "lazy";
  }
  for (const a of main.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (relativo(href)) {
      a.href = base + href;
      if (href.endsWith(".geojson")) a.setAttribute("download", `${id}_${href}`);
    }
  }
  // Tablas anchas: desplazamiento horizontal en pantallas chicas.
  for (const t of main.querySelectorAll("table")) {
    const caja = document.createElement("div");
    caja.className = "tabla-caja";
    caja.tabIndex = 0;
    t.replaceWith(caja);
    caja.appendChild(t);
  }

  const titulo = main.querySelector("h1")?.textContent;
  if (titulo) document.title = `${titulo} · Ficha de mapeo El Niño 2026–2027`;
  const codigo = id.slice(0, 6);
  document.getElementById("volver").href = `./#${codigo}`;
  document.getElementById("acciones").innerHTML =
    `<a href="${base}ficha.md" download="${id}_ficha.md">Descargar ficha (Markdown)</a>`;
}

mostrarFicha();
