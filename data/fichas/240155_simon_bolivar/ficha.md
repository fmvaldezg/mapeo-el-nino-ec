# Simón Bolívar (Santa Elena, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 16 de 32 · código DPA 240155

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 11 eventos en 7 semanas distintas (SNGR: 11, prensa: 2); el último, el 2026-12-18.
- **Últimos 21 días:** 3 eventos.
- **Tipos:** Inundación (13), Crecida súbita (1).
- **Afectación reportada en la temporada:** 719 personas afectadas o damnificadas, 166 viviendas afectadas o destruidas, 4 fallecidos. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 11 de 11 eventos de la SNGR cumplen su criterio de El Niño; 1 de 2 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 17,9 km² |
| Edificaciones (Overture) | 992 |
| Ya en OSM | 0 (0 %) |
| **Por mapear** | **992** |
| Sin vía de OSM a menos de 100 m | 120 (12 %) |
| Vías y caminos en OSM | 28,7 km + 8,8 km |
| Ríos, esteros y canales en OSM | 7,2 km |
| Escuelas · salud · puentes en OSM | 1 · 0 · 1 |

## Propuesta

- **Edificaciones:** unas 992 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 12 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2017 | `SENPC4_SIMON BOLIVAR_RGB` | — | 50 % | igm |
| 2014 | `santa_elena_2014` | — | 40 % | igm |
| 2011 | `canton_guayaquil_2011` | — | 100 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`SENPC4_SIMON BOLIVAR_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=SENPC4_SIMON%20BOLIVAR_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`canton_guayaquil_2011`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=canton_guayaquil_2011&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Comuna Sube y Baja | SNGR (NINO_3308) |
| 2026-12-09 | Inundación | Comuna Juntas del Pacífico | SNGR (NINO_3080) |
| 2026-12-08 | Inundación | Vía Julio Moreno - Sacachún | SNGR (NINO_3039) |
| 2026-11-17 | Inundación | Recintos: Íceras, La Frutilla | SNGR (NINO_1953) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
