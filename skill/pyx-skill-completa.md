# Pyx — conocimiento completo para asistentes de IA (Claude, ChatGPT…)
Este archivo reúne la skill de Pyx en un solo documento: súbelo como «conocimiento» de un GPT personalizado o de un proyecto, o pégalo como instrucciones. Versión 3.0.0. Web: https://lorgioo.github.io/Pyx-web/ · Código: https://github.com/LorGIOO/Pyx

<!-- ===== SKILL.md ===== -->

---
name: pyx
description: Experto en Pyx, el editor LaTeX con celdas Python tipo Jupyter (documentos .pltx, celdas %#python … %#end, puente \py{} y \pyif{}, handcalcs con %%render, cuadernos con \pynotebook, Excel con \hoja y \celda, sus alias \sheet/\cell y \celdaif, conector de IA con un botón (Claude, ChatGPT/Codex, modelos locales) que edita a la vez que el usuario, servidor MCP con 18 herramientas que dan a la IA el contexto entero: selección, celdas, registro, carpetas de la app). Úsala para escribir código Pyx que funcione a la primera (memorias de cálculo, tablas y figuras generadas con Python, texto que reacciona al cálculo), para explicar cómo funciona la app y sus singularidades, para diagnosticar y resolver cualquier problema (PDF que no se actualiza, \py vacío, handcalcs, kernel, compilación lenta o colgada, SyncTeX, \includepdf) y para trabajar en el código fuente de Pyx. Incluye la subskill para que la propia IA exporte el documento a Word «a pelo» (lee todo el proyecto, convierte y revisa contra el PDF hasta que coincida). Actívala también para explicar cómo conectar Pyx a Claude, ChatGPT o un modelo local, para pasar un documento Pyx/LaTeX a Word, y siempre que se mencione Pyx, un archivo .pltx, %#python, \py{…}, \pyif, \celda o handcalcs dentro de un documento LaTeX.
---

# Pyx

Pyx une **el cálculo y el documento en un mismo archivo**: un editor LaTeX de escritorio
(Tauri 2 + SolidJS + CodeMirror 6 + PDF.js) con un **kernel Python persistente tipo Jupyter**.
Escribes Python en celdas dentro del `.tex`/`.pltx`, metes los resultados en el texto con
`\py{…}`, haces que el texto reaccione al cálculo con `\pyif{…}{…}{…}`, y al compilar sale un
PDF con tipografía LaTeX y los números ya calculados. Cambia un dato → recompila → toda la
memoria se recalcula. Su uso típico: **memorias de cálculo de ingeniería** (hidráulica, marítima, estructuras…),
informes técnicos y trabajos académicos.

Código fuente: GitHub `LorGIOO/Pyx` (licencia MIT). Web: https://lorgioo.github.io/Pyx-web/. Responde en el idioma del usuario.

## Reglas de oro (no negociables)

1. **Nunca muestres preámbulo salvo que el usuario lo pida explícitamente.** Entrega solo el
   **código principal**: celdas `%#python … %#end` y el cuerpo LaTeX que va dentro del
   documento. Nada de `\documentclass`, `\usepackage`, `\begin{document}`, `\sisetup`,
   definiciones de colores o estilos. El preámbulo del usuario (su `memoria.sty` y su
   `_Preámbulo.pltx`) ya existe. Si el código necesita de verdad un paquete que podría no
   estar cargado, dilo en **una sola línea fuera del bloque** («requiere `booktabs`»), sin
   escribirlo.
2. **Todo import va en las celdas.** El kernel arranca vacío, como Jupyter: nada viene
   precargado (ni numpy, ni `figure`, ni `ureg`). Los ayudantes de Pyx se importan:
   `from pyx import figure, figtex, tabletex, tex, texesc`.
3. **Cadenas LaTeX en Python siempre como *raw strings*** (`r"\frac{a}{b}"`, `rf"…"`). Sin
   la `r`, `"\textbf"` contiene un tabulador (`\t`), `"\frac"` un salto de página (`\f`),
   `"\beta"` un retroceso (`\b`)… En f-strings, las llaves literales de LaTeX se duplican:
   `rf"\SI{{{F:.2f}}}{{\kilo\newton}}"`.
4. **`\py{}` se evalúa al final, contra el estado FINAL del kernel.** Si un capítulo posterior
   reasigna `F`, todas las `\py{F}` anteriores mostrarán el último valor. Usa nombres únicos
   por apartado (`F_muro`, `F_c2`) o diccionarios. (handcalcs, en cambio, fija sus valores
   cuando la celda se ejecuta.)
5. **Rutas relativas a la carpeta del documento RAÍZ**, tanto en Python (`open`, `pd.read_excel`)
   como en LaTeX (`\includegraphics`, `\includepdf`). En la estructura habitual del usuario
   (`Proyecto/1. Main/_Preámbulo.pltx`), los recursos están en `../999. Recursos/…`.
6. **No toques archivos reales del usuario** sin que lo pida: para
   probar, trabaja sobre copias en el scratchpad. No hagas `commit` ni `push` sin que se pida.

## Pyx y las IAs: el servidor MCP (2.7)

Pyx lleva dentro un **servidor MCP**: una IA conectada trabaja *dentro* de la app, a la vez que la persona, con **18 herramientas** (detalle y pasos en `referencia/funciones.md` → «Trabajar con una IA»). Lo esencial:

- **Conectar**: Inicio → IA → **Conectar IA** → «Conectar y abrir» en la tarjeta de Claude, ChatGPT · Codex (la app de ChatGPT no admite MCP local; se usa Codex con la cuenta de ChatGPT), Claude Code, Gemini CLI, Cursor, VS Code, Windsurf, LM Studio, Jan o AnythingLLM. Pyx escribe su configuración y abre la app. **Modelo local**: Inicio → IA → **Chat** (Ollama, LM Studio, Jan, llama.cpp… cualquier API compatible con OpenAI, o Claude, OpenAI, Gemini, Mistral y OpenRouter con clave). Si alguien pregunta cómo conectarlo, dale esos pasos numerados.
- **Contexto completo**: `pyx_context` da documento, cursor, **texto seleccionado**, celda y sección actuales y errores; `get_log`, `get_problems` y `list_cells` dicen qué falló y dónde; `pyx_app` dónde están el manual, los ejemplos y la carpeta de configuración (editable); `pyx_guide` esta guía, **incluida en la instalación** (`skill/`).
- **Si eres la IA conectada**: `pyx_context` → `pyx_guide` (resumen) → lee el documento entero → edita **solo lo pedido** con `edit_document` (texto exacto) → `compile` → corrige con `get_log`/`list_cells`/`point_at`. Tus cambios se ven al momento con tu cursor y marcados; la persona los acepta o revierte. No guardes salvo que te lo pidan.

## Sintaxis esencial (resumen; detalle en `referencia/sintaxis.md`)

```latex
%#python
import math
D = 0.50                     # diámetro (m)
A = math.pi * (D / 2)**2     # área (m²)
%#end

El área de la sección es \py{round(A, 4)}~m$^2$.
\pyif{A > 0.15}{\textcolor{red}{Sección sobredimensionada.}}{Dentro de lo previsto.}
```

| Elemento | Qué hace |
|---|---|
| `%#python` … `%#end` | Celda Python (son comentarios LaTeX: el archivo sigue siendo LaTeX válido). Cada marcador en su propia línea. La app añade sola un `id=…` estable al ejecutar. |
| `\py{expr}` | Inserta el valor de `expr` formateado de forma estricta (ver abajo). Si falla, **no imprime nada** y el error aparece en «Avisos de Pyx». |
| `\py*{expr}` | Muestra literalmente el texto `\py{expr}` (para documentar). |
| `\pyif{cond}{sí}{no}` | Elige una rama según `bool(cond)`. La rama `{no}` es opcional; se puede anidar y las ramas admiten `\py{}`. |
| `%%render` / `%%tex` | Celdas **handcalcs**: el desarrollo del cálculo se compone en el PDF en el sitio de la celda. Requieren `import handcalcs.render` antes (en una celda previa o en líneas anteriores de la misma celda). |

Formato de `\py{}`: enteros exactos; floats en **coma fija** con 12 cifras significativas y
sin ceros sobrantes (`0.1+0.2` → `0.3`); extremos (|x|<10⁻⁹ o ≥10²¹) como `m×10ⁿ`; **NaN e
Inf son error** (nunca llegan al PDF); un `array` de numpy es error (usa `tex(arr)`); pint y
sympy salen tipografiados con `\ensuremath{…}`; una `str` se inserta tal cual como LaTeX (solo
se escapa un `%` suelto en cadenas de una línea); cualquier otro objeto se escapa como texto.

## Lo que solo llega al PDF por estas vías

El PDF recibe **únicamente**: el texto LaTeX, los valores de `\py{}`, la rama elegida de
`\pyif{}` y los bloques de las celdas `%%render`/`%%tex`. **Nada de lo que una celda imprima o
muestre** (print, tablas de pandas, figuras de matplotlib) pasa al PDF: eso se ve en la salida
de la celda en el editor. Para llevar algo al PDF:
- un número o texto → `\py{…}`;
- una tabla o bloque LaTeX → construye la cadena en la celda y ponla con `\py{tabla}`
  (las cadenas multilínea se insertan crudas) o usa `tabletex(df, …)`;
- una figura → **en la celda que dibuja**: `fig_x = figtex("nombre", caption=…, label=…)` y en
  el texto `\py{fig_x}`; o `p = figure("nombre")` en la celda + `\includegraphics[…]{\py{p}}`
  (se guarda en `xref/` junto a la raíz). **Nunca** `\py{figtex(…)}` directamente en el texto:
  al evaluarse ya no hay figura abierta y sale una imagen **en blanco**.

## Cómo trabajar con una petición

Clasifícala y sigue el flujo correspondiente:

1. **«Hazme el código Pyx de…»** (lo más habitual) → lee `referencia/ejemplos.md` si el caso se
   parece a una receta. Entrega:
   - una frase de qué hace el código;
   - **un único bloque** ```` ```latex ```` con celdas + cuerpo, listo para pegar dentro del
     documento (nunca preámbulo);
   - como mucho 2-4 viñetas con supuestos (unidades, nombres de variables que reutilizar,
     archivos que deben existir) y, si aplica, la línea «requiere `paquete`».
   Antes de entregarlo, pasa la **lista de comprobación** de abajo.
2. **«¿Cómo funciona…?» / «¿por qué Pyx hace…?»** → `referencia/funciones.md` (todo lo que no son celdas), `referencia/app.md` (archivos, compilación,
   kernel, SyncTeX, carpeta de trabajo) y `referencia/kernel.md` (Python).
3. **«Me falla…» / «no se actualiza…» / «se queda compilando…»** → `referencia/problemas.md`:
   localiza el síntoma, pide o lee el registro («Avisos de Pyx», «Tiempos de Pyx», el log del
   motor) y aplica la solución. Diagnostica antes de proponer cambios.
4. **«Cambia/arregla la app Pyx»** (código fuente) → `referencia/desarrollo.md`: mapa del
   repositorio, comandos de prueba y las trampas del entorno.
5. **«Pásame esto a Word» / «hazme tú el Word»** → subskill `referencia/word-con-ia.md`:
   interpreta qué quiere, **lee todo el proyecto** (raíz, capítulos, `.sty`, `.aux`, `.bbl`, PDF),
   convierte sobre una copia y **revisa contra el PDF compilado** hasta que coincida.

Si la carpeta del proyecto del usuario está disponible y vas a usar entornos o comandos
propios de su plantilla (por ejemplo los definidos en `memoria.sty`), **léela antes** en vez
de suponer: no inventes macros que la plantilla no define.

## Lista de comprobación antes de entregar código Pyx

- [ ] Sin preámbulo (salvo petición expresa).
- [ ] Cada celda abre con `%#python` y cierra con `%#end`, cada uno en su línea.
- [ ] Todos los `import` están en las celdas; los ayudantes vienen de `from pyx import …`.
- [ ] Cadenas LaTeX en Python como `r"…"` / `rf"…"`, con llaves duplicadas en f-strings.
- [ ] Llaves equilibradas dentro de cada `\py{…}` y `\pyif{…}{…}{…}`.
- [ ] Nombres de variables únicos donde se reutilicen (regla 4).
- [ ] Ningún `\py{}` dentro de un comentario `%` ni de un entorno verbatim/minted/lstlisting
      (ahí no se evalúa, o en un comentario una cadena multilínea escaparía de él).
- [ ] Unidades coherentes y explícitas; nada de NaN/Inf posibles sin controlar (`\pyif`).
- [ ] Para `\num{}`/`\qty{}` de siunitx, pasa números puros (`\py{F.m}` con pint, `round(x, 2)`).
- [ ] `figure()`/`figtex()` llamados en la celda que dibuja y guardados en una variable (nunca
      dentro de `\py{}` en el texto: imagen en blanco).
- [ ] handcalcs: `import handcalcs.render` antes del primer `%%render`; una asignación por línea.
- [ ] Rutas relativas a la carpeta raíz (`../999. Recursos/…` en la estructura habitual).
- [ ] Si va en un capítulo `.tex`, que tenga al menos una celda o sea `.pltx`: en un `.tex`
      sin celdas los `\py{}` **no se evalúan** (no imprimen nada).

## Referencias

- `referencia/sintaxis.md` — celdas, `\py`, `\py*`, `\pyif`, handcalcs, módulo `pyx`, formato.
- `referencia/app.md` — archivos `.pltx`/`.tex`, documento raíz, compilación, carpeta de trabajo,
  vista previa en vivo, SyncTeX, guardas, vigilante, atajos.
- `referencia/kernel.md` — el kernel Python: qué hace igual que Jupyter y qué no.
- `referencia/problemas.md` — guía de diagnóstico síntoma → causa → solución.
- `referencia/ejemplos.md` — recetas probadas (cálculo, CUMPLE/NO CUMPLE, tablas, figuras,
  handcalcs, pint, Excel/CSV, capítulos).
- `referencia/desarrollo.md` — arquitectura del código de Pyx y cómo modificarlo con seguridad.
- `referencia/word-con-ia.md` — **subskill**: exportar a Word «a pelo» con la IA (leer el proyecto, convertir, revisar contra el PDF).
- `referencia/funciones.md` — cuadernos y `.py` (`\pynotebook`, `\pyfile`), Excel/CSV (`\hoja`, `\celda`
  con el formato de Excel, celdas vacías o con error, referencias que siguen a su celda), conector de IA
  (MCP, chat local, cursor y marcas de la IA), carteles al pasar el ratón, notas `\todo`, panel «Por hacer», comparar versiones, motor, velocidad,
  visor (modos, reglas), editor, guardar como Word (.docx), corrector y diccionario.txt, archivos de configuración, actualizaciones y estructura interna.

<!-- ===== referencia/sintaxis.md ===== -->

# Sintaxis de Pyx

## 1. Celdas Python

```latex
%#python
import numpy as np
L = 6.0      # luz (m)
q = 12.5     # carga (kN/m)
M = q * L**2 / 8
%#end
```

- `%#python` y `%#end` son **comentarios LaTeX**: el archivo sigue compilando en cualquier
  editor. Cada uno debe empezar su propia línea (se admiten espacios delante).
- Al ejecutar, la app añade un identificador estable: `%#python id=a1b2c3d4`. No hace falta
  escribirlo; si ya está, **no lo cambies** (es la clave con la que se guardan los resultados y
  los bloques de handcalcs).
- El cuerpo es Python normal (tabuladores o espacios, `match`, `async`/`await` de nivel
  superior, anotaciones…). El espacio de nombres es **común a todas las celdas** del proyecto.
- Orden de ejecución: **orden del documento**, entrando en cada `\input`/`\include` donde
  aparece (las celdas de un capítulo se ejecutan en la posición de su `\input`). Profundidad
  máxima de `\input` anidados: 3.
- Una celda que falla **detiene** las siguientes en esa compilación (sus valores serían
  incorrectos). El error se ve en la celda (traza coloreada con la línea exacta del documento)
  y en «Avisos de Pyx».
- Dentro de entornos verbatim (`verbatim`, `Verbatim`, `lstlisting`, `minted`, `alltt`,
  `comment`, `filecontents`) los marcadores son **código mostrado**, no celdas.
- La celda **no deja rastro en el PDF**: desaparece del `.build.tex` (salvo las de handcalcs,
  que se sustituyen por su bloque).
- Magias de IPython admitidas en celdas normales: `%matplotlib inline`, `%time`, `%timeit`,
  `%%time`, `%%capture`, `%%writefile`, `%%html`, `!cmd`, `x = !cmd`, `%load_ext autoreload`…
  (cargan IPython la primera vez: ~1 s).

## 2. `\py{expresión}` — valores en el texto

- `expresión` es **cualquier expresión Python** evaluada en el espacio de nombres del kernel:
  `\py{M}`, `\py{round(M, 2)}`, `\py{f"{M:.2f}"}`, `\py{max(lista)}`, `\py{df.loc[0, 'Q']}`.
- Llaves **equilibradas**: las f-strings con llaves (`\py{f"{x:.3f}"}`) funcionan. Una
  `\py{` sin cerrar se ignora y se avisa (el resto del documento sigue compilando).
- Se evalúan **todas al final**, cuando ya han corrido todas las celdas, contra el estado
  final. Consecuencia: una variable reasignada después cambia también las `\py{}` anteriores.
  Usa nombres únicos por apartado o estructuras (`res["muro"]["F"]`).
- Si la expresión falla (NameError, NaN, array…), **no imprime nada** en el PDF y se lista en
  «Avisos de Pyx» con su línea. Nunca aparece «??» ni basura en la página.
- Funciona en modo texto y en modo matemático: `$F = \py{F}$~kN`, `\[ M = \py{M} \]`.
- **No** se evalúa: dentro de verbatim/`\verb`, ni en archivos `.tex` sin celdas (regla por
  archivo, ver `app.md`). En un comentario `% … \py{x}` sí se sustituye (queda comentado), pero
  una cadena multilínea escaparía del comentario: no pongas `\py{}` en comentarios.

### Formato del valor (estricto, pensado para documentos con validez técnica)

| Valor | Resultado |
|---|---|
| `int`, `bool`, enteros numpy | dígitos exactos (`True`/`False` para bool) |
| `float` | coma fija, 12 cifras significativas, sin ceros finales: `0.1+0.2` → `0.3`, `1e20` → `100000000000000000000`, `2.50` → `2.5` |
| `float` grande (≥10¹²) | representación exacta, sin ceros falsos: `12345678901234.5` |
| `float` extremo (\|x\|<10⁻⁹ o ≥10²¹) | `\ensuremath{1.5\times10^{-12}}` |
| `NaN`, `Inf` | **error** (nunca llegan al PDF) |
| `float32`/`float16` | su representación más corta (`0.1`, no `0.10000000149`) |
| array numpy 0-d | como escalar |
| array numpy | **error** → usa `tex(arr)` |
| `Decimal`, `Fraction` | coma fija exacta / `1/3` |
| pint `Quantity` | `\ensuremath{9.81\,\frac{\mathrm{m}}{\mathrm{s}^{2}}}` |
| sympy entero/flotante | como número |
| otro objeto sympy | `\ensuremath{<sympy.latex>}` |
| `str` | **LaTeX tal cual**; en cadenas de UNA línea se escapa un `%` suelto (`f"{r:.1%}"` → `25.0\%`). Las multilínea van crudas. |
| objeto con `_repr_latex_` | su LaTeX (matemáticas envueltas en `\ensuremath`) |
| cualquier otro | su texto **escapado** (`{'a': 1}` → `\{'a': 1\}`) |

Control del redondeo: hazlo tú en la expresión (`round(x, 2)`, `f"{x:.2f}"`). Para coma decimal
o separación de miles, deja el número en manos de siunitx: `\num{\py{round(x, 3)}}`,
`\qty{\py{round(F, 1)}}{\kilo\newton}` (o `\SI` en siunitx antiguo). Con pint, pasa la
magnitud: `\qty{\py{F.to('kN').m}}{\kilo\newton}`.

## 3. `\py*{expresión}` — mostrar la sintaxis literal

Imprime el texto `\py{expresión}` tal cual (como `\%` imprime `%`). Útil en manuales.

## 4. `\pyif{condición}{rama sí}{rama no}` — texto que reacciona al cálculo

```latex
La tensión máxima es \py{round(sigma, 1)}~MPa, por lo que la sección
\pyif{sigma <= fyd}{\textbf{CUMPLE}}{\textbf{\textcolor{red}{NO CUMPLE}}}.
```

- Se evalúa `bool(condición)` al final (como `\py{}`).
- `{rama no}` es opcional: `\pyif{c}{texto}` muestra `texto` o nada.
- Las ramas pueden contener párrafos, `\py{}`, figuras y otros `\pyif` anidados.
- Si la condición falla, se toma la rama «no» y se avisa en «Avisos de Pyx».

## 5. handcalcs (`%%render`, `%%tex`)

```latex
%#python
import handcalcs.render
from math import sqrt
%#end

%#python
%%render params
b = 0.30   # ancho (m)
h = 0.50   # canto (m)
f_ck = 25  # (MPa)
%#end

%#python
%%render 2
A_c = b * h
W = b * h**2 / 6
%#end
```

- Vale handcalcs 1 o 2, la que tenga el Python del usuario (con la 2 basta `import handcalcs`,
  y `params`, `short`… no hacen nada: usa sus comentarios `# hc: …`).
- `import handcalcs.render` es **obligatorio**, igual que en Jupyter (si falta: error
  `MagicNotRegistered`). Puede ir en una celda anterior o en líneas **previas** de la misma
  celda (extensión de Pyx: lo que va antes de `%%render` se ejecuta pero no se compone).
- La línea `%%render [opciones]` va sola. Opciones de handcalcs: `params` (valores en
  columnas), `long`, `short`, `symbolic`, `sympy`, un entero de precisión (`%%render 3`),
  `sci_not`. Primera línea de comentario equivalente: `# Parameters`, `# Long`, `# Short`,
  `# Symbolic`.
- El bloque compuesto (`\[ \begin{aligned} … \end{aligned} \]`) **sustituye a la celda en el
  PDF**, en su posición; en el editor se ve con KaTeX. `%%tex` además imprime el LaTeX.
- Una asignación por línea; comentarios al final de línea aparecen como descripción.
  Condicionales en el formato de handcalcs (`if h > 2: c = 1` / `else: c = 0`, una rama por
  línea). Bucles y funciones con varias líneas no se componen (calcúlalos en una celda normal).
- Las líneas `import`/`from` dentro del bloque se ejecutan pero no se componen.
- Opciones globales: `handcalcs.set_option("param_columns", 3)`,
  `"math_environment_start"` (por defecto `aligned`), `"line_break"`,
  `"preferred_string_formatter"` (`"~L"` para pint), `"decimal_separator"`… En cada
  compilación completa se reinician a sus valores por defecto (o a los guardados con
  `handcalcs.save_config()`): ponlas en una celda del documento si las quieres.
- Las variables de una celda handcalcs siguen disponibles para `\py{}` y celdas posteriores.
- Decorador: `from handcalcs import handcalc`; `@handcalc()` devuelve `(latex, valor)`;
  el `latex` se inserta con `\py{…}`.

## 6. El módulo `pyx`

```python
from pyx import figure, figtex, tabletex, tex, texesc
from pyx import display, HTML, Markdown, Image, Audio, Video
```

| Función | Uso |
|---|---|
| `figure(nombre, fig=None, dpi=150)` | Guarda la figura actual (o `fig`) en `xref/<nombre>.png` **junto al documento raíz** y devuelve la ruta relativa `"xref/<nombre>.png"`. Después de `plt.show()` en la misma celda, usa la figura recién mostrada. |
| `figtex(nombre, caption=None, label=None, width=0.8, fig=None, dpi=150, placement="htbp")` | Guarda la figura y devuelve el entorno `figure` completo (`\centering`, `\includegraphics[width=…\linewidth]`, `\caption`, `\label`). |
| `tabletex(obj, caption=None, label=None, prec=None, index=False, placement="htbp")` | Entorno `table` completo a partir de un DataFrame (vía `to_latex`: usa `\toprule`… de booktabs; con pandas ≥2 necesita `jinja2`). No alinea columnas ni fija decimales: para eso, `df.to_latex(index=False, float_format="%.2f", column_format="lrr")` en la celda (receta 6 de `ejemplos.md`). |
| `tex(obj, prec=None, env="bmatrix", index=False)` | LaTeX de un objeto: sympy → `sympy.latex` (modo matemático); pint → `{:~L}` (modo matemático); array numpy → `\begin{bmatrix}…` (modo matemático, amsmath); DataFrame/Series → `tabular`; float + `prec` → redondeado. |
| `texesc(s)` | Escapa `\ & % $ # _ { } ~ ^` para insertar texto arbitrario. |
| `display(…)`, `HTML`, `Markdown`, `Image`, `Audio`, `Video` | Salidas ricas **en el editor** (no en el PDF). |

**`prec` no significa lo mismo en todos los casos**: con un `float` son **decimales**
(`%.{prec}f`); con arrays de numpy y DataFrames son **cifras significativas** (`%.{prec}g`:
`prec=3` convierte `1234.5` en `1.23e+03`). Para tablas con decimales fijos, redondea antes
(`df.round(2)`) y no pases `prec`.

> ⚠️ **`figure()` y `figtex()` se llaman SIEMPRE dentro de la celda que dibuja**, guardando el
> resultado en una variable, y en el texto se pone la variable:
>
> ```latex
> %#python
> import matplotlib.pyplot as plt
> from pyx import figtex
> plt.plot(x, y)
> fig_perfil = figtex("perfil", caption="Perfil longitudinal", label="fig:perfil")
> %#end
>
> \py{fig_perfil}
> ```
>
> Escribir `\py{figtex("perfil")}` directamente en el texto **produce una imagen en blanco**
> (comprobado): las `\py{}` se evalúan al final, cuando Pyx ya ha cerrado todas las figuras al
> terminar cada celda (como Jupyter inline), así que se guarda una figura nueva y vacía.
> Lo mismo con `\includegraphics{\py{figure("g")}}`: usa `p = figure("g")` en la celda.

Ejemplo de matriz: `\[ K = \py{tex(K, prec=3)} \]` (`K` array de numpy; `prec` = cifras
significativas).

## 7. Directivas en comentarios

- `% !TEX root = ../_Preámbulo.pltx` — en un capítulo: qué documento raíz compilar.
- `% !TeX program = pdflatex` (o `xelatex`, `lualatex`) — motor del documento (por defecto
  xelatex; el ajuste por documento en Configuración tiene prioridad).

<!-- ===== referencia/funciones.md ===== -->

# Todo lo demás que hace Pyx (2.7)

Referencia de las funciones que no son celdas ni `\py{}`: datos externos,
notas, revisión, visor, configuración y estructura interna. Úsala para
responder «¿cómo hago…?» y para diagnosticar.

## Cuadernos de Jupyter y archivos `.py`: `\pynotebook` / `\pyfile`

```latex
\pyfile{calculos/datos.py}
\pynotebook{calculos/oleaje.ipynb}
La altura de ola de diseño es $H_s = \py{Hs}$~m.
```

- Los dos comandos son el mismo y admiten ambos tipos; sin extensión, `\pyfile{x}` busca `x.py` y `\pynotebook{x}` busca `x.ipynb`.
- Ruta: primero relativa al documento principal (como `\input`), luego a la carpeta del capítulo.
- No escriben nada en el PDF: desde ese punto, `\py{}`, `\pyif` y las celdas ven las variables del archivo (también funciones, que se llevan lo que usan).
- **No se vuelven a ejecutar**: los valores vienen, por orden, del kernel de Jupyter abierto (VS Code, JupyterLab), de los valores guardados, o de ejecutar el archivo una vez. Si el código cambió con Jupyter cerrado, solo se ejecutan las celdas modificadas y las que dependen de ellas.
- Con «compilar al escribir», Pyx vigila esos archivos y los datos que leen: guardar en VS Code actualiza el PDF.
- Un `.py` con separadores `# %%` se ejecuta por bloques.
- Varios archivos con la misma variable: cada `\py{}` usa la del archivo **más próximo por encima**.
- Las figuras del cuaderno no se traen: se guardan como archivo y se colocan con `\includegraphics`.

## Excel y CSV sin Python: `\hoja` y `\celda`

```latex
\hoja[Mediciones]{datos/obra.xlsx}
El presupuesto total es de \celda{E8} euros, $x = \celda{E9}$.
\begin{tabular}{lrrr}\toprule \celda{A1:D1} \\ \midrule \celda{A2:D7} \bottomrule\end{tabular}
```

- `\hoja[Hoja]{libro.xlsx}` (o `.xlsm`, `.csv`) vincula libro y hoja hasta el siguiente `\hoja`; puede ir en el preámbulo. Un capítulo sin `\hoja` propio usa el del documento principal.
- **Alias en inglés** (idénticos): `\sheet` = `\hoja`, `\cell` = `\celda`, `\cellif` = `\celdaif`. Un `\cell`/`\cellif` sin libro en vigor se deja intacto (puede ser de otro paquete).
- `\celda{E4}`, rango `\celda{E4:E8}` (fila → `a & b`, columna → filas de tabla, bloque → cuerpo de tabla), transpuesto `\celda[T]{…}`, otra hoja `\celda{Resumen!B2}`, nombres definidos `\celda{Caudal}`.
- **Libro u hoja por celda**: `\celda[hoja=Datos]{E4}`, `\celda[libro=otro.xlsx]{B2}` (también `sheet=`, `book=`), o una palabra suelta = hoja (`\celda[sedimentos]{E4}`), con extensión = libro.
- **Opciones del corchete: solo `T`, la hoja y el libro.** Desde 2.5 **no hay formatos propios** (`[.3f]`, `[coma]`, `[abs]`, plantillas, `cmd=`, `color=`, `[excel]` se retiraron: se ignoran y se avisa en el registro). No los sugieras nunca.
- **Sale lo que Excel MUESTRA**: decimales del formato de la celda (`0.000` → tres; «Aumentar decimales» en Excel + guardar → uno más en el PDF), miles, `%`, fechas, horas, texto del formato (`0.00 "kN"` → `12.50 kN`). Celda «General»: como Excel, ≤ 10 cifras significativas, sin ruido de coma flotante. Redondeo de Excel (1,005 → 1,01). **Para cambiar decimales: en Excel, no en Pyx.**
- **Coma o punto decimal = idioma del documento**: babel (`[spanish]`, la última lengua de sus opciones o de las de la clase) o polyglossia (`\setdefaultlanguage`). Español, francés, alemán… → `0{,}5`; inglés o sin idioma → `0.5`. La coma va como `{,}`, válida en texto y en `$…$`.
- **Tipografía la decide el LaTeX alrededor**: `\celda{E4}` = texto del documento; `$\celda{E4}$` = fórmula; `\textbf{\celda{E4}}` etc. Alrededor de un rango se aplica a cada celda (`\textbf{\celda{A2:G2}}`).
- **Tablas con columnas normales** (`l`, `c`, `r`, `p{…}`): no hacen falta columnas siunitx `S`/`P{…}{…}`/`Q{…}{…}` para los números. Filas escritas a mano conviven con las de `\celda`. (El texto de una celda va entre llaves `{muy bien}`, inofensivo en cualquier columna.)
- **Vacías y con error no escriben nada (2.6)**: una celda vacía o con `#¡REF!`, `#¡DIV/0!`, `#N/A`, `#¡VALOR!`… **no pone nada en el PDF** (ni símbolo ni marca), como si estuviera en blanco. **Nunca detienen la compilación, el índice ni la tabla.** El aviso está en el editor: texto naranja junto al comando («E44 está vacía — no sale en el PDF»), cartel del ratón y lista de Problemas. Lo mismo para una dirección, hoja o archivo que no existe.
- **Referencias ancladas (2.6)**: Pyx guarda una «foto» de cada hoja usada (solo huellas de los valores). Al compilar, si en Excel se insertaron o borraron filas/columnas, encuentra dónde fue cada celda y **reescribe la referencia en el documento** (`\celda{E44}` → `\celda{E45}`), también en capítulos cerrados. Mientras se escribe, el valor en gris avisa «ahora en E45 (se corrige al compilar)». Cambiar valores sin mover nada no toca ninguna referencia; con cambios masivos + filas movidas solo corrige lo seguro y lo dice el registro.
- **Trazabilidad completa (2.8.1)**: de cada celda usada se recuerda también su valor, el **rótulo de su fila** (texto a la izquierda) y la **cabecera de su columna** (texto encima). Así se encuentra aunque la hoja sea grande y el cambio pequeño, y también si se **corta y pega** en otro sitio (`\celda{F2}` → `\celda{I11}`, se respetan los `$`). Editar el valor sin moverla no cambia la referencia. Pyx **vigila los libros** del documento: al guardar en Excel compila solo (aunque la compilación en vivo esté apagada) y reescribe todos los `\celda` afectados (abiertos en el editor con un solo Ctrl+Z; cerrados, en disco). La IA no tiene que «arreglar» referencias a mano tras cambios en el Excel.
- **Condicional**: `\celdaif{A1}{>0.35}{sí}{no}` (`{no}` opcional): `> < >= <= = <>` con número o texto (`="muy bien"`, sin mayúsculas), `vacía`/`empty`, `no vacía`. Las ramas pueden llevar `\celda`.
- El valor se ve en gris junto al comando en el editor (errores y vacías en naranja; en `\celdaif`, «valor prueba → sí/no»); al pasar el ratón, un cartel muestra lo que se imprimirá. Ctrl+clic abre Excel en esa celda. Sin subrayado azul.
- Autocompletado de argumentos (2.6): dentro de `\celda[`/`\hoja[` se ofrecen las hojas del libro; en `\hoja{`, `\input{`, `\includegraphics{`, las rutas del proyecto.
- Se lee lo que Excel **guardó** (Ctrl+S). Fórmulas sin resultado guardado se **calculan** (aritmética, comparaciones, `&`, SI anidados con texto, IFS, Y/O/NO, SI.ERROR, SUMA, PROMEDIO, MIN, MAX, CONTAR(A), CONTAR.SI, SUMAR.SI, PROMEDIO.SI, SUMAPRODUCTO, MEDIANA, PERCENTIL, CUARTIL, DESVEST, VAR, REDONDEAR…, TRUNCAR, ABS, RAIZ, POTENCIA, RESIDUO, EXP, LN, LOG, trigonométricas, textos, INDICE, COINCIDIR…); si no sabe (BUSCARV), `#¡VALOR!` en naranja + aviso. Celdas combinadas se leen en cualquiera de sus celdas. `.xls` antiguo no se lee.
- CSV: separador `;` y coma decimal del Excel español entendidos.

## Trabajar con una IA: conector y chat (2.7)

Inicio → IA → **Conectar IA** (Ctrl+Alt+M): una tarjeta por asistente (Claude, ChatGPT · Codex, Claude Code, Gemini CLI, Cursor, VS Code · Copilot, Windsurf, LM Studio, Jan, AnythingLLM) con su estado (instalado, conectado). **«Conectar y abrir»** escribe Pyx en la configuración de esa app como servidor MCP por stdio (`Pyx --mcp-stdio`, copia de seguridad `*.antes-de-pyx`) y la abre; Claude Desktop se reinicia si estaba abierto (pregunta antes). La app de ChatGPT no admite servidores MCP locales: con la cuenta de ChatGPT se usa **Codex**, en una terminal en la carpeta del proyecto. Si la IA llama con Pyx cerrado, el puente abre Pyx y espera. «Desconectar» quita a Pyx de esa configuración. «Avanzado»: interruptor del servidor (HTTP en `127.0.0.1` con token), JSON para otras apps MCP, cambiar el token.

**Chat local** (Inicio → IA → Chat, Ctrl+Alt+A; pestaña «Chat con IA» del panel lateral): Pyx detecta Ollama (11434), LM Studio (1234), Jan (1337), GPT4All, KoboldCpp, text-generation-webui, vLLM, llama.cpp/LocalAI (8080), LiteLLM, Msty, e inicia Ollama o LM Studio si están instalados y parados. Vale cualquier endpoint compatible con OpenAI (`…/v1`), y en los ajustes del chat (el nombre del modelo, arriba) hay botones para **Claude, OpenAI, Gemini, Mistral y OpenRouter** con su clave; Pyx guarda una clave por proveedor y lista los modelos. El modelo usa las mismas herramientas por *tool calling*; uno sin herramientas solo responde (Pyx lo avisa). Recomendados en local: qwen3 (4B o más; los de 1–2B responden, pero editan mal) y gpt-oss.

- **Ajustes**: «memoria» (tokens de contexto; con Ollama, 16384 si se deja vacío, porque su valor de fábrica recorta el documento sin avisar) y «Pensar antes de responder» (Ollama; más lento, desactivado de fábrica).
- **Peticiones rápidas** en el chat vacío: mejorar lo seleccionado, arreglar los errores, revisar la celda, resumir. En el editor, clic derecho sobre una selección → **«Pedir a la IA sobre la selección…»**.
- Cada bloque de código de una respuesta tiene **Insertar** (en el cursor, marcado como cambio de la IA) y **Copiar**. Si algo falla, se dice qué ha pasado y hay **Reintentar**. Detener corta también la celda o la compilación que la IA tenga en marcha.

**Edición simultánea**: la persona sigue escribiendo mientras la IA edita. La IA tiene **cursor con su nombre y color**; lo que añade se resalta, lo que quita sale tachado y hay una barra en el margen. Un documento cerrado se abre en una pestaña al fondo (no cambia la pestaña activa). Los cambios de la IA **no entran en el Ctrl+Z** de la persona: se **aceptan** o **revierten** uno a uno (clic derecho sobre el cambio) o todos (barra de estado «Claude · N cambios», panel de chat, paleta). Ctrl+Alt+J localiza a la IA, Ctrl+Alt+K oculta/muestra las marcas. `write_document` solo marca las líneas que cambian.

Herramientas (18) — lo que la IA puede hacer dentro de Pyx:

| Herramienta | Para qué |
|---|---|
| `pyx_context` | **Todo lo que la persona tiene delante**: documento activo, línea del cursor, **texto seleccionado** (con sus líneas), celda y sección donde está, índice del documento, última compilación con sus primeros errores, kernel. La primera llamada siempre. |
| `pyx_state` | Resumen breve: documentos abiertos, proyecto, PDF. |
| `read_document` | Texto numerado de un documento (el abierto con sus cambios sin guardar, o el del disco; también archivos de configuración y plantillas). |
| `edit_document` | Sustituye un fragmento EXACTO: el cambio se ve al momento, marcado, con el cursor de la IA. |
| `write_document` | Crea un archivo o reemplaza todo su texto (solo marca lo que cambia). |
| `save_document`, `open_document`, `list_files` | Guardar, abrir en Pyx, listar una carpeta. |
| `compile` | Compila (ejecuta celdas, lee Excel, genera el PDF) y devuelve errores y avisos. |
| `get_problems` | Errores y avisos de la última compilación (archivo, línea, mensaje). |
| `get_log` | El **registro** completo; `errors_only` deja solo los errores con contexto; `grep`, `tail`. |
| `list_cells` | Celdas de Python con número, líneas, código y **su última salida o error** (`index` para una). |
| `point_at` | Lleva el cursor de la IA a una línea con una nota («falta la unidad») y opcionalmente la vista de la persona. |
| `run_python` | Ejecuta código en el kernel del documento (mismas variables que las celdas; devuelve figuras). |
| `read_excel` | Valores de un rango de Excel/CSV como los lee `\celda`. |
| `pdf_page` | Una página del PDF como imagen, para comprobar la maquetación. |
| `pyx_app` | Dónde está todo en ese equipo: versión, instalación, **manual en PDF**, **ejemplos**, **guía para IAs** (`skill/`) y la **carpeta de configuración** (`config.json`, `theme.css`, plantillas de tablas/figuras/archivos, `macros.json`, `symbols.json`), editable si la persona lo pide. |
| `pyx_guide` | Esta guía (resumen, sintaxis, funciones, problemas, app, kernel, ejemplos, desarrollo), incluida en la instalación. |

**Si eres un asistente conectado**: 1) `pyx_context`; 2) antes de escribir Pyx, `pyx_guide` (resumen); 3) lee el documento entero con `read_document` para entender el contexto y cambia **solo** lo pedido con `edit_document` (texto exacto, cambios pequeños; vuelve a leer antes de cada cambio porque la persona puede estar escribiendo); «mejora la redacción de lo seleccionado» = edita esas líneas y nada más; 4) `compile`, y si falla `get_problems` / `get_log` (`errors_only`) / `list_cells` para localizar el error, `point_at` para señalarlo y corrígelo; 5) no guardes salvo que te lo pidan.

**El chat** recibe lo esencial de esta guía (reglas de oro, sintaxis y qué llega al PDF) y cada mensaje de la persona lleva el contexto actual (documento, cursor, selección, celda, errores) y el texto del documento, entero o la parte que rodea al cursor si es largo, así que «mejora lo seleccionado» o «revisa la celda 3» funcionan sin explicar más.

### Cómo conectar una IA a Pyx (pasos para dar a la persona)

1. Abre Pyx. En la pestaña **Inicio**, grupo **IA**, pulsa **Conectar IA** (o Ctrl+Alt+M).
2. **Claude (app de escritorio)**: en su tarjeta, **«Conectar y abrir»**. Si Claude estaba abierto, Pyx pregunta y lo reinicia. En Claude aparece Pyx entre las herramientas (icono de herramientas/conectores); pídele algo sobre tu documento.
3. **ChatGPT**: la app de ChatGPT no admite servidores locales; se usa **Codex** con tu cuenta de ChatGPT. Tarjeta «ChatGPT · Codex» → **«Conectar y abrir»**: abre una terminal con Codex en la carpeta del proyecto (si no está instalado, **«Descargar»**; se instala con `npm i -g @openai/codex` y se inicia sesión con la cuenta de ChatGPT).
4. **Claude Code, Gemini CLI, Cursor, VS Code · Copilot, Windsurf, LM Studio, Jan, AnythingLLM**: igual, «Conectar y abrir» en su tarjeta.
5. **Modelo local sin apps** (Ollama, LM Studio, Jan, llama.cpp…): abre el servidor (Pyx inicia Ollama o LM Studio si están instalados), Inicio → IA → **Chat** (Ctrl+Alt+A), elige el modelo detectado y escribe. Recomendados con herramientas: qwen3 (4B o más), gpt-oss. Un servidor remoto compatible con OpenAI vale con su dirección y clave.
6. **Otra app MCP**: «Conectar IA» → Avanzado → copia el JSON (stdio: `Pyx --mcp-stdio`; o HTTP en `127.0.0.1` con token).
7. Para quitarlo: «Desconectar» en la tarjeta (se restaura la configuración anterior, guardada como `*.antes-de-pyx`). Para ocultarlo todo: Configuración → General → «Mostrar el conector de IA».

Problemas típicos: la IA no ve a Pyx → reinicia la app de IA tras conectar; «Pyx no responde» → abre Pyx (con Pyx cerrado, el puente lo abre y espera); un modelo local que solo habla y no edita → no sabe usar herramientas, cambia de modelo; tarda minutos → quita «Pensar antes de responder» o usa uno más pequeño; olvida lo anterior → sube la memoria en los ajustes del chat.

Configuración → General → **«Mostrar el conector de IA»**: desactivado, desaparecen el grupo IA, el panel de chat, sus atajos y comandos, y el servidor se apaga.

**El módulo de gráficos `.tikz` y `grafico()` de la 2.6 se retiraron en la 2.7**: un `.tikz` sigue siendo pgfplots normal y compila con `\input`; `from pyx import grafico` ya no existe.

## Notas al margen (todonotes)

- `\usepackage{todonotes}` + `\todo{texto}`: Pyx ensancha **solo las páginas con una nota al margen**, hacia la derecha y lo justo para que quepa (notas de 4–5 cm); el papel, los márgenes, la cabecera y el pie no se mueven. Una línea punteada marca el borde real. `\missingfigure` y `\todo[inline]` no ensanchan.
- Configuración → Visor PDF → «Notas \todo»: **Página más ancha** o **En el margen** (la página no cambia y las notas se estrechan para caber).
- El botón de notas del visor las oculta (Pyx carga `todonotes` con `disable`); el PDF se imprime tal como se ve.
- En el visor, las páginas ensanchadas se alinean por la izquierda con las demás.
- Con `babel` en español, `\listoftodos` se titula «Por hacer».

## Panel «Por hacer» (barra lateral → Índice)

Lista con clic (lleva a la línea en el código y al sitio en el PDF):
- `\todo{…}` y `\missingfigure{…}`;
- comentarios `% TODO …`, `% FIXME …`, `% POR HACER …`, `% NOTA …` — también al final de una línea con `\py{…}` o `\celda{…}` para anotar un valor;
- `# TODO …` dentro de las celdas de Python.
En un documento comparado, la sección **Cambios** lista cada añadido y borrado.

## Comparar versiones (latexdiff integrado)

Archivo → Revisar → «Comparar versiones», sin instalar nada:
- versión anterior: otro `.tex`/`.pltx` o lo último guardado en disco;
- estilos UNDERLINE (azul subrayado / rojo tachado), CFONT, CCHANGEBAR (barra en el margen), BOLD;
- «Varios archivos» = `--flatten` (expande `\input`, `\include`, `\subfile`);
- cambios dentro de títulos, pies y notas (el índice muestra el título limpio); tablas, figuras y fórmulas cambiadas aparecen enteras con la etiqueta `[-- table]` / `[+ table]`;
- al final, los cambios de las celdas de Python;
- escribe `<nombre>-diff.tex` junto al documento, lo abre y lo compila; el botón ± del visor muestra u oculta las correcciones.
- Para comparar con Git: `git show HEAD:informe.tex > informe-anterior.tex` y elegirlo.

## Motor de LaTeX

Prioridad: motor elegido para el documento (Configuración → Compilación) › línea `% !TeX program = pdflatex` › lo que el documento pide (`\pdfgentounicode`, `\input glyphtounicode` → pdfLaTeX; `fontspec`, `unicode-math`, `polyglossia` → XeLaTeX; `\directlua` → LuaLaTeX) › motor por defecto. Un motor no instalado se sustituye y se avisa; las órdenes de pdfTeX no detienen a XeLaTeX/LuaLaTeX. La barra de estado muestra el motor usado.

## Velocidad de compilación

- Una pasada normalmente; otra solo si TeX la pide o cambia un índice. Pasadas intermedias sin PDF.
- XeLaTeX: el PDF (xdvipdfmx) se genera **una sola vez** al final; «Tiempos de Pyx» muestra su tiempo aparte.
- Preámbulo ya cargado: un motor queda en pausa con el preámbulo leído para la siguiente compilación.
- (La «vista previa rápida» con imágenes como recuadros se retiró en 2.5: las imágenes salen siempre reales. Si xdvipdfmx omitiera una imagen, Pyx repite la pasada con el controlador de XeLaTeX.)
- Sobrecoste medido frente a xelatex solo (como TeXstudio): documento de 93 páginas con 720 `\py`, recompilar 1,13 s con Pyx frente a 0,98 s de xelatex sin Python. El análisis del texto es lineal: miles de `\py`/`\celda` en líneas o tablas largas cuestan milisegundos.
- Diagnóstico: Registro → Salida → «===== Tiempos de Pyx =====» (celdas, pasadas, bibliografía, PDF, preparación). La barra de estado muestra, al pasar el ratón, el tiempo transcurrido.

## Visor de PDF

- **Ajuste en un solo botón (2.7)**: una pulsación ajusta a la página entera (alto), la siguiente al ancho, y así (como el visor de Google). Ajustado, la página llega al borde sin marco gris. Antes de compilar, una portada discreta con el logo de Pyx y el botón Compilar, sobre el mismo fondo que la página de inicio.
- Modos: continuo, **una página a la vez**, **dos páginas** (botón de páginas de la barra o Configuración → Visor). En «una página» solo se ve una: la rueda la recorre si está ampliada y pasa de página al final; AvPág/RePág, ← →, Inicio y Fin pasan de página.
- Las anotaciones se mantienen al hacer zoom mientras se dibuja; la figura de Python (`figure()`) se escribe de forma atómica y solo si cambia. Una imagen dibujada como **recuadro con su ruta** era la antigua «vista previa rápida» (retirada en 2.5).
- Ctrl+clic → código (SyncTeX); con el visor ampliado, el editor vuelve para mostrar el sitio.
- Botón derecho o rueda pulsada arrastran; con el derecho pulsado, la rueda hace zoom. Doble clic = lupa; la rueda cambia su aumento. Modo noche (también en la lupa).
- Anotar: resaltar/subrayar/tachar texto, lápiz, rotulador, líneas, flechas, formas, cuadros de texto, comentarios, borrador, láser; guardar PDF con anotaciones; copiar lista de correcciones.
- **Reglas** (en la barra de anotación): regla recta, escuadra con transportador y transportador circular, en mm, cm, in, pt o px y ángulos en grados, radianes o gon, a escala real del papel. Arrastrar mueve; el círculo o la rueda giran (Mayús 15°, Alt 0,1°; imán a 15° salvo con Alt); clic en el ángulo lo pone a 0; clic derecho la quita. Con lápiz, rotulador, línea o flecha, un trazo que empieza junto a un borde lo sigue (rectas con cualquier ángulo; arcos en el borde del transportador).

## Editor

- **Autocompletado de Python que entiende el código (2.7)**, también sin kernel (con kernel, jedi + el mismo orden): dentro de `print(▮` las variables con su tipo; tras `np.`, `pd.`, `plt.`, `math.`, `df.` (DataFrame), `ax.` (Axes), `fig.`, una lista, un dict o una cadena, sus funciones y métodos; en `plt.plot(x, y, ▮` los argumentos `label=`, `color=`… y los parámetros de las funciones propias. Se abre al escribir `(` o `,`. **Orden por probabilidad** en Python y LaTeX: frecuencia general (`pr` → `print`, `\se` → `\section`), uso en el proyecto y lo que la persona elige (se recuerda).
- **Panel lateral redimensionable (2.7)**: se arrastra su borde derecho; doble clic, ancho normal.
- Los símbolos dibujados vuelven a su comando solo con el **cursor** encima, no con una selección (antes la vista temblaba al seleccionar).
- **Carteles al pasar el ratón (2.6)** sobre `\py{}`, `\celda{}`, una fórmula, una firma de Python o un error: no salen mientras se escribe (1,5 s de calma y un movimiento real del ratón), cualquier tecla los cierra, la rueda también, y se abren **hacia el lado contrario a la línea del cursor** (nunca la tapan). Un solo cartel reúne error + acciones (corregir, «No volver a marcar esto»). Configuración → Editor → «Carteles al pasar el ratón»: automáticos / **solo con Ctrl** / nunca, y el retardo (por defecto 700 ms).
- **Selección en columna** con el botón central del ratón (como VS Code); **Alt+Mayús+F alinea** las `&` y `\\` de la tabla del código.
- **Listas de opciones** en los argumentos: entornos de `\begin{`, rutas en `\input{`/`\includegraphics{`, hojas en `\hoja`/`\celda[`, etiquetas en `\ref{`, paquetes y clases, colores.
- **Subrayados coherentes**: no se marcan llaves, rutas, siglas ni código; el clic derecho ofrece la corrección y «No volver a marcar esto».
- **Paleta de comandos** (Ctrl+Mayús+P) con todas las acciones; atajos editables para todo.
- **Cierre automático siempre**: `(`→`()`, `[`→`[]`, `{`→`{}`, `\[`→`\[ \]`, `\(`→`\( \)`. Escribir el cierre delante del que puso Pyx lo salta; Retroceso entre un par vacío borra ambos.
- **Envolver la selección**: con texto seleccionado, `(`, `[`, `{` o `$` lo rodean. Al escribir un comando sobre la selección el texto queda **dentro de sus llaves** (como TeXstudio): eligiéndolo en el autocompletado (`\textb` → `\textbf{texto}`; en `\textcolor{color}{texto}` va al argumento «texto», si no al primero) o escribiendo la llave `{` … `}`.
- **Ortografía**: sugerencias ordenadas con la palabra correcta primero (tildes, c/s/z, b/v, ll/y, g/j, h, dos errores). La revisión gramatical (azul) ignora todo lo que toca un comando o una fórmula.
- **Botones de tabla** (añadir/quitar filas y columnas) en cualquier entorno con columnas: `tabular`, `tabularx`, `longtable`, `array`, entornos propios (`tablagris`…), columnas `P{1}{3}`, `@{}`, `>{…}`; respeta `\\[2pt]` y las celdas con `\celda`.
- Comandos de símbolo dibujados: `\textordfeminine` → ª, `\S` → §, `\textdegree` → °… (vuelven al tocarlos; Configuración → Editor).
- «Mis símbolos» (panel Σ): comandos propios y **símbolos desde un SVG** (se convierten en un comando dibujado con TikZ, del tamaño y color del texto; Pyx lo define al compilar).
- **Corrector sin conexión (2.8): un solo `diccionario.txt`** (carpeta de configuración) con `[palabras]` («Agregar al diccionario»), `[gramática es]` y `[gramática en]` (una regla por línea: `expresión => corrección | explicación`; `a|b` = alternativas; la corrección es opcional) y `[desactivadas]` («No volver a marcar esto»). Pyx escribe en él sus reglas la primera vez; la persona las edita, borra o añade, y las versiones nuevas solo añaden las nuevas. Se abre en Configuración → Comprobación del lenguaje → «Abrir diccionario.txt»; al guardarlo se aplica.
- Explorador (Abrir carpeta): arrastrar archivos a una carpeta los mueve (con el puntero: funciona en Windows; soltar en el hueco vacío = raíz); «Nuevo archivo/carpeta» de la cabecera crean en la carpeta seleccionada; F2 renombra; Supr a la papelera; Mayús+Alt+C copia la ruta, Ctrl+Mayús+Alt+C la relativa.
- Pegar con clic derecho no pide permiso (Pyx lee el portapapeles).
- **Sesión (2.9)**: Configuración → General → Sesión, «Al abrir Pyx»: continuar donde se dejó (documentos y carpeta) o empezar de cero.

## Novedades de la 2.9

- **Menú Archivo** (Alt+F): página completa como la de Word: Inicio y Abrir (recientes con buscador), Información (datos del documento, comparar versiones), Exportar (PDF, Word).
- **Historial de cambios** (Ctrl+Mayús+H): línea del tiempo de todos los archivos de texto del proyecto (`.pltx`, `.tex`, `.sty`, `.bib`, `.py`…), aunque los cambie otro programa. Muestra el antes y el después y «Volver a esta versión» actúa solo sobre ese archivo. Los guardados seguidos en menos de un minuto cuentan como una versión; hasta 1000 por archivo; no guarda Excel, imágenes ni `.ipynb`. Vive en la carpeta de datos de Pyx (`changes/`), no en el proyecto.
- **Editar tablas desde el visor**: un clic en una celda del PDF abre la barra de tabla (texto, filas, columnas, alineación, líneas). Intro guarda, Tab pasa a la siguiente (en la última añade fila), Ctrl+Z deshace, Esc cierra. Configuración → Visor PDF → Tablas. Las tablas que escribe Python y las giradas con `\rotatebox` se editan en el código.
- **Pestañas en ventanas** (arrastrar fuera, clic derecho o Ctrl+Alt+Mayús+W): el mismo documento en otra ventana; al cerrarla vuelve la pestaña.
- **El PDF no se apaga** al abrir un `.sty`, `.bib` o `.tex` auxiliar, y compilarlos compila el documento que los usa.
- **Anotar**: comentarios unidos al texto seleccionado (siguen a sus palabras al recompilar), lista de comentarios (Alt+L), ocultarlos (Alt+V), trazo recto con Mayús, un clic = un punto, y reglas que muestran distancia y ángulo.
- **Modo noche** (Alt+I): las imágenes conservan sus colores.
- **Atajos**: todas las herramientas tienen uno y se cambian en Configuración → Atajos de teclado.
- **Chat con IA**: también con clave de Claude, OpenAI, Gemini, Mistral u OpenRouter; clic derecho sobre una selección → «Pedir a la IA sobre la selección…».

## Guardar como Word (.docx) (2.8)

**Archivo → Exportar → Word** (Ctrl+Alt+Mayús+D), comando «Guardar como Word» de la paleta, o **Guardar como** con el tipo «Documento de Word». Pyx compila si hace falta y convierte el `.build.tex` (con los `\py{}` ya resueltos) usando el `.aux`, `.toc`, `.lof`, `.lot`, `.bbl`, el PDF y SyncTeX. **Sin plantillas**: mide el PDF (página, márgenes, fuentes, tamaños, colores, sangrías, espacios) y crea los estilos de Word; vale para cualquier clase y paquetes. Se conservan: estructura y numeración, índices (campos TOC, F9 en Word), `\ref`/`\eqref`/`\pageref`/`\cref` como campos REF/PAGEREF, citas y bibliografía (BibTeX/biblatex), notas al pie, listas, tablas (bordes, celdas combinadas, cabecera repetida en `longtable`), ecuaciones como **ecuaciones editables de Word** (OMML), imágenes, código y colores. Expande las macros del documento y de los `.sty`/`.cls` del proyecto. Fórmulas con Cambria Math (la letra de fórmulas de todo Word: se ven también en tablas y ecuaciones numeradas); en celdas, las sencillas (`$D_{50}$`, `$\rho_s$`, números) salen como texto con esa letra y las complejas como ecuación; `\exp`, `\ln`… toman su argumento entre paréntesis o corchetes; cada `\[…\]` y cada línea de `align` es un solo bloque; numeración con los signos del documento (`[1]`, `(1)`…). Índice como campo TOC de Word con el aspecto del PDF en los estilos TOC 1…n (sigue igual tras F9). Nunca «??»: una etiqueta sin definir se enlaza a la más parecida o muestra su nombre; los rótulos usan el nombre que imprime el PDF. TikZ/pgfplots: cada figura se compila aparte (paquete preview) a alta resolución y se comprueba que su texto (ejes, valores) coincide con el del PDF; si no, se usa la del PDF a esa resolución. Portadas o cajas a medida entran como imagen del PDF. Páginas en blanco de `\newpage` con `\null`/`\mbox{}` también en Word; numeración de páginas leída del PDF (sin número en portada e índice, romanos, 1 donde empieza el texto) con una sección de Word por tramo. Tablas centradas según el PDF, sin partirse (salvo las largas), rótulo pegado y líneas continuas. Entiende el contexto del proyecto: rutas y tamaño real de las imágenes, color y grosor de las líneas de las tablas, `\cellcolor`/`\rowcolor`/`\arrayrulecolor` (también dentro de macros), separador decimal tal como sale en el PDF, cabecera de página (texto e imágenes), portadas con `\includepdf`, índices propios (`\@starttoc`) y `\fpeval`. Si el usuario redefine órdenes de estructura (`\section`, `\caption`…) se respeta su significado y el aspecto se mide en el PDF. También: celdas de tabla con solo una fórmula, `\includepdf[pages={1,3-5}]` (busca también en `\graphicspath`), `siunitx` con `output-decimal-marker={,}` (en `\sisetup` o como opción del paquete) y columnas `S`, `\cref` en el idioma que se le da a `cleveref` (no el de babel) y `\crefname`, `\makecell`/`\thead`/`\shortstack`, `threeparttable`, `subfiles` (solo el cuerpo del subarchivo), `adjustbox`, `wrapfigure`. Exporta en una **ventana con progreso** (pasos, porcentaje, tiempo, Cancelar) sin bloquear la app. Opciones de la ventana: PDF de `\includepdf` como imagen (150/300/600 ppp) u omitidos; resolución de las figuras TikZ (300/600/1200 ppp); un solo .docx o uno por archivo de `\input`/`\include` («nombre - archivo.docx»). Casilla opcional **Ayuda de IA**: Pyx compara cada fórmula, tabla y entrada de bibliografía de Word con el PDF compilado (textos, valores, cifras) y solo pasa a la IA del chat lo que no coincide, con el texto del PDF como referencia; cada corrección se reconvierte y se compara otra vez, y solo se queda si Word queda más igual (hasta dos rondas, diciéndole a la IA lo que ya probó); los avisos dicen qué se corrigió y qué sigue distinto; también propone equivalentes para las órdenes desconocidas. Si la IA falla, se guarda la conversión normal y el motivo va a los avisos; sin IA la exportación es completa. **Estilos (2.8.1)**: el panel de Estilos de Word trae siempre Título 1–6 (también niveles no usados), Normal, Título, Descripción, Texto de nota al pie, TDC 1–6, Bibliografía, Código, Cita, Strong y Emphasis, y cada estilo de párrafo lleva **fuente y tamaño explícitos** (lo que muestra «Modificar estilo»). Interlineado **exacto** de LaTeX en texto, notas, rótulos, bibliografía e índices (Word abriría las líneas según la letra: Latin Modern 1,42 em); los párrafos con fórmulas, imágenes o letra mayor pasan a «al menos» para no recortarse. Notas al pie con el `\footnotesize` real de la clase. Los avisos salen al terminar. El `.docx` es una copia: los cambios en Word no vuelven al `.pltx`.

Si la persona pide un Word: sugiérele *Archivo → Exportar → Word*; no hace falta pandoc.

## Archivos de configuración

Carpeta `config` junto al ejecutable (instalación de Windows) y, siempre, una copia en `%APPDATA%\Pyx` (Linux `~/.config/Pyx`). Se sincronizan por fecha al arrancar y antes de instalar una actualización, así que nada se pierde al actualizar:
`config.json`, `theme.css`, `templates/tables|figures|files/*.tex`, `macros.json`, `symbols.json`, `diccionario.txt`.

## Actualizaciones

Pyx busca nuevas versiones en GitHub (también la **misma versión publicada de nuevo** con arreglos: `pyx-update.json` lleva un número de compilación `build` y se anuncia como «corregida»), las descarga y comprueba su SHA-256 en segundo plano y las instala al cerrar (o «Reiniciar para actualizar»). Con la casilla «Instalarla sola en cuanto esté lista» (2.6), se instala sola cuando todo está guardado y no se está escribiendo. En Windows el instalador se descarga en `%LOCALAPPDATA%\Pyx\update`; si un antivirus lo bloquea («Acceso denegado», error 5), Pyx reintenta, prueba por el shell y, si no, ofrece la página de descargas.

## Estructura interna (para diagnosticar)

- Código: Tauri 2 (Rust, `src-tauri/src`) + SolidJS (`js/`). Compilación: `js/compile/compiler.js` (orquesta celdas, copias `.build.tex`, guardas) y `src-tauri/src/latex.rs` (motor, pasadas, motor en pausa, vigilante). Visor: `js/pdf/preview.js`; anotaciones `js/pdf/annotate.js`; reglas `js/pdf/rulers*.js(x)`. Excel: `src-tauri/src/sheets.rs` + `js/compile/sheets.js` + `js/compile/excel-format.js`. Comparar: `js/compile/latex-diff.js`.
- Carpeta de trabajo de cada proyecto: `%LOCALAPPDATA%\Pyx\build\<nombre>-<huella>\` (PDF, log, aux, SyncTeX, `.build.tex`, `pyx-mapas.json`). Nunca se editan los `.build.tex`.
- Guardas inyectadas antes de `\begin{document}`: paquetes que faltan, `\py` vacío, archivos que no existen → recuadro «No encontrado», PDFs ilegibles → recuadro, `\FloatBarrier` antes de cada sección, notas al margen, símbolos SVG.

<!-- ===== referencia/app.md ===== -->

# Cómo funciona Pyx

## Archivos

| Tipo | Qué es | Regla |
|---|---|---|
| `.pltx` | **Contenedor ZIP** (como un `.docx`): `source.tex` (el código), `outputs.json` (resultados de las celdas) y `build/` (la carpeta de trabajo: `.aux`, `.toc`, SyncTeX, PDF…). Se empaqueta solo al **guardar** (Ctrl+S). | **Siempre** se procesa: celdas, `\py{}`, `\pyif{}`. |
| `.tex` | LaTeX plano. | **LaTeX puro** salvo que contenga celdas `%#python`: sin celdas, sus `\py{}` no se evalúan (no imprimen nada). |
| `.sty`, imágenes, PDFs | Fuentes del usuario. | Se quedan en la carpeta del proyecto; Pyx nunca escribe junto a ellas. |

Un `.pltx` no se puede abrir con un editor de texto (es un zip): se edita en Pyx.
Al abrir un `.pltx` se ven al instante su PDF y los resultados guardados de las celdas, **sin
ejecutar nada**. Si el código de una celda cambió desde que se calculó, su salida aparece
marcada **«desactualizado»**.

## Proyecto multiarchivo y documento raíz

Estructura habitual del usuario:

```
Proyecto/
  1. Main/
    _Preámbulo.pltx      ← raíz: \documentclass{report} \usepackage{memoria} … \input{./documento_1.pltx}
    documento_1.pltx     ← capítulo (sin \documentclass)
    memoria.sty          ← su plantilla (carga los paquetes)
    portada.pdf
  999. Recursos/
    1. Logos/ …   2. Imagenes/ …   4. Calculos/ …   999. Planos/1.pdf
```

- Compilar un capítulo **compila su raíz**. La raíz se encuentra por: `% !TEX root = …` en el
  capítulo; si no, un documento abierto con `\documentclass` que lo incluya; si no, un `.tex`/
  `.pltx` de su carpeta o de la carpeta padre que lo `\input`/`\include`.
- `\input{./capitulo.pltx}` y `\input{capitulo}` (prueba `.tex` y luego `.pltx`) funcionan.
- El **directorio de trabajo del kernel y del motor es la carpeta de la RAÍZ**: todas las rutas
  relativas (Python y LaTeX) parten de ahí, aunque la celda viva en un capítulo.
- Lo que está abierto en el editor se compila **tal y como está en pantalla**, aunque no se
  haya guardado; lo que no está abierto, desde el disco.
- Un `.pltx` sin `\documentclass` ni `\begin{document}` y sin raíz es un documento **solo de
  Python**: compilar = ejecutar las celdas (no hay PDF).

## La compilación, paso a paso

1. Se reúne el árbol de `\input` (hasta 3 niveles) y se analiza cada archivo una vez.
2. Se ejecutan las celdas en orden de documento (ver «modos» abajo).
3. Se evalúan todas las `\py{}` y condiciones de `\pyif{}` contra el estado final.
4. Se escribe una copia limpia `<nombre>.build.tex` de cada archivo procesado: sin celdas, con
   los valores sustituidos, los bloques de handcalcs en su sitio y unas **guardas** en el
   preámbulo de la raíz (ver abajo). Estas copias viven en la **carpeta de trabajo**, nunca en el
   proyecto, y no se editan.
5. Se ejecuta el motor (xelatex por defecto) **desde la carpeta de la raíz**, con
   `-output-directory` = carpeta de trabajo. Repite pasada solo si TeX lo pide («Rerun…») o si
   cambió un índice/lista (`.toc`, `.lof`, `.tocA` de tocloft…).
6. Se carga el PDF. El registro termina con «===== Tiempos de Pyx =====» (celdas, motor, total).

**Carpeta de trabajo**: `%LOCALAPPDATA%\Pyx\build\<nombre>-<huella>\` (en Linux `~/.cache/Pyx`). Ahí están el PDF, el `.log`, el `.aux`, el SyncTeX, los
`.build.tex` y `pyx-mapas.json`. Se empaqueta dentro del `.pltx` al guardar. Para exportar el
PDF hay una acción explícita (copia: «Guardar una copia del PDF» del visor). **2.8.1**: con
*Configuración → Compilación → El PDF → «Guardar el PDF junto al documento al compilar»*
(`autoSavePdf`, apagado por defecto) cada compilación copia el PDF junto al documento principal
con su nombre (`Informe.pltx` → `Informe.pdf`); si está bloqueado por otro programa, solo avisa
en el registro.

### Modos

| Modo | Cuándo | Qué hace |
|---|---|---|
| **Compilar y ver** (Ctrl+Mayús+B, botón) | Petición explícita | Ejecuta lo necesario y abre el visor. Las pasadas intermedias van sin PDF (`-no-pdf`/`-draftmode`); con XeLaTeX el PDF se genera **una sola vez** al final con xdvipdfmx. |
| **Recompilar desde cero** | Botón «Recompilar desde cero» | Kernel nuevo, todas las celdas desde un espacio de nombres limpio, sin `.aux` ni SyncTeX previos (dos pasadas). |
| **En vivo** | Al dejar de escribir (~1,1 s, adaptativo) | Incremental: solo re-ejecuta celdas desde la primera que cambió; omite el motor si nada de lo que lee cambió (incluye `.tex` sin celdas, `.sty`, imágenes y `.bib` vía `-recorder`). Se suspende si la última compilación tardó >40 s. Los documentos solo-Python no compilan en vivo. |
| **Al guardar** | Ctrl+S | Como en vivo. |

Ejecución incremental (registro del kernel): se saltan las celdas iniciales que el kernel ya
ejecutó **exactamente así** y en el mismo orden. Cualquier divergencia, otra carpeta, un error o
una interrupción → reinicio y ejecución completa. Si una celda saltada **leyó un archivo** de
datos (CSV, Excel, `open()`…) que ha cambiado desde entonces, también se reinicia todo.

Una solicitud que llega mientras se compila **se encola** y se ejecuta al terminar con el texto
del momento; no se pierde.

### Estados de la barra

- verde «correcto»; **ámbar «Compilado con errores»** (hay PDF, LaTeX se recuperó de errores);
  rojo «sin PDF».
- El panel «Problemas» lista los errores del log (con archivo y línea reales) y el bloque
  «===== Avisos de Pyx =====» (celdas que fallaron, `\py{}`/`\pyif{}` fallidos, celdas sin
  `%#end`, archivos ilegibles).

## Guardas que Pyx inyecta (para que nada roto llegue a la página ni cuelgue la compilación)

Se añaden antes de `\begin{document}` de la raíz, solo si hacen falta, sin pisar lo existente:
- `graphicx` y `amsmath` si se usan (`\includegraphics`, bloques de handcalcs).
- Definición de entornos verbatim usados pero no cargados (`lstlisting`…), y de estilos
  `lstlisting` nombrados.
- `\py`, `\py*`, `\pyif` como macros que no imprimen nada (por si alguno sobrevive).
- **Archivos que faltan** en `\input`, `\include`, `\includegraphics`, `\includepdf`,
  `\lstinputlisting`, `\verbatiminput` → recuadro «No encontrado: ruta» + aviso; el resto
  compila.
- **PDFs ilegibles** (vacíos, truncados, a medio escribir por AutoCAD, bloqueados) en
  `\includepdf`/`\includegraphics` → recuadro «PDF ilegible o incompleto: ruta». Sin esto,
  xelatex con `\includepdf[pages=-]` entraba en un bucle infinito.

## Vigilante del motor

Una pasada de LaTeX nunca puede colgar la app: Pyx la detiene si el mismo error se repite
cientos de veces en la misma línea (bucle), si lleva 120 s sin dar señal, o si supera 20 min.
El registro explica la causa («===== Pyx: compilación detenida =====») y las últimas líneas.
El motor y su dvipdfmx van en un *Job Object* de Windows: si Pyx se cierra, mueren con él.
Tras una pasada abortada, la siguiente empieza limpia (sin `.aux` a medias).

## Vista previa en vivo de `\py{}`

Junto a cada `\py{…}` del editor aparece su valor en gris («= 78.54»), calculado con el estado
actual del kernel, sin compilar. Las expresiones con efectos secundarios (`lst.pop()`,
`next(it)`, `random…`) no se previsualizan (se calculan al compilar). Se desactiva en
Configuración (`pyGhost`).

## SyncTeX

- **Ctrl+clic en el PDF** → abre el archivo fuente (`.pltx`/`.tex`) en la línea y palabra.
- **Ctrl+clic en el código** o **Ctrl+Alt+F** → salta a ese punto del PDF y lo resalta.
- Las líneas se traducen a través del mapa `.build.tex` ↔ fuente (las celdas quitadas desplazan
  líneas). Un bloque handcalcs apunta a la cabecera de su celda.
- Limitación actual: justo tras abrir un proyecto, antes de compilarlo en la sesión, el Ctrl+clic
  puede abrir el `.build.tex` interno o no encontrar nada. Solución: compilar una vez
  (Ctrl+Mayús+B). Nunca edites un `.build.tex`: se regenera.

## Atajos (por defecto, reconfigurables en Configuración → Atajos)

| Atajo | Acción |
|---|---|
| Ctrl+Enter | Ejecutar la celda actual |
| Mayús+Enter | Ejecutar la celda y avanzar |
| Ctrl+Alt+C | Nueva celda Python |
| Ctrl+Alt+Enter | Ejecutar todas las celdas |
| Ctrl+Alt+R | Reiniciar el kernel |
| Ctrl+Mayús+P | **Paleta de comandos**: todas las acciones, con su atajo (2.6) |
| Ctrl+Mayús+B | Compilar y ver |
| Ctrl+Alt+Mayús+B | Recompilar desde cero (kernel nuevo, sin auxiliares) |
| Ctrl+Alt+M | Conectar una IA (Claude, ChatGPT/Codex, local…) |
| Ctrl+Alt+A | Chat con IA (panel lateral) |
| Ctrl+Alt+J | Ir a donde está editando la IA |
| Ctrl+Alt+K | Ver u ocultar los cambios de la IA |
| Alt+Mayús+F | Alinear la tabla del código (fuera de una tabla: todas) |
| Ctrl+Alt+B | Mostrar/ocultar la barra lateral |
| Ctrl+Alt+L | Mostrar/ocultar el registro |
| Ctrl+Alt+I | Interrumpir la ejecución |
| Ctrl+Mayús+E / O / U / Y | Paneles Explorador / Estructura / Índice / Símbolos |
| Ctrl+F1 | Mostrar/ocultar la cinta |
| Ctrl+Alt+Mayús+T / G / A | Insertar tabla / imagen / archivo |
| Ctrl+Alt+F | Búsqueda directa (código → PDF) |
| Ctrl+Alt+P | Mostrar/ocultar visor PDF |
| Ctrl+Alt+T | Terminal integrada (para `pip install …`) |
| Ctrl+Alt+D | Dividir el editor |
| Ctrl+Alt+Z | Modo zen |
| Ctrl+S / Ctrl+N / Ctrl+O / Ctrl+W | Guardar / Nuevo / Abrir / Cerrar pestaña |
| Ctrl+F | Buscar (editor o PDF según el foco) |
| Ctrl+R / Ctrl+Mayús+F | Reemplazar / Buscar en todo el proyecto |
| Ctrl+Alt+S / Ctrl+Alt+O | Guardar todo / Abrir carpeta de proyecto |
| Ctrl+, | Configuración |

Cada acción de la app tiene atajo editable en Configuración → Atajos (2.6); la paleta los muestra todos.

## Requisitos

Python 3 en el PATH (o elegido en Configuración → Python; la detección automática prefiere el que
prepara Pyx y, si no, uno con alguna biblioteca) y una distribución LaTeX con xelatex (MiKTeX en
Windows). Pyx no trae ni necesita ninguna biblioteca de Python: las que use el documento las
instala el usuario. Habituales en cálculo:
`pip install numpy scipy matplotlib pandas sympy pint handcalcs openpyxl jinja2`.

<!-- ===== referencia/kernel.md ===== -->

# El kernel Python de Pyx

Un proceso Python persistente (`src-tauri/python/kernel`), lanzado por la app con el
intérprete elegido, que habla con ella por JSON. Se comporta como un kernel de Jupyter, con
algunas garantías extra pensadas para memorias de cálculo.

## Igual que Jupyter

- Espacio de nombres **vacío** al empezar y común a todas las celdas. Las celdas se ejecutan en
  `__main__` (`if __name__ == "__main__":` funciona; `pickle`, `joblib.dump`, `enum`,
  `typing.get_type_hints` con clases de celda funcionan).
- La última expresión de la celda se muestra (`x;` con punto y coma la silencia). `_`, `__`,
  `___`, `Out`, `In`, `_i` existen.
- Salidas ricas en el editor: DataFrames como tabla, matplotlib (figuras capturadas solas;
  `plt.show()` muestra cada figura en su sitio), sympy y cualquier `_repr_latex_` con KaTeX,
  plotly/bokeh/altair/vega dentro de la app (necesitan conexión: usan CDN), `display()`,
  `IPython.display` (`HTML`, `Math`, `Latex`, `Markdown`, `Image`, `display_id`/`update`,
  `clear_output`), colores ANSI y barras de progreso (`tqdm`).
- `get_ipython()` real cuando IPython está instalado; magias (`%time`, `%timeit`, `%pip`, `!cmd`,
  `%load_ext autoreload`, `%%writefile`…). `await` de nivel superior.
- Interrupción suave (botón de parar de la celda): `KeyboardInterrupt` en la celda; **las
  variables ya calculadas siguen en memoria**. Si no surte efecto (código C que no cede), una
  segunda pulsación ofrece la parada forzada (mata el proceso y se pierde la sesión).
- Reiniciar el kernel: Ctrl+Alt+R (proceso nuevo).

## Propio de Pyx

- **Directorio actual = carpeta del documento raíz**, y esa carpeta va primera en `sys.path`:
  `import helper` encuentra un `helper.py` junto al documento. Los módulos del proyecto se
  **recargan desde el código fuente** en cada compilación completa (editar `helper.py` siempre
  se nota; no deja `__pycache__` en tu carpeta). `os.chdir` en una celda persiste a la siguiente.
- **Cada compilación desde cero empieza limpia de verdad**: además de vaciar variables,
  restaura lo que las celdas cambian en el proceso: opciones de handcalcs, `rcParams` y backend
  de matplotlib, opciones de pandas/numpy (`set_printoptions`, `seterr`), sympy
  (`init_printing`, `evaluate`), `mpmath.mp.dps`, `decimal`, semillas aleatorias, filtros de
  `warnings`, `logging`, `locale`, `os.environ`, `sys.path`, `builtins`…
- **Si una celda modifica una librería** (`math.pi = 3.14`, `scipy.constants.g = 10`,
  `Fraction.__str__ = …`), eso no se puede deshacer dentro del proceso: en el siguiente reinicio
  la app arranca **un Python nuevo**. El registro lo indica: «Python : proceso nuevo: el
  documento modificaba math.pi».
- **Archivos leídos**: el kernel anota los archivos de datos que abre cada celda (`open`, pandas,
  openpyxl, numpy, PIL, pathlib, csv, json); si cambian, la compilación vuelve a ejecutar desde
  el principio. No ve lecturas hechas en C puro (h5py, netCDF4…): ahí, «Compilar» (desde cero).
- **Precalentamiento**: al abrir un documento, el kernel importa en segundo plano las librerías
  que usan sus celdas (solo las instaladas en Python, nunca módulos del proyecto), para que la
  primera compilación no espere a scipy o matplotlib.
- La salida a nivel de sistema (`os.system`, `subprocess`, printf de C, solvers como HiGHS) llega
  a la salida de la celda; nunca rompe la comunicación con la app.

## Qué no funciona (por diseño) y alternativa

| No funciona | Por qué | Alternativa |
|---|---|---|
| `input()`, `getpass()`, `msvcrt.getch()` | No hay consola | Asigna el valor en el código |
| `multiprocessing`/`ProcessPoolExecutor` con funciones definidas en una celda | Los procesos hijos no pueden importar `__main__` de Pyx (Jupyter en Windows se cuelga igual; Pyx da un error claro) | Mueve la función a un `.py` junto al documento e impórtala, o usa `joblib.Parallel` |
| `signal.signal(...)` | Las celdas corren en un hilo secundario | Evitarlo; usar temporizadores en hilos |
| Ventanas (Tk, Qt, `plt` interactivo) | Kernel sin pantalla (`MPLBACKEND=Agg`) | Salidas en línea; `%matplotlib inline` se acepta y no hace nada |
| `from __future__ import …` que afecte a celdas siguientes | Se aplica solo a su celda | Ponlo en cada celda que lo necesite |
| Un hilo que una celda dejó corriendo | Sobrevive al reinicio de compilación | Reiniciar el kernel (Ctrl+Alt+R) |

## Instalar librerías

- En una celda: `%pip install paquete` — usa **exactamente** el Python del kernel.
- En la terminal integrada (Ctrl+Alt+T): `python -m pip install paquete`, comprobando que
  `python` es el mismo intérprete que muestra la barra de estado de Pyx (si hay varios Python
  instalados, `pip` a secas puede instalar en otro).
- Tras instalar, reinicia el kernel (Ctrl+Alt+R) si la librería ya se había intentado importar.

<!-- ===== referencia/problemas.md ===== -->

# Diagnóstico de problemas en Pyx

## Método

1. **Reproducir y leer antes de cambiar nada.** Fuentes, de más a menos directa:
   - la salida de la celda (traza coloreada con la línea del documento);
   - el bloque **«===== Avisos de Pyx =====»** al principio del registro (celdas fallidas,
     `\py{}`/`\pyif{}` que fallaron con su línea, celdas sin `%#end`, archivos ilegibles);
   - el panel **Problemas** (errores de LaTeX con archivo y línea reales);
   - el **registro completo** del motor y el final **«===== Tiempos de Pyx =====»**
     (ms en celdas, ms en el motor, nº de pasadas, «proceso nuevo» si lo hubo);
   - la carpeta de trabajo `%LOCALAPPDATA%\Pyx\build\<nombre>-<huella>\` (`<nombre>.log`,
     `.build.tex`, `pyx-mapas.json`);
   - registros de MiKTeX: `%LOCALAPPDATA%\MiKTeX\miktex\log\xelatex.log`,
     `miktex-dvipdfmx.log` (con hora: muestran qué compilación arrancó y si terminó).
2. **Separar de quién es el fallo**: del documento/plantilla (error en `memoria.sty`, macro mal
   escrita), del entorno (falta un paquete de Python o LaTeX, un PDF a medio escribir) o de Pyx.
   Para demostrar que es de Pyx, reproduce con un documento mínimo y compáralo con la misma
   ejecución en Jupyter/TeXstudio.
3. Probar siempre **sobre copias** (nunca sobre el proyecto real).

## El PDF no se actualiza

| Causa | Cómo reconocerla | Solución |
|---|---|---|
| Una compilación anterior se quedó colgada y las nuevas esperan en cola | Barra «Compilando…» fija; en el Administrador de tareas hay `xelatex`/`miktex-dvipdfmx` consumiendo CPU | Versiones con vigilante: se detiene sola (≤120 s) y lo explica. Si quedaron procesos huérfanos de una versión antigua: terminarlos y recompilar. |
| La compilación terminó sin PDF nuevo | Barra roja «sin PDF»; error fatal en el log | Corregir el error que señala el log |
| PDF con errores recuperados | Barra ámbar «Compilado con errores» | El PDF sí es nuevo; revisa Problemas |
| `\py{x}` muestra el último valor de `x`, no el de ese punto | La variable se reasigna en un capítulo posterior | Nombres únicos (`x_c1`) o diccionarios |
| Cambió un archivo externo (Excel, CSV, imagen generada fuera, `.sty`) | El código no cambió | **Compilar** (Ctrl+Mayús+B: desde cero). Las versiones actuales detectan solas los archivos leídos y los que lee el motor. |
| Un capítulo editado en pantalla no se tenía en cuenta | `\input{./capitulo.pltx}` con versiones antiguas (la ruta con `./` no se reconocía como el archivo abierto) | Guardar el capítulo antes de compilar o actualizar Pyx (corregido) |
| El visor muestra el PDF de otro documento | Aviso de «PDF de otro documento» | Compilar el documento activo |

Último recurso, con la app cerrada: borrar la carpeta de trabajo del proyecto en
`%LOCALAPPDATA%\Pyx\build\` (es una caché: se regenera; el `.pltx` conserva su copia).

## `\py{}` no imprime nada o imprime algo raro

- **Nada**: mira «Avisos de Pyx». Causas: `NameError` (la celda que la define no se ejecutó o
  falló antes; una celda que falla detiene las siguientes), resultado `NaN`/`Inf`, un array de
  numpy (usa `tex(arr)`), llaves desequilibradas, el archivo es un `.tex` **sin celdas** (sus
  `\py{}` no se evalúan: conviértelo en `.pltx` o añade una celda), o está dentro de un entorno
  verbatim/`\verb`.
- **Error de LaTeX en esa línea**: la cadena insertada tiene caracteres especiales (`_ & # $ ~ ^`)
  → `texesc(s)`; o se escribió sin `r""` y contiene `\t`, `\f`, `\b`, `\n` reales.
- **Número con demasiados o pocos decimales**: redondea en la expresión (`round(x, 2)`,
  `f"{x:.2f}"`) o usa siunitx (`\num{\py{x}}`).
- **`\num{\py{F}}` falla con pint**: `\py{F}` ya sale tipografiado; pasa la magnitud
  `\py{F.to('kN').m}`.
- **Un `%` se come el resto de la línea**: solo pasa con cadenas multilínea (las de una línea
  se escapan solas) → `\%` en la cadena.

## Figuras

| Síntoma | Causa | Solución |
|---|---|---|
| Imagen **en blanco** en el PDF | `\py{figtex("x")}` o `\includegraphics{\py{figure("x")}}` escritos en el texto: se evalúan al final, cuando las figuras ya se cerraron | Llamar `fig_x = figtex(...)` / `p = figure(...)` **en la celda que dibuja** y poner `\py{fig_x}` / `\py{p}` |
| La figura de otra celda | `figure()` sin figura abierta usa la última que mostró `plt.show()` | Igual: llamarla en la celda que dibuja, o pasar `fig=` |
| «No encontrado: xref/…» | La celda que guarda la figura falló o no se ejecutó | Revisar la celda; Compilar |
| Figura vieja | Visor con caché o compilación sin re-ejecutar la celda | Compilar (desde cero) |

## handcalcs

| Síntoma | Causa | Solución |
|---|---|---|
| `MagicNotRegistered` | Falta `import handcalcs.render` en esta sesión | Ponlo antes (celda previa o líneas previas de la misma celda) |
| `No module named 'handcalcs'` | Pyx no trae bibliotecas: handcalcs se instala en el Python de cada uno | El botón «Instalar» de la celda, o `pip install handcalcs` |
| `a` y `= 2` en líneas distintas / «Extra alignment tab» | Un `set_option("math_environment_start", "gathered")` activo | Quitarlo o fijar `"aligned"`; recompilar desde cero (las opciones se reinician) |
| El bloque no aparece en el PDF | La celda no tiene `%%render`/`%%tex` en su propia línea, o falló | Revisar la celda; Compilar desde cero |
| No compone un bucle o una función | handcalcs solo compone asignaciones de una línea y condicionales de una línea por rama | Calcula en una celda normal y compón solo el resultado |
| Error al componer con un número de línea | handcalcs no sabe tipografiar esa línea (Pyx la señala) | Simplificarla o sacarla del `%%render` |
| Unidades pint feas | Formato por defecto | `handcalcs.set_option("preferred_string_formatter", "~L")` |

## El kernel

| Síntoma | Solución |
|---|---|
| No arranca / «Python no encontrado» | Configuración → Python: elegir el intérprete; la detección automática prefiere el que prepara Pyx y, si no, uno con alguna biblioteca instalada |
| `ModuleNotFoundError` | `%pip install paquete` en una celda (mismo Python que el kernel) y reiniciar el kernel |
| Una celda no termina | Botón parar (KeyboardInterrupt, conserva variables); si no surte efecto, la parada forzada que ofrece la app; o Ctrl+Alt+R |
| Las variables «desaparecen» al compilar | Normal: Compilar empieza desde cero y re-ejecuta todo |
| Log: «Python : proceso nuevo: el documento modificaba …» | Una celda modificó una librería (`math.pi = …`): por seguridad se usa un Python nuevo. Evitar parchear librerías |
| `input()`/`getpass()` fallan | No hay consola: asignar los valores en el código |
| `PicklingError … está definido en una celda` con multiprocessing | Mover la función a un `.py` junto al documento, o `joblib.Parallel` |
| Valores de otro documento | Todos los documentos abiertos comparten UN kernel; la compilación de cada uno parte de cero |

## `\celda` / Excel

- **Una `\celda` no escribe nada en el PDF** (desde 2.6): la celda está vacía o tiene un error de Excel (`#¡VALOR!`, `#¡REF!`, `#N/A`, `#¡DIV/0!`, o una fórmula sin resultado guardado que Pyx no sabe calcular, como BUSCARV). No sale ningún símbolo; el aviso está en el editor (texto naranja junto al comando: «E44 está vacía — no sale en el PDF»), en el cartel del ratón y en Problemas. Abre el libro en Excel, corrige y guarda (Ctrl+S). La compilación sigue igualmente. (Hasta 2.5 salía ∅ o el error en naranja en el PDF.)
- **Pyx ha cambiado `\celda{E44}` por `\celda{E45}`**: es el anclado de 2.6. Se insertó una fila en Excel y Pyx corrige la referencia para que siga al mismo dato (como las fórmulas de Excel). Si no se quiere, Ctrl+Z en el editor tras compilar. Si se cambian muchos valores y a la vez se mueven filas, solo corrige lo seguro y el registro lo dice.
- **Los decimales no son los que quiero**: se cambian en Excel (formato de celda / Aumentar-Disminuir decimales) y se guarda. Pyx ya no tiene `[.2f]`, `[coma]`… (retirados en 2.5: se ignoran con aviso).
- **Sale punto y quiero coma (o al revés)**: depende del idioma del documento (`\usepackage[spanish]{babel}` → coma).
- **Tabla desalineada o fila que desaparece**: usa columnas normales (`l`, `c`, `r`) en vez de `S`/`P{…}{…}`/`Q{…}{…}` de siunitx; con las de siunitx, un texto escrito a mano en esa columna debe ir entre llaves `{muy bien}`.
- **Un rango fuera de una tabla da «Misplaced alignment tab»**: un rango escribe `&` entre celdas; úsalo dentro de un `tabular`, o pide celdas sueltas.
- **`\cell{…}` no hace nada**: sin `\hoja`/`\sheet` en vigor ni `[libro=…]`, el alias inglés se deja intacto (por si es de otro paquete). Añade el libro.
- **Una imagen sale como un recuadro con su ruta**: era la «vista previa rápida» de 2.4 (retirada en 2.5). Actualiza Pyx.

## La compilación tarda mucho

Lee «Tiempos de Pyx» para saber dónde se va el tiempo.
- **Motor** (lo habitual): el preámbulo de `memoria.sty` carga ~116 paquetes (tikz, pgfplots,
  tcolorbox, minted, breqn, fontspec…) y cuesta ~2 s por pasada antes de tipografiar nada.
  Reducirlo es la mayor ganancia: quitar de la plantilla lo que no se usa (pedir permiso antes
  de tocarla). Más pasadas = índices o referencias que cambiaron (normal la primera vez).
  PDFs de planos enormes en `\includepdf` cuestan en el motor y en el visor.
- **Celdas**: las compilaciones en vivo/al guardar son incrementales; Compilar re-ejecuta todo
  desde cero. Para iterar sobre el texto, usa la compilación en vivo; cachea cálculos largos
  (`joblib.Memory`, guardar resultados en disco).
- **Primera compilación tras abrir**: importar librerías; el precalentamiento lo adelanta al
  abrir el documento.

## Se queda compilando o «Pyx detuvo el motor»

El vigilante detiene una pasada en bucle y lo explica al final del registro
(«===== Pyx: compilación detenida =====» + últimas líneas). Causas reales encontradas:
- `\includepdf[pages=-]{plano.pdf}` mientras AutoCAD aún escribía el PDF (pdfpages cuenta 0
  páginas y xelatex itera sin fin). Hoy la guarda lo sustituye por «PDF ilegible o incompleto».
  Espera a que termine de trazar y recompila.
- Una macro que se llama a sí misma o un `\loop` sin salida en la plantilla o el documento.

## Recuadros en el PDF

- **«No encontrado: ruta»** — la ruta es relativa a la carpeta de la **raíz** (no a la del
  capítulo); revisa mayúsculas (en Linux importan), extensión y `\graphicspath`.
- **«PDF ilegible o incompleto: ruta»** — el PDF está vacío, truncado, a medio escribir o
  bloqueado por otro programa: vuelve a exportarlo/ciérralo y recompila.

## SyncTeX (Ctrl+clic)

- **Abre un `.build.tex`** o no encuentra nada justo tras abrir el proyecto → compila una vez
  (Ctrl+Mayús+B) en la sesión. Nunca edites un `.build.tex`.
- **Ctrl+clic en el código no salta** → la línea no produce nada en el PDF (celda, comentario,
  preámbulo): haz clic en una línea de texto cercana. Si nada funciona: el índice SyncTeX
  (`<nombre>.synctex.gz`) falta porque la última pasada se abortó → recompila.

## Errores que no son de Pyx

- Errores dentro de `memoria.sty` u otro `.sty` (el log muestra el archivo): son de la
  plantilla. Señálalos con su línea y pide permiso antes de editarla.
- `runsystem(latexminted …)…disabled`: minted necesita *shell-escape*, que Pyx no activa. Para
  mostrar código usa `listings` (o `verbatim`).
- Fuentes de `fontspec` que no existen en el sistema: instalar la fuente o cambiarla en la
  plantilla.

<!-- ===== referencia/ejemplos.md ===== -->

# Recetas Pyx

Todas las recetas son **código principal** (celdas + cuerpo): se pegan dentro del documento,
sin preámbulo. Están compiladas juntas en un mismo documento con el kernel y el motor reales
(por eso cada una usa **nombres con sufijo propio**: comparten espacio de nombres sin pisarse).
Paquetes LaTeX que usan, por si la plantilla no los carga: `siunitx` (`\qty`, `\num`),
`booktabs` (`\toprule`), `xcolor` (`\textcolor`), `amsmath` (`bmatrix`, `\text`), `pdfpages`
(`\includepdf`), `graphicx`. Se mencionan en una línea, nunca se escriben en la respuesta.

Índice: 1 cálculo básico · 2 CUMPLE/NO CUMPLE · 3 varias ramas · 4 handcalcs · 5 pint ·
6 tabla desde DataFrame · 7 tabla a mano · 8 figura · 9 Excel/CSV · 10 cálculo iterativo ·
11 matrices · 12 sympy · 13 capítulos · 14 planos en PDF.

---

## 1. Cálculo básico con valores en el texto

```latex
%#python
# Viga biapoyada con carga uniforme
L_v = 6.0                  # luz (m)
q_v = 12.5                 # carga uniforme (kN/m)
M_v = q_v * L_v**2 / 8     # momento máximo (kN·m)
V_v = q_v * L_v / 2        # cortante máximo (kN)
%#end

Para una luz de \qty{\py{L_v}}{\metre} y una carga de \qty{\py{q_v}}{\kilo\newton\per\metre},
el momento máximo en el centro del vano es
\[
  M_{\max} = \frac{q L^2}{8} = \qty{\py{f"{M_v:.2f}"}}{\kilo\newton\metre}
\]
y el cortante en los apoyos, $V_{\max} = \py{f"{V_v:.1f}"}$~kN.
```

- `\py{L_v}` imprime `6` (sin ceros sobrantes); `\py{f"{M_v:.2f}"}` fija **2 decimales**
  (`56.25`). `round(x, 2)` redondea pero no fuerza ceros (`37.5`, no `37.50`).
- Coma decimal o separador de miles: lo decide la configuración de siunitx de la plantilla;
  no añadas `\sisetup` en la respuesta.

## 2. Comprobación CUMPLE / NO CUMPLE

```latex
%#python
# Flexión en una viga de madera C24
b_m = 0.15                 # ancho (m)
h_m = 0.30                 # canto (m)
M_ed_m = 20.0              # momento de cálculo (kN·m)
f_mk = 24.0                # resistencia característica a flexión (MPa)
k_mod = 0.8                # factor de modificación
gamma_M = 1.3              # coeficiente parcial del material
f_md = k_mod * f_mk / gamma_M          # resistencia de cálculo (MPa)
W_m = b_m * h_m**2 / 6                 # módulo resistente (m³)
sigma_md = M_ed_m / W_m / 1000         # tensión de cálculo (kN/m² → MPa)
eta_m = sigma_md / f_md                # aprovechamiento (-)
%#end

La tensión de flexión es $\sigma_{m,d} = \py{f"{sigma_md:.2f}"}$~MPa frente a una
resistencia de cálculo $f_{m,d} = \py{f"{f_md:.2f}"}$~MPa (aprovechamiento del
\py{f"{eta_m:.1%}"}), por lo que la sección
\pyif{eta_m <= 1}{\textbf{CUMPLE}}{\textbf{\textcolor{red}{NO CUMPLE}}}.
```

- `f"{eta_m:.1%}"` da `60.2%`; Pyx escapa solo el `%` en cadenas de una línea → `60.2\%`.
- La condición se evalúa con el valor final de `eta_m`: si se cambia un dato, el texto cambia
  solo al recompilar.

## 3. Texto con varias ramas (`\pyif` anidado)

```latex
%#python
import math
g_fr = 9.81                            # gravedad (m/s²)
Q_fr = 3.2                             # caudal (m³/s)
b_fr = 2.0                             # ancho del canal rectangular (m)
y_fr = 0.65                            # calado (m)
v_fr = Q_fr / (b_fr * y_fr)            # velocidad media (m/s)
Fr = v_fr / math.sqrt(g_fr * y_fr)     # número de Froude (-)
%#end

Con $v = \py{f"{v_fr:.2f}"}$~m/s el número de Froude vale $\mathrm{Fr} = \py{f"{Fr:.2f}"}$,
de modo que el régimen es
\pyif{Fr < 0.95}{subcrítico (lento)}{\pyif{Fr <= 1.05}{crítico, una situación inestable que
conviene evitar}{supercrítico (rápido)}}.
```

## 4. handcalcs: el desarrollo del cálculo en el PDF

```latex
%#python
import handcalcs.render
%#end

Datos de la sección:

%#python
%%render params
b_hc = 0.30    # ancho, m
h_hc = 0.50    # canto, m
%#end

Propiedades geométricas:

%#python
%%render 4
A_hc = b_hc * h_hc
I_hc = b_hc * h_hc**3 / 12
W_hc = I_hc / (h_hc / 2)
%#end

El módulo resistente es $W = \py{round(W_hc, 5)}$~m$^3$.
```

- Cada celda `%%render` se sustituye en el PDF por su bloque `aligned` (fórmula, sustitución y
  resultado). El `import handcalcs.render` va antes (aquí, en su propia celda).
- `params` pone los datos en columnas; `%%render 4` = 4 cifras decimales.
- Una asignación por línea; nada de bucles ni funciones de varias líneas dentro del `%%render`.
- Los nombres con `_` salen con subíndice (`b_hc` → $b_{hc}$): elige nombres que se lean bien.
- handcalcs pone el comentario entre paréntesis: escribe `# ancho, m`, no `# ancho (m)` (saldría
  «(ancho (m))»).

## 5. Unidades con pint

```latex
%#python
import pint
ureg = pint.UnitRegistry()             # UN solo registro en todo el documento
Q_ = ureg.Quantity
rho_w = Q_(1000, "kg/m**3")            # densidad del agua
g_w = Q_(9.81, "m/s**2")               # gravedad
h_w = Q_(3.5, "m")                     # altura de agua
b_w = Q_(1.0, "m")                     # ancho de cálculo
E_w = (0.5 * rho_w * g_w * h_w**2 * b_w).to("kN")   # empuje hidrostático
z_w = (h_w / 3).to("m")                              # punto de aplicación desde la base
%#end

El empuje hidrostático por metro de muro es $E = \py{round(E_w, 2)}$, aplicado a
\qty{\py{round(z_w.m, 3)}}{\metre} de la base. Con siunitx:
\qty{\py{round(E_w.m, 2)}}{\kilo\newton}.
```

- `\py{cantidad}` ya sale tipografiada (`60.09 kN`). Dentro de `\qty{}`/`\num{}` pasa la
  magnitud pura: `.m` (o `.to("kN").m`).
- No mezcles cantidades de dos `UnitRegistry` distintos (error de pint): créalo una vez.

## 6. Tabla desde un DataFrame

```latex
%#python
import pandas as pd
df_cg = pd.DataFrame({
    "Planta": ["Baja", "Primera", "Cubierta"],
    "Superficie (m$^2$)": [120.0, 118.5, 118.5],
    "Carga (kN/m$^2$)": [7.5, 6.0, 4.2],
})
df_cg["Total (kN)"] = df_cg["Superficie (m$^2$)"] * df_cg["Carga (kN/m$^2$)"]
total_cg = df_cg["Total (kN)"].sum()
# tabular con booktabs: 1 decimal en todos los números y columnas numéricas a la derecha
tabla_cg = df_cg.to_latex(index=False, float_format="%.1f", column_format="lrrr")
%#end

\begin{table}[htbp]
  \centering
  \caption{Cargas por planta}
  \label{tab:cargas}
  \py{tabla_cg}
\end{table}

La carga total transmitida a la cimentación es \qty{\py{round(total_cg, 1)}}{\kilo\newton}
(tabla~\ref{tab:cargas}).
```

- pandas **no escapa** los nombres de columna: escríbelos ya en LaTeX (`m$^2$`) y evita `_`,
  `%`, `&` sin escapar.
- Sin `float_format` pandas imprime 6 decimales (`120.000000`). Decimales distintos por
  columna: `formatters={"Total (kN)": "{:.0f}".format}`.
- Atajo: `from pyx import tabletex` y `tabla = tabletex(df, caption=…, label=…)` en la celda
  genera el `table` entero, pero no permite alinear columnas y su `prec` son **cifras
  significativas**, no decimales.

## 7. Tabla construida a mano (control total)

```latex
%#python
# Comprobación de momentos por tramo
tramos_t = [("A-B", 4.50, 38.2, 45.0), ("B-C", 6.00, 51.7, 45.0), ("C-D", 3.20, 22.9, 45.0)]
filas_t = []
for nombre_t, L_t, Med_t, Mrd_t in tramos_t:     # variables de bucle con sufijo: no pisan L, M…
    estado_t = (r"\textcolor{green!50!black}{Cumple}" if Med_t <= Mrd_t
                else r"\textcolor{red}{No cumple}")
    filas_t.append(rf"{nombre_t} & {L_t:.2f} & {Med_t:.1f} & {Mrd_t:.1f} & {estado_t} \\")
tabla_tramos = "\n".join([
    r"\begin{tabular}{lrrrl}",
    r"\toprule",
    r"Tramo & $L$ (m) & $M_{Ed}$ (kN$\cdot$m) & $M_{Rd}$ (kN$\cdot$m) & Estado \\",
    r"\midrule",
    *filas_t,
    r"\bottomrule",
    r"\end{tabular}",
])
n_fallos_t = sum(1 for t in tramos_t if t[2] > t[3])
%#end

\begin{table}[htbp]
  \centering
  \caption{Comprobación de momentos por tramo}
  \label{tab:tramos}
  \py{tabla_tramos}
\end{table}

\pyif{n_fallos_t == 0}{Todos los tramos cumplen.}{Hay \py{n_fallos_t} tramo(s) que no
cumplen y deben redimensionarse.}
```

- Cadenas LaTeX siempre `r"…"`/`rf"…"`. En `rf"…"` las llaves de LaTeX se duplican
  (`rf"\textbf{{{x}}}"`); `\\` al final de fila funciona tal cual en una cadena *raw*.
- Una cadena **multilínea** se inserta cruda: un `%` dentro comentaría el resto de la línea
  (escribe `\%`).

## 8. Figura con matplotlib

```latex
%#python
import numpy as np
import matplotlib.pyplot as plt
from pyx import figtex
L_f = 6.0                              # luz (m)
q_f = 12.5                             # carga (kN/m)
x_f = np.linspace(0, L_f, 200)
M_f = q_f * x_f * (L_f - x_f) / 2      # ley de momentos (kN·m)
fig_f, ax_f = plt.subplots(figsize=(6, 2.8))
ax_f.plot(x_f, M_f, color="C0")
ax_f.fill_between(x_f, M_f, alpha=0.15)
ax_f.invert_yaxis()                    # momentos positivos hacia abajo
ax_f.set_xlabel("x (m)")
ax_f.set_ylabel("M (kN·m)")
ax_f.grid(alpha=0.3)
fig_momentos = figtex("ley_momentos", caption="Ley de momentos flectores",
                      label="fig:momentos", width=0.75)
%#end

La figura~\ref{fig:momentos} muestra la ley de momentos, con un máximo de
\py{f"{M_f.max():.2f}"}~kN$\cdot$m en el centro del vano.

\py{fig_momentos}
```

- `figtex`/`figure` se llaman **en la celda que dibuja** y su resultado se guarda en una
  variable. `\py{figtex(...)}` en el texto da una imagen **en blanco** (al evaluarse ya no hay
  figura abierta).
- Variante con control del entorno: `ruta_f = figure("ley_momentos", dpi=200)` en la celda y
  `\includegraphics[width=0.6\linewidth]{\py{ruta_f}}` en el texto.
- Las imágenes van a `xref/` junto al documento raíz. `plt.show()` no hace falta (la figura se
  ve igualmente en la salida de la celda).

## 9. Datos de Excel o CSV de la carpeta de recursos

```latex
%#python
import math
import pandas as pd
# Ruta relativa a la carpeta del documento RAÍZ (1. Main): ".." sube a la del proyecto
ruta_q = "../999. Recursos/4. Calculos/caudales.xlsx"
df_q = pd.read_excel(ruta_q)                     # columnas: Año, Qmax (m3/s)
serie_q = df_q["Qmax (m3/s)"]
n_q = len(serie_q)
Q_medio = serie_q.mean()
Q_reg = serie_q.max()
anio_reg = int(df_q.loc[serie_q.idxmax(), "Año"])
# Ajuste de Gumbel por momentos y caudal de periodo de retorno T
alfa_g = math.sqrt(6) * serie_q.std() / math.pi
u_g = Q_medio - 0.5772 * alfa_g
T_g = 100                                         # periodo de retorno (años)
Q_T = u_g - alfa_g * math.log(-math.log(1 - 1 / T_g))
%#end

La serie contiene \py{n_q} años de caudales máximos anuales, con una media de
\qty{\py{f"{Q_medio:.1f}"}}{\cubic\metre\per\second} y un máximo registrado de
\qty{\py{f"{Q_reg:.1f}"}}{\cubic\metre\per\second} en \py{anio_reg}. El ajuste de Gumbel da un
caudal de periodo de retorno de \py{T_g}~años de
\qty{\py{f"{Q_T:.1f}"}}{\cubic\metre\per\second}.
```

- Las rutas parten **siempre** de la carpeta del documento raíz, aunque la celda esté en un
  capítulo de otra carpeta.
- CSV exportado desde Excel en español: `pd.read_csv(ruta, sep=";", decimal=",")`.
- Pyx detecta que la celda leyó ese archivo: si cambias el Excel, la siguiente compilación lo
  vuelve a leer.

## 10. Cálculo iterativo (scipy)

```latex
%#python
import math
from scipy.optimize import brentq
# Calado normal en un canal rectangular (Manning)
Q_n = 5.0          # caudal (m³/s)
b_n = 3.0          # ancho (m)
S_n = 0.002        # pendiente longitudinal (m/m)
n_n = 0.015        # rugosidad de Manning (s/m^(1/3))

def caudal_manning(y):
    A = b_n * y
    R = A / (b_n + 2 * y)
    return A * R**(2 / 3) * math.sqrt(S_n) / n_n

y_n = brentq(lambda y: caudal_manning(y) - Q_n, 1e-4, 20)    # calado normal (m)
y_cr = (Q_n**2 / (9.81 * b_n**2))**(1 / 3)                    # calado crítico (m)
%#end

El calado normal es $y_n = \py{f"{y_n:.3f}"}$~m y el crítico $y_c = \py{f"{y_cr:.3f}"}$~m:
la pendiente es \pyif{y_n > y_cr}{suave ($y_n > y_c$)}{fuerte ($y_n < y_c$)}.
```

- Las variables locales de una función (`A`, `R`) no ensucian el espacio de nombres.

## 11. Matrices (numpy + `tex`)

```latex
%#python
import numpy as np
from pyx import tex
# Matriz de rigidez local de una barra articulada
E_b = 210e6        # módulo de elasticidad (kN/m²)
A_b = 2.5e-3       # área (m²)
L_b = 4.0          # longitud (m)
k_b = E_b * A_b / L_b                       # rigidez axial (kN/m)
K_b = k_b * np.array([[1, -1], [-1, 1]])
%#end

\[
  \mathbf{K} = \frac{EA}{L}\begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}
  = \py{tex(K_b / 1e3, prec=6)} \cdot 10^{3}~\text{kN/m}
\]
```

- Un array en `\py{}` directamente es un error: siempre `tex(arr)` (dentro de modo matemático).
- En arrays, `prec` son **cifras significativas**; `env="pmatrix"` cambia los corchetes.

## 12. Cálculo simbólico (sympy)

```latex
%#python
import sympy as sp
x_s, L_s, q_s = sp.symbols("x L q", positive=True)
M_s = q_s * x_s * (L_s - x_s) / 2              # ley de momentos
V_s = sp.diff(M_s, x_s)                         # cortante: V = dM/dx
x_Mmax = sp.solve(sp.Eq(V_s, 0), x_s)[0]        # sección de momento máximo
M_smax = sp.factor(M_s.subs(x_s, x_Mmax))
%#end

\[
  M(x) = \py{tex(M_s)} \qquad V(x) = \frac{dM}{dx} = \py{tex(sp.expand(V_s))}
\]
El momento máximo se da en $x = \py{tex(x_Mmax)}$ y vale $M_{\max} = \py{tex(M_smax)}$.
```

- `\py{expr}` con un objeto sympy también funciona (sale envuelto en `\ensuremath`); `tex()` da
  el LaTeX desnudo para usarlo dentro de `$…$` o `\[…\]`.
- Los símbolos se crean con nombres de Python con sufijo (`x_s`) pero se muestran como
  `"x"`, `"L"`: el texto queda limpio sin pisar variables numéricas.

## 13. Proyecto con capítulos

En la raíz (`_Preámbulo.pltx`), después del preámbulo, solo los `\input`:

```latex
\input{./documento_1.pltx}
\input{./documento_2.pltx}
```

Cada capítulo (`documento_1.pltx`) empieza con la directiva de raíz:

```latex
% !TEX root = _Preámbulo.pltx
\chapter{Muro de contención}

%#python
H_muro = 4.0       # altura del muro (m)
%#end

La altura del muro es \qty{\py{H_muro}}{\metre}.
```

- Las celdas de todos los capítulos se ejecutan en el orden del documento raíz y comparten
  variables: el capítulo 2 puede usar `H_muro`.
- Como `\py{}` se evalúa con el estado final, **cada capítulo usa nombres propios** (sufijo
  `_muro`, `_c2`…) o un diccionario (`res_muro["E"]`).
- Compilar desde un capítulo compila la raíz. Las rutas son relativas a la carpeta de la raíz.

## 14. Planos en PDF

Un plano concreto (requiere `pdfpages`):

```latex
\includepdf[pages=-, fitpaper=true]{../999. Recursos/999. Planos/1.pdf}
```

Todos los planos de la carpeta, en orden natural (1, 2, …, 10):

```latex
%#python
import re
from pathlib import Path
carpeta_planos = Path("../999. Recursos/999. Planos")
orden_natural = lambda p: [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", p.stem)]
planos = sorted(carpeta_planos.glob("*.pdf"), key=orden_natural)
anexo_planos = "\n".join(rf"\includepdf[pages=-, fitpaper=true]{{{p.as_posix()}}}" for p in planos)
%#end

\py{anexo_planos}
```

- Si un plano falta o está a medio escribir (AutoCAD aún trazando), Pyx pone un recuadro
  «No encontrado» / «PDF ilegible o incompleto» en su lugar y el resto compila.
- Planos muy pesados ralentizan el motor y el visor: exporta los PDF con resolución razonable.

<!-- ===== referencia/word-con-ia.md ===== -->

# Subskill: exportar a Word «a pelo» con una IA

Úsala cuando el usuario quiera que **la IA misma** convierta su documento Pyx/LaTeX a Word
(`.docx`), sin la exportación a Word de Pyx (*Archivo → Exportar*) o además de él: «pásame esto a Word», «hazme el Word
tú», «el exportador no lo deja bien, hazlo a mano», «quiero el Word idéntico al PDF».
El objetivo es siempre el mismo: **un Word que se vea igual que el PDF compilado y que se pueda
seguir editando** (títulos con estilos, ecuaciones editables, referencias vivas). El PDF es la
referencia; el código dice qué significa cada cosa.

## 0. Entiende qué quiere (antes de tocar nada)

Interpreta la petición y deduce lo que no diga, sin interrogar al usuario:

| Si dice… | Entiende… |
|---|---|
| «pásalo a Word», «hazme el Word» | el documento raíz entero, igual que el PDF |
| «solo el capítulo 3», «solo las tablas» | solo esa parte, con el mismo aspecto que en el PDF |
| «para que mi tutor lo corrija», «editable» | estilos reales, ecuaciones de Word, nada de texto en imágenes |
| «igual que el PDF», «idéntico» | prioridad al aspecto: página, márgenes, fuentes, saltos, numeración |
| «con mi plantilla de Word» | usa ese `.docx`/`.dotx` como base de estilos y mete el contenido |

Pregunta **una sola cosa** y solo si de verdad cambia el resultado (por ejemplo, qué archivo es
el principal cuando hay dos candidatos). Trabaja **siempre sobre una copia**: no modifiques los
archivos del proyecto del usuario.

## 1. Lee TODO el proyecto primero

No conviertas nada hasta haber leído el proyecto entero. Haz un inventario:

1. **Documento raíz**: el `.pltx`/`.tex` con `\documentclass`. Un `.pltx` es un zip con
   `source.tex` (el código), `outputs.json` y `manifest.json`:
   `python -c "import zipfile;print(zipfile.ZipFile('doc.pltx').read('source.tex').decode())"`.
2. **Árbol de archivos**: sigue cada `\input`, `\include`, `\subfile`, `\includepdf`,
   `\includegraphics`, `\pyfile`, `\pynotebook`, `\hoja`/`\celda` y `\bibliography`/`\addbibresource`.
3. **Estilos propios**: lee los `.sty`/`.cls` del proyecto (por ejemplo `memoria.sty`): macros,
   entornos, colores, cabeceras, `\titleformat`, `\captionsetup`, `\blankpage`, tablas a medida.
   Apunta qué produce cada macro, no la inventes.
4. **Lo compilado**: el **PDF** y, en la carpeta de trabajo, `.build.tex` (el documento con los
   `\py{}` ya resueltos: úsalo para los valores), `.aux` (números de secciones, figuras, tablas,
   ecuaciones y páginas), `.toc`/`.lof`/`.lot`, `.bbl` (bibliografía formateada) y `.synctex.gz`.
   Si no hay PDF actualizado, pide compilar (o compila con la herramienta `compile` del MCP).
5. **Mide el PDF**: tamaño de página y márgenes, fuentes y tamaños (`pdffonts`, pdfplumber o
   PyMuPDF), interlineado, sangrías, colores de títulos y tablas, cabecera y pie, en qué página
   empieza cada capítulo, qué páginas van en blanco, dónde empieza la numeración (`i`, `ii`… o
   sin número en portada e índice) y cómo se numeran las ecuaciones (`(1)`, `[1]`, `(2.3)`).

**Nunca recalcules**: los números salen del `.build.tex`/PDF, no de volver a ejecutar Python.

## 2. Elige el camino

1. **Primero, el exportador de Pyx** (*Archivo → Exportar → Word*, con «Ayuda de IA»): hace el 90 % y
   compara solo fórmulas, tablas y bibliografía con el PDF. Si el usuario quiere que lo hagas tú
   sin él, o lo que salió no basta, sigue con el 2.
2. **Conversión propia**: escribe un script (Python con `python-docx` + `lxml`, o docx.js) que
   genere el `.docx` desde el inventario. Para ecuaciones, LaTeX → MathML → OMML (`latex2mathml`
   + la hoja `MML2OMML.XSL` de Office, o el OMML de pandoc: `pandoc -f latex -t docx` sobre un
   fragmento). `pandoc` sirve de punto de partida para el texto, pero **no** da el aspecto: hay
   que reescribir estilos, tablas y numeración.

## 3. Reglas de la conversión

- **Estilos, no formato suelto**: Título 1/2/3 numerados como en el PDF, Normal con la fuente,
  tamaño, interlineado y sangría medidos, Descripción para rótulos, TDC 1…n para el índice.
  Define **todos** los estilos (Título 1–6 aunque no se usen, Strong, Emphasis…) con fuente y
  tamaño **explícitos** en cada uno, para que la persona los vea y cambie en el panel de Estilos.
- **Interlineado exacto** (`w:lineRule="exact"`) con el de LaTeX en el texto: con «al menos»
  Word abre la línea según la fuente (Latin Modern: 15,6 pt a 11 pt, LaTeX 13,6 pt). En párrafos
  con fórmulas o imágenes, «al menos» para que no se recorten. Comprueba tamaños e interlineado
  midiendo el PDF original y el Word renderizado.
- **Índices** como campos de Word (`TOC \o "1-3" \h`, `TOC \c "Tabla"`), que se actualizan con F9.
- **Referencias**: marcadores en cada etiqueta y campos `REF`/`PAGEREF`; rótulos con `SEQ` y el
  nombre que imprime el PDF («Tabla», «Cuadro», «Figura»). Nunca «??».
- **Ecuaciones**: OMML editable; la fuente **Cambria Math** (las fuentes de LaTeX incrustadas
  dejan las fórmulas en blanco en tablas y ecuaciones numeradas). Numeradas: tabla invisible de
  3 columnas o tabulaciones centrada/derecha, con los signos del PDF.
- **Fórmulas en celdas**: las sencillas (`$D_{50}$`, `$\rho_s$`, números) como texto con letra
  de fórmulas, cursiva y subíndices; las complejas, OMML.
- **Tablas**: mismas columnas, alineación, celdas combinadas (`\multicolumn`, `\multirow`),
  colores, bordes **continuos** (booktabs: gruesa arriba y abajo, fina bajo la cabecera, sin
  verticales), **centradas** si el PDF las centra, sin partirse (filas con «mantener con el
  siguiente») salvo las largas, que repiten la cabecera.
- **Figuras**: la imagen original del proyecto; TikZ/pgfplots, portadas y cajas a medida
  recortadas del PDF a 300-600 ppp, con su tamaño real.
- **Páginas**: secciones de Word para cada cambio de numeración o de orientación; páginas en
  blanco donde las haya en el PDF; cabecera y pie como en el PDF (sin ellos en las páginas
  con `\thispagestyle{empty}`).
- **Bibliografía**: el texto del `.bbl`/PDF, con la sangría francesa y el orden del PDF.

## 4. Revisa contra el PDF hasta que coincida

No entregues sin comparar. Convierte el `.docx` a PDF (Word, o
`soffice --headless --convert-to pdf`) y compara con el original:

1. **Texto y números**: extrae las palabras de los dos PDF y compara las bolsas de palabras;
   cualquier número que falte o sobre es un error. Mira también las celdas de tablas una a una.
2. **Recuento**: mismas secciones, ecuaciones (y su numeración), tablas, figuras, notas al pie,
   entradas de bibliografía y páginas (±1-2 por diferencias de fuente, nunca más).
3. **A ojo**: renderiza ambas a imagen (`pdftoppm -r 60`) y míralas página a página, lado a lado:
   fórmulas visibles, tablas centradas y con líneas continuas, valores en las celdas, rótulos
   pegados a su tabla o figura, páginas en blanco, numeración de páginas, títulos.
4. **Corrige y repite** hasta que no queden diferencias visibles. Si algo no se puede igualar
   en Word (un efecto de TikZ, una fuente que no existe), resuélvelo con una imagen del PDF y dilo.

## 5. Entrega

- La ruta del `.docx` (junto al PDF o donde pida el usuario).
- Una lista corta y honesta: qué se ha comprobado, qué difiere todavía y por qué.
- Nada de cambios en el proyecto del usuario, ni commits, salvo que lo pida.

