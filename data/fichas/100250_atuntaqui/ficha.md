# Atuntaqui (Antonio Ante, Imbabura)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 17 de 20 · código DPA 100250

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 6 eventos en 4 semanas distintas (SNGR: 6, prensa: 0); el último, el 2026-12-04.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Inundación (5), Deslizamiento (1).
- **Afectación reportada en la temporada:** 59 personas afectadas o damnificadas, 17 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 6 de 6 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 7,5 km² |
| Edificaciones (Overture) | 5 625 |
| Ya en OSM | 31 (1 %) |
| **Por mapear** | **5 594** |
| Sin vía de OSM a menos de 100 m | 108 (2 %) |
| Vías y caminos en OSM | 74,1 km + 0,3 km |
| Ríos, esteros y canales en OSM | 0,3 km |
| Escuelas · salud · puentes en OSM | 6 · 3 · 5 |

## Propuesta

- **Edificaciones:** unas 5 594 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Cauces:** hubo inundaciones y casi no hay ríos, esteros ni canales en OSM dentro del área (`waterway=river`, `stream`, `ditch`, `drain`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1488](https://tasks.hotosm.org/projects/1488) Ecuador - Mt. Cotopaxi DELETE — archivado, 0 % mapeado, actualizado 2016-02, toca el área.
- [#1492](https://tasks.hotosm.org/projects/1492) Ecuador - Mt. Cotopaxi, Ibarra — archivado, 0 % mapeado, actualizado 2016-02, a 0,4 km.
- [#17286](https://tasks.hotosm.org/projects/17286) PREVENTIVE RISK MANAGEMENT MAPATHON 2024 - IBARRA — archivado, 0 % mapeado, actualizado 2026-10, a 6,0 km.
- [#17535](https://tasks.hotosm.org/projects/17535) PREVENTIVE RISK MANAGEMENT MAPATHON 2024 - IBARRA — archivado, 100 % mapeado, actualizado 2025-08, a 6,0 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 95 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2020-11-08 | `otf_uxp_20201108_san_pablo_30cm_5k` | 30 cm | 86 % | toma2020 |
| 2017-10-14 | `antonio_ante_2017_10_14` | — | 94 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20201108_san_pablo_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20201108_san_pablo_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`antonio_ante_2017_10_14`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=antonio_ante_2017_10_14&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-04 | Inundación | El Rosario | SNGR (NINO_2724) |
| 2026-12-04 | Inundación | Cdla. Gangotena- San Luis | SNGR (NINO_2720) |
| 2026-12-01 | Inundación | Atuntaqui-San José | SNGR (NINO_2623) |
| 2026-11-26 | Deslizamiento | Cielo Verde, Piedra Amarilla, Tortugo, Guayllabamba, La Rumiñahui, Plan de Luisas, Las Z (Km 92), Charcos (Km94), El Dorado, vía Golondrinas - Aguagrum [E29] | SNGR (NINO_2383) |
| 2026-11-18 | Inundación | San Luís, Cercado, otros sectores | SNGR (NINO_1980) |
| 2026-10-06 | Inundación | Panamericana Norte [E35], Barrio Centro Oriental, Barrio Central | SNGR (NINO_387) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
