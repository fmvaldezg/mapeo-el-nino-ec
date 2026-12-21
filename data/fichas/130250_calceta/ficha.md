# Calceta (Bolívar, Manabí)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 22 de 23 · código DPA 130250

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 8 eventos en 5 semanas distintas (SNGR: 8, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 6 eventos.
- **Tipos:** Inundación (5), Hundimiento (2), Lluvias intensas (1).
- **Afectación reportada en la temporada:** 313 personas afectadas o damnificadas, 66 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 8 de 8 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 7,4 km² |
| Edificaciones (Overture) | 4 785 |
| Ya en OSM | 211 (4 %) |
| **Por mapear** | **4 574** |
| Sin vía de OSM a menos de 100 m | 80 (2 %) |
| Vías y caminos en OSM | 50,1 km + 1,0 km |
| Ríos, esteros y canales en OSM | 6,1 km |
| Escuelas · salud · puentes en OSM | 17 · 8 · 10 |

## Propuesta

- **Edificaciones:** unas 4 574 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1842](https://tasks.hotosm.org/projects/1842) M7,8 Earthquake in Ecuador-16/04/2016: Canton Chone - Ecuador SigTierras Pre-event imagery — archivado, 100 % mapeado, actualizado 2016-07, toca el área.
- [#1883](https://tasks.hotosm.org/projects/1883) M7,8 Earthquake in Ecuador-16/04/2016: Canton Junin - Ecuador SigTierras Pre-event imagery — archivado, 29 % mapeado, actualizado 2016-07, toca el área.
- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.
- [#1882](https://tasks.hotosm.org/projects/1882) M7,8 Earthquake in Ecuador-16/04/2016: Canton Tosagua - Ecuador SigTierras Pre-event imagery — archivado, 99 % mapeado, actualizado 2020-07, a 0,2 km.
- [#1862](https://tasks.hotosm.org/projects/1862) M7,8 Earthquake in Ecuador 16/04/16: Chone - Pleiades post-event imagery — archivado, 9 % mapeado, actualizado 2019-09, a 7,5 km.
- [#1843](https://tasks.hotosm.org/projects/1843) M7,8 Earthquake in Ecuador-16/04/2016: Canton Rocafuerte - Ecuador SigTierras Pre-event imagery — archivado, 100 % mapeado, actualizado 2016-05, a 8,5 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): la cubre el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-10-12 | `otf_uem3_20241012_calceta_20cm_5k` | 20 cm | 100 % | toma2024 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20241012_calceta_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20241012_calceta_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 7 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Hundimiento | Bejucal | SNGR (NINO_3303) |
| 2026-12-09 | Inundación | Sauces, San Felipe, Arrastradero, La Karina, El Morro, Piguio, El Corozo, Cabello Adentró | SNGR (NINO_3071) |
| 2026-12-09 | Inundación | Figueroa, San Felipe | SNGR (NINO_3069) |
| 2026-12-04 | Inundación | Ciudadela municipal | SNGR (NINO_2848) |
| 2026-12-02 | Inundación | varios sectores | SNGR (NINO_2705) |
| 2026-12-01 | Hundimiento | Mocoral | SNGR (NINO_2661) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
