# El Carmen de Pijili (Camilo Ponce Enríquez, Azuay)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 12 de 28 · código DPA 011551

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 12 eventos en 6 semanas distintas (SNGR: 12, prensa: 0); el último, el 2026-11-22.
- **Últimos 21 días:** sin eventos registrados.
- **Tipos:** Inundación (5), Deslizamiento (3), Erosión hídrica (2), Aluvión (1), Hundimiento (1).
- **Afectación reportada en la temporada:** 93 personas afectadas o damnificadas, 31 viviendas afectadas o destruidas, 2 fallecidos. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 12 de 12 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 26,8 km² |
| Edificaciones (Overture) | 1 118 |
| Ya en OSM | 3 (0 %) |
| **Por mapear** | **1 115** |
| Sin vía de OSM a menos de 100 m | 192 (17 %) |
| Vías y caminos en OSM | 38,9 km + 0,9 km |
| Ríos, esteros y canales en OSM | 20,1 km |
| Escuelas · salud · puentes en OSM | 5 · 0 · 1 |

## Propuesta

- **Edificaciones:** unas 1 115 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 17 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#14458](https://tasks.hotosm.org/projects/14458) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, a 4,2 km.
- [#14457](https://tasks.hotosm.org/projects/14457) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, a 4,2 km.
- [#14459](https://tasks.hotosm.org/projects/14459) SISMO-ECUADOR — archivado, 24 % mapeado, actualizado 2023-09, a 4,2 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 63 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019 | `NVI_B1A_C_25CM_RGB` | 25 cm | 6 % | igm2019 |
| 2017 | `GUALLETURO-PIJILI (S7_BLOQUE1)_RGB` | — | 57 % | igm2017 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm2017/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`NVI_B1A_C_25CM_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=NVI_B1A_C_25CM_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`GUALLETURO-PIJILI (S7_BLOQUE1)_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2017/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=GUALLETURO-PIJILI%20%28S7_BLOQUE1%29_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-11-22 | Inundación | Varios Sectores | SNGR (NINO_2167) |
| 2026-11-22 | Inundación | Unidad Educativa Luz y Guia | SNGR (NINO_2165) |
| 2026-11-18 | Aluvión (Flujos) | Tres Banderas, San Vicente | SNGR (NINO_1978) |
| 2026-11-18 | Erosión Hídrica | La Iberia | SNGR (NINO_1975) |
| 2026-10-29 | Deslizamiento | San Antonio de Paguancay | SNGR (NINO_1207) |
| 2026-10-25 | Deslizamiento | Vía Bella rica - Carmen de Pijili | SNGR (NINO_938) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
