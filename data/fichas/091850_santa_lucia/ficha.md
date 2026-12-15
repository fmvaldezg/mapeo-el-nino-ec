# Santa Lucía (Santa Lucía, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 9 de 28 · código DPA 091850

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 27 eventos en 11 semanas distintas (SNGR: 27, prensa: 0); el último, el 2026-12-05.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (20), Lluvias intensas (2), Exceso de humedad (2), Caídas (1), Hundimiento (1).
- **Afectación reportada en la temporada:** 1 369 personas afectadas o damnificadas, 363 viviendas afectadas o destruidas, 1 fallecido. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 24 de 27 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 58,9 km² |
| Edificaciones (Overture) | 5 159 |
| Ya en OSM | 11 (0 %) |
| **Por mapear** | **5 148** |
| Sin vía de OSM a menos de 100 m | 829 (16 %) |
| Vías y caminos en OSM | 122,0 km + 3,7 km |
| Ríos, esteros y canales en OSM | 15,2 km |
| Escuelas · salud · puentes en OSM | 5 · 2 · 6 |

## Propuesta

- **Edificaciones:** unas 5 148 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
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

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 96 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2026-04-24 | `otf_uem3_20260424_09_daule_20cm_5k` | 20 cm | 35 % | toma2026 |
| 2025-05-02 | `otf_uem3_20250502_09_palestina_20cm_5k` | 20 cm | 67 % | toma2025 |
| 2025-05-02 | `otf_uem3_20250502_09_chonana_vieja_20cm_5k` | 20 cm | 47 % | toma2025 |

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
| 2026-12-05 | Inundación | Av. Malecón y calle Simón Bolívar - Recinto La Judith | SNGR (NINO_2822) |
| 2026-11-27 | Inundación | Varios sectores (Riveras del río - playa La Gabarra, San Pedro) | SNGR (NINO_2485) |
| 2026-11-23 | Inundación | Varios sectores (Las Campanas, Los Corosos, Tamarindo, El Salto, Jagual) | SNGR (NINO_2215) |
| 2026-11-22 | Inundación | Recinto la Saiba | SNGR (NINO_2160) |
| 2026-11-20 | Inundación | Varios Sectores ( Callé Jaime Roldós Aguilera,el Morochal, cooperativa 3 de Abril, La Torre de Díos) | SNGR (NINO_2085) |
| 2026-11-16 | Inundación | Varios sectores (Morochol y 3 de abril) | SNGR (NINO_1890) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
