# Pindal (Pindal, Loja)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 9 de 20 · código DPA 111450

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 12 eventos en 2 semanas distintas (SNGR: 12, prensa: 1); el último, el 2026-11-27.
- **Últimos 21 días:** 10 eventos.
- **Tipos:** Deslizamiento (8), Inundación (4), Lluvias intensas (2).
- **Afectación reportada en la temporada:** 114 personas afectadas o damnificadas, 15 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 12 de 12 eventos de la SNGR cumplen su criterio de El Niño; 1 de 1 eventos de prensa mencionan El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 12,4 km² |
| Edificaciones (Overture) | 1 461 |
| Ya en OSM | 55 (4 %) |
| **Por mapear** | **1 406** |
| Sin vía de OSM a menos de 100 m | 151 (10 %) |
| Vías y caminos en OSM | 32,1 km + 0,1 km |
| Ríos, esteros y canales en OSM | 2,9 km |
| Escuelas · salud · puentes en OSM | 4 · 1 · 1 |

## Propuesta

- **Edificaciones:** unas 1 406 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Vías:** 10 % de las edificaciones no tiene ninguna vía de OSM cerca: mapear calles y caminos de acceso (`highway=residential`, `unclassified`, `track`, `path`).
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#15667](https://tasks.hotosm.org/projects/15667) Mapatón preventivo de Gestión de riesgo : Loja Ecuador — archivado, 100 % mapeado, actualizado 2024-02, a 6,6 km.
- [#15497](https://tasks.hotosm.org/projects/15497)  Ecuador Niño GIRD Celica — archivado, 100 % mapeado, actualizado 2023-12, a 9,2 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): la cubre el 99 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019 | `MVII_B2B_D_20CM RGB` | 20 cm | 99 % | igm2019 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2019/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`MVII_B2B_D_20CM RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=MVII_B2B_D_20CM%20RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 5 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-11-27 | Deslizamiento | Vía 12 de Diciembre - Pindal [E25] | SNGR (NINO_2517) |
| 2026-11-27 | Deslizamiento | Guayacan | SNGR (NINO_2493) |
| 2026-11-27 | Deslizamiento | Buenos Aires | SNGR (NINO_2491) |
| 2026-11-27 | Deslizamiento | Canguracas - Bellavista | SNGR (NINO_2486) |
| 2026-11-26 | Inundación | Varios sectores | SNGR (NINO_2431) |
| 2026-11-26 | Deslizamiento | Cangucaras-Bellavista, vía Pindal-Pózul | SNGR (NINO_2429) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
