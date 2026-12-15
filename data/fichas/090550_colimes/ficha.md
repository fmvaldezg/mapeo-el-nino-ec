# Colimes (Colimes, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 16 de 20 · lista de preparación: puesto 19 de 28 · código DPA 090550

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 15 eventos en 6 semanas distintas (SNGR: 15, prensa: 0); el último, el 2026-11-27.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (12), Caídas (2), Hundimiento (1).
- **Afectación reportada en la temporada:** 4 902 personas afectadas o damnificadas, 860 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 15 de 15 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 32,3 km² | 5,4 km² |
| Edificaciones (Overture) | 3 445 | 1 782 |
| Ya en OSM | 4 (0 %) | 4 (0 %) |
| **Por mapear** | **3 441** | **1 778** |
| Sin vía de OSM a menos de 100 m | 371 (11 %) | 74 (4 %) |
| Vías y caminos en OSM | 51,6 km + 7,1 km | 26,3 km + 2,5 km |
| Ríos, esteros y canales en OSM | 12,1 km | 3,7 km |
| Escuelas · salud · puentes en OSM | 1 · 0 · 1 | 1 · 0 · 0 |

## Propuesta

- **Edificaciones:** unas 3 441 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 11 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.
- [#35811](https://tasks.hotosm.org/projects/35811) Mapatón Nacional Ecuador Colimes Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 3,5 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2025-05-07 | `otf_uem3_20250507_09_colimes_20cm_5k` | 20 cm | 72 % | toma2025 |
| 2025-05-02 | `otf_uem3_20250502_09_palestina_20cm_5k` | 20 cm | 42 % | toma2025 |
| 2020-11-12 | `otf_uxp_20201112_colimes_30cm_5k` | 30 cm | 98 % | toma2020 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2025/wms`, `https://www.geoportaligm.gob.ec/orto/toma2020/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20250507_09_colimes_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250507_09_colimes_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20250502_09_palestina_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250502_09_palestina_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20201112_colimes_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20201112_colimes_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 12 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-11-27 | Inundación | Varios sectores (Unión de San Jacinto, San Eduardo, Boquerón) | SNGR (NINO_2478) |
| 2026-11-27 | Inundación | Varios sectores (La Curia, La Elena, Las Cañitas, Santa Clara, Jordan, Bototillo) | SNGR (NINO_2477) |
| 2026-11-20 | Inundación | Varios recintos (Perinao, Jordán y El Silencio) | SNGR (NINO_2097) |
| 2026-11-07 | Hundimiento | Varios sectores (Pozo Hondo, Recinto La Alegría, Centinela, San Antonio) | SNGR (NINO_1641) |
| 2026-11-05 | Inundación | Varios sectores (Mesada de Arriba, Mesada de Abajo, London, Media Banda, María Teresa, Quintero) | SNGR (NINO_1583) |
| 2026-10-20 | Inundación | Varios sectores (Pozo Hondo, Recinto La Alegría, Centinela, San Antonio) Inundación | SNGR (NINO_752) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
