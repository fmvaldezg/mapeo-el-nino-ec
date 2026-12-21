# Pimocha (Babahoyo, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 1 de 32 · código DPA 120154

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 21 eventos en 9 semanas distintas (SNGR: 21, prensa: 3); el último, el 2026-12-19.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (19), Vendaval (5), Hundimiento (1).
- **Afectación reportada en la temporada:** 13 939 personas afectadas o damnificadas, 661 viviendas afectadas o destruidas, 1 fallecido. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 21 de 21 eventos de la SNGR cumplen su criterio de El Niño; 2 de 3 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 37,6 km² |
| Edificaciones (Overture) | 2 659 |
| Ya en OSM | 76 (3 %) |
| **Por mapear** | **2 583** |
| Sin vía de OSM a menos de 100 m | 342 (13 %) |
| Vías y caminos en OSM | 80,3 km + 3,8 km |
| Ríos, esteros y canales en OSM | 33,0 km |
| Escuelas · salud · puentes en OSM | 0 · 0 · 15 |

## Propuesta

- **Edificaciones:** unas 2 583 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 13 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- Se quitaron del área 0,1 km² ya cubiertos por proyectos recientes del Tasking Manager.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#57696](https://tasks.hotosm.org/projects/57696) Mapatón Regional 2026 Ecuador Babahoyo 3 — publicado, 100 % mapeado, actualizado 2026-08, toca el área.
- [#57659](https://tasks.hotosm.org/projects/57659) Mapatón Regional 2026 Ecuador Babahoyo 2 — publicado, 100 % mapeado, actualizado 2026-08, toca el área.
- [#57658](https://tasks.hotosm.org/projects/57658) Mapatón Regional 2026 Ecuador Babahoyo — publicado, 100 % mapeado, actualizado 2026-08, toca el área.
- [#57660](https://tasks.hotosm.org/projects/57660) Mapatón Regional 2026 Ecuador Baquerizo Jujan — publicado, 100 % mapeado, actualizado 2026-12, a 3,9 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2025-04-19 | `otf_uem3_20250419_09_jujan_20cm_5k` | 20 cm | 45 % | toma2025 |
| 2024-09-02 | `otf_uem3_20240902_san_juan_30cm_5k` | 30 cm | 17 % | toma2024 |
| 2016 | `babahoyo_pueblo_viejo` | — | 91 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2025/wms`, `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20250419_09_jujan_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2025/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20250419_09_jujan_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20240902_san_juan_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240902_san_juan_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`babahoyo_pueblo_viejo`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=babahoyo_pueblo_viejo&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 5 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-19 | Inundación | JORGE YÁNEZ CASTRO 1,JORGE YÁNEZ CASTRO 2, NUEVA ESPERANZA | SNGR (NINO_3360) |
| 2026-12-05 | Vendaval | RCTO. LA QUINTANA | SNGR (NINO_2922) |
| 2026-11-30 | Inundación | RCTO. LAS CONCHAS, EL AROMO, RÍO BABAHOYO | SNGR (NINO_2645) |
| 2026-11-30 | Hundimiento | LA CHORRERA VIA E-25, FLOR DE RÍO, SAN FERNANDO, MARUJITA | SNGR (NINO_2608) |
| 2026-11-28 | Inundación | RCTO. SAN FERNANDO, COLORADO DEL RIO, LAS MARGARITAS.  RÍO BABAHOYO | SNGR (NINO_2588) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
