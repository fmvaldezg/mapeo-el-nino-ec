# Salango (Puerto López, Manabí)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 10 de 20 · lista de preparación: puesto 24 de 28 · código DPA 131952

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 11 eventos en 6 semanas distintas (SNGR: 11, prensa: 2); el último, el 2026-12-09.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Inundación (7), Lluvias intensas (3), Deslizamiento (2), Hundimiento (1), Aluvión (1).
- **Afectación reportada en la temporada:** 466 personas afectadas o damnificadas, 97 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 11 de 11 eventos de la SNGR cumplen su criterio de El Niño; 2 de 2 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 17,8 km² | 12,5 km² |
| Edificaciones (Overture) | 1 704 | 981 |
| Ya en OSM | 71 (4 %) | 71 (7 %) |
| **Por mapear** | **1 633** | **910** |
| Sin vía de OSM a menos de 100 m | 52 (3 %) | 30 (3 %) |
| Vías y caminos en OSM | 56,4 km + 3,6 km | 36,6 km + 1,6 km |
| Ríos, esteros y canales en OSM | 10,0 km | 3,5 km |
| Escuelas · salud · puentes en OSM | 1 · 2 · 2 | 1 · 2 · 2 |

## Propuesta

- **Edificaciones:** unas 1 633 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 28 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2020-12-01 | `otf_uxp_20201201_rio_blanco_40cm_5k` | 40 cm | 9 % | toma2020 |
| 2014 | `santa_elena_2014` | — | 27 % | igm |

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
| 2026-12-09 | Inundación | Varios sectores | SNGR (NINO_3017) |
| 2026-12-09 | Hundimiento | Ayampe, Vía Puerto Lopez - Santa Elena [E15] | SNGR (NINO_2987) |
| 2026-12-08 | Deslizamiento | Vía E15, Las Núñez - La Rinconada | SNGR (NINO_2972) |
| 2026-12-08 | Inundación | Ayampe, Las  cabañas de Ayampe, Rio chico | SNGR (NINO_2971) |
| 2026-11-24 | Lluvias Intensas | Salango -rio Chico | SNGR (NINO_2280) |
| 2026-11-24 | Deslizamiento | Los Cinco Cerros, via Puerto Lopez ruta del Spondilus [E-15] | SNGR (NINO_2266) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
