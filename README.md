<div align="center">

<img src="assets/img/icon.png" alt="Pyx" width="88" height="88">

# La web de Pyx

**El cálculo y el documento, en un mismo archivo.**

La página que presenta [Pyx](https://github.com/LorGIOO/Pyx), un editor de LaTeX con celdas de Python dentro:<br>
su historia, sus herramientas, las novedades de cada versión y el manual de usuario completo.

</div>

---

## Qué hay

| Página | Archivo | Qué cuenta |
|---|---|---|
| Portada | `index.html` | La historia de Pyx en trece capítulos, con demostraciones que funcionan en el navegador: la hoja que se gira, el laboratorio con una memoria de cálculo de verdad, el grafo reactivo, los cuadernos vinculados, el corrector, el Excel con `\celda`, el autocompletado, el pegado de tablas y las anotaciones del visor. |
| Manual | `manual/index.html` | El manual de usuario entero, con índice, buscador y prueba de atajos. **Se genera**; no se edita a mano (ver abajo). |
| Novedades | `novedades/index.html` | Todas las versiones, a partir de `assets/data/novedades.js`. |
| Privacidad | `privacidad/index.html` | Qué datos trata la web y qué conexiones hace la aplicación. |
| Firma de código | `firma/index.html` | La política de firma de código (*code signing policy*) que exige SignPath Foundation: qué se firma, quién lo aprueba y la privacidad. |
| Error 404 | `404.html` | La página que sirve GitHub Pages cuando una dirección no existe. |

Es una web estática: HTML, CSS y JavaScript sin dependencias ni paso de compilación. Las fuentes (Computer Modern y JetBrains Mono, con licencia OFL) están en `assets/fonts/`, así que la web no contacta con ningún servicio externo.

```
.
├── index.html            portada
├── manual/               manual (index.html se genera; plantilla.html es la plantilla) y el PDF
├── ejemplos/             proyectos de ejemplo: src/ (fuentes), descargas/ (.zip), pdf/, img/ (vistas previas)
├── novedades/            historial de versiones
├── privacidad/           política de privacidad
├── 404.html
├── assets/
│   ├── css/              base.css (común) · home.css (portada) · doc.css (manual, novedades, privacidad) · ejemplos.css
│   ├── js/               common.js (común) · home.js (escenas de la portada) · manual.js
│   ├── data/novedades.js las versiones
│   ├── fonts/            CMU Serif, CMU Sans y JetBrains Mono (woff2)
│   └── img/              capturas reales de Pyx, icono e imagen para redes sociales
└── tools/
    ├── manual.py         genera el manual web a partir de manual-pyx.pltx
    ├── ejemplos.py       empaqueta, compila y previsualiza los ejemplos
    ├── ejemplos_pagina.py  escribe ejemplos/index.html (textos de cada ejemplo)
    ├── og.html · og.js   generan assets/img/og.png
```

## Tareas habituales

### Anunciar una versión nueva

1. Abre `assets/data/novedades.js` y añade un objeto **al principio** de la lista (el archivo explica cada campo). La portada muestra la primera versión; `/novedades/` las muestra todas.
2. Si cambia el número de versión, búscalo en `index.html` (aparece en la portada y en la sección de descargas) y en `manual/plantilla.html`.

### Añadir o cambiar un ejemplo

Los proyectos están en `ejemplos/src/<nombre>/`, con sus `.pltx` en texto plano para que se lean en GitHub. Al construirlos se convierten al formato que guarda Pyx, se comprimen, se compilan dos veces con el compilador real de Pyx (Python y XeLaTeX de verdad, con `test/e2e/real-compile.test.js` del repositorio de Pyx) y se hacen las vistas previas:

```bash
PYX_REPO=../Pyx python3 tools/ejemplos.py            # todos
PYX_REPO=../Pyx python3 tools/ejemplos.py 03-cuaderno-de-jupyter
python3 tools/ejemplos.py --pagina                   # solo la página
```

Un ejemplo nuevo necesita su documento principal en `RAIZ` (`tools/ejemplos.py`) y su texto en `EJEMPLOS` (`tools/ejemplos_pagina.py`); los fragmentos de código de la página se leen por líneas de los archivos reales. Todos los datos deben ser ficticios.

### Actualizar el manual

El manual web sale de la misma fuente que el PDF, el documento `manual-pyx.pltx` del repositorio de Pyx:

```bash
python3 tools/manual.py "../Pyx/Manual de usuario/manual-pyx.pltx"
cp "../Pyx/Manual de usuario/Manual de usuario de Pyx.pdf" manual/manual-pyx.pdf
```

El script solo usa la biblioteca estándar de Python. Escribe `manual/index.html` a partir de `manual/plantilla.html`, extrae la gráfica que calcula una celda del manual (`assets/img/flecha.png`) y avisa si alguna orden de LaTeX se ha quedado sin convertir. Los valores que calculan las celdas del manual (fecha, versiones de Python y NumPy, la flecha del capítulo 7) están en `VALORES_PY`, al principio del script.

Si el manual usa capturas nuevas, conviértelas a WebP y ponlas en `assets/img/` con el mismo nombre:

```bash
python3 -c "from PIL import Image; import sys; [Image.open(f).save(f[:-4]+'.webp', quality=90, method=6) for f in sys.argv[1:]]" capturas/*.png
```

### Ver la web en local

```bash
python3 -m http.server 8000
```

y abre <http://localhost:8000>.

## Publicación

La web se publica en **<https://lorgioo.github.io/Pyx-web/>** con GitHub Pages, que sirve la rama `gh-pages`. No hace falta tocarla: el flujo `.github/workflows/publicar.yml` copia `main` en `gh-pages` cada vez que se sube un cambio, y en un par de minutos está en línea. Se trabaja siempre en `main`.

En `Settings → Pages` debe figurar `Deploy from a branch` con la rama `gh-pages` y la carpeta `/ (root)`. El archivo `.nojekyll` evita que GitHub procese la web con Jekyll.

## Licencia

El código de la web, con licencia [MIT](LICENSE). Las fuentes conservan su licencia: Computer Modern Unicode y JetBrains Mono, [SIL Open Font License 1.1](assets/fonts/LICENSE-FONTS.txt). Las capturas son de Pyx.
