# Cumandá (Cumandá, Chimborazo)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 8 de 20 · código DPA 061050

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 12 eventos en 3 semanas distintas (SNGR: 12, prensa: 0); el último, el 2026-11-26.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Deslizamiento (6), Aluvión (2), Inundación (2), Lluvias intensas (1), Erosión hídrica (1).
- **Afectación reportada en la temporada:** 52 personas afectadas o damnificadas, 10 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 12 de 12 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 7,5 km² |
| Edificaciones (Overture) | 1 034 |
| Ya en OSM | 4 (0 %) |
| **Por mapear** | **1 030** |
| Sin vía de OSM a menos de 100 m | 139 (13 %) |
| Vías y caminos en OSM | 21,2 km + 0,9 km |
| Ríos, esteros y canales en OSM | 6,9 km |
| Escuelas · salud · puentes en OSM | 2 · 0 · 0 |

## Propuesta

- **Edificaciones:** unas 1 030 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 13 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35781](https://tasks.hotosm.org/projects/35781) Mapatón Nacional Ecuador Bucay Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 2,0 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): la cubre el 71 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2015 | `chillanes_2015` | — | 71 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`chillanes_2015`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=chillanes_2015&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-11-26 | Aluvión (Flujos) | Quebrada de Quilluyacu, Balbanera - Pallatanga - Cumandá [E487] | SNGR (NINO_2397) |
| 2026-11-25 | Deslizamiento | Cruz de Hueso, vía Riobamba - Pallatanga - Guayaquil [E-487] | SNGR (NINO_2368) |
| 2026-11-25 | Inundación | El Cascajal, Unidad Educativa Celso Augusto Rodríguez | SNGR (NINO_2367) |
| 2026-11-25 | Lluvias Intensas | Al Ingreso de Chalguayacu, vía Riobamba - Pallatanga - Guayaquil [E-487] | SNGR (NINO_2358) |
| 2026-11-25 | Deslizamiento | Cruz de Hueso, vía Riobamba - Pallatanga - Guayaquil [E-487] | SNGR (NINO_2325) |
| 2026-11-24 | Deslizamiento | Chalguayacu, vía Riobamba - Pallatanga - Cumandá [E-487] | SNGR (NINO_2251) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
