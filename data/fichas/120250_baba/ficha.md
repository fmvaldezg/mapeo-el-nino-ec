# Baba (Baba, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 7 de 28 · código DPA 120250

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 18 eventos en 7 semanas distintas (SNGR: 18, prensa: 0); el último, el 2026-11-24.
- **Últimos 21 días:** 1 eventos.
- **Tipos:** Inundación (16), Vendaval (2).
- **Afectación reportada en la temporada:** 1 969 personas afectadas o damnificadas, 979 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 18 de 18 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 27,3 km² |
| Edificaciones (Overture) | 3 634 |
| Ya en OSM | 3 (0 %) |
| **Por mapear** | **3 631** |
| Sin vía de OSM a menos de 100 m | 409 (11 %) |
| Vías y caminos en OSM | 69,8 km + 5,3 km |
| Ríos, esteros y canales en OSM | 24,8 km |
| Escuelas · salud · puentes en OSM | 1 · 2 · 5 |

## Propuesta

- **Edificaciones:** unas 3 631 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 11 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#57696](https://tasks.hotosm.org/projects/57696) Mapatón Regional 2026 Ecuador Babahoyo 3 — publicado, 100 % mapeado, actualizado 2026-08, a 4,8 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): la cubre el 37 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2026-04-17 | `otf_uem3_20260417_12_la_paila_20cm_5k` | 20 cm | 37 % | toma2026 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2026/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20260417_12_la_paila_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2026/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20260417_12_la_paila_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 5 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-11-24 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA BENJAMÍN ROSALES ASPIAZU | SNGR (NINO_2267) |
| 2026-11-23 | Inundación | ESCUELA DE EDUCACION BASICA MERCEDES MOLINA | SNGR (NINO_2179) |
| 2026-11-23 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA CESAR ERNESTO MEDINA SALINAS, ESCUELA DE EDUCACIÓN BÁSICA MERCEDES MOLINA, ESCUELA DE EDUCACIÓN BÁSICA BENJAMÍN ROSALES ASPIAZU | SNGR (NINO_2178) |
| 2026-11-19 | Vendaval | RCTO. SIERRA MAESTRA | SNGR (NINO_2018) |
| 2026-11-19 | Inundación | ESCUELA DE EDUCACION BASICA NAHIN ISAIAS BARQUET, ESCUELA D EDUCACION BASICA 24 DE MAYO, UNIDAD EDUCATIVA LOS ANGELES, ESCUELA DE EDUCACION BASICA PAULO FREIRE, ESCUELA DE EDUCACION BASICA CARCHI, ESCUELA DE EDUCACION BASICA MARTIN FIERRO, ESCUELA DE EDUCACION BASICA JUAN JAVIER ESPINOZA, UNIDAD EDUCATIVA LEONIDAS PLAZA GUTIERREZ, ESCUELA DE EDUCACION BASICA BRASIL, UNIDAD EDUCATIVA 23 DE JUNIO, CENTRO DE EDUCACION INICIAL AMARILIS SANDOYA CEPEDA, ESCUELA DE EDUCACION BASICA MIGUEL DE CERVANTES, INSTITUCION EDUCATIVA ESPECIALIZADA EL SOL SALE PARA TODOS | SNGR (NINO_1998) |
| 2026-11-19 | Inundación | INSTITUCIÓN EDUCATIVA ESPECIALIZADA EL SOL SALE PARA TODOS, ESCUELA DE EDUCACIÓN BÁSICA MIGUEL DE CERVANTES, CENTRO DE EDUCACIÓN INICIAL AMARILIS SANDOYA CEPEDA, UNIDAD EDUCATIVA 23 DE JUNIO, ESCUELA DE EDUCACIÓN BÁSICA BRASIL, UNIDAD EDUCATIVA LEÓNIDAS PLAZA GUTIÉRREZ, ESCUELA DE EDUCACIÓN BÁSICA JUAN JAVIER ESPINOZA, ESCUELA DE EDUCACIÓN BÁSICA MARTIN FIERRO, ESCUELA DE EDUCACIÓN BÁSICA CARCHI, ESCUELA DE EDUCACIÓN BÁSICA PAULO FREIRE, UNIDAD EDUCATIVA LOS ÁNGELES, ESCUELA DE EDUCACIÓN BÁSICA NAHIN ISAÍAS BARQUET, ESCUELA DE EDUCACIÓN BÁSICA BENJAMÍN ROSALES ASPIAZU, ESCUELA DE EDUCACIÓN BÁSICA 24 DE MAYO | SNGR (NINO_1995) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
