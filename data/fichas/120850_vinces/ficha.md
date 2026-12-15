# Vinces (Vinces, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 8 de 28 · código DPA 120850

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 15 eventos en 8 semanas distintas (SNGR: 15, prensa: 0); el último, el 2026-12-02.
- **Últimos 21 días:** 1 eventos.
- **Tipos:** Inundación (14), Vendaval (1).
- **Afectación reportada en la temporada:** 666 personas afectadas o damnificadas, 206 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 10 de 15 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 22,8 km² |
| Edificaciones (Overture) | 8 251 |
| Ya en OSM | 5 (0 %) |
| **Por mapear** | **8 246** |
| Sin vía de OSM a menos de 100 m | 469 (6 %) |
| Vías y caminos en OSM | 113,2 km + 0,6 km |
| Ríos, esteros y canales en OSM | 8,2 km |
| Escuelas · salud · puentes en OSM | 6 · 1 · 4 |

## Propuesta

- **Edificaciones:** unas 8 246 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- Se quitaron del área 0,0 km² ya cubiertos por proyectos recientes del Tasking Manager.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35778](https://tasks.hotosm.org/projects/35778) Mapatón Nacional Ecuador Palestina Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 7,7 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-09-05 | `otf_uem3_20240905_la_carmela_30cm_5k` | 30 cm | 43 % | toma2024 |
| 2024-03-14 | `otf_iq180_20240314_la_palmita_20cm_5k` | 20 cm | 11 % | toma2024 |
| 2020-02-26 | `otf_uxp_20200226_poza_seca_40cm_5k` | 40 cm | 86 % | toma2020 |
| 2014 | `vinces_2014` | — | 88 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20240905_la_carmela_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240905_la_carmela_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_iq180_20240314_la_palmita_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_iq180_20240314_la_palmita_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20200226_poza_seca_40cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20200226_poza_seca_40cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`vinces_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=vinces_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 6 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-02 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA PORTOVIEJO, ESCUELA DE EDUCACIÓN BÁSICA OLIMPO CÁRDENAS, ESCUELA DE EDUCACIÓN BÁSICA LCDO. CÉSAR ARTURO SOTOMAYOR | SNGR (NINO_2639) |
| 2026-11-23 | Inundación | Sector:	ESCUELA DE EDUCACIÓN BÁSICA NICOLÁS COTTO INFANTE, ESCUELA DE EDUCACIÓN BÁSICA 14 DE JUNIO | SNGR (NINO_2185) |
| 2026-11-17 | Inundación | EL JOBO, HISTORIA DEL CARMEN, ISLOTE DE MACUL | SNGR (NINO_1935) |
| 2026-11-13 | Inundación | VÍA JUNQUILLO , LA ROMERO ,LA CARMELITA | SNGR (NINO_1802) |
| 2026-11-12 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA PROF. JACINTO CARLIER CASTRO | SNGR (NINO_1767) |
| 2026-11-09 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA PORTOVIEJO, ESCUELA DE EDUCACIÓN BÁSICA DR. JOSÉ MARÍA VELASCO IBARRA, ESCUELA DE EDUCACIÓN BÁSICA BLANCA HINOSTROZA YELA, UNIDAD EDUCATIVA VINCES | SNGR (NINO_1677) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
