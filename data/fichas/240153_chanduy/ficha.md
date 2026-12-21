# Chanduy (Santa Elena, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 2 de 23 · recurrentes: puesto 6 de 32 · código DPA 240153

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 18 eventos en 8 semanas distintas (SNGR: 18, prensa: 5); el último, el 2026-12-18.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Inundación (17), Hundimiento (2), Erosión hídrica (1), Otro (1), Lluvias intensas (1).
- **Afectación reportada en la temporada:** 472 personas afectadas o damnificadas, 259 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 18 de 18 eventos de la SNGR cumplen su criterio de El Niño; 4 de 5 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 33,1 km² | 12,5 km² |
| Edificaciones (Overture) | 3 352 | 1 312 |
| Ya en OSM | 12 (0 %) | 11 (1 %) |
| **Por mapear** | **3 340** | **1 301** |
| Sin vía de OSM a menos de 100 m | 261 (8 %) | 85 (6 %) |
| Vías y caminos en OSM | 77,6 km + 5,1 km | 36,2 km + 0,0 km |
| Ríos, esteros y canales en OSM | 17,5 km | 6,5 km |
| Escuelas · salud · puentes en OSM | 1 · 1 · 11 | 0 · 0 · 4 |

## Propuesta

- **Edificaciones:** unas 3 340 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#15524](https://tasks.hotosm.org/projects/15524) Mapatón preventivo de Gestión de riesgo : Guayaquil Ecuador — archivado, 100 % mapeado, actualizado 2023-12, a 2,0 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019-08-15 | `otf_iq180_20190815_chanduy_bq22_30cm_5k` | 30 cm | 18 % | toma2019 |
| 2019-08-12 | `otf_iq180_20190812_zapotal_bq24_30cm_5k` | 30 cm | 7 % | toma2019 |
| 2016 | `santa_elena_cerecita` | — | 12 % | igm |
| 2014 | `santa_elena_2014` | — | 90 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_iq180_20190815_chanduy_bq22_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_iq180_20190815_chanduy_bq22_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_iq180_20190812_zapotal_bq24_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_iq180_20190812_zapotal_bq24_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_cerecita`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_cerecita&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 2 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | E40, Zapotal, vía Guayaquil - Santa Elena | SNGR (NINO_3349) |
| 2026-12-18 | Erosión Hídrica | Bajada de Chanduy, río San Gerónimo | SNGR (NINO_3320) |
| 2026-12-13 | Hundimiento | Barrio 25 de Diciembre | SNGR (NINO_3162) |
| 2026-12-04 | Inundación | Barrio Estrella de Mar | SNGR (NINO_2796) |
| 2026-12-04 | Inundación | Varias Comunas: Bajada de Chanduy, Ciénega | SNGR (NINO_2792) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
