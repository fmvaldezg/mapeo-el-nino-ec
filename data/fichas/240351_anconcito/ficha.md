# Anconcito (Salinas, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 7 de 23 · código DPA 240351

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 10 eventos en 5 semanas distintas (SNGR: 10, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 5 eventos.
- **Tipos:** Inundación (6), Deslizamiento (2), Lluvias intensas (2).
- **Afectación reportada en la temporada:** 451 personas afectadas o damnificadas, 100 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 10 de 10 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 5,0 km² |
| Edificaciones (Overture) | 4 194 |
| Ya en OSM | 6 (0 %) |
| **Por mapear** | **4 188** |
| Sin vía de OSM a menos de 100 m | 24 (1 %) |
| Vías y caminos en OSM | 50,0 km + 0,8 km |
| Ríos, esteros y canales en OSM | 1,1 km |
| Escuelas · salud · puentes en OSM | 6 · 0 · 0 |

## Propuesta

- **Edificaciones:** unas 4 188 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): la cubre el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019 | `SALINAS` | — | 100 % | igm2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`SALINAS`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=SALINAS&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 4 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Varios Barrios: las lomas, Manabi, 2 de febrero, 20 de marzo, barrio  Gonzalo Chávez Sector las terraza,  Carmen Buchelli | SNGR (NINO_3263) |
| 2026-12-13 | Deslizamiento | Puerto de Anconcito | SNGR (NINO_3154) |
| 2026-12-13 | Inundación | Varios Barrios: las lomas, Manabi, 2 de febrero, 20 de marzo, barrio  Gonzalo Chávez Sector las terraza,  Carmen Buchelli | SNGR (NINO_3152) |
| 2026-12-13 | Deslizamiento | Malecón la Fragata | SNGR (NINO_3142) |
| 2026-12-09 | Inundación | Varios Barrios: Luis Cadena, Las lomas, 5 de Junio, 20 de Marzo, Terrazas, Balcón Encantado, 2 de Febrero, Luis Celleri, Las Peñas | SNGR (NINO_3093) |
| 2026-11-27 | Lluvias Intensas | Puerto de Anconcito | SNGR (NINO_2521) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
