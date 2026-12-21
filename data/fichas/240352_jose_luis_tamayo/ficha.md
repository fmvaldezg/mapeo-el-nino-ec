# José Luis Tamayo (Salinas, Santa Elena)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 9 de 23 · código DPA 240352

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 5 eventos en 4 semanas distintas (SNGR: 5, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Inundación (4), Vendaval (1).
- **Afectación reportada en la temporada:** 400 personas afectadas o damnificadas, 56 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 5 de 5 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 3,2 km² |
| Edificaciones (Overture) | 5 594 |
| Ya en OSM | 2 (0 %) |
| **Por mapear** | **5 592** |
| Sin vía de OSM a menos de 100 m | 45 (1 %) |
| Vías y caminos en OSM | 67,4 km + 0,3 km |
| Ríos, esteros y canales en OSM | 3,4 km |
| Escuelas · salud · puentes en OSM | 2 · 1 · 3 |

## Propuesta

- **Edificaciones:** unas 5 592 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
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
| 2026-12-18 | Inundación | Varios Sectores: Vinicio Yagual 2, Vinicio Yagual 1. Puerta del sol 2,  Jardín Botánico, Siria Bedoya, Nueva Jerusalén y San Raymundo 2, Costa de oro | SNGR (NINO_3262) |
| 2026-12-13 | Inundación | Varios Sectores: Vinicio Yagual 2, Vinicio Yagual 1, Puerta del sol 2,  Jardín Botánico, Siria Bedoya, Nueva Jerusalén y San Raymundo 2, Costa de oro | SNGR (NINO_3144) |
| 2026-12-09 | Inundación | Varios sectores: San Raymundo II, Jardin Botanico, Lenin moreno, 9 de octubre, Vinicio Yagual II | SNGR (NINO_3092) |
| 2026-12-05 | Inundación | Vinicio Yagual 1, Siria Bedoya, Jardín Botánico, El Paraíso, Vicente Rocafuerte | SNGR (NINO_2929) |
| 2026-10-21 | Vendaval | San Raimundo, El Salvador, Centenario | SNGR (NINO_841) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
