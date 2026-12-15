# Colonche (Santa Elena, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 7 de 20 · lista de preparación: puesto 18 de 28 · código DPA 240152

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 12 eventos en 7 semanas distintas (SNGR: 12, prensa: 9); el último, el 2026-12-05.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Inundación (15), Lluvias intensas (3), Hundimiento (2), Erosión hídrica (1).
- **Afectación reportada en la temporada:** 1 140 personas afectadas o damnificadas, 343 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 12 de 12 eventos de la SNGR cumplen su criterio de El Niño; 5 de 9 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 24,9 km² | 13,3 km² |
| Edificaciones (Overture) | 7 209 | 4 545 |
| Ya en OSM | 57 (1 %) | 5 (0 %) |
| **Por mapear** | **7 152** | **4 540** |
| Sin vía de OSM a menos de 100 m | 285 (4 %) | 204 (4 %) |
| Vías y caminos en OSM | 104,7 km + 4,4 km | 58,8 km + 1,0 km |
| Ríos, esteros y canales en OSM | 12,5 km | 6,8 km |
| Escuelas · salud · puentes en OSM | 4 · 2 · 1 | 1 · 1 · 1 |

## Propuesta

- **Edificaciones:** unas 7 152 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): la cubre el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2014 | `santa_elena_2014` | — | 100 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`santa_elena_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=santa_elena_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-05 | Hundimiento | Vía a la comuna Ayangue | SNGR (NINO_2861) |
| 2026-12-04 | Inundación | Varias Comunas: Ayangue, Palmar, MonteVerde, San Marcos | SNGR (NINO_2760) |
| 2026-11-30 | Hundimiento | Comuna Palmar: Vía E15 Playa Rosada | SNGR (NINO_2572) |
| 2026-11-26 | Inundación | Salanguillo | SNGR (NINO_2401) |
| 2026-11-25 | Inundación | Ayangue | SNGR (NINO_2330) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
