# Rosa Zárate (Quinindé, Esmeraldas)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-21 · recientes: puesto 12 de 23 · recurrentes: puesto 11 de 32 · código DPA 080450

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 10 eventos en 6 semanas distintas (SNGR: 10, prensa: 0); el último, el 2026-12-18.
- **Últimos 21 días:** 3 eventos.
- **Tipos:** Inundación (5), Deslizamiento (3), Erosión hídrica (1), Aluvión (1).
- **Afectación reportada en la temporada:** 2 022 personas afectadas o damnificadas, 1 004 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 10 de 10 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-12-16.0) y OSM del 2026-12-20.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 26,5 km² | 9,3 km² |
| Edificaciones (Overture) | 7 768 | 2 891 |
| Ya en OSM | 28 (0 %) | 9 (0 %) |
| **Por mapear** | **7 740** | **2 882** |
| Sin vía de OSM a menos de 100 m | 181 (2 %) | 81 (3 %) |
| Vías y caminos en OSM | 119,4 km + 1,7 km | 37,5 km + 1,7 km |
| Ríos, esteros y canales en OSM | 21,4 km | 8,0 km |
| Escuelas · salud · puentes en OSM | 12 · 15 · 4 | 7 · 12 · 3 |

## Propuesta

- **Edificaciones:** unas 7 740 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

**Proyectos del Tasking Manager a menos de 10 km del área:**

- [#1793](https://tasks.hotosm.org/projects/1793) Earthquake in Ecuador — archivado, 0 % mapeado, actualizado 2016-04, toca el área.
- [#1794](https://tasks.hotosm.org/projects/1794) M7,8 Earthquake in Ecuador - 16/04/2016: Pedernales Canton — archivado, 99 % mapeado, actualizado 2016-12, a 3,2 km.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-21): juntas, cubren el 88 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2018 | `C1_14CM_QUININDE_RGB` | 14 cm | 59 % | igm2018 |
| 2016 | `viche_mirador` | — | 36 % | igm |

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

Hay 2 capas más que tocan el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-18 | Inundación | Santa Rosa | SNGR (NINO_3280) |
| 2026-12-14 | Erosión Hídrica | Recinto Santa Elvira | SNGR (NINO_3168) |
| 2026-12-05 | Inundación | Caebecera cantonal | SNGR (NINO_2904) |
| 2026-11-26 | Inundación | Zapotal | SNGR (NINO_2470) |
| 2026-11-14 | Inundación | Valle Alto | SNGR (NINO_1850) |
| 2026-11-05 | Deslizamiento | Recinto San Ramón | SNGR (NINO_1545) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
