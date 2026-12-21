# Salinas (Salinas, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 6 de 23 · recurrentes: puesto 22 de 32 · código DPA 240350

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 20 eventos en 7 semanas distintas (SNGR: 20, prensa: 1); el último, el 2026-12-20.
- **Últimos 21 días:** 5 eventos.
- **Tipos:** Inundación (19), Lluvias intensas (1), Tormenta eléctrica (1).
- **Afectación reportada en la temporada:** 501 personas afectadas o damnificadas, 120 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 20 de 20 eventos de la SNGR cumplen su criterio de El Niño; 1 de 1 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 13,8 km² | 4,5 km² |
| Edificaciones (Overture) | 13 880 | 7 572 |
| Ya en OSM | 152 (1 %) | 15 (0 %) |
| **Por mapear** | **13 728** | **7 557** |
| Sin vía de OSM a menos de 100 m | 112 (1 %) | 76 (1 %) |
| Vías y caminos en OSM | 189,8 km + 2,6 km | 81,0 km + 0,2 km |
| Ríos, esteros y canales en OSM | 0,0 km | 0,0 km |
| Escuelas · salud · puentes en OSM | 12 · 8 · 0 | 6 · 6 · 0 |

## Propuesta

- **Edificaciones:** unas 13 728 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Cauces:** hubo inundaciones y casi no hay ríos, esteros ni canales en OSM dentro del área (`waterway=river`, `stream`, `ditch`, `drain`).
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): la cubre el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019 | `SALINAS` | — | 100 % | igm2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`SALINAS`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=SALINAS&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 4 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Varios Sectores: Barrio Concepción, Central, Puerto, 15 de noviembre | SNGR (NINO_3260) |
| 2026-12-18 | Inundación | varios barrios; Barrio Salinas, Coresa 1 y 2, Petropolis, Pedro Jose, 2da Avenida, Las Dunas, San Lorenzo | SNGR (NINO_3259) |
| 2026-12-13 | Lluvias Intensas | Barrio 15 de noviembre | SNGR (NINO_3156) |
| 2026-12-13 | Inundación | Varios Sectores: Barrio Concepción, Central, Puerto | SNGR (NINO_3146) |
| 2026-12-13 | Inundación | Barrio Salinas, Coresa 1 y 2, Petropolis, Pedro Jose, 2da Avenida, Las Dunas | SNGR (NINO_3145) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
