# Machala (Machala, El Oro)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 23 de 23 · código DPA 070150

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 19 eventos en 9 semanas distintas (SNGR: 19, prensa: 2); el último, el 2026-12-11.
- **Últimos 21 días:** 3 eventos.
- **Tipos:** Inundación (17), Erosión hídrica (2), Tormenta eléctrica (2), Otro (1), Lluvias intensas (1).
- **Afectación reportada en la temporada:** 9 449 personas afectadas o damnificadas, 4 199 viviendas afectadas o destruidas, 1 fallecido. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 16 de 19 eventos de la SNGR cumplen su criterio de El Niño; 2 de 2 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 7,0 km² |
| Edificaciones (Overture) | 11 202 |
| Ya en OSM | 895 (8 %) |
| **Por mapear** | **10 307** |
| Sin vía de OSM a menos de 100 m | 6 (0 %) |
| Vías y caminos en OSM | 121,4 km + 0,1 km |
| Ríos, esteros y canales en OSM | 0,0 km |
| Escuelas · salud · puentes en OSM | 26 · 37 · 2 |

## Propuesta

- **Edificaciones:** unas 10 307 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Cauces:** hubo inundaciones y casi no hay ríos, esteros ni canales en OSM dentro del área (`waterway=river`, `stream`, `ditch`, `drain`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#14458](https://tasks.hotosm.org/projects/14458) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, toca el área.
- [#14457](https://tasks.hotosm.org/projects/14457) SISMO-ECUADOR — archivado, 0 % mapeado, actualizado 2026-10, toca el área.
- [#14459](https://tasks.hotosm.org/projects/14459) SISMO-ECUADOR — archivado, 24 % mapeado, actualizado 2023-09, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): la cubre el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019 | `OTF_NVI-A3a-A1c_MACHALA_BQ6` | — | 100 % | igm2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`OTF_NVI-A3a-A1c_MACHALA_BQ6`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=OTF_NVI-A3a-A1c_MACHALA_BQ6&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-11 | Erosión Hídrica | Heroes de Jambeli | SNGR (NINO_3127) |
| 2026-12-07 | Inundación | Varios Sectores (Calles Buenavista, Marcel Laniado y Santa Rosa, Av. 25 de Junio, Colón y Décima Norte 18 de Octubre, 19 de Noviembre, Barrio Venecia, Leonor Aguilar, Cristo del Consuelo, Machala Libre, Barrio El Rosario, El Retiro) | SNGR (NINO_2971) |
| 2026-12-04 | Inundación | Varios Sectores (Av. Palmeras, Rocafuerte, Manuel Serrano, 9 de Mayo, 13va Oeste,  25 de Junio, Leonor Aguilar ) | SNGR (NINO_2824) |
| 2026-11-30 | Inundación | Varios Sectores (Av. Palmeras, 10 de agosto, Marcel Laniado, Unioro, Circunvalación Sur,  Av. 25 de Junio) | SNGR (NINO_2606) |
| 2026-11-27 | Inundación | Varias sectores: Santa Elena, Las Palmeras, La Priovidencia, 10 de Agosto | SNGR (NINO_2563) |
| 2026-11-26 | Inundación | Varios sectores: Costa Azul , Av Las Palmeras, Colon y 11va  norte, Santa  Elena, Venecia, Circunvalación Norte, Circunvalación Sur, Florida Sector 5, Barrio Venezuela, Parque Zoila Ugarte, Leonor Aguilar | SNGR (NINO_2476) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
