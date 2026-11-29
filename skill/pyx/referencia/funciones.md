# Todo lo demás que hace Pyx (2.4)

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
El presupuesto total es de \celda{E8} euros.
\begin{tabular}{llrrr}\toprule \celda{A1:E1} \\ \midrule \celda{A2:E7} \bottomrule\end{tabular}
```

- `\hoja[Hoja]{libro.xlsx}` (o `.xlsm`, `.csv`) vincula libro y hoja hasta el siguiente `\hoja`; puede ir en el preámbulo. Un capítulo sin `\hoja` propio usa el del documento principal.
- `\celda{E4}`, rango `\celda{E4:E8}` (fila → `a & b`, columna → filas de tabla, bloque → cuerpo de tabla), transpuesto `\celda[T]{…}`, otra hoja `\celda{Resumen!B2}`, nombres definidos `\celda{Caudal}`.
- **Formato por defecto = el de la celda en Excel, sin dejar de ser un número**: horas (`9:59`, no `0.4159…`), fechas (`dd/mm/yyyy`) y los decimales del formato (`0.000` → tres). Sin miles, `%` ni texto, para que sirva en `\num`, `\SI`, siunitx o pgfplots. `\celda[excel]{…}` lo muestra tal cual en Excel (miles, porcentajes, moneda, `#,##0.00 "kN"` → `12.50 kN`).
- Formato propio (manda sobre el de Excel), estilo Python y en cualquier orden: `.3f`, `,.2f`, `.1%`, `.3e`, `+.0f`, `abs`, `coma` (coma decimal), plantilla `{:.2f}\,kN`, `cmd=\textbf`, `color=red`, `math`.
- Cualquier LaTeX alrededor funciona; alrededor de un rango se aplica a cada celda.
- El valor se ve en gris junto al comando en el editor; Ctrl+clic abre Excel en esa celda.
- Se lee lo que Excel **guardó** (Ctrl+S en Excel); fórmulas sin resultado guardado se calculan si son habituales (SUM, AVERAGE, ROUND, IF…). Celdas combinadas se leen en cualquiera de sus celdas. `.xls` antiguo no se lee.
- CSV: separador `;` y coma decimal del Excel español entendidos.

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
- Configuración → Compilación → «Vista previa rápida»: en vivo, imágenes y PDFs como recuadros (como «Fast [draft]» de Overleaf).
- Diagnóstico: Registro → Salida → «===== Tiempos de Pyx =====» (celdas, pasadas, bibliografía, PDF, preparación). La barra de estado muestra, al pasar el ratón, el tiempo transcurrido.

## Visor de PDF

- Modos: continuo, **una página a la vez**, **dos páginas** (botón de páginas de la barra o Configuración → Visor).
- Ctrl+clic → código (SyncTeX); con el visor ampliado, el editor vuelve para mostrar el sitio.
- Botón derecho o rueda pulsada arrastran; con el derecho pulsado, la rueda hace zoom. Doble clic = lupa; la rueda cambia su aumento. Modo noche (también en la lupa).
- Anotar: resaltar/subrayar/tachar texto, lápiz, rotulador, líneas, flechas, formas, cuadros de texto, comentarios, borrador, láser; guardar PDF con anotaciones; copiar lista de correcciones.
- **Reglas** (en la barra de anotación): regla recta, escuadra con transportador y transportador circular, en mm, cm, in, pt o px y ángulos en grados, radianes o gon, a escala real del papel. Arrastrar mueve; el círculo o la rueda giran (Mayús 15°, Alt 0,1°; imán a 15° salvo con Alt); clic en el ángulo lo pone a 0; clic derecho la quita. Con lápiz, rotulador, línea o flecha, un trazo que empieza junto a un borde lo sigue (rectas con cualquier ángulo; arcos en el borde del transportador).

## Editor

- Comandos de símbolo dibujados: `\textordfeminine` → ª, `\S` → §, `\textdegree` → °… (vuelven al tocarlos; Configuración → Editor).
- «Mis símbolos» (panel Σ): comandos propios y **símbolos desde un SVG** (se convierten en un comando dibujado con TikZ, del tamaño y color del texto; Pyx lo define al compilar).
- Ortografía: «Añadir al diccionario» guarda en `diccionario.txt`.
- Explorador (Abrir carpeta): arrastrar archivos a una carpeta los mueve; F2 renombra; Supr a la papelera; Mayús+Alt+C copia la ruta, Ctrl+Mayús+Alt+C la relativa.
- Pegar con clic derecho no pide permiso (Pyx lee el portapapeles).
- Las pestañas abiertas vuelven al reabrir Pyx (Configuración → General → Restaurar la sesión).

## Archivos de configuración

Carpeta `config` junto al ejecutable (instalación de Windows) y, siempre, una copia en `%APPDATA%\Pyx` (macOS `~/Library/Application Support/Pyx`, Linux `~/.config/Pyx`). Se sincronizan por fecha al arrancar y antes de instalar una actualización, así que nada se pierde al actualizar:
`config.json`, `theme.css`, `templates/tables|figures|files/*.tex`, `macros.json`, `symbols.json`, `diccionario.txt`.

## Actualizaciones

Pyx busca nuevas versiones en GitHub, las descarga y comprueba su SHA-256 en segundo plano y las instala al cerrar (o «Reiniciar para actualizar»). En Windows el instalador se descarga en `%LOCALAPPDATA%\Pyx\update`; si un antivirus lo bloquea («Acceso denegado», error 5), Pyx reintenta, prueba por el shell y, si no, ofrece la página de descargas.

## Estructura interna (para diagnosticar)

- Código: Tauri 2 (Rust, `src-tauri/src`) + SolidJS (`js/`). Compilación: `js/compile/compiler.js` (orquesta celdas, copias `.build.tex`, guardas) y `src-tauri/src/latex.rs` (motor, pasadas, motor en pausa, vigilante). Visor: `js/pdf/preview.js`; anotaciones `js/pdf/annotate.js`; reglas `js/pdf/rulers*.js(x)`. Excel: `src-tauri/src/sheets.rs` + `js/compile/sheets.js` + `js/compile/excel-format.js`. Comparar: `js/compile/latex-diff.js`.
- Carpeta de trabajo de cada proyecto: `%LOCALAPPDATA%\Pyx\build\<nombre>-<huella>\` (PDF, log, aux, SyncTeX, `.build.tex`, `pyx-mapas.json`). Nunca se editan los `.build.tex`.
- Guardas inyectadas antes de `\begin{document}`: paquetes que faltan, `\py` vacío, archivos que no existen → recuadro «No encontrado», PDFs ilegibles → recuadro, `\FloatBarrier` antes de cada sección, notas al margen, símbolos SVG.
