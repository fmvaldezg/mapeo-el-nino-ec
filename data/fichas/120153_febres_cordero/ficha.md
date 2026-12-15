# Febres Cordero (Babahoyo, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 18 de 20 · lista de preparación: puesto 23 de 28 · código DPA 120153

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 12 eventos en 11 semanas distintas (SNGR: 12, prensa: 6); el último, el 2026-12-13.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (18), Lluvias intensas (1), Aluvión (1).
- **Afectación reportada en la temporada:** 1 247 personas afectadas o damnificadas, 327 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 12 de 12 eventos de la SNGR cumplen su criterio de El Niño; 2 de 6 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 21,2 km² | 5,1 km² |
| Edificaciones (Overture) | 2 128 | 1 650 |
| Ya en OSM | 179 (8 %) | 28 (2 %) |
| **Por mapear** | **1 949** | **1 622** |
| Sin vía de OSM a menos de 100 m | 150 (7 %) | 33 (2 %) |
| Vías y caminos en OSM | 31,0 km + 9,1 km | 21,4 km + 4,4 km |
| Ríos, esteros y canales en OSM | 17,1 km | 5,8 km |
| Escuelas · salud · puentes en OSM | 2 · 1 · 4 | 1 · 1 · 3 |

## Propuesta

- **Edificaciones:** unas 1 949 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- Se quitaron del área 0,2 km² ya cubiertos por proyectos recientes del Tasking Manager.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#37857](https://tasks.hotosm.org/projects/37857) Mapatón Nacional Ecuador Simón Bolivar — archivado, 100 % mapeado, actualizado 2026-01, toca el área.
- [#35780](https://tasks.hotosm.org/projects/35780) Mapatón Nacional Ecuador Naranjito Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 9,3 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2018 | `SEMP-GU-MONTALVO_14CM_RGB` | 14 cm | 25 % | igm2018 |
| 2015 | `babahoyo_2015` | — | 85 % | igm |
| 2015 | `chillanes_2015` | — | 29 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2018/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`SEMP-GU-MONTALVO_14CM_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2018/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=SEMP-GU-MONTALVO_14CM_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`babahoyo_2015`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=babahoyo_2015&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`chillanes_2015`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=chillanes_2015&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 3 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-03 | Inundación | RCTO. VALPARAISO, LA ROSITA, COLOMBIA ALTA, COLOMBIA BAJA, LAS JUNTAS, LA PROVIDENCIA, EL ROSARIO, RÍO EL ATIO | SNGR (NINO_2708) |
| 2026-11-29 | Inundación | RCTO. LA ROSITA, EL EDEN, COLOMBIA ALTA, LA AVELINA, LAS JAGUAS, RIO LA MARCELINA | SNGR (NINO_2561) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
