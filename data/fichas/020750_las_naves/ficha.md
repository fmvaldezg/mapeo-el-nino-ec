# Las Naves (Las Naves, Bolívar)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 10 de 32 · código DPA 020750

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 13 eventos en 7 semanas distintas (SNGR: 13, prensa: 0); el último, el 2026-12-07.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (6), Erosión hídrica (4), Deslizamiento (3).
- **Afectación reportada en la temporada:** 383 personas afectadas o damnificadas, 150 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 13 de 13 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 21,5 km² |
| Edificaciones (Overture) | 1 187 |
| Ya en OSM | 7 (1 %) |
| **Por mapear** | **1 180** |
| Sin vía de OSM a menos de 100 m | 90 (8 %) |
| Vías y caminos en OSM | 47,7 km + 2,3 km |
| Ríos, esteros y canales en OSM | 10,6 km |
| Escuelas · salud · puentes en OSM | 13 · 3 · 5 |

## Propuesta

- **Edificaciones:** unas 1 180 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 72 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019-08-12 | `otsat_phr1b_20190812_santo_domingo_5_50cm_5k` | 50 cm | 15 % | toma2019 |
| 2018 | `TA-3-14CM_BLOQUE_2_RGB` | 14 cm | 57 % | igm2018 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm2018/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otsat_phr1b_20190812_santo_domingo_5_50cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otsat_phr1b_20190812_santo_domingo_5_50cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`TA-3-14CM_BLOQUE_2_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2018/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=TA-3-14CM_BLOQUE_2_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-07 | Inundación | Varios sectores:  Malecón, Parque Central, Barrio Sur, Barrio Mira  Flores, Barrio San Jose  | SNGR (NINO_3013) |
| 2026-12-04 | Inundación | Malecón, Parque Central,  Miraflores-Malecon-Barrio Sur | SNGR (NINO_2771) |
| 2026-11-25 | Deslizamiento | Voluntad de Dios | SNGR (NINO_2358) |
| 2026-11-23 | Deslizamiento | Guatsabi-Jilimbi | SNGR (NINO_2275) |
| 2026-11-22 | Inundación | Varios sectores: El Malecón y Parque Central, Barrio Sur,  Miraflores, San José, Calle 8 de Diciembre, Recinto Buenos Aires, San Pedro | SNGR (NINO_2197) |
| 2026-11-06 | Erosión Hídrica | sector Vía Bosque de Oro - Quinsaloma | SNGR (NINO_1659) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
