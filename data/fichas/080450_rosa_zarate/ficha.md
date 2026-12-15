# Rosa Zárate (Quinindé, Esmeraldas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista de preparación: puesto 13 de 28 · código DPA 080450

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 8 eventos en 5 semanas distintas (SNGR: 8, prensa: 0); el último, el 2026-12-05.
- **Últimos 21 días:** 2 eventos.
- **Tipos:** Inundación (4), Deslizamiento (3), Aluvión (1).
- **Afectación reportada en la temporada:** 1 880 personas afectadas o damnificadas, 886 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 8 de 8 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta |
|---|---:|
| Superficie | 20,3 km² |
| Edificaciones (Overture) | 7 558 |
| Ya en OSM | 26 (0 %) |
| **Por mapear** | **7 532** |
| Sin vía de OSM a menos de 100 m | 107 (1 %) |
| Vías y caminos en OSM | 114,1 km + 0,0 km |
| Ríos, esteros y canales en OSM | 16,9 km |
| Escuelas · salud · puentes en OSM | 12 · 15 · 4 |

## Propuesta

- **Edificaciones:** unas 7 532 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 100 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2018 | `C1_14CM_QUININDE_RGB` | 14 cm | 62 % | igm2018 |
| 2016 | `viche_mirador` | — | 48 % | igm |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/igm2018/wms`, `https://www.geoportaligm.gob.ec/orto/igm/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`C1_14CM_QUININDE_RGB`:

```
https://www.geoportaligm.gob.ec/orto/igm2018/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=C1_14CM_QUININDE_RGB&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`viche_mirador`:

```
https://www.geoportaligm.gob.ec/orto/igm/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=viche_mirador&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 3 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-05 | Inundación | Caebecera cantonal | SNGR (NINO_2845) |
| 2026-11-26 | Inundación | Zapotal | SNGR (NINO_2432) |
| 2026-11-14 | Inundación | Valle Alto | SNGR (NINO_1820) |
| 2026-11-05 | Deslizamiento | Recinto San Ramón | SNGR (NINO_1525) |
| 2026-09-29 | Inundación | comunidades Herrera, San Andrés, La Fortuna, Libertador, Brazo Largo | SNGR (NINO_193) |
| 2026-09-29 | Aluvión (Flujos) | Km 90 vía Quinindé-Sector El Vergel [E20] | SNGR (NINO_185) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
