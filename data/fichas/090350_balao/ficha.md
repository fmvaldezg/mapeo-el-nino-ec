# Balao (Balao, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 30 de 32 · código DPA 090350

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 17 eventos en 9 semanas distintas (SNGR: 17, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (17).
- **Afectación reportada en la temporada:** 1 920 personas afectadas o damnificadas, 620 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 11 de 17 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 19,5 km² |
| Edificaciones (Overture) | 3 644 |
| Ya en OSM | 853 (23 %) |
| **Por mapear** | **2 791** |
| Sin vía de OSM a menos de 100 m | 91 (2 %) |
| Vías y caminos en OSM | 68,0 km + 5,7 km |
| Ríos, esteros y canales en OSM | 9,1 km |
| Escuelas · salud · puentes en OSM | 6 · 4 · 3 |

## Propuesta

- **Edificaciones:** unas 2 791 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#14458](https://tasks.hotosm.org/projects/14458) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, toca el área.
- [#14457](https://tasks.hotosm.org/projects/14457) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, toca el área.
- [#14459](https://tasks.hotosm.org/projects/14459) SISMO-ECUADOR — archivado, 24 % mapeado, actualizado 2023-09, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2026-02-27 | `otf_uem3_20260227_09_balao_20cm_5k` | 20 cm | 33 % | toma2026 |
| 2019-03-21 | `otsat_phr1b_20190321_troncal_sur_50cm_5k` | 50 cm | 33 % | toma2019 |
| 2019 | `SENP_C4_14_CM_RGB` | — | 46 % | igm2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2026/wms`, `https://www.geoportaligm.gob.ec/orto/toma2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20260227_09_balao_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2026/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20260227_09_balao_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otsat_phr1b_20190321_troncal_sur_50cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otsat_phr1b_20190321_troncal_sur_50cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`SENP_C4_14_CM_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=SENP_C4_14_CM_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 4 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Varios sectores ( Las Madres,Ciudadela Santa Teresita, ?Ciudadela Barrio Nuevo) | SNGR (NINO_3357) |
| 2026-12-05 | Inundación | Vía  al Puerto | SNGR (NINO_2953) |
| 2026-11-22 | Inundación | Recinto Cien familias | SNGR (NINO_2159) |
| 2026-11-18 | Inundación | Varios sectores ( Ciudadela Barrio Nuevo, Ciudadela Las Madres, Puerto Balao y Brisas del Río) | SNGR (NINO_2018) |
| 2026-11-04 | Inundación | Varios sectores (unidades educativas) | SNGR (NINO_1477) |
| 2026-11-02 | Inundación | Sector las madres y Cdla. Santa Teresita | SNGR (NINO_1395) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
