# Balsapamba (San Miguel, Bolívar)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 16 de 23 · recurrentes: puesto 20 de 32 · código DPA 020551

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 27 eventos en 9 semanas distintas (SNGR: 27, prensa: 2); el último, el 2026-12-18.
- **Últimos 21 días:** 9 eventos.
- **Tipos:** Deslizamiento (16), Aluvión (7), Hundimiento (3), Inundación (2), Erosión hídrica (1).
- **Afectación reportada en la temporada:** 93 personas afectadas o damnificadas, 23 viviendas afectadas o destruidas, 1 fallecido. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 27 de 27 eventos de la SNGR cumplen su criterio de El Niño; 0 de 2 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 30,8 km² | 19,1 km² |
| Edificaciones (Overture) | 1 236 | 899 |
| Ya en OSM | 9 (1 %) | 9 (1 %) |
| **Por mapear** | **1 227** | **890** |
| Sin vía de OSM a menos de 100 m | 180 (15 %) | 98 (11 %) |
| Vías y caminos en OSM | 54,5 km + 3,0 km | 31,9 km + 2,4 km |
| Ríos, esteros y canales en OSM | 13,8 km | 10,4 km |
| Escuelas · salud · puentes en OSM | 3 · 1 · 3 | 3 · 1 · 3 |

## Propuesta

- **Edificaciones:** unas 1 227 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 15 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

No hay ortofotos del IGM publicadas que cubran el área (catálogo del 2026-12-21). Usar las imágenes que ofrece el editor.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Deslizamiento | sector: Huilloloma Alto, vía San Miguel - Balsapamba [E491] | SNGR (NINO_3350) |
| 2026-12-18 | Aluvión (Flujos) | Sector Chaupiyacu, vía San Miguel-Balsapamba | SNGR (NINO_3336) |
| 2026-12-18 | Deslizamiento | Las Peñas, vía San Miguel-Balsapamba [E-491] | SNGR (NINO_3335) |
| 2026-12-18 | Deslizamiento | Alungoto - vía Las Guardias-Balsapamba [E491] | SNGR (NINO_3334) |
| 2026-12-18 | Deslizamiento | La Florida | SNGR (NINO_3333) |
| 2026-12-18 | Aluvión (Flujos) | La Seiba, vía Balsapamba - Montalvo [E-491] | SNGR (NINO_3332) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
