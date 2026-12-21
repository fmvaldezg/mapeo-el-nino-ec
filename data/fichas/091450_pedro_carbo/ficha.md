# Pedro Carbo (Pedro Carbo, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 14 de 23 · recurrentes: puesto 24 de 32 · código DPA 091450

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 27 eventos en 14 semanas distintas (SNGR: 27, prensa: 0); el último, el 2026-12-16.
- **Últimos 21 días:** 5 eventos.
- **Tipos:** Inundación (18), Lluvias intensas (3), Exceso de humedad (3), Vendaval (2), Hundimiento (1).
- **Afectación reportada en la temporada:** 3 605 personas afectadas o damnificadas, 900 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 26 de 27 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 52,1 km² | 14,3 km² |
| Edificaciones (Overture) | 7 254 | 5 357 |
| Ya en OSM | 99 (1 %) | 6 (0 %) |
| **Por mapear** | **7 155** | **5 351** |
| Sin vía de OSM a menos de 100 m | 523 (7 %) | 136 (2 %) |
| Vías y caminos en OSM | 107,6 km + 8,5 km | 65,5 km + 1,6 km |
| Ríos, esteros y canales en OSM | 40,1 km | 10,3 km |
| Escuelas · salud · puentes en OSM | 12 · 2 · 8 | 5 · 1 · 2 |

## Propuesta

- **Edificaciones:** unas 7 155 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- Se quitaron del área 1,5 km² ya cubiertos por proyectos recientes del Tasking Manager.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35812](https://tasks.hotosm.org/projects/35812) Mapatón Nacional Ecuador Pedro Carbo Guayas — archivado, 100 % mapeado, actualizado 2025-12, toca el área.
- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2025-08-21 | `otf_uem3_20250821_09_la_estacada_20cm_5k` | 20 cm | 58 % | toma2025 |
| 2025-08-21 | `otf_uem3_20250821_09_valle_de_la_virgen_20cm_5k` | 20 cm | 51 % | toma2025 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2025/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20250821_09_la_estacada_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250821_09_la_estacada_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20250821_09_valle_de_la_virgen_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250821_09_valle_de_la_virgen_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 19 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-16 | Inundación | Varios Sectores (Recinto 2 bocas, San Jacinto y Baquedano) | SNGR (NINO_3218) |
| 2026-12-07 | Inundación | Recinto Las Mercedes | SNGR (NINO_3001) |
| 2026-12-04 | Inundación | Recinto Caña Brava | SNGR (NINO_2819) |
| 2026-12-04 | Inundación | Recinto Villao | SNGR (NINO_2818) |
| 2026-12-02 | Inundación | Mis Ensueños | SNGR (NINO_2707) |
| 2026-11-25 | Inundación | Recinto San José | SNGR (NINO_2402) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
