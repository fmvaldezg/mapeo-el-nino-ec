# Puerto Quito (Puerto Quito, Pichincha)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 13 de 23 · recurrentes: puesto 14 de 32 · código DPA 170950

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 17 eventos en 10 semanas distintas (SNGR: 17, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Inundación (7), Deslizamiento (7), Lluvias intensas (2), Hundimiento (1).
- **Afectación reportada en la temporada:** 189 personas afectadas o damnificadas, 50 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 17 de 17 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 30,8 km² | 8,3 km² |
| Edificaciones (Overture) | 3 326 | 638 |
| Ya en OSM | 17 (0 %) | 8 (1 %) |
| **Por mapear** | **3 309** | **630** |
| Sin vía de OSM a menos de 100 m | 220 (7 %) | 78 (12 %) |
| Vías y caminos en OSM | 81,2 km + 3,0 km | 21,6 km + 0,0 km |
| Ríos, esteros y canales en OSM | 24,5 km | 7,9 km |
| Escuelas · salud · puentes en OSM | 4 · 4 · 5 | 0 · 0 · 1 |

## Propuesta

- **Edificaciones:** unas 3 309 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): la cubre el 10 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2022-08-23 | `otf_iq180_20220823_palestina_20cm_25k` | 20 cm | 10 % | toma2022 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2022/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_iq180_20220823_palestina_20cm_25k`:

```
https://www.geoportaligm.gob.ec/orto/toma2022/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_iq180_20220823_palestina_20cm_25k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Recinto El Cabuyal | SNGR (NINO_3338) |
| 2026-12-18 | Deslizamiento | Km 142 de la vía Mitad del Mundo-Río Blanco | SNGR (NINO_3253) |
| 2026-12-18 | Inundación | Rio Silanche varios | SNGR (NINO_3243) |
| 2026-12-11 | Deslizamiento | Via hacia Piedra de Vapor | SNGR (NINO_3119) |
| 2026-11-30 | Lluvias Intensas | Recinto Agrupación Los Ríos | SNGR (NINO_2637) |
| 2026-11-30 | Hundimiento | Vía de acceso a la comunidad Santa Cecilia | SNGR (NINO_2605) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
