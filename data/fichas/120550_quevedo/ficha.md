# Quevedo (Quevedo, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 21 de 23 · código DPA 120550

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 20 eventos en 9 semanas distintas (SNGR: 20, prensa: 2); el último, el 2026-12-16.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Inundación (16), Deslizamiento (3), Erosión hídrica (1), Hundimiento (1), Movimiento en masa (1).
- **Afectación reportada en la temporada:** 373 personas afectadas o damnificadas, 144 viviendas afectadas o destruidas, 2 fallecidos. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 17 de 20 eventos de la SNGR cumplen su criterio de El Niño; 2 de 2 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 12,4 km² |
| Edificaciones (Overture) | 15 694 |
| Ya en OSM | 1 816 (12 %) |
| **Por mapear** | **13 878** |
| Sin vía de OSM a menos de 100 m | 30 (0 %) |
| Vías y caminos en OSM | 215,2 km + 2,9 km |
| Ríos, esteros y canales en OSM | 4,0 km |
| Escuelas · salud · puentes en OSM | 37 · 20 · 13 |

## Propuesta

- **Edificaciones:** unas 13 878 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1494](https://tasks.hotosm.org/projects/1494) Ecuador - Mt. Cotopaxi, Quevedo — archivado, 22 % mapeado, actualizado 2016-03, toca el área.
- [#1488](https://tasks.hotosm.org/projects/1488) Ecuador - Mt. Cotopaxi DELETE — archivado, 0 % mapeado, actualizado 2016-02, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): la cubre el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019-09-06 | `otf_uxp_20190906_el_porvenir_30cm_5k` | 30 cm | 100 % | toma2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20190906_el_porvenir_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20190906_el_porvenir_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 5 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-16 | Erosión Hídrica | MALECÓN DE QUEVEDO, CERCA AL MERCADO DE MARISCOS | SNGR (NINO_3193) |
| 2026-12-15 | Inundación | BUEN VIVIR , COOP. 20 DE FEBRERO, LA ALBORADA | SNGR (NINO_3185) |
| 2026-12-13 | Inundación | VARIOS SECTORES( LA LORETO, 7 DE OCTUBRE, 24 DE MAYO,  GUAYACAN , SAN CAMILO, SAN CRISTÓBAL, VENUS DEL RÍO) | SNGR (NINO_3141) |
| 2026-12-09 | Inundación | 15 DE NOVIEMBRE | SNGR (NINO_3052) |
| 2026-11-26 | Hundimiento | LA PLAYITA DE JAIME | SNGR (NINO_2422) |
| 2026-11-23 | Deslizamiento | PASANDO RCTO. LA VICTORIA | SNGR (NINO_2226) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
