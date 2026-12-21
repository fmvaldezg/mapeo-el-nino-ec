# Vinces (Vinces, Los Ríos)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 4 de 32 · código DPA 120850

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 17 eventos en 9 semanas distintas (SNGR: 17, prensa: 0); el último, el 2026-12-19.
- **Últimos 21 días:** 3 eventos.
- **Tipos:** Inundación (16), Vendaval (1).
- **Afectación reportada en la temporada:** 4 937 personas afectadas o damnificadas, 444 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 12 de 17 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 26,0 km² |
| Edificaciones (Overture) | 8 377 |
| Ya en OSM | 5 (0 %) |
| **Por mapear** | **8 372** |
| Sin vía de OSM a menos de 100 m | 496 (6 %) |
| Vías y caminos en OSM | 117,7 km + 1,8 km |
| Ríos, esteros y canales en OSM | 11,1 km |
| Escuelas · salud · puentes en OSM | 6 · 1 · 5 |

## Propuesta

- **Edificaciones:** unas 8 372 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#35778](https://tasks.hotosm.org/projects/35778) Mapatón Nacional Ecuador Palestina Guayas — archivado, 100 % mapeado, actualizado 2025-12, a 7,7 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-09-05 | `otf_uem3_20240905_la_carmela_30cm_5k` | 30 cm | 47 % | toma2024 |
| 2024-03-14 | `otf_iq180_20240314_la_palmita_20cm_5k` | 20 cm | 9 % | toma2024 |
| 2020-02-26 | `otf_uxp_20200226_poza_seca_40cm_5k` | 40 cm | 88 % | toma2020 |
| 2014 | `vinces_2014` | — | 89 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20240905_la_carmela_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240905_la_carmela_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_iq180_20240314_la_palmita_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_iq180_20240314_la_palmita_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20200226_poza_seca_40cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20200226_poza_seca_40cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`vinces_2014`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png8&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=vinces_2014&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 6 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-19 | Inundación | BANEPO, LA CUBA, ESTERO DE CAÑA, STA LUCÍA, BALZAR DE VINCES, RIO VINCES | SNGR (NINO_3374) |
| 2026-12-15 | Inundación | VARIOS SECTORES (CENTRO DE VINCES, AV. 10 DE AGOSTO - MALECÓN ELOY ALFARO, BOLÍVAR, OLMEDO, RICAURTE, 24 DE MAYO, PUENTE VERDE, JOSÉ GÓMEZ, GÓMEZ CARBO, JORGE YANES, PAQUISHA, EL ORO) | SNGR (NINO_3184) |
| 2026-12-02 | Inundación | ESCUELA DE EDUCACIÓN BÁSICA PORTOVIEJO, ESCUELA DE EDUCACIÓN BÁSICA OLIMPO CÁRDENAS, ESCUELA DE EDUCACIÓN BÁSICA LCDO. CÉSAR ARTURO SOTOMAYOR | SNGR (NINO_2693) |
| 2026-11-23 | Inundación | Sector:	ESCUELA DE EDUCACIÓN BÁSICA NICOLÁS COTTO INFANTE, ESCUELA DE EDUCACIÓN BÁSICA 14 DE JUNIO | SNGR (NINO_2218) |
| 2026-11-17 | Inundación | EL JOBO, HISTORIA DEL CARMEN, ISLOTE DE MACUL | SNGR (NINO_1966) |
| 2026-11-13 | Inundación | VÍA JUNQUILLO , LA ROMERO ,LA CARMELITA, SAN SEBASTIÁN, MIRAFLORES  | SNGR (NINO_1832) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
