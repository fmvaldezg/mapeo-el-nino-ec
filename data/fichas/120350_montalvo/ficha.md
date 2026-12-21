# Montalvo (Montalvo, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 19 de 23 · recurrentes: puesto 9 de 32 · código DPA 120350

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 20 eventos en 11 semanas distintas (SNGR: 20, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (15), Deslizamiento (3), Hundimiento (1), Erosión hídrica (1).
- **Afectación reportada en la temporada:** 1 187 personas afectadas o damnificadas, 136 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 19 de 20 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 24,2 km² | 5,0 km² |
| Edificaciones (Overture) | 4 217 | 1 429 |
| Ya en OSM | 13 (0 %) | 1 (0 %) |
| **Por mapear** | **4 204** | **1 428** |
| Sin vía de OSM a menos de 100 m | 56 (1 %) | 21 (2 %) |
| Vías y caminos en OSM | 87,3 km + 0,6 km | 28,0 km + 0,3 km |
| Ríos, esteros y canales en OSM | 17,0 km | 3,5 km |
| Escuelas · salud · puentes en OSM | 10 · 0 · 8 | 3 · 0 · 1 |

## Propuesta

- **Edificaciones:** unas 4 204 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#57696](https://tasks.hotosm.org/projects/57696) Mapatón Regional 2026 Ecuador Babahoyo 3 — publicado, 100 % mapeado, actualizado 2026-08, a 5,5 km.
- [#57658](https://tasks.hotosm.org/projects/57658) Mapatón Regional 2026 Ecuador Babahoyo — publicado, 100 % mapeado, actualizado 2026-08, a 8,7 km.
- [#37857](https://tasks.hotosm.org/projects/37857) Mapatón Nacional Ecuador Simón Bolivar — archivado, 100 % mapeado, actualizado 2026-01, a 9,3 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 97 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-03-19 | `otf_uem3_20240319_montalvo_20cm_5k` | 20 cm | 83 % | toma2024 |
| 2018 | `SEMP-GU-MONTALVO_14CM_RGB` | 14 cm | 44 % | igm2018 |
| 2015 | `chillanes_2015` | — | 13 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/igm2018/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20240319_montalvo_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240319_montalvo_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`SEMP-GU-MONTALVO_14CM_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2018/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=SEMP-GU-MONTALVO_14CM_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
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
| 2026-12-18 | Inundación | CENTRO DE MONTALVO, PISAGUA ALTO, PUENTE SAN PEDRO, SAN CRISTOBAL, LA CONSTANCIA, RÍO TIGRERA, RÍO CRISTAL | SNGR (NINO_3331) |
| 2026-12-12 | Deslizamiento | VÍA A BALSAPAMBA, PISAGUA, SECTOR SANTA MARIANITA | SNGR (NINO_3130) |
| 2026-11-26 | Hundimiento | PUENTE SAN PEDRO, RÍO CRISTAL | SNGR (NINO_2440) |
| 2026-11-24 | Inundación | RCTO. PACHACO, RÍO LA ESMERALDA | SNGR (NINO_2292) |
| 2026-11-23 | Erosión Hídrica | VIA LAS BALSAS, RÍO LAS BALSAS | SNGR (NINO_2243) |
| 2026-11-23 | Deslizamiento | PISAGUA ALTO | SNGR (NINO_2240) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
