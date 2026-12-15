# Manglaralto (Santa Elena, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 12 de 20 · lista de preparación: puesto 2 de 28 · código DPA 240154

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 32 eventos en 10 semanas distintas (SNGR: 32, prensa: 8); el último, el 2026-12-12.
- **Últimos 21 días:** 16 eventos.
- **Tipos:** Inundación (26), Deslizamiento (8), Lluvias intensas (4), Tormenta eléctrica (2), Hundimiento (2).
- **Afectación reportada en la temporada:** 3 387 personas afectadas o damnificadas, 884 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 32 de 32 eventos de la SNGR cumplen su criterio de El Niño; 5 de 8 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 37,0 km² | 22,4 km² |
| Edificaciones (Overture) | 8 916 | 7 429 |
| Ya en OSM | 280 (3 %) | 259 (4 %) |
| **Por mapear** | **8 636** | **7 170** |
| Sin vía de OSM a menos de 100 m | 211 (2 %) | 150 (2 %) |
| Vías y caminos en OSM | 177,7 km + 17,7 km | 131,4 km + 11,1 km |
| Ríos, esteros y canales en OSM | 26,5 km | 14,4 km |
| Escuelas · salud · puentes en OSM | 14 · 3 · 12 | 12 · 3 · 9 |

## Propuesta

- **Edificaciones:** unas 8 636 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, a 3,9 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2020-12-01 | `otf_uxp_20201201_rio_blanco_40cm_5k` | 40 cm | 37 % | toma2020 |
| 2014 | `santa_elena_2014` | — | 100 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20201201_rio_blanco_40cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20201201_rio_blanco_40cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-12 | Inundación | Tigrillo | SNGR (NINO_3066) |
| 2026-12-12 | Inundación | Comuna Montañita | SNGR (NINO_3065) |
| 2026-12-09 | Inundación | Varias Comunas: La Entrada, Libertador Bolívar, La Rinconada | SNGR (NINO_3020) |
| 2026-12-09 | Hundimiento | Comuna La Entrada, Recinto La Rinconada | SNGR (NINO_3011) |
| 2026-12-09 | Deslizamiento | E15 (Ruta del Spondylus), Comuna La Entrada (Límite provincial con Manabí) | SNGR (NINO_3001) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
