# Guaranda (Guaranda, Bolívar)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recurrentes: puesto 23 de 32 · código DPA 020150

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 13 eventos en 7 semanas distintas (SNGR: 13, prensa: 0); el último, el 2026-12-14.
- **Últimos 21 días:** 1 eventos.
- **Tipos:** Inundación (4), Lluvias intensas (3), Deslizamiento (2), Aluvión (2), Erosión hídrica (1).
- **Afectación reportada en la temporada:** 313 personas afectadas o damnificadas, 80 viviendas afectadas o destruidas, 2 fallecidos. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 13 de 13 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta |
|---|---:|
| Superficie | 25,7 km² |
| Edificaciones (Overture) | 8 510 |
| Ya en OSM | 147 (2 %) |
| **Por mapear** | **8 363** |
| Sin vía de OSM a menos de 100 m | 245 (3 %) |
| Vías y caminos en OSM | 137,0 km + 5,3 km |
| Ríos, esteros y canales en OSM | 8,3 km |
| Escuelas · salud · puentes en OSM | 41 · 6 · 7 |

## Propuesta

- **Edificaciones:** unas 8 363 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 95 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2021-05-12 | `otf_uxp_20210512_el_limon_30cm_5k` | 30 cm | 46 % | toma2021 |
| 2020-11-06 | `otf_uxp_20201106_sinche_chico_30cm_5k` | 30 cm | 17 % | toma2020 |
| 2019-09-10 | `otf_uxp_20190910_san_simon_20cm_5k` | 20 cm | 37 % | toma2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2021/wms`, `https://www.geoportaligm.gob.ec/orto/toma2020/wms`, `https://www.geoportaligm.gob.ec/orto/toma2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uxp_20210512_el_limon_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2021/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20210512_el_limon_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20201106_sinche_chico_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2020/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20201106_sinche_chico_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20190910_san_simon_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20190910_san_simon_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-14 | Deslizamiento | Sector Tablas la Libertad | SNGR (NINO_3174) |
| 2026-11-23 | Inundación | Varios sectores:  La Chorrera , Piedra Redonda, Pita Silencio, El triunfo, Cabecera de Yatuvi | SNGR (NINO_2228) |
| 2026-11-19 | Aluvión (Flujos) | Vía Tingo - Pachakutik | SNGR (NINO_2060) |
| 2026-11-18 | Lluvias Intensas | Barrio Cinco de Junio, Av. Los Lirios | SNGR (NINO_2008) |
| 2026-11-18 | Lluvias Intensas | Ciudadela Marcopamba, Unidad Educativa Guaranda | SNGR (NINO_1992) |
| 2026-11-18 | Inundación | Ciudadela Marcopamba, Plaza del Carnaval | SNGR (NINO_1991) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
