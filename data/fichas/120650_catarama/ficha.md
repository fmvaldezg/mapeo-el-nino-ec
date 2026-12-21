# Catarama (Urdaneta, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 11 de 23 · recurrentes: puesto 3 de 32 · código DPA 120650

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 16 eventos en 10 semanas distintas (SNGR: 16, prensa: 0); el último, el 2026-12-19.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Inundación (9), Erosión hídrica (5), Hundimiento (1), Vendaval (1).
- **Afectación reportada en la temporada:** 1 587 personas afectadas o damnificadas, 444 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 16 de 16 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 8,8 km² | 6,8 km² |
| Edificaciones (Overture) | 958 | 878 |
| Ya en OSM | 2 (0 %) | 2 (0 %) |
| **Por mapear** | **956** | **876** |
| Sin vía de OSM a menos de 100 m | 55 (6 %) | 52 (6 %) |
| Vías y caminos en OSM | 24,8 km + 0,3 km | 22,3 km + 0,0 km |
| Ríos, esteros y canales en OSM | 3,4 km | 0,9 km |
| Escuelas · salud · puentes en OSM | 3 · 4 · 2 | 2 · 4 · 2 |

## Propuesta

- **Edificaciones:** unas 956 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 45 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-09-02 | `otf_uem3_20240902_san_juan_30cm_5k` | 30 cm | 20 % | toma2024 |
| 2016 | `babahoyo_guayas` | — | 25 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20240902_san_juan_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240902_san_juan_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`babahoyo_guayas`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=babahoyo_guayas&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-19 | Erosión Hídrica | CARACOL VIA A LA UNIÓN, RÍO CARACOL | SNGR (NINO_3373) |
| 2026-12-19 | Inundación | LA UVA, VICENTE ROCAFUERTE, BODEGUITA, CAÑAVERAL, RIO CARACOL | SNGR (NINO_3364) |
| 2026-12-12 | Hundimiento | VÍA A LA HOJITA, CERCA DE LA HACIENDA SAN VICENTE, RÍO CATARAMA | SNGR (NINO_3133) |
| 2026-12-08 | Erosión Hídrica | PUENTE GRAMALOTE CHICO-RIO LAS PIEDRAS | SNGR (NINO_3024) |
| 2026-11-30 | Inundación | RCTO. LA UVA , RÍO CARACOL | SNGR (NINO_2646) |
| 2026-11-24 | Erosión Hídrica | POR EL PUENTE  CARACOL | SNGR (NINO_2325) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
