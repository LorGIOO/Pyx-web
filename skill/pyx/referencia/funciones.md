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
- **Condicional**: `\celdaif{A1}{>0.35}{sí}{no}` (`{no}` opcional): `> < >= <= = <>` con número o texto (`="muy bien"`, sin mayúsculas), `vacía`/`empty`, `no vacía`. Las ramas pueden llevar `\celda`.
- El valor se ve en gris junto al comando en el editor (errores y vacías en naranja; en `\celdaif`, «valor prueba → sí/no»); al pasar el ratón, un cartel muestra lo que se imprimirá. Ctrl+clic abre Excel en esa celda. Sin subrayado azul.
- Autocompletado de argumentos (2.6): dentro de `\celda[`/`\hoja[` se ofrecen las hojas del libro; en `\hoja{`, `\input{`, `\includegraphics{`, las rutas del proyecto.
- Se lee lo que Excel **guardó** (Ctrl+S). Fórmulas sin resultado guardado se **calculan** (aritmética, comparaciones, `&`, SI anidados con texto, IFS, Y/O/NO, SI.ERROR, SUMA, PROMEDIO, MIN, MAX, CONTAR(A), CONTAR.SI, SUMAR.SI, PROMEDIO.SI, SUMAPRODUCTO, MEDIANA, PERCENTIL, CUARTIL, DESVEST, VAR, REDONDEAR…, TRUNCAR, ABS, RAIZ, POTENCIA, RESIDUO, EXP, LN, LOG, trigonométricas, textos, INDICE, COINCIDIR…); si no sabe (BUSCARV), `#¡VALOR!` en naranja + aviso. Celdas combinadas se leen en cualquiera de sus celdas. `.xls` antiguo no se lee.
- CSV: separador `;` y coma decimal del Excel español entendidos.

## Trabajar con una IA: conector y chat (2.7)

Inicio → IA → **Conectar IA** (Ctrl+Alt+M): una tarjeta por asistente (Claude, ChatGPT · Codex, Claude Code, Gemini CLI, Cursor, VS Code · Copilot, Windsurf, LM Studio, Jan, AnythingLLM) con su estado (instalado, conectado). **«Conectar y abrir»** escribe Pyx en la configuración de esa app como servidor MCP por stdio (`Pyx --mcp-stdio`, copia de seguridad `*.antes-de-pyx`) y la abre; Claude Desktop se reinicia si estaba abierto (pregunta antes). La app de ChatGPT no admite servidores MCP locales: con la cuenta de ChatGPT se usa **Codex**, en una terminal en la carpeta del proyecto. Si la IA llama con Pyx cerrado, el puente abre Pyx y espera. «Desconectar» quita a Pyx de esa configuración. «Avanzado»: interruptor del servidor (HTTP en `127.0.0.1` con token), JSON para otras apps MCP, cambiar el token.

**Chat local** (Inicio → IA → Chat, Ctrl+Alt+A; pestaña «Chat con IA» del panel lateral): Pyx detecta Ollama (11434), LM Studio (1234), Jan (1337), GPT4All, KoboldCpp, text-generation-webui, vLLM, llama.cpp/LocalAI (8080), LiteLLM, Msty, e inicia Ollama o LM Studio si están instalados y parados. Vale cualquier endpoint compatible con OpenAI (`…/v1`), también `https://` con clave. El modelo usa las mismas herramientas por *tool calling*; uno sin herramientas solo responde (Pyx lo avisa). Recomendados: qwen2.5, llama3.1, mistral-nemo, gpt-oss.

**Edición simultánea**: la persona sigue escribiendo mientras la IA edita. La IA tiene **cursor con su nombre y color**; lo que añade se resalta, lo que quita sale tachado y hay una barra en el margen. Un documento cerrado se abre en una pestaña al fondo (no cambia la pestaña activa). Los cambios de la IA **no entran en el Ctrl+Z** de la persona: se **aceptan** o **revierten** uno a uno (clic derecho sobre el cambio) o todos (barra de estado «Claude · N cambios», panel de chat, paleta). Ctrl+Alt+J localiza a la IA, Ctrl+Alt+K oculta/muestra las marcas. `write_document` solo marca las líneas que cambian.

Herramientas (12): `pyx_state`, `list_files`, `read_document`, `edit_document`, `write_document`, `save_document`, `open_document`, `compile`, `get_problems`, `run_python`, `read_excel`, `pdf_page` (página del PDF como imagen). **Si eres un asistente conectado**: empieza por `pyx_state`; lee con `read_document` justo antes de editar (la persona puede haber escrito entretanto); `edit_document` con el texto EXACTO y cambios pequeños; compila y revisa `get_problems`; no guardes salvo que te lo pidan.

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

- Modos: continuo, **una página a la vez**, **dos páginas** (botón de páginas de la barra o Configuración → Visor). En «una página» solo se ve una: la rueda la recorre si está ampliada y pasa de página al final; AvPág/RePág, ← →, Inicio y Fin pasan de página.
- Las anotaciones se mantienen al hacer zoom mientras se dibuja; la figura de Python (`figure()`) se escribe de forma atómica y solo si cambia. Una imagen dibujada como **recuadro con su ruta** era la antigua «vista previa rápida» (retirada en 2.5).
- Ctrl+clic → código (SyncTeX); con el visor ampliado, el editor vuelve para mostrar el sitio.
- Botón derecho o rueda pulsada arrastran; con el derecho pulsado, la rueda hace zoom. Doble clic = lupa; la rueda cambia su aumento. Modo noche (también en la lupa).
- Anotar: resaltar/subrayar/tachar texto, lápiz, rotulador, líneas, flechas, formas, cuadros de texto, comentarios, borrador, láser; guardar PDF con anotaciones; copiar lista de correcciones.
- **Reglas** (en la barra de anotación): regla recta, escuadra con transportador y transportador circular, en mm, cm, in, pt o px y ángulos en grados, radianes o gon, a escala real del papel. Arrastrar mueve; el círculo o la rueda giran (Mayús 15°, Alt 0,1°; imán a 15° salvo con Alt); clic en el ángulo lo pone a 0; clic derecho la quita. Con lápiz, rotulador, línea o flecha, un trazo que empieza junto a un borde lo sigue (rectas con cualquier ángulo; arcos en el borde del transportador).

## Editor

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
- Ortografía: «Añadir al diccionario» guarda en `diccionario.txt`.
- Explorador (Abrir carpeta): arrastrar archivos a una carpeta los mueve (con el puntero: funciona en Windows; soltar en el hueco vacío = raíz); «Nuevo archivo/carpeta» de la cabecera crean en la carpeta seleccionada; F2 renombra; Supr a la papelera; Mayús+Alt+C copia la ruta, Ctrl+Mayús+Alt+C la relativa.
- Pegar con clic derecho no pide permiso (Pyx lee el portapapeles).
- Las pestañas abiertas vuelven al reabrir Pyx (Configuración → General → Restaurar la sesión).

## Archivos de configuración

Carpeta `config` junto al ejecutable (instalación de Windows) y, siempre, una copia en `%APPDATA%\Pyx` (macOS `~/Library/Application Support/Pyx`, Linux `~/.config/Pyx`). Se sincronizan por fecha al arrancar y antes de instalar una actualización, así que nada se pierde al actualizar:
`config.json`, `theme.css`, `templates/tables|figures|files/*.tex`, `macros.json`, `symbols.json`, `diccionario.txt`.

## Actualizaciones

Pyx busca nuevas versiones en GitHub (también la **misma versión publicada de nuevo** con arreglos: `pyx-update.json` lleva un número de compilación `build` y se anuncia como «corregida»), las descarga y comprueba su SHA-256 en segundo plano y las instala al cerrar (o «Reiniciar para actualizar»). Con la casilla «Instalarla sola en cuanto esté lista» (2.6), se instala sola cuando todo está guardado y no se está escribiendo. En Windows el instalador se descarga en `%LOCALAPPDATA%\Pyx\update`; si un antivirus lo bloquea («Acceso denegado», error 5), Pyx reintenta, prueba por el shell y, si no, ofrece la página de descargas.

## Estructura interna (para diagnosticar)

- Código: Tauri 2 (Rust, `src-tauri/src`) + SolidJS (`js/`). Compilación: `js/compile/compiler.js` (orquesta celdas, copias `.build.tex`, guardas) y `src-tauri/src/latex.rs` (motor, pasadas, motor en pausa, vigilante). Visor: `js/pdf/preview.js`; anotaciones `js/pdf/annotate.js`; reglas `js/pdf/rulers*.js(x)`. Excel: `src-tauri/src/sheets.rs` + `js/compile/sheets.js` + `js/compile/excel-format.js`. Comparar: `js/compile/latex-diff.js`.
- Carpeta de trabajo de cada proyecto: `%LOCALAPPDATA%\Pyx\build\<nombre>-<huella>\` (PDF, log, aux, SyncTeX, `.build.tex`, `pyx-mapas.json`). Nunca se editan los `.build.tex`.
- Guardas inyectadas antes de `\begin{document}`: paquetes que faltan, `\py` vacío, archivos que no existen → recuadro «No encontrado», PDFs ilegibles → recuadro, `\FloatBarrier` antes de cada sección, notas al margen, símbolos SVG.
