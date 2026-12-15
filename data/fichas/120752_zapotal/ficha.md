# Zapotal (Ventanas, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 11 de 28 · código DPA 120752

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 11 eventos en 7 semanas distintas (SNGR: 11, prensa: 1); el último, el 2026-12-11.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (8), Deslizamiento (2), Erosión hídrica (1), Aluvión (1).
- **Afectación reportada en la temporada:** 167 personas afectadas o damnificadas, 44 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 11 de 11 eventos de la SNGR cumplen su criterio de El Niño; 1 de 1 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 25,0 km² |
| Edificaciones (Overture) | 1 313 |
| Ya en OSM | 1 (0 %) |
| **Por mapear** | **1 312** |
| Sin vía de OSM a menos de 100 m | 197 (15 %) |
| Vías y caminos en OSM | 46,9 km + 0,8 km |
| Ríos, esteros y canales en OSM | 13,9 km |
| Escuelas · salud · puentes en OSM | 1 · 0 · 4 |

## Propuesta

- **Edificaciones:** unas 1 312 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 15 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1494](https://tasks.hotosm.org/projects/1494) Ecuador - Mt. Cotopaxi, Quevedo — archivado, 22 % mapeado, actualizado 2016-03, a 6,5 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 54 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2021-04-28 | `otf_uxp_20210428_zapotal_b_30cm_25k` | 30 cm | 37 % | toma2021 |
| 2019-09-06 | `otf_uxp_20190906_mocache_50cm_25k` | 50 cm | 26 % | toma2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2021/wms`, `https://www.geoportaligm.gob.ec/orto/toma2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20210428_zapotal_b_30cm_25k`:

```
https://www.geoportaligm.gob.ec/orto/toma2021/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20210428_zapotal_b_30cm_25k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20190906_mocache_50cm_25k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20190906_mocache_50cm_25k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-11 | Erosión Hídrica | RCTO. LA LORENA, RÍO CALABÍ | SNGR (NINO_3048) |
| 2026-11-26 | Inundación | EL LECHUGAL | SNGR (NINO_2381) |
| 2026-11-23 | Inundación | NUEVO ASENTAMIENTO | SNGR (NINO_2194) |
| 2026-11-20 | Aluvión (Flujos) | RCTO. EL CARMEN ( CERCA DE GUABITO / VÍA PASAJE) | SNGR (NINO_2099) |
| 2026-11-20 | Inundación | BARRANCO COLORADO, RÍO ONCEBI | SNGR (NINO_2054) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
