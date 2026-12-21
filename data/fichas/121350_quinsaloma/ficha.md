# Quinsaloma (Quinsaloma, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 15 de 32 · código DPA 121350

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 11 eventos en 8 semanas distintas (SNGR: 11, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 3 eventos.
- **Tipos:** Inundación (6), Vendaval (2), Erosión hídrica (1), Deslizamiento (1), Tormenta eléctrica (1).
- **Afectación reportada en la temporada:** 804 personas afectadas o damnificadas, 256 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 10 de 11 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 18,5 km² |
| Edificaciones (Overture) | 2 365 |
| Ya en OSM | 1 (0 %) |
| **Por mapear** | **2 364** |
| Sin vía de OSM a menos de 100 m | 162 (7 %) |
| Vías y caminos en OSM | 49,3 km + 2,4 km |
| Ríos, esteros y canales en OSM | 7,2 km |
| Escuelas · salud · puentes en OSM | 4 · 2 · 1 |

## Propuesta

- **Edificaciones:** unas 2 364 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1488](https://tasks.hotosm.org/projects/1488) Ecuador - Mt. Cotopaxi DELETE — archivado, 0 % mapeado, actualizado 2016-02, toca el área.
- [#1494](https://tasks.hotosm.org/projects/1494) Ecuador - Mt. Cotopaxi, Quevedo — archivado, 22 % mapeado, actualizado 2016-03, a 4,2 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-10-08 | `otf_uem3_20241008_valencia_20cm_5k` | 20 cm | 69 % | toma2024 |
| 2019-09-06 | `otf_uxp_20190906_mocache_50cm_25k` | 50 cm | 10 % | toma2019 |
| 2018 | `TA-3-14CM_BLOQUE_2_RGB` | 14 cm | 22 % | igm2018 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/toma2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm2018/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20241008_valencia_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20241008_valencia_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20190906_mocache_50cm_25k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20190906_mocache_50cm_25k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`TA-3-14CM_BLOQUE_2_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2018/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=TA-3-14CM_BLOQUE_2_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Erosión Hídrica | RCTO. ISLA DE BARBONES, RÍO UMBE | SNGR (NINO_3298) |
| 2026-12-07 | Vendaval | RCT CHIPE | SNGR (NINO_3005) |
| 2026-12-04 | Inundación | RCTO. SAN VICENTE, RÍO GALOPE | SNGR (NINO_2772) |
| 2026-11-23 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA 1 DE MAYO, ESCUELA DE EDUCACION BASICA ALEJANDRO HUMBOLDT, ESCUELA DE EDUCACION BASICA BAÑOS | SNGR (NINO_2215) |
| 2026-11-23 | Deslizamiento | EL GUABITO | SNGR (NINO_2208) |
| 2026-11-22 | Inundación | RCTO. FRUTA DE PAN, SAN VICENTE, ORO VERDE, SAN GABRIEL, EL CERRITO , RÍO CALOPE | SNGR (NINO_2166) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
