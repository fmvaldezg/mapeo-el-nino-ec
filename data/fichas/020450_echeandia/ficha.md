# Echeandía (Echeandía, Bolívar)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 8 de 23 · recurrentes: puesto 5 de 32 · código DPA 020450

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 39 eventos en 12 semanas distintas (SNGR: 39, prensa: 0); el último, el 2026-12-14.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Inundación (21), Erosión hídrica (8), Deslizamiento (5), Aluvión (4), Hundimiento (1).
- **Afectación reportada en la temporada:** 351 personas afectadas o damnificadas, 105 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 39 de 39 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 72,6 km² | 14,1 km² |
| Edificaciones (Overture) | 3 692 | 439 |
| Ya en OSM | 69 (2 %) | 18 (4 %) |
| **Por mapear** | **3 623** | **421** |
| Sin vía de OSM a menos de 100 m | 364 (10 %) | 77 (18 %) |
| Vías y caminos en OSM | 134,0 km + 8,7 km | 21,1 km + 2,0 km |
| Ríos, esteros y canales en OSM | 51,7 km | 14,6 km |
| Escuelas · salud · puentes en OSM | 24 · 11 · 22 | 2 · 0 · 8 |

## Propuesta

- **Edificaciones:** unas 3 623 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 30 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2021-05-12 | `otf_uxp_20210512_el_limon_30cm_5k` | 30 cm | 8 % | toma2021 |
| 2019-08-12 | `otsat_phr1b_20190812_santo_domingo_5_50cm_5k` | 50 cm | 22 % | toma2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2021/wms`, `https://www.geoportaligm.gob.ec/orto/toma2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20210512_el_limon_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2021/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20210512_el_limon_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otsat_phr1b_20190812_santo_domingo_5_50cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otsat_phr1b_20190812_santo_domingo_5_50cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-14 | Inundación | San José de Camarón | SNGR (NINO_3173) |
| 2026-12-07 | Erosión Hídrica | Sector Arroz Uco vía Echeandia - San José de Camarón | SNGR (NINO_3010) |
| 2026-12-05 | Inundación | Naranjo Agrio | SNGR (NINO_2939) |
| 2026-12-05 | Inundación | Sabanetillas | SNGR (NINO_2937) |
| 2026-12-03 | Inundación | San José de Camarón | SNGR (NINO_2768) |
| 2026-12-03 | Inundación | Recinto El Tesoro | SNGR (NINO_2767) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
