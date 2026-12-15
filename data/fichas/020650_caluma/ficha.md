# Caluma (Caluma, Bolívar)

**Propuesta de área de mapeo para OSM Ecuador** · corte 2026-12-14 · lista reactiva: puesto 1 de 20 · lista de preparación: puesto 5 de 28 · código DPA 020650

![Mapa del área propuesta](mapa.svg)

## Por qué

- **Temporada (desde 2026-09-01):** 15 eventos en 5 semanas distintas (SNGR: 15, prensa: 0); el último, el 2026-12-07.
- **Últimos 21 días:** 4 eventos.
- **Tipos:** Inundación (9), Deslizamiento (3), Aluvión (2), Erosión hídrica (1).
- **Afectación reportada en la temporada:** 976 personas afectadas o damnificadas, 300 viviendas afectadas o destruidas. Es la mayor de las cifras de la SNGR y de la prensa: no se suman.
- **El Niño:** 15 de 15 eventos de la SNGR cumplen su criterio de El Niño.

## Qué falta en OSM

Medido dentro del área propuesta y de la prioritaria, con edificaciones de Overture (2026-11-18.0) y OSM del 2026-12-14.

| | Área propuesta | Área prioritaria (eventos recientes) |
|---|---:|---:|
| Superficie | 34,5 km² | 10,3 km² |
| Edificaciones (Overture) | 2 182 | 1 096 |
| Ya en OSM | 53 (2 %) | 6 (0 %) |
| **Por mapear** | **2 129** | **1 090** |
| Sin vía de OSM a menos de 100 m | 210 (10 %) | 62 (6 %) |
| Vías y caminos en OSM | 84,3 km + 1,7 km | 39,1 km + 0,3 km |
| Ríos, esteros y canales en OSM | 22,4 km | 6,5 km |
| Escuelas · salud · puentes en OSM | 29 · 9 · 13 | 13 · 6 · 7 |

## Propuesta

- **Edificaciones:** unas 2 129 por mapear (`building=*`). Las huellas de Microsoft y Google sirven de guía o, con RapiD, según las normas de la comunidad; no se importan en bloque sin seguir la guía de importaciones de OSM.
- **Movimientos en masa:** hubo deslizamientos, hundimientos o derrumbes: conviene que las vías de acceso queden completas y conectadas.
- **Archivos para el Tasking Manager:** [`area.geojson`](area.geojson) y [`area_prioritaria.geojson`](area_prioritaria.geojson) (para marcarla como prioritaria), en WGS84.
- **Antes de crear el proyecto:** revisar la fecha y la nubosidad de las imágenes disponibles en el área y coordinar con quien mapee localmente.

## Ortofotos del IGM

Las más recientes del geoportal del IGM que cubren el área (catálogo del 2026-12-14): juntas, cubren el 97 % (cobertura medida con una imagen de cada capa). Sirven de fondo para dibujar en iD, JOSM o QGIS.

| Toma | Capa | Resolución | Cubre del área | Servicio WMS |
|---|---|---:|---:|---|
| 2024-03-19 | `otf_uem3_20240319_montalvo_20cm_5k` | 20 cm | 15 % | toma2024 |
| 2021-05-12 | `otf_uxp_20210512_el_limon_30cm_5k` | 30 cm | 85 % | toma2021 |

- **JOSM y QGIS:** agregar el servicio WMS y elegir la capa por su nombre: `https://www.geoportaligm.gob.ec/orto/toma2024/wms`, `https://www.geoportaligm.gob.ec/orto/toma2021/wms`.
- **iD:** *Configuración del fondo → Personalizado → Editar* y pegar la plantilla de la capa:

<details><summary>Plantillas para iD</summary>

`otf_uem3_20240319_montalvo_20cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2024/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uem3_20240319_montalvo_20cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

`otf_uxp_20210512_el_limon_30cm_5k`:

```
https://www.geoportaligm.gob.ec/orto/toma2021/ows?FORMAT=image/png&TRANSPARENT=TRUE&VERSION=1.3.0&SERVICE=WMS&REQUEST=GetMap&LAYERS=otf_uxp_20210512_el_limon_30cm_5k&STYLES=&CRS={proj}&WIDTH={width}&HEIGHT={height}&BBOX={bbox}
```

</details>

Hay 1 capa más que toca el área: más antiguas o que agregan poco; todas se ven en el [mapa de ortofotos del IGM](http://felipevaldez.com/ortofotos-igm/OrtofotosIGM2024.html).

Son imágenes anteriores a los eventos de la temporada: sirven para edificaciones y vías, no para ver los daños.

## Eventos más recientes de la SNGR

| Fecha | Tipo | Lugar | Fuente |
|---|---|---|---|
| 2026-12-07 | Inundación | Varios sectores: Caluma Viejo, Charquiyacu, Retiro de Charquiyacu, Progreso, San José,  San Vicente de Pacana, Pital, Pita | SNGR (NINO_2950) |
| 2026-12-07 | Deslizamiento | Varios sectores: San Vicente de Pacana, Guayabal | SNGR (NINO_2944) |
| 2026-12-07 | Inundación | San Ana | SNGR (NINO_2940) |
| 2026-12-05 | Aluvión (Flujos) | Cabecera de Yatuvi | SNGR (NINO_2879) |
| 2026-11-18 | Aluvión (Flujos) | vía el triunfo - Yatuvi | SNGR (NINO_1966) |
| 2026-11-18 | Inundación | varios sectores: Barrio Central - Caluma Viejo, Despertar, Estero del Pescado, La Fortuna, Guayabal, Las Palmas, Cacahoyacu, Piedra Redonda, Pita Silencio, El triunfo | SNGR (NINO_1962) |

---

<small>Propuesta generada automáticamente a partir de los eventos de la SNGR y de notas de prensa (El Comercio, Expreso, El Telégrafo, GK, El Universo, Primicias). La decisión de activar una campaña es de OSM Ecuador. Edificaciones: Overture Maps Foundation (ODbL; incluye © OpenStreetMap contributors, Google Open Buildings y Microsoft ML Buildings). Vías, cauces y servicios: © OpenStreetMap contributors (ODbL). Límites parroquiales: INEC / OCHA vía HDX (CC BY-IGO). Proyectos: HOT Tasking Manager. Ortofotos: Instituto Geográfico Militar (geoportal del IGM). Método: ver «¿Cómo se calcula?» en el mapa.</small>
