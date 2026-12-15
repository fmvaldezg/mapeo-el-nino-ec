# Puerto Quito (Puerto Quito, Pichincha)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 22 de 28 · código DPA 170950

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 14 eventos en 9 semanas distintas (SNGR: 14, prensa: 0); el último, el 2026-12-11.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Deslizamiento (6), Inundación (5), Lluvias intensas (2), Hundimiento (1).
- **Afectación reportada en la temporada:** 126 personas afectadas o damnificadas, 32 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 14 de 14 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 27,4 km² |
| Edificaciones (Overture) | 3 229 |
| Ya en OSM | 17 (0 %) |
| **Por mapear** | **3 212** |
| Sin vía de OSM a menos de 100 m | 192 (6 %) |
| Vías y caminos en OSM | 74,4 km + 3,0 km |
| Ríos, esteros y canales en OSM | 21,6 km |
| Escuelas · salud · puentes en OSM | 4 · 4 · 4 |

## Propuesta

- **Edificaciones:** unas 3 212 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): la cubre el 11 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2022-08-23 | `otf_iq180_20220823_palestina_20cm_25k` | 20 cm | 11 % | toma2022 |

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
| 2026-12-11 | Deslizamiento | Via hacia Piedra de Vapor | SNGR (NINO_3047) |
| 2026-11-30 | Lluvias Intensas | Recinto Agrupación Los Ríos | SNGR (NINO_2595) |
| 2026-11-30 | Hundimiento | Vía de acceso a la comunidad Santa Cecilia | SNGR (NINO_2564) |
| 2026-11-25 | Deslizamiento | vía San Pedro de la Sucia - Tatalá | SNGR (NINO_2323) |
| 2026-10-27 | Deslizamiento | Recinto El Silanche | SNGR (NINO_1086) |
| 2026-10-25 | Inundación | Centro de Salud Tipo C | SNGR (NINO_949) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
