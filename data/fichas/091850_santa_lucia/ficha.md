# Santa Lucía (Santa Lucía, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 12 de 32 · código DPA 091850

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 32 eventos en 12 semanas distintas (SNGR: 32, prensa: 0); el último, el 2026-12-20.
- **Últimos 21 días:** 5 eventos.
- **Tipos:** Inundación (25), Lluvias intensas (2), Exceso de humedad (2), Caídas (1), Hundimiento (1).
- **Afectación reportada en la temporada:** 1 480 personas afectadas o damnificadas, 379 viviendas afectadas o destruidas, 1 fallecido. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 28 de 32 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 65,1 km² |
| Edificaciones (Overture) | 5 738 |
| Ya en OSM | 14 (0 %) |
| **Por mapear** | **5 724** |
| Sin vía de OSM a menos de 100 m | 918 (16 %) |
| Vías y caminos en OSM | 138,0 km + 3,7 km |
| Ríos, esteros y canales en OSM | 19,6 km |
| Escuelas · salud · puentes en OSM | 5 · 2 · 6 |

## Propuesta

- **Edificaciones:** unas 5 724 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 16 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35811](https://tasks.hotosm.org/projects/35811) Mapatón Nacional Ecuador Colimes Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 0,7 km.
- [#35745](https://tasks.hotosm.org/projects/35745) Mapatón Nacional Ecuador Santa Lucía Guayas — archivado, 100 % mapeado, actualizado 2025-11, a 1,1 km.
- [#35778](https://tasks.hotosm.org/projects/35778) Mapatón Nacional Ecuador Palestina Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 3,8 km.
- [#35844](https://tasks.hotosm.org/projects/35844) Mapatón Nacional Ecuador Daule Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 9,7 km.
- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, a 9,9 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 97 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2026-04-24 | `otf_uem3_20260424_09_daule_20cm_5k` | 20 cm | 36 % | toma2026 |
| 2025-05-02 | `otf_uem3_20250502_09_palestina_20cm_5k` | 20 cm | 64 % | toma2025 |
| 2025-05-02 | `otf_uem3_20250502_09_chonana_vieja_20cm_5k` | 20 cm | 49 % | toma2025 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2026/wms`, `https://www.geoportaligm.gob.ec/orto/toma2025/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20260424_09_daule_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2026/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20260424_09_daule_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20250502_09_palestina_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250502_09_palestina_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20250502_09_chonana_vieja_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250502_09_chonana_vieja_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 13 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-20 | Inundación | Recinto La Riveras | SNGR (NINO_3380) |
| 2026-12-18 | Inundación | Varios sectores (sector 3 de Abril, Morochal y Miraflores) | SNGR (NINO_3242) |
| 2026-12-16 | Inundación | San Juan Calle 1 de Octubre | SNGR (NINO_3215) |
| 2026-12-05 | Inundación | Av. Malecón y calle Simón Bolívar - Recinto La Judith | SNGR (NINO_2879) |
| 2026-12-01 | Inundación | Varios sectores (Corral Quemado, Chonana, La Fortuna, Paraíso, El Porvenir, La Graciela) | SNGR (NINO_2649) |
| 2026-11-27 | Inundación | Varios sectores (Riveras del río - playa La Gabarra, San Pedro) | SNGR (NINO_2526) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
