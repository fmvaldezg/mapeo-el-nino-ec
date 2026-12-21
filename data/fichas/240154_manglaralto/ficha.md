# Manglaralto (Santa Elena, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 5 de 23 · recurrentes: puesto 2 de 32 · código DPA 240154

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 43 eventos en 11 semanas distintas (SNGR: 43, prensa: 12); el último, el 2026-12-19.
- **Últimos 21 días:** 22 eventos.
- **Tipos:** Inundación (31), Deslizamiento (15), Lluvias intensas (7), Hundimiento (3), Hundimiento o socavamiento (2).
- **Afectación reportada en la temporada:** 3 660 personas afectadas o damnificadas, 935 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 43 de 43 eventos de la SNGR cumplen su criterio de El Niño; 8 de 12 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 43,0 km² | 29,7 km² |
| Edificaciones (Overture) | 10 564 | 9 550 |
| Ya en OSM | 385 (4 %) | 365 (4 %) |
| **Por mapear** | **10 179** | **9 185** |
| Sin vía de OSM a menos de 100 m | 268 (2 %) | 208 (2 %) |
| Vías y caminos en OSM | 216,0 km + 20,4 km | 186,4 km + 15,8 km |
| Ríos, esteros y canales en OSM | 28,7 km | 17,7 km |
| Escuelas · salud · puentes en OSM | 14 · 4 · 14 | 12 · 4 · 13 |

## Propuesta

- **Edificaciones:** unas 10 179 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, a 3,9 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2020-12-01 | `otf_uxp_20201201_rio_blanco_40cm_5k` | 40 cm | 43 % | toma2020 |
| 2014 | `santa_elena_2014` | — | 100 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20201201_rio_blanco_40cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20201201_rio_blanco_40cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Deslizamiento | Vía E15, Sector Playa Bruja | SNGR (NINO_3337) |
| 2026-12-18 | Lluvias Intensas | Vía E15, Montañita - Olón | SNGR (NINO_3323) |
| 2026-12-18 | Inundación | Valdivia, Sector el Valle | SNGR (NINO_3273) |
| 2026-12-18 | Deslizamiento | Las Núñez | SNGR (NINO_3271) |
| 2026-12-18 | Inundación | Montañita, la Rinconada, Tigrillo, Valdivia, San Francisco, El Caucho, Libertador de Bolívar | SNGR (NINO_3269) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
