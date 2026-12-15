# El Salitre (Salitre, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 17 de 28 · código DPA 091950

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 18 eventos en 10 semanas distintas (SNGR: 18, prensa: 2); el último, el 2026-12-13.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (20).
- **Afectación reportada en la temporada:** 5 827 personas afectadas o damnificadas, 350 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 17 de 18 eventos de la SNGR cumplen su criterio de El Niño; 0 de 2 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 27,7 km² |
| Edificaciones (Overture) | 5 893 |
| Ya en OSM | 4 (0 %) |
| **Por mapear** | **5 889** |
| Sin vía de OSM a menos de 100 m | 528 (9 %) |
| Vías y caminos en OSM | 77,0 km + 0,6 km |
| Ríos, esteros y canales en OSM | 18,6 km |
| Escuelas · salud · puentes en OSM | 11 · 12 · 8 |

## Propuesta

- **Edificaciones:** unas 5 889 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35844](https://tasks.hotosm.org/projects/35844) Mapatón Nacional Ecuador Daule Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 8,5 km.
- [#35778](https://tasks.hotosm.org/projects/35778) Mapatón Nacional Ecuador Palestina Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 8,6 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2026-04-24 | `otf_uem3_20260424_09_daule_20cm_5k` | 20 cm | 11 % | toma2026 |
| 2025-05-21 | `otf_uem3_20250521_09_el_salitre_20cm_5k` | 20 cm | 100 % | toma2025 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2026/wms`, `https://www.geoportaligm.gob.ec/orto/toma2025/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20260424_09_daule_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2026/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20260424_09_daule_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20250521_09_el_salitre_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250521_09_el_salitre_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 9 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-06 | Inundación | Varios Sectores (Calle Camilo Ponce y Abdón Calderón, Bapao, Semira, San Antonio, Compoña Chica, Los Ángeles, Matapalo, La Judith, Porvenir, Pachay, La Fortuna, Poza de Patillo) | SNGR (NINO_2901) |
| 2026-11-25 | Inundación | Varios sectores (Santa Marianita, La Fortuna, Briceño, San Juan de Rabasco, Tres Mangos, La Victoria, Sauces, Carretones Luz María, Los Ángeles, San Vicente) | SNGR (NINO_2312) |
| 2026-11-21 | Inundación | Varios recintos (Recinto tres marías, Luz de las Pampas, Rosa María, La Vija, El Golfo, Guachapeli Conchita, Rosa, Victoria, Poza de Cacao) | SNGR (NINO_2112) |
| 2026-11-19 | Inundación | Varios sectores (Menaida, San Nicólas, El Agro, Tierra o Muerte, Galápagos, La Corona) | SNGR (NINO_2004) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
