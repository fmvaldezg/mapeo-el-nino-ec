# Mapeo colaborativo El Niño 2026–2027 · Ecuador

Mapa web de las parroquias de Ecuador con **impacto alto por las lluvias de la temporada 2026–2027** (El Niño y temporada invernal) donde **la mayor parte de las edificaciones todavía no está en OpenStreetMap**. Es para la comunidad de OSM Ecuador y para quien quiera organizar una campaña de mapeo colaborativo: muestra dónde conviene mirar primero y entrega las áreas listas para el Tasking Manager de HOT.

**Mapa:** <https://felipevaldez.com/mapeo-el-nino-ec/>

> Priorización orientativa; la decisión de activar una campaña es de la comunidad.

## Qué hay en el mapa

- **Áreas candidatas**, coloreadas por lista: *recientes*, *recurrentes* o *ambas*. Por debajo del zoom regional se muestran como puntos.
- **Áreas prioritarias** (borde punteado): dónde ocurrieron los eventos de los últimos 21 días, en las parroquias que están en ambas listas. Un interruptor muestra solo esas.
- **Detalle de cada área:** parroquia, cantón y provincia; listas; índices de impacto y de brecha; edificaciones por mapear; ortofoto más reciente del IGM y qué parte del área cubre; proyectos del Tasking Manager cercanos; enlace a la **ficha** completa y a los archivos GeoJSON.
- **Ortofotos del IGM** sobre el mapa, para el área elegida, desde el geoportal del Instituto Geográfico Militar (WMS).
- **Novedades** frente al corte anterior, la lista de **gran escala** y la explicación del cálculo.

## Cómo se calcula

**Prioridad = impacto × brecha de OSM ÷ 100.** Las dos van de 0 a 100.

- **Impacto:** eventos registrados por la Secretaría Nacional de Gestión de Riesgos (SNGR) y por notas de prensa, ubicados en la parroquia. Componentes: número de eventos, semanas con eventos, personas afectadas o damnificadas, viviendas afectadas o destruidas, infraestructura (escuelas, salud, puentes) y km de vías. Cada componente toma el **mayor** valor entre la SNGR y la prensa (no se suman) y se convierte en percentil entre las parroquias con eventos en la ventana.
- **Brecha de OSM:** 0,7 × % de edificaciones de Overture Maps que no vienen de OSM + 0,3 × % de edificaciones sin ninguna vía de OSM a menos de 100 m. Se mide en la zona de los eventos (círculos de 1 km alrededor de cada punto de la SNGR, recortados a la parroquia).

**Dos listas**, porque hay dos razones para mapear:

| Lista | Para qué | Ventana | Impacto mínimo | Brecha mínima | Semanas con eventos |
|---|---|---|---:|---:|---:|
| Recientes | Apoyar la respuesta en curso | últimos 21 días | 60 | 50 | 1 |
| Recurrentes | Prepararse antes del pico de lluvias de la Costa (febrero–marzo) | toda la temporada (desde el 1-sep-2026) | 75 | 50 | 4 |

- Una lista solo de la temporada no ve las parroquias golpeadas por primera vez hace unos días; una lista solo de los últimos 21 días pierde las que se inundan una y otra vez pero tuvieron unas semanas tranquilas.
- **Ambas:** parroquias que están en las dos listas, la señal más fuerte. Solo ellas tienen área prioritaria.
- El impacto es un percentil calculado aparte en cada ventana, así que los índices de una lista no se comparan con los de la otra.
- En los datos, las listas conservan sus códigos internos: `reactiva` = recientes y `preparacion` = recurrentes.

**No son candidatas:**

- las zonas cubiertas en un 50 % o más por proyectos recientes del Tasking Manager (actualizados desde 2023);
- las que tienen **más de 15 000 edificaciones por mapear**, que van a la lista de *gran escala* (no caben en un mapatón; cómo abordarlas lo decide la comunidad);
- las que tienen menos de 30 edificaciones.

El **área de mapeo** une las zonas de las listas donde la parroquia es candidata, se recorta a la parroquia, se le quita lo ya cubierto por proyectos recientes del Tasking Manager y se simplifica a 10 m. Las cifras de cada área se miden dentro de esa área final.

## Datos

Todo está en [`data/`](data/) y se reemplaza en cada corte. **No editar a mano.**

| Archivo | Contenido |
|---|---|
| `areas_mapeo.geojson` | Todas las áreas (`parte = area`) y áreas prioritarias (`parte = prioritaria`), WGS84, con las columnas de `campanas.csv` |
| `campanas.csv` | Una fila por parroquia candidata (UTF-8 con BOM, se abre bien en Excel) |
| `historial.csv` | Candidatas y gran escala de cada corte |
| `resumen.json` | Lo que usa el panel: corte, totales, novedades, gran escala y ortofotos del IGM por área |
| `fichas/<código>_<parroquia>/` | `ficha.md`, `mapa.svg`, `area.geojson` y, si hay, `area_prioritaria.geojson` |

Para crear un proyecto en el Tasking Manager: *Crear proyecto → Subir archivo* con el `area.geojson` del área; el `area_prioritaria.geojson` sirve para marcar el área prioritaria.

### Columnas de `campanas.csv`

| Columna | Descripción |
|---|---|
| `orden` | Puesto por prioridad |
| `listas` | `reactiva` (recientes), `preparacion` (recurrentes) o ambas (separadas por `;`) |
| `prioridad` | Impacto × brecha ÷ 100, en la lista donde es mayor |
| `indice_impacto_reactiva`, `indice_brecha_reactiva` | Índices (0–100) en la lista de recientes; vacíos si no es candidata en ella |
| `indice_impacto_preparacion`, `indice_brecha_preparacion` | Lo mismo en la lista de recurrentes |
| `provincia`, `canton`, `parroquia`, `codigo_dpa_parroquia` | Ubicación según la DPA del INEC |
| `area_km2` | Superficie del área de mapeo |
| `edificaciones_total` | Edificaciones de Overture Maps en el área |
| `edificaciones_osm` | Cuántas de ellas vienen de OSM |
| `edificaciones_faltantes` | Edificaciones por mapear |
| `pct_osm` | % ya en OSM |
| `brecha_vias` | % de edificaciones sin vía de OSM a menos de 100 m |
| `prioritaria_km2`, `prioritaria_faltantes` | Superficie y edificaciones por mapear del área prioritaria |
| `tm_restado_km2` | km² quitados del área por estar en proyectos recientes del Tasking Manager |
| `tm_vecinos` | Proyectos del Tasking Manager a menos de 10 km |
| `ultima_fecha` | Fecha del último evento |
| `ortofoto_igm_toma`, `ortofotos_igm_pct` | Toma de la ortofoto del IGM más reciente y % del área que cubren las ortofotos listadas en la ficha |
| `candidata_desde` | Primer corte en que fue candidata |
| `carpeta` | Carpeta de la ficha en `data/fichas/` |
| `hasta` | Fecha del corte |

### Qué no se publica

Solo se publican salidas **derivadas y agregadas**. Las fichas muestran los eventos de la SNGR (fecha, tipo, lugar e identificador) y los **conteos** de eventos de prensa, pero no el texto, los enlaces ni los datos de cada nota de prensa. La exportación falla si algún archivo menciona un diario.

## Fuentes

- **Eventos:** Secretaría Nacional de Gestión de Riesgos (SNGR) y prensa ecuatoriana (solo cifras agregadas).
- **Edificaciones:** [Overture Maps Foundation](https://overturemaps.org/), tema *buildings* (ODbL; incluye © colaboradores de OpenStreetMap, Google Open Buildings y Microsoft ML Buildings).
- **Vías, cauces, escuelas y salud:** © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) (ODbL), extracto de Geofabrik.
- **Límites parroquiales:** INEC / OCHA vía [HDX](https://data.humdata.org/) (CC BY-IGO).
- **Proyectos existentes:** [HOT Tasking Manager](https://tasks.hotosm.org/).
- **Ortofotos:** [Instituto Geográfico Militar](https://www.geoportaligm.gob.ec/) (IGM), servicios WMS del geoportal. El IGM las publica como información pública, pero los servicios no declaran una licencia: **antes de usarlas para calcar en OSM, confirmarlo con la comunidad.**
- **Mapa base:** [OpenFreeMap](https://openfreemap.org/) (© OpenMapTiles, datos © colaboradores de OpenStreetMap).

## Licencia

- **Código** (`index.html`, `ficha.html`, `js/`, `css/`): [MIT](LICENSE).
- **Datos** (`data/`): derivados de OpenStreetMap y de Overture Maps, bajo la [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Ver [LICENCIA-DATOS.md](LICENCIA-DATOS.md) para las atribuciones.

## Cómo se actualiza

Cada lunes, después de calcular el impacto, la brecha y las áreas, el flujo de trabajo semanal del proyecto de origen exporta solo los archivos publicables y los copia a `data/` de este repositorio con un commit `Corte AAAA-MM-DD`. Si nada cambió, no hay commit. GitHub Pages publica el sitio desde la rama `main`.

El sitio es estático (HTML, CSS y JavaScript, sin paso de compilación) y usa [MapLibre GL JS](https://maplibre.org/) 4.7.1, [marked](https://marked.js.org/) y [DOMPurify](https://github.com/cure53/DOMPurify) desde jsDelivr, con verificación de integridad (SRI).

Para verlo en local:

```sh
python3 -m http.server 8000
# y abrir http://localhost:8000/
```

---

Un proyecto de [Felipe Valdez](https://felipevaldez.com/).
