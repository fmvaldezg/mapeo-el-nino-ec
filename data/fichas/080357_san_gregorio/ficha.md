# San Gregorio (Muisne, Esmeraldas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 31 de 32 · código DPA 080357

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 11 eventos en 5 semanas distintas (SNGR: 11, prensa: 7); el último, el 2026-12-18.
- **Últimos 21 días:** 7 eventos.
- **Tipos:** Inundación (17), Deslizamiento (3), Tormenta eléctrica (1).
- **Afectación reportada en la temporada:** 3 600 personas afectadas o damnificadas, 700 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 11 de 11 eventos de la SNGR cumplen su criterio de El Niño; 3 de 7 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 22,1 km² |
| Edificaciones (Overture) | 714 |
| Ya en OSM | 158 (22 %) |
| **Por mapear** | **556** |
| Sin vía de OSM a menos de 100 m | 88 (12 %) |
| Vías y caminos en OSM | 24,4 km + 11,2 km |
| Ríos, esteros y canales en OSM | 16,6 km |
| Escuelas · salud · puentes en OSM | 3 · 0 · 3 |

## Propuesta

- **Edificaciones:** unas 556 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 12 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1805](https://tasks.hotosm.org/projects/1805) M7,8 Earthquake in Ecuador - 16/04/2016: Muisne - Ecuador Geoportal pre-event imagery — archivado, 97 % mapeado, actualizado 2017-10, toca el área.
- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-03-27 | `otf_uem3_20240327_bolivar_20cm_5k` | 20 cm | 58 % | toma2024 |
| 2016 | `Esmeraldas_14` | — | 86 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20240327_bolivar_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240327_bolivar_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`Esmeraldas_14`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=Esmeraldas_14&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 2 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Varios Sectores | SNGR (NINO_3318) |
| 2026-12-18 | Inundación | Varios Sectores | SNGR (NINO_3287) |
| 2026-12-18 | Inundación | Varios Sectores | SNGR (NINO_3286) |
| 2026-12-18 | Deslizamiento | Puerto Nuevo vía E15 | SNGR (NINO_3285) |
| 2026-12-18 | Inundación | Varios sectores | SNGR (NINO_3281) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
