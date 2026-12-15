# Chanduy (Santa Elena, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 14 de 28 · código DPA 240153

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 16 eventos en 7 semanas distintas (SNGR: 16, prensa: 5); el último, el 2026-12-13.
- **Últimos 21 días:** 5 eventos.
- **Tipos:** Inundación (16), Hundimiento (2), Otro (1), Lluvias intensas (1), Hundimiento o socavamiento (1).
- **Afectación reportada en la temporada:** 134 personas afectadas o damnificadas, 21 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 16 de 16 eventos de la SNGR cumplen su criterio de El Niño; 4 de 5 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 29,4 km² |
| Edificaciones (Overture) | 3 033 |
| Ya en OSM | 1 (0 %) |
| **Por mapear** | **3 032** |
| Sin vía de OSM a menos de 100 m | 229 (8 %) |
| Vías y caminos en OSM | 68,3 km + 5,1 km |
| Ríos, esteros y canales en OSM | 12,8 km |
| Escuelas · salud · puentes en OSM | 1 · 1 · 7 |

## Propuesta

- **Edificaciones:** unas 3 032 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#15524](https://tasks.hotosm.org/projects/15524) Mapatón preventivo de Gestión de riesgo : Guayaquil Ecuador — archivado, 100 % mapeado, actualizado 2023-12, a 2,7 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019-08-15 | `otf_iq180_20190815_chanduy_bq22_30cm_5k` | 30 cm | 20 % | toma2019 |
| 2016 | `santa_elena_cerecita` | — | 11 % | igm |
| 2014 | `santa_elena_2014` | — | 91 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_iq180_20190815_chanduy_bq22_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_iq180_20190815_chanduy_bq22_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_cerecita`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_cerecita&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`santa_elena_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 2 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-13 | Hundimiento | Barrio 25 de Diciembre | SNGR (NINO_3085) |
| 2026-12-04 | Inundación | Barrio Estrella de Mar | SNGR (NINO_2739) |
| 2026-12-04 | Inundación | Varias Comunas: Bajada de Chanduy, Ciénega | SNGR (NINO_2735) |
| 2026-12-03 | Inundación | Comuna Sacachún | SNGR (NINO_2685) |
| 2026-11-27 | Inundación | Vía Buenos Aires - Sacachun | SNGR (NINO_2466) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
