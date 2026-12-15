# Molleturo (Cuenca, Azuay)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 5 de 20 · lista de preparación: puesto 15 de 28 · código DPA 010157

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 20 eventos en 10 semanas distintas (SNGR: 20, prensa: 4); el último, el 2026-12-09.
- **Últimos 21 días:** 7 eventos.
- **Tipos:** Deslizamiento (15), Inundación (6), Otro (2), Lluvias intensas (1).
- **Afectación reportada en la temporada:** 153 personas afectadas o damnificadas, 22 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 20 de 20 eventos de la SNGR cumplen su criterio de El Niño; 2 de 4 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 37,0 km² | 13,6 km² |
| Edificaciones (Overture) | 1 707 | 343 |
| Ya en OSM | 15 (1 %) | 4 (1 %) |
| **Por mapear** | **1 692** | **339** |
| Sin vía de OSM a menos de 100 m | 284 (17 %) | 152 (44 %) |
| Vías y caminos en OSM | 59,1 km + 3,9 km | 12,8 km + 0,0 km |
| Ríos, esteros y canales en OSM | 14,7 km | 2,4 km |
| Escuelas · salud · puentes en OSM | 5 · 0 · 5 | 1 · 0 · 2 |

## Propuesta

- **Edificaciones:** unas 1 692 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 17 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 65 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2020-11-25 | `otf_uxp_20201125_miguir_30cm_5k` | 30 cm | 25 % | toma2020 |
| 2017 | `GUALLETURO-PIJILI (S7_BLOQUE1)_RGB` | — | 23 % | igm2017 |
| — | `NV-D3` | — | 30 % | proyecto_sigtierras |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/igm2017/wms`, `https://www.geoportaligm.gob.ec/orto/proyecto_sigtierras/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20201125_miguir_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20201125_miguir_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`GUALLETURO-PIJILI (S7_BLOQUE1)_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2017/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=GUALLETURO-PIJILI%20%28S7_BLOQUE1%29_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`NV-D3`:

```
https://www.geoportaligm.gob.ec/orto/proyecto_sigtierras/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=NV-D3&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-09 | Inundación | Lateral margen derecha cerca al puente vía a Putucay | SNGR (NINO_3003) |
| 2026-12-09 | Deslizamiento | Campo Alegre | SNGR (NINO_2996) |
| 2026-12-05 | Inundación | Luz de América | SNGR (NINO_2884) |
| 2026-12-05 | Deslizamiento | Km 92 Vía Cuenca-Molleturo | SNGR (NINO_2794) |
| 2026-12-04 | Inundación | Estero Piedras | SNGR (NINO_2786) |

Solo se listan los eventos de la SNGR. Los reportados por la prensa se cuentan en «Por qué», pero no se publican uno por uno.

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
