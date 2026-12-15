# Alamor (Puyango, Loja)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 15 de 20 · código DPA 111050

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 17 eventos en 5 semanas distintas (SNGR: 17, prensa: 0); el último, el 2026-12-08.
- **Últimos 21 días:** 8 eventos.
- **Tipos:** Deslizamiento (13), Hundimiento (2), Inundación (1), Vendaval (1).
- **Afectación reportada en la temporada:** 72 personas afectadas o damnificadas, 23 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 17 de 17 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 19,4 km² |
| Edificaciones (Overture) | 2 704 |
| Ya en OSM | 378 (14 %) |
| **Por mapear** | **2 326** |
| Sin vía de OSM a menos de 100 m | 182 (7 %) |
| Vías y caminos en OSM | 53,5 km + 4,1 km |
| Ríos, esteros y canales en OSM | 5,6 km |
| Escuelas · salud · puentes en OSM | 10 · 21 · 0 |

## Propuesta

- **Edificaciones:** unas 2 326 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- Se quitaron del área 0,4 km² ya cubiertos por proyectos recientes del Tasking Manager.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#15667](https://tasks.hotosm.org/projects/15667) Mapatón preventivo de Gestión de riesgo : Loja Ecuador — archivado, 100 % mapeado, actualizado 2024-02, toca el área.
- [#15497](https://tasks.hotosm.org/projects/15497)  Ecuador Niño GIRD Celica — archivado, 100 % mapeado, actualizado 2023-12, a 6,0 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2019 | `MVII_B2B_D_20CM RGB` | 20 cm | 74 % | igm2019 |
| 2019 | `NVII-A1A_C_25cm_RGB` | 25 cm | 45 % | igm2019 |
| 2018 | `MVI-F4B-D_20CM_RGB_A` | 20 cm | 58 % | igm2018 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2019/wms`, `https://www.geoportaligm.gob.ec/orto/igm2018/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`MVII_B2B_D_20CM RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=MVII_B2B_D_20CM%20RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`NVII-A1A_C_25cm_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2019/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=NVII-A1A_C_25cm_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`MVI-F4B-D_20CM_RGB_A`:

```
https://www.geoportaligm.gob.ec/orto/igm2018/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=MVI-F4B-D_20CM_RGB_A&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 2 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-08 | Deslizamiento | Puyango, Via puyango - Bosque Perificado | SNGR (NINO_2975) |
| 2026-11-28 | Deslizamiento | Macandamine | SNGR (NINO_2527) |
| 2026-11-27 | Deslizamiento | Tejar Bajo | SNGR (NINO_2525) |
| 2026-11-27 | Hundimiento | Amara EL Molino | SNGR (NINO_2510) |
| 2026-11-27 | Deslizamiento | Guasimo | SNGR (NINO_2496) |
| 2026-11-27 | Hundimiento | La Hoyada, vía a la Costa [E25] | SNGR (NINO_2448) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
