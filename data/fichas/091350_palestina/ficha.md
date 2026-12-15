# Palestina (Palestina, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 16 de 28 · código DPA 091350

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 23 eventos en 10 semanas distintas (SNGR: 23, prensa: 0); el último, el 2026-12-02.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (18), Caídas (2), Lluvias intensas (2), Vendaval (1).
- **Afectación reportada en la temporada:** 2 687 personas afectadas o damnificadas, 605 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 22 de 23 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 41,4 km² |
| Edificaciones (Overture) | 4 304 |
| Ya en OSM | 14 (0 %) |
| **Por mapear** | **4 290** |
| Sin vía de OSM a menos de 100 m | 473 (11 %) |
| Vías y caminos en OSM | 81,6 km + 4,8 km |
| Ríos, esteros y canales en OSM | 20,2 km |
| Escuelas · salud · puentes en OSM | 8 · 3 · 1 |

## Propuesta

- **Edificaciones:** unas 4 290 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 11 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- Se quitaron del área 0,7 km² ya cubiertos por proyectos recientes del Tasking Manager.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35778](https://tasks.hotosm.org/projects/35778) Mapatón Nacional Ecuador Palestina Guayas — archivado, 100 % mapeado, actualizado 2025-12, toca el área.
- [#35811](https://tasks.hotosm.org/projects/35811) Mapatón Nacional Ecuador Colimes Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 0,9 km.
- [#35745](https://tasks.hotosm.org/projects/35745) Mapatón Nacional Ecuador Santa Lucía Guayas — archivado, 100 % mapeado, actualizado 2025-11, a 6,4 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): la cubre el 98 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2025-05-02 | `otf_uem3_20250502_09_palestina_20cm_5k` | 20 cm | 98 % | toma2025 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2025/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20250502_09_palestina_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250502_09_palestina_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 11 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-02 | Inundación | Recinto Macul | SNGR (NINO_2635) |
| 2026-11-25 | Inundación | Varios sectores (El Pijio y El Carmen) | SNGR (NINO_2309) |
| 2026-11-19 | Inundación | Varios sectores (La Corona, Las Abras, Macul y San Jacinto) | SNGR (NINO_2008) |
| 2026-11-15 | Inundación | Varios sectores (Macul de Abajo y Las Abras ) | SNGR (NINO_1857) |
| 2026-11-12 | Inundación | Barrio San Ramón | SNGR (NINO_1786) |
| 2026-11-09 | Inundación | Varios sectores | SNGR (NINO_1692) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
