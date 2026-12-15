# Mocache (Mocache, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 6 de 20 · código DPA 121250

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 11 eventos en 4 semanas distintas (SNGR: 11, prensa: 0); el último, el 2026-12-06.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Inundación (7), Deslizamiento (2), Vendaval (1), Lluvias intensas (1).
- **Afectación reportada en la temporada:** 374 personas afectadas o damnificadas, 73 viviendas afectadas o destruidas, 3 fallecidos. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 8 de 11 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 9,2 km² |
| Edificaciones (Overture) | 1 863 |
| Ya en OSM | 1 (0 %) |
| **Por mapear** | **1 862** |
| Sin vía de OSM a menos de 100 m | 205 (11 %) |
| Vías y caminos en OSM | 31,4 km + 0,1 km |
| Ríos, esteros y canales en OSM | 1,1 km |
| Escuelas · salud · puentes en OSM | 5 · 1 · 1 |

## Propuesta

- **Edificaciones:** unas 1 862 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 11 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1494](https://tasks.hotosm.org/projects/1494) Ecuador - Mt. Cotopaxi, Quevedo — archivado, 22 % mapeado, actualizado 2016-03, a 7,5 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2021-04-28 | `otf_uxp_20210428_zapotal_30cm_5k` | 30 cm | 26 % | toma2021 |
| 2020-02-23 | `otf_uxp_20200223_mocache_30cm_5k` | 30 cm | 74 % | toma2020 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2021/wms`, `https://www.geoportaligm.gob.ec/orto/toma2020/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20210428_zapotal_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2021/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20210428_zapotal_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20200223_mocache_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20200223_mocache_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-06 | Inundación | LA YUCA, LA PROPICIA, SANTA BARBARA, LA VICTORIA, SAN IGNACIO | SNGR (NINO_2894) |
| 2026-11-25 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA LOS CHIMBOS | SNGR (NINO_2319) |
| 2026-11-25 | Inundación | ESCUELA DE EDUCACION BASICA LOS CHIMBOS | SNGR (NINO_2318) |
| 2026-11-25 | Deslizamiento | BARRIO LINDO, 24 DE MAYO | SNGR (NINO_2314) |
| 2026-11-24 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA LOS CHIMBOS | SNGR (NINO_2270) |
| 2026-11-24 | Inundación | ESCUELA DE EDUCACION BASICA LOS CHIMBOS | SNGR (NINO_2269) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
