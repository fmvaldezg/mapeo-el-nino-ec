# Tenguel (Guayaquil, Guayas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 29 de 32 · código DPA 090158

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 12 eventos en 8 semanas distintas (SNGR: 11, prensa: 12); el último, el 2026-12-20.
- **Últimos 21 días:** 1 eventos.
- **Tipos:** Inundación (25), Lluvias intensas (2), Tormenta eléctrica (2), Oleaje o aguaje (1), Crecida súbita (1).
- **Afectación reportada en la temporada:** 2 232 personas afectadas o damnificadas, 544 viviendas afectadas o destruidas, 2 fallecidos. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 10 de 11 eventos de la SNGR cumplen su criterio de El Niño; 10 de 12 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 11,6 km² |
| Edificaciones (Overture) | 2 438 |
| Ya en OSM | 370 (15 %) |
| **Por mapear** | **2 068** |
| Sin vía de OSM a menos de 100 m | 80 (3 %) |
| Vías y caminos en OSM | 41,0 km + 0,1 km |
| Ríos, esteros y canales en OSM | 9,8 km |
| Escuelas · salud · puentes en OSM | 5 · 2 · 7 |

## Propuesta

- **Edificaciones:** unas 2 068 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#14458](https://tasks.hotosm.org/projects/14458) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, toca el área.
- [#14457](https://tasks.hotosm.org/projects/14457) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, toca el área.
- [#14459](https://tasks.hotosm.org/projects/14459) SISMO-ECUADOR — archivado, 24 % mapeado, actualizado 2023-09, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2026-03-05 | `otf_uem3_20260305_09_san_francisco_20cm_5k` | 20 cm | 85 % | toma2026 |
| 2026-02-27 | `otf_uem3_20260227_09_balao_20cm_5k` | 20 cm | 73 % | toma2026 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2026/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20260305_09_san_francisco_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2026/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20260305_09_san_francisco_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uem3_20260227_09_balao_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2026/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20260227_09_balao_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 6 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Calle Comercial, Calle 12 de Julio, Calle 9 de Octubre, 24 de mayo, Virgen del Cisne, Calle Sucre | SNGR (NINO_3241) |
| 2026-11-21 | Inundación | Varios sectores( Calle 12 de Julio, 9 de Octubre, calle sucre 24 de Mayo, 10 de Agosto, Malecon de Tenguel) | SNGR (NINO_2158) |
| 2026-11-17 | Inundación | Varios sectores (Las Abana, Estados Unidos y La Abejita) | SNGR (NINO_1945) |
| 2026-11-13 | Inundación | Varios sectores (Calles 12 de Julio, 9 de Octubre, 24 de Mayo, calle Sucre, Chiriboga Parra, Virgen del Cisne y 10 de Agosto, Ciudadela Guayaquil) | SNGR (NINO_1823) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
