/* ==========================================================================
   Historial de versiones de Pyx.
   Para anunciar una versión nueva, añade un objeto AL PRINCIPIO de la lista.
   La portada muestra la primera; /novedades/ las muestra todas.

   Campos:
     version   "2.1.0"
     fecha     "2026-12-01"            (AAAA-MM-DD)
     titulo    una frase que resuma la versión
     destacada true para marcarla como versión grande (opcional)
     grupos    [{ nombre: "Compilar y ver", cambios: ["…", "…"] }]
               Dentro de los cambios se puede usar `código` y **negrita**.
   ========================================================================== */
window.PYX_NOVEDADES = [
  {
    version: "3.0.0",
    fecha: "2026-12-29",
    destacada: true,
    titulo: "Lo de siempre, más fiable: sin números viejos en el PDF y un Word colocado como tu documento",
    grupos: [
      {
        nombre: "Cálculo",
        cambios: [
          "**Sin números viejos en el PDF**: al cambiar una celda, un cuaderno vinculado o un libro de Excel podía quedarse algún valor anterior. Ahora se recalcula todo lo que depende del cambio, y solo eso.",
          "**`\\py{}` sin ruido**: listas, matrices y magnitudes con unidades siguen la misma regla que un número suelto (`0.3`, no `0.30000000000000004`), y las tablas de pandas aguantan `%`, `_` y `&`.",
          "**Excel**: las fórmulas de libros guardados sin resultados y los formatos de número poco habituales salen como en Excel.",
        ],
      },
      {
        nombre: "Exportar",
        cambios: [
          "**Word, colocado como en el PDF**: cada párrafo, tabla y figura a su altura, encabezados y pies de verdad, la letra de LaTeX dentro del archivo y las mismas líneas por párrafo.",
          "**También cartas, exámenes, currículums y artículos con varios autores**, que antes salían a medias.",
          "**Exportar el PDF guarda lo que hay escrito ahora**, no la última compilación, y cada imagen se guarda en su formato.",
        ],
      },
      {
        nombre: "Python",
        cambios: [
          "**Pyx solo necesita Python**: *Preparar Pyx* ya no instala bibliotecas por su cuenta. Las que use cada documento las instalas tú, con un clic en el aviso. Las que ya tengas no se tocan.",
          "**handcalcs 1 o 2**, la que tengas instalada.",
        ],
      },
      {
        nombre: "Corregido",
        cambios: [
          "**Comparar versiones** da PDF también cuando el texto cambiado tiene unidades, citas, colores o celdas.",
          "**Arranque más rápido**: el corrector ortográfico ya no detiene la ventana al abrir Pyx.",
          "Al editar una tabla desde el visor, una primera celda escrita entre llaves ya no sale vacía.",
        ],
      },
    ],
    en: {
      titulo: "The same tools, more dependable: no old numbers in the PDF and a Word file laid out like your document",
      grupos: [
        {
          nombre: "Calculation",
          cambios: [
            "**No old numbers in the PDF**: after changing a cell, a linked notebook or an Excel workbook, an earlier value could remain. Now everything that depends on the change is computed again, and only that.",
            "**`\\py{}` without noise**: lists, matrices and quantities with units follow the same rule as a single number (`0.3`, not `0.30000000000000004`), and pandas tables cope with `%`, `_` and `&`.",
            "**Excel**: formulas of workbooks saved without results and the less common number formats come out as in Excel.",
          ],
        },
        {
          nombre: "Exporting",
          cambios: [
            "**Word, laid out as in the PDF**: every paragraph, table and figure at its height, real headers and footers, LaTeX’s typeface inside the file and the same lines per paragraph.",
            "**Letters, exams, CVs and articles with several authors too**, which used to come out half done.",
            "**Exporting the PDF saves what is written now**, not the last compile, and each picture is saved in its own format.",
          ],
        },
        {
          nombre: "Python",
          cambios: [
            "**Pyx only needs Python**: *Set up Pyx* no longer installs libraries on its own. The ones each document uses are yours to install, with one click on the notice. Those you already have are not touched.",
            "**handcalcs 1 or 2**, whichever you have installed.",
          ],
        },
        {
          nombre: "Fixed",
          cambios: [
            "**Compare versions** also gives a PDF when the changed text has units, citations, colours or cells.",
            "**A faster start**: the spell checker no longer holds the window while Pyx opens.",
            "When editing a table from the viewer, a first cell written in braces no longer comes out empty.",
          ],
        },
      ],
    },
  },
  {
    version: "2.9.0",
    fecha: "2026-12-23",
    destacada: true,
    titulo: "Historial de todos tus archivos, tablas que se editan en el PDF y pestañas en su ventana",
    grupos: [
      {
        nombre: "Escribir y organizarse",
        cambios: [
          "**Historial de cambios de todos los archivos** (Ctrl+Mayús+H): la línea del tiempo del proyecto, también de los `.sty`, preámbulos, `.bib` y capítulos. Ves lo que había antes y lo que hay ahora, y vuelves a esa versión **solo en ese archivo**.",
          "**Pestañas en ventanas independientes**: arrastra una pestaña fuera de Pyx y llévala a otro monitor. Es el mismo documento: se escribe, se deshace y se compila igual.",
          "**Menú Archivo como el de Word**: recientes con buscador, información del documento, comparar versiones y exportar a PDF o Word. El botón de Word deja la pestaña Inicio.",
          "**Un atajo para cada herramienta**, todos cambiables en *Configuración → Atajos de teclado*.",
          "**Recordar u olvidar la sesión**: elige si Pyx continúa donde lo dejaste o empieza de cero.",
        ],
      },
      {
        nombre: "El visor",
        cambios: [
          "**Editar las tablas desde el PDF**: pulsa una celda y cambia su texto, añade o quita filas y columnas, alinea y pon líneas. El código se cambia solo.",
          "**Comentarios como los del Acrobat clásico**: unidos al texto que seleccionas, discretos, sin salirse de la página y con su lista (Alt+L). Al recompilar siguen a sus palabras.",
          "**Lápiz y rotulador rectos con Mayús**, un clic deja un punto, y las **reglas miden** la distancia y el ángulo de lo que trazas.",
          "**El PDF sigue a la vista** al abrir un `.sty`, un `.bib` o cualquier archivo auxiliar, y el **modo noche** ya no cambia las imágenes.",
        ],
      },
      {
        nombre: "Word",
        cambios: [
          "**Más fiel con cualquier documento**: proyectos repartidos en archivos y paquetes propios, tablas con sus medidas, reglas y colores del PDF, páginas apaisadas, varias columnas, libros a doble cara y presentaciones.",
          "**La IA solo interviene en lo que falla**, en partes pequeñas que caben en un modelo local, y cada propuesta se comprueba con el PDF antes de quedarse.",
        ],
      },
      {
        nombre: "Inteligencia artificial",
        cambios: [
          "**El chat funciona también con tu clave** de Claude, OpenAI, Gemini, Mistral u OpenRouter, además de los modelos locales, y conoce el documento que tienes delante.",
          "**Respuestas mucho más rápidas con Ollama**, peticiones desde el clic derecho sobre una selección y botón «Insertar» en cada bloque de código.",
        ],
      },
      {
        nombre: "Corregido",
        cambios: [
          "Los proyectos de ejemplo venían vacíos en los instaladores: ahora están completos, en español y en inglés.",
          "Con el LaTeX que instala Pyx, un documento con una imagen se quedaba sin PDF. Y «Compilado» ya no sale en verde si una celda de Python ha fallado.",
          "La configuración ya no se pierde al reinstalar, y `import handcalcs.render` funciona en un Python recién preparado.",
        ],
      },
    ],
    en: {
      titulo: "A history of all your files, tables you edit in the PDF and tabs in their own window",
      grupos: [
        {
          nombre: "Writing and organising",
          cambios: [
            "**Change history of every file** (Ctrl+Shift+H): the project’s timeline, including `.sty` files, preambles, `.bib` files and chapters. See what was there before and what is there now, and go back to that version **in that file alone**.",
            "**Tabs in separate windows**: drag a tab out of Pyx and take it to another monitor. It is the same document: you write, undo and compile just the same.",
            "**A File menu like Word’s**: recent files with search, document information, comparing versions, and export to PDF or Word. The Word button leaves the Home tab.",
            "**A shortcut for every tool**, all of them editable in *Settings → Keyboard shortcuts*.",
            "**Remember or forget the session**: choose whether Pyx continues where you left off or starts afresh.",
          ],
        },
        {
          nombre: "The viewer",
          cambios: [
            "**Edit tables from the PDF**: click a cell and change its text, add or remove rows and columns, align and add rules. The code changes by itself.",
            "**Comments like classic Acrobat’s**: tied to the text you select, discreet, never leaving the page, and with their list (Alt+L). They follow their words when you recompile.",
            "**Straight pen and highlighter strokes with Shift**, a click leaves a dot, and the **rulers measure** the distance and angle of what you draw.",
            "**The PDF stays in view** when you open a `.sty`, a `.bib` or any auxiliary file, and **night mode** no longer changes pictures.",
          ],
        },
        {
          nombre: "Word",
          cambios: [
            "**More faithful with any document**: projects split into files and packages of your own, tables with the PDF’s measures, rules and colours, landscape pages, several columns, two-sided books and slides.",
            "**The AI only steps in where something is wrong**, in small parts that fit a local model, and each proposal is checked against the PDF before it stays.",
          ],
        },
        {
          nombre: "Artificial intelligence",
          cambios: [
            "**The chat also works with your key** for Claude, OpenAI, Gemini, Mistral or OpenRouter, besides local models, and it knows the document in front of you.",
            "**Much faster answers with Ollama**, requests from a right click on a selection, and an “Insert” button on every code block.",
          ],
        },
        {
          nombre: "Fixed",
          cambios: [
            "The example projects came empty in the installers: they are now complete, in Spanish and in English.",
            "With the LaTeX Pyx installs, a document with an image was left without a PDF. And “Compiled” no longer turns green when a Python cell has failed.",
            "Settings are no longer lost when reinstalling, and `import handcalcs.render` works in a freshly set up Python.",
          ],
        },
      ],
    },
  },
  {
    version: "2.8.1",
    fecha: "2026-12-12",
    titulo: "Tus \\celda siguen siempre a su celda, el PDF se guarda solo y Word con todos sus estilos",
    grupos: [
      {
        nombre: "Excel: trazabilidad completa",
        cambios: [
          "**`\\celda` sigue siempre a su celda**: si borras o añades filas o columnas en Excel, Pyx reescribe la referencia en tu código (`\\celda{D44}` pasa a `\\celda{D43}`) en todos los archivos del proyecto, abiertos o no. Ya no hay que revisar cada `\\celda` tras cambiar el Excel.",
          "**También si cortas y pegas la celda** en otro sitio de la hoja: Pyx recuerda su valor, el rótulo de su fila y la cabecera de su columna, y la encuentra aunque la hoja sea grande y el cambio pequeño (`\\celda{F2}` pasa a `\\celda{I11}`). Si solo cambias su valor, la referencia no se toca.",
          "**Al guardar el libro en Excel** el documento se compila solo y las referencias se actualizan en el momento, aunque la compilación al escribir esté apagada. En los archivos abiertos, un solo Ctrl+Z lo deshace.",
        ],
      },
      {
        nombre: "PDF",
        cambios: [
          "**Guardar el PDF automáticamente**: nueva opción en *Configuración → Compilación → El PDF*. Activada, cada compilación deja `documento.pdf` junto a tu `.pltx`/`.tex`; desactivada (por defecto), lo descargas desde el visor como hasta ahora.",
        ],
      },
      {
        nombre: "Guardar como Word",
        cambios: [
          "**Todos los estilos en el panel de Estilos de Word**: Título 1 a Título 6 (también los niveles que tu documento no usa), Strong, Emphasis y el resto, cada uno con su **letra y su tamaño** explícitos para cambiarlos en «Modificar estilo».",
          "**Interlineado y tamaños como en el PDF**: el texto, las notas, los pies de figura y los índices usan el **interlineado exacto de LaTeX** (con Latin Modern, Word abría 15,6 pt donde LaTeX pone 13,6 pt); los párrafos con fórmulas o imágenes se abren lo necesario, sin recortes. Las notas al pie usan el `\\footnotesize` real de la clase. Comprobado con artículos, informes, libros, KOMA-Script y un trabajo real.",
          "Corregido: una `\\part` y una `\\section` en el mismo nivel ya no crean dos estilos «Título 1».",
        ],
      },
    ],
    en: {
      titulo: "Your \\cell always follows its cell, the PDF saves itself and Word gets every style",
      grupos: [
        {
          nombre: "Excel: full traceability",
          cambios: [
            "**`\\cell` always follows its cell**: if you delete or add rows or columns in Excel, Pyx rewrites the reference in your code (`\\cell{D44}` becomes `\\cell{D43}`) in every file of the project, open or not. No more checking every `\\cell` after changing the workbook.",
            "**Also when you cut and paste the cell** elsewhere in the sheet: Pyx remembers its value, its row label and its column header, and finds it even when the sheet is large and the change small (`\\cell{F2}` becomes `\\cell{I11}`). Changing only its value leaves the reference alone.",
            "**Saving the workbook in Excel** compiles the document by itself and updates the references right away, even with compile-while-typing off. In open files a single Ctrl+Z undoes it.",
          ],
        },
        {
          nombre: "PDF",
          cambios: [
            "**Save the PDF automatically**: new option in *Settings → Compilation → The PDF*. On, every compile leaves `document.pdf` next to your `.pltx`/`.tex`; off (the default), you download it from the viewer as before.",
          ],
        },
        {
          nombre: "Save as Word",
          cambios: [
            "**Every style in Word's Styles pane**: Heading 1 to Heading 6 (also the levels your document does not use), Strong, Emphasis and the rest, each with its **font and size** stated, ready to change in «Modify Style».",
            "**Line spacing and sizes as in the PDF**: body text, notes, captions and contents use **LaTeX's exact line spacing** (with Latin Modern, Word opened 15.6 pt lines where LaTeX sets 13.6 pt); paragraphs with maths or images open up as needed, nothing is clipped. Footnotes use the class's real `\\footnotesize`. Checked with papers, reports, books, KOMA-Script and a real project.",
            "Fixed: a `\\part` and a `\\section` on the same level no longer create two «Heading 1» styles.",
          ],
        },
      ],
    },
  },
  {
    version: "2.8.0",
    fecha: "2026-12-11",
    titulo: "Guardar como Word, sin plantillas, y tu corrector en un solo archivo",
    destacada: true,
    grupos: [
      {
        nombre: "Guardar como Word",
        cambios: [
          "**Botón Word** en Inicio y en Archivo, y el tipo «Documento de Word» en **Guardar como**: Pyx compila y convierte tu documento a `.docx` él solo.",
          "**Sin plantillas ni estilos fijos**: mide tu PDF (página, márgenes, fuentes, tamaños, colores, sangrías y espacios) y crea con ello los estilos de Word. Vale para un artículo, un informe, una tesis o un libro, con cualquier clase y paquetes.",
          "Se conservan la **estructura y su numeración**, los **índices** general, de figuras y de tablas (campos de Word que se actualizan con F9), las **referencias cruzadas** (`\\ref`, `\\eqref`, `\\pageref`, `\\cref`) como enlaces vivos, las **citas y la bibliografía**, las **notas al pie**, las listas, el código y las imágenes.",
          "**Ecuaciones editables de Word que se ven en cualquier Word** (Cambria Math, también dentro de las tablas y en las ecuaciones numeradas): `\\exp`, `\\ln`… toman su argumento entre paréntesis o corchetes, cada `\\[ … \\]` y cada línea de `align` es un solo bloque, y la numeración usa los signos de tu documento (`[1]`, `(1)`…). En las celdas, las fórmulas sencillas salen como texto con la letra de las fórmulas. **Tablas** centradas como en el PDF, sin partirse, con el rótulo pegado, líneas continuas, celdas combinadas, colores y cabecera repetida en las largas.",
          "**Páginas como en el PDF**: las páginas en blanco de `\\newpage` con `\\null` o `\\mbox{}` también están en Word, y la numeración se lee del PDF: sin número en la portada y el índice, romanos si los hay y el 1 donde empieza el texto.",
          "**Índice nativo de Word que se ve como tu LaTeX**: es un índice de Word (se actualiza con F9) y su aspecto vive en los estilos TOC 1, TOC 2…, medidos en tu PDF. Entran también las entradas con fórmulas y las tablas o figuras que tu índice mezcle. Las **referencias nunca salen como «??»** y los rótulos usan el nombre que imprime tu PDF (Tabla, Cuadro, T-…).",
          "Tus **macros** y las de los `.sty`/`.cls` del proyecto se expanden antes de convertir. Cada **figura TikZ/pgfplots se compila aparte, entera y a alta resolución**, y Pyx comprueba que muestra los mismos datos que tu PDF; si no, usa la del propio PDF a esa resolución.",
          "**Entiende el contexto del proyecto**: rutas y tamaño real de las imágenes, color y grosor de las líneas de las tablas, colores de celdas y filas (también dentro de tus macros), el separador decimal del PDF, la **cabecera de página** con su logo, las **portadas con `\\includepdf`**, tus índices propios y cálculos con `\\fpeval`. Si redefines `\\section` o `\\caption`, se respeta su significado y el aspecto se mide en el PDF.",
          "**Más estructuras y paquetes**: celdas de tabla con solo una fórmula (antes se veían vacías), `\\includepdf` con `pages={1,3-5}`, `siunitx` con coma decimal y columnas `S`, `\\cref` en el idioma de `cleveref`, `\\makecell`, notas de `threeparttable`, `subfiles`, `adjustbox` y `wrapfigure`. Corregido el error «S.destroy is not a function», que además dejaba fuera la portada PDF.",
          "**Ventana de exportación**: la app no se bloquea. Muestra cada paso, el porcentaje y el tiempo, deja **Cancelar** y al terminar lista los avisos. Antes eliges: los **PDF incluidos** (`\\includepdf`) como imagen a 150, 300 o 600 ppp, o fuera; la resolución de las figuras TikZ; y, si el documento reúne varios `.tex`/`.pltx`, **un solo Word o uno por archivo**.",
          "**Ayuda opcional de IA, comprobada con el PDF**: Pyx compara cada fórmula, tabla y entrada de la bibliografía de Word con tu PDF compilado y solo pasa a tu IA del chat (local o de un proveedor) **lo que no coincide**, con el texto del PDF como referencia. Cada corrección se comprueba otra vez y **solo se queda si Word queda más igual** (hasta dos rondas); los avisos dicen qué se corrigió y qué sigue distinto. También propone equivalentes para las órdenes que no reconoce. Si la IA falla, se guarda la conversión normal.",
          "**Subskill para exportar a Word con tu IA**: la guía para IAs (en Pyx y en esta web) trae `word-con-ia.md`. Pídele a tu IA «pásame esto a Word» e interpreta qué quieres, **lee todo el proyecto** (documento raíz, capítulos, `.sty`, `.aux`, `.bbl`, el PDF compilado), convierte una copia y **la revisa contra el PDF** hasta que coincida.",
        ],
      },
      {
        nombre: "Corrector sin conexión",
        cambios: [
          "**Un solo archivo, `diccionario.txt`**, con tus palabras, todas las reglas de gramática en español e inglés (las de Pyx y las tuyas) y los avisos desactivados. Se abre desde Configuración → Comprobación del lenguaje y se edita como cualquier texto: `expresión => corrección | explicación`.",
          "**Reglas nuevas**: dequeísmo, «haber si», «echo» por «hecho», «haiga», «dijistes», «could of», «then» por «than», «a»/«an»…",
        ],
      },
      {
        nombre: "Por dentro",
        cambios: [
          "**Código partido en módulos más pequeños** (compilador, visor PDF, celdas, kernel, Configuración y la parte en Rust): Pyx hace lo mismo y es más fácil de mantener.",
          "Incluye la **2.7.1**: arranque más ligero, librerías al día (Vite 8, Tauri 2.13, pdf.js, KaTeX 0.19) y código sin partes sin uso.",
        ],
      },
    ],
    en: {
      titulo: "Save as Word, with no templates, and your proofreader in one file",
      grupos: [
        {
          nombre: "Save as Word",
          cambios: [
            "**Word button** in Home and in File, and the «Word document» type in **Save as**: Pyx compiles your document and converts it to `.docx` by itself.",
            "**No templates or fixed styles**: it measures your PDF (page, margins, fonts, sizes, colours, indents and spacing) and builds Word's styles from it. It works for a paper, a report, a thesis or a book, with any class and packages.",
            "It keeps the **structure and its numbering**, the **tables of contents** and lists of figures and tables (Word fields that update with F9), **cross-references** (`\\ref`, `\\eqref`, `\\pageref`, `\\cref`) as live links, **citations and the bibliography**, **footnotes**, lists, code and images.",
            "**Editable Word equations that show in any Word** (Cambria Math, also inside tables and in numbered equations): `\\exp`, `\\ln`… take their argument in parentheses or brackets, each `\\[ … \\]` and each `align` line is a single block, and numbering uses your document's signs (`[1]`, `(1)`…). In table cells, simple formulas come out as text in the maths font. **Tables** centred as in the PDF, not split, caption kept with them, continuous rules, merged cells, colours and a repeated header on long ones.",
            "**Pages as in the PDF**: the blank pages of `\\newpage` with `\\null` or `\\mbox{}` are in Word too, and the numbering is read from the PDF: no number on the cover and contents, roman numerals if any, and 1 where the text starts.",
            "**A native Word table of contents that looks like your LaTeX**: it is a Word TOC (updates with F9) and its look lives in the TOC 1, TOC 2… styles, measured on your PDF. Entries with formulas and the tables or figures your contents mix in are included. **References never show “??”** and captions use the name your PDF prints (Table, Tab., T-…).",
            "Your **macros** and those of the project's `.sty`/`.cls` files are expanded before converting. Each **TikZ/pgfplots figure is compiled apart, whole and at high resolution**, and Pyx checks it shows the same data as your PDF; if not, it uses the PDF's own figure at that resolution.",
            "**It understands the project's context**: image paths and real sizes, the colour and width of table rules, cell and row colours (even inside your macros), the PDF's decimal separator, the **page header** with its logo, **title pages made with `\\includepdf`**, your own contents lists and `\\fpeval` calculations. If you redefine `\\section` or `\\caption`, its meaning is kept and its look is measured in the PDF.",
            "**More structures and packages**: table cells holding only a formula (they looked empty), `\\includepdf` with `pages={1,3-5}`, `siunitx` with a decimal comma and `S` columns, `\\cref` in `cleveref`'s language, `\\makecell`, `threeparttable` notes, `subfiles`, `adjustbox` and `wrapfigure`. Fixed the «S.destroy is not a function» error, which also left out the PDF title page.",
            "**Export window**: the app does not freeze. It shows each step, the percentage and the time, lets you **Cancel** and lists the warnings at the end. Beforehand you choose: **included PDFs** (`\\includepdf`) as images at 150, 300 or 600 dpi, or left out; the TikZ figures' resolution; and, when the document gathers several `.tex`/`.pltx` files, **one Word file or one per file**.",
            "**Optional AI help, checked against the PDF**: Pyx compares every formula, table and bibliography entry in Word with your compiled PDF and only passes your chat AI (local or from a provider) **what does not match**, with the PDF's text as the reference. Each correction is checked again and **kept only if Word then matches better** (up to two rounds); the warnings say what was fixed and what still differs. It also suggests equivalents for the commands it does not recognise. If the AI fails, the normal conversion is saved.",
            "**Sub-skill to export to Word with your AI**: the AI guide (in Pyx and on this site) now includes `word-con-ia.md`. Ask your AI «turn this into Word» and it works out what you want, **reads the whole project** (root document, chapters, `.sty`, `.aux`, `.bbl`, the compiled PDF), converts a copy and **checks it against the PDF** until it matches.",
          ],
        },
        {
          nombre: "Offline proofreading",
          cambios: [
            "**One file, `diccionario.txt`**, with your words, every grammar rule in Spanish and English (Pyx's and yours) and the switched-off warnings. Open it from Settings → Language checking and edit it like any text: `expression => fix | explanation`.",
            "**New rules**: «could of», «then» for «than», «a»/«an», and Spanish ones such as «dequeísmo» or «haber si».",
          ],
        },
        {
          nombre: "Under the hood",
          cambios: [
            "**Code split into smaller modules** (compiler, PDF viewer, cells, kernel, Settings and the Rust side): Pyx does the same and is easier to maintain.",
            "Includes **2.7.1**: a lighter start-up, up-to-date libraries (Vite 8, Tauri 2.13, pdf.js, KaTeX 0.19) and no unused code.",
          ],
        },
      ],
    },
  },
  {
    version: "2.7.0",
    fecha: "2026-12-10",
    titulo: "Tu IA con un botón, y escribiendo a la vez que tú",
    destacada: true,
    grupos: [
      {
        nombre: "Conectar una IA",
        cambios: [
          "**Un botón por asistente** (Inicio → IA → Conectar IA, `Ctrl+Alt+M`): Claude, ChatGPT · Codex, Claude Code, Gemini CLI, Cursor, VS Code · Copilot, Windsurf, LM Studio, Jan y AnythingLLM. **Conectar y abrir** configura Pyx en esa app y la abre: no hay que tocar ningún archivo.",
          "Cada tarjeta dice si la app está **instalada y conectada**. Claude se reinicia si estaba abierto; si la IA llama con Pyx cerrado, **Pyx se abre solo**.",
          "Con tu cuenta de ChatGPT se usa **Codex**, su agente, porque la app de ChatGPT no admite conectores locales.",
        ],
      },
      {
        nombre: "Modelos locales",
        cambios: [
          "**Chat dentro de Pyx** (`Ctrl+Alt+A`) con Ollama, LM Studio, Jan, llama.cpp, vLLM, LocalAI, GPT4All, KoboldCpp, LiteLLM o Msty: Pyx los detecta y, si están instalados y parados, los inicia.",
          "Vale **cualquier servidor compatible con OpenAI**, también remoto con su clave. El modelo edita, compila y ejecuta Python como Claude.",
        ],
      },
      {
        nombre: "Escribir a la vez",
        cambios: [
          "**Sigues escribiendo mientras la IA edita**: ves su cursor con su nombre y su color, lo que añade resaltado y lo que quita tachado.",
          "Cada cambio se **acepta o se revierte**, uno a uno con el clic derecho o todos desde la barra de estado; sus cambios no se mezclan con tu `Ctrl+Z`.",
          "**Localizar** (`Ctrl+Alt+J`) te lleva a donde está la IA y `Ctrl+Alt+K` **oculta o muestra** sus marcas. Los documentos que cambia se abren al fondo, sin moverte de pestaña.",
        ],
      },
      {
        nombre: "La IA entiende tu proyecto",
        cambios: [
          "**Ve lo que tienes delante**: el documento, el cursor, **el texto que has seleccionado**, la celda y la sección donde estás y los errores. «Mejora la redacción de lo seleccionado» o «revisa la celda 3» funcionan sin explicar nada más, y solo cambia lo pedido.",
          "**Lee el registro y las celdas** para localizar un error, lo **señala** con su cursor y lo corrige; sabe dónde están el manual, los ejemplos y la carpeta de configuración (plantillas, tema, macros) y puede editarlos si se lo pides.",
          "La **guía de Pyx viene incluida en la instalación**: el chat con modelos locales la estudia en el primer mensaje para no inventarse la sintaxis.",
        ],
      },
      {
        nombre: "Autocompletado que entiende el código",
        cambios: [
          "**En Python, también sin kernel**: dentro de `print(` salen tus variables con su tipo; tras `np.`, `df.` o `ax.`, sus funciones y métodos; en `plt.plot(x, y, ` los argumentos `label=`, `color=`…",
          "**Ordenado por probabilidad** en Python y en LaTeX: lo más usado, lo que más usa tu proyecto y lo que tú eliges sube arriba (`pr` → `print`, `\\se` → `\\section`).",
        ],
      },
      {
        nombre: "Y además",
        cambios: [
          "**La pantalla ya no tiembla al seleccionar** texto con el ratón.",
          "**Panel lateral redimensionable**: arrastra su borde, como en VS Code.",
          "Visor: **un solo botón** de ajuste (página entera ↔ ancho) que lleva la página hasta el borde, y una portada nueva antes de compilar. Las celdas ya no tocan el borde derecho y el chat tiene una flecha de enviar.",
          "El conector se puede **ocultar** en Configuración → General: desaparecen el grupo IA, el chat y sus atajos, y el servidor se apaga.",
          "Se retira el módulo de gráficos de la 2.6; los `.tikz` siguen siendo pgfplots normal y compilan con `\\input`.",
          "Manual de usuario 2.7 con el capítulo «Trabajar con una IA» reescrito.",
        ],
      },
    ],
    en: {
      titulo: "Your AI with one button, writing while you do",
      grupos: [
        {
          nombre: "Connect an AI",
          cambios: [
            "**One button per assistant** (Home → AI → Connect AI, `Ctrl+Alt+M`): Claude, ChatGPT · Codex, Claude Code, Gemini CLI, Cursor, VS Code · Copilot, Windsurf, LM Studio, Jan and AnythingLLM. **Connect and open** sets Pyx up in that app and opens it: no file to touch.",
            "Each card says whether the app is **installed and connected**. Claude restarts if it was open; if the AI calls while Pyx is closed, **Pyx opens by itself**.",
            "With your ChatGPT account **Codex**, its agent, is used, because the ChatGPT app does not take local connectors.",
          ],
        },
        {
          nombre: "Local models",
          cambios: [
            "**Chat inside Pyx** (`Ctrl+Alt+A`) with Ollama, LM Studio, Jan, llama.cpp, vLLM, LocalAI, GPT4All, KoboldCpp, LiteLLM or Msty: Pyx finds them and, if they are installed but stopped, starts them.",
            "**Any OpenAI-compatible server** works, remote ones too with their key. The model edits, compiles and runs Python as Claude does.",
          ],
        },
        {
          nombre: "Writing together",
          cambios: [
            "**You keep writing while the AI edits**: you see its cursor with its name and colour, what it adds highlighted and what it removes struck out.",
            "Each change is **accepted or reverted**, one by one with a right click or all from the status bar; its changes never mix with your `Ctrl+Z`.",
            "**Locate** (`Ctrl+Alt+J`) takes you to where the AI is and `Ctrl+Alt+K` **hides or shows** its marks. Documents it changes open at the back, without moving you from your tab.",
          ],
        },
        {
          nombre: "The AI understands your project",
          cambios: [
            "**It sees what you have in front of you**: the document, the cursor, **the text you selected**, the cell and section you are in and the errors. «Improve the wording of the selection» or «check cell 3» work with no more explaining, and only what is asked changes.",
            "**It reads the log and the cells** to find an error, **points at it** with its caret and fixes it; it knows where the manual, the examples and the settings folder (templates, theme, macros) are and can edit them if you ask.",
            "The **Pyx guide is bundled with the install**: the local-model chat studies it in its first message so it does not make up the syntax.",
          ],
        },
        {
          nombre: "Completion that understands the code",
          cambios: [
            "**In Python, even without a kernel**: inside `print(` your variables with their type; after `np.`, `df.` or `ax.`, their functions and methods; in `plt.plot(x, y, ` the arguments `label=`, `color=`…",
            "**Ordered by likelihood** in Python and LaTeX: what is most used, what your project uses most and what you pick move up (`pr` → `print`, `\\se` → `\\section`).",
          ],
        },
        {
          nombre: "And also",
          cambios: [
            "**The screen no longer shakes when selecting** text with the mouse.",
            "**Resizable side panel**: drag its edge, as in VS Code.",
            "Viewer: **one fit button** (whole page ↔ width) that takes the page to the edge, and a new placeholder before compiling. Cells no longer touch the right edge and the chat has a send arrow.",
            "The connector can be **hidden** in Settings → General: the AI group, the chat and its shortcuts disappear, and the server is switched off.",
            "The graphs module of 2.6 is removed; `.tikz` files are still plain pgfplots and compile with `\\input`.",
            "User manual 2.7 with the chapter “Working with an AI” rewritten.",
          ],
        },
      ],
    },
  },
  {
    version: "2.6.0",
    fecha: "2026-12-04",
    titulo: "Gráficos y ábacos, tu IA dentro de Pyx y un editor que no se interpone",
    destacada: true,
    grupos: [
      {
        nombre: "Gráficos",
        cambios: [
          "**Un gráfico es un archivo `.tikz`** con pgfplots normal: se pone con `\\input{graficos/abaco.tikz}` y funciona igual en TeXstudio u Overleaf. Pyx añade `pgfplots` y los estilos de la casa al compilar.",
          "**Se crea como en GeoGebra**: `f(x) = 2x^2 - 3`, deslizadores, puntos, paramétricas, polares, datos, `Excel(…)`, `py(…)`, ajustes con su R², derivadas, tangentes e integrales. Ejes lineales o logarítmicos.",
          "**Calca gráficos antiguos** escaneados: calibra con dos puntos por eje (o cuatro esquinas), haz clic en una curva y Pyx la sigue por su color. Cada curva guarda su incertidumbre.",
          "**Consulta ábacos**: la y de cada curva en un x, todos los x de una y, y el valor para un parámetro que no está dibujado, interpolando entre curvas y sin extrapolar.",
          "**Desde Python**: `from pyx import grafico` → `g.y(B, p=H)` con los mismos números que la aplicación.",
        ],
      },
      {
        nombre: "Con tu IA",
        cambios: [
          "**Servidor MCP integrado** (Inicio → Conectar IA, `Ctrl+Alt+M`): Claude, ChatGPT/Codex, Cursor o VS Code leen y editan tus documentos, compilan, ejecutan Python, ven el PDF y crean o calcan gráficos. Claude Desktop se configura con un botón.",
          "Solo escucha en tu ordenador y pide una clave. Lo que hace la IA se ve al momento y se deshace con `Ctrl+Z`.",
        ],
      },
      {
        nombre: "Excel y actualizaciones",
        cambios: [
          "**Una celda vacía o con error no escribe nada en el PDF**: el aviso queda en el editor, en naranja junto al comando, y en Problemas.",
          "**Las celdas siguen a su sitio**: si insertas filas o columnas en Excel, `\\celda{E44}` pasa sola a `\\celda{E45}` al compilar, también en los capítulos cerrados.",
          "**Actualización automática** con una casilla: la versión nueva se instala sola cuando todo está guardado y no estás escribiendo.",
          "Manual de usuario 2.6 con dos capítulos nuevos: Gráficos y Conectar una IA.",
        ],
      },
      {
        nombre: "Editor",
        cambios: [
          "**Los carteles al pasar el ratón ya no estorban**: no salen mientras escribes, una tecla los cierra y se abren al lado contrario de la línea en la que escribes. Errores y fórmulas en un solo cartel. Se pueden poner «solo con Ctrl» o quitar (Configuración → Editor).",
          "Sobre `\\celda{}` y `\\py{}`, el cartel muestra **lo que se imprimirá**.",
          "**Listas de opciones** en los argumentos: entornos, rutas de `\\input` e imágenes, hojas del libro, etiquetas de `\\ref`, paquetes y colores.",
          "**Selección en columna** con el botón central del ratón y **alinear tablas** con `Alt+Mayús+F`.",
          "**Subrayados coherentes**: nada de marcas en llaves, rutas, siglas o código; el clic derecho ofrece la corrección y «No volver a marcar esto».",
          "**Atajos para todo** y **paleta de comandos** (`Ctrl+Mayús+P`).",
        ],
      },
      
    ],
    en: {
      titulo: "Graphs and abacuses, your AI inside Pyx and an editor that stays out of the way",
      grupos: [
        {
          nombre: "Graphs",
          cambios: [
            "**A graph is a `.tikz` file** with plain pgfplots: placed with `\\input{graphs/abacus.tikz}`, it works just the same in TeXstudio or Overleaf. Pyx adds `pgfplots` and the house styles when compiling.",
            "**Built like in GeoGebra**: `f(x) = 2x^2 - 3`, sliders, points, parametric and polar curves, data, `Excel(…)`, `py(…)`, fits with their R², derivatives, tangents and integrals. Linear or logarithmic axes.",
            "**Trace old scanned graphs**: calibrate with two points per axis (or four corners), click a curve and Pyx follows it by its colour. Every curve keeps its uncertainty.",
            "**Query abacuses**: the y of every curve at an x, every x of a y, and the value for a parameter that is not drawn, interpolating between curves and never extrapolating.",
            "**From Python**: `from pyx import grafico` → `g.y(B, p=H)` with the same numbers as the app.",
          ],
        },
        {
          nombre: "With your AI",
          cambios: [
            "**Built-in MCP server** (Home → Connect AI, `Ctrl+Alt+M`): Claude, ChatGPT/Codex, Cursor or VS Code read and edit your documents, compile, run Python, see the PDF and create or trace graphs. Claude Desktop is set up with one button.",
            "It only listens on your own computer and asks for a key. What the AI does shows at once and is undone with `Ctrl+Z`.",
          ],
        },
        {
          nombre: "Excel and updates",
          cambios: [
            "**An empty cell or one with an error writes nothing in the PDF**: the warning stays in the editor, in orange beside the command, and in Problems.",
            "**Cells follow their data**: insert rows or columns in Excel and `\\cell{E44}` becomes `\\cell{E45}` on its own when compiling, closed chapters included.",
            "**Automatic updates** with one checkbox: the new version installs itself when everything is saved and you're not typing.",
            "User manual 2.6 with two new chapters: Graphs and Connecting an AI.",
          ],
        },
        {
          nombre: "Editor",
          cambios: [
            "**Hover boxes no longer get in the way**: they don't show while you type, any key closes them and they open on the side away from the line you're writing. Errors and formulas share one box. They can be set to «only with Ctrl» or turned off (Settings → Editor).",
            "Over `\\cell{}` and `\\py{}`, the box shows **what will be printed**.",
            "**Option lists** in arguments: environments, `\\input` and image paths, the workbook's sheets, `\\ref` labels, packages and colours.",
            "**Column selection** with the middle mouse button and **table alignment** with `Alt+Shift+F`.",
            "**Consistent underlines**: no marks on braces, paths, acronyms or code; right-click offers the fix and «Do not flag this again».",
            "**Shortcuts for everything** and a **command palette** (`Ctrl+Shift+P`).",
          ],
        },
        
      ],
    },
  },
  {
    version: "2.5.0",
    fecha: "2026-11-30",
    titulo: "Excel tal como se ve, imágenes siempre presentes y la selección dentro del comando",
    destacada: true,
    grupos: [
      {
        nombre: "Excel",
        cambios: [
          "`\\celda` escribe **lo que ves en Excel**: decimales, miles, `%`, fechas y unidades del formato de cada celda. «Aumentar decimales» en Excel → un decimal más en el PDF. Sin columnas especiales: `l`, `c`, `r` de siempre.",
          "La tipografía la decides tú: `$\\celda{E4}$` como fórmula, `\\celda{E4}` como texto. La coma decimal sigue el idioma del documento.",
          "**Errores y celdas vacías en naranja** (`#¡REF!`, `#¡DIV/0!`, ∅): se ven en el PDF y nunca paran la compilación ni el índice.",
          "Retirados los formatos propios de `\\celda` (`[.3f]`, `[coma]`…): el formato se decide en Excel.",
        ],
      },
      {
        nombre: "Editor",
        cambios: [
          "Como en TeXstudio: con texto seleccionado, elegir `\\textbf` en el autocompletado lo deja **dentro de las llaves**.",
          "Sugerencias de ortografía con **la palabra correcta primero** (tildes, c/s/z, b/v, h, dos errores).",
          "Sin subrayado azul sobre `\\cell`, `\\celda` ni otros comandos.",
          "Explorador: **arrastrar para mover** funciona en Windows; «Nuevo archivo» y «Nueva carpeta» crean en la carpeta seleccionada.",
        ],
      },
      {
        nombre: "Compilar",
        cambios: [
          "**Las imágenes ya no desaparecen** al compilar en vivo: retirada la vista previa que las dibujaba como recuadros; y si el PDF fuera a salir sin una imagen, Pyx repite el paso.",
          "Manual de usuario 2.5 con el capítulo de Excel reescrito.",
        ],
      },
    ],
    en: {
      titulo: "Excel as it looks, images always there and the selection inside the command",
      grupos: [
        {
          nombre: "Excel",
          cambios: [
            "`\\cell` writes **what you see in Excel**: the decimals, thousands, `%`, dates and units of each cell's format. «Increase Decimal» in Excel → one more decimal in the PDF. No special columns: the usual `l`, `c`, `r`.",
            "You choose the typography: `$\\cell{E4}$` as a formula, `\\cell{E4}` as text. The decimal mark follows the document's language.",
            "**Errors and empty cells in orange** (`#REF!`, `#DIV/0!`, ∅): seen in the PDF, and they never stop the compile or the TOC.",
            "The own formats of `\\cell` (`[.3f]`, `[coma]`…) are gone: the format is decided in Excel.",
          ],
        },
        {
          nombre: "Editor",
          cambios: [
            "As in TeXstudio: with text selected, picking `\\textbf` from the completion list puts it **inside the braces**.",
            "Spelling suggestions with **the right word first** (accents, sound slips, two typos).",
            "No blue underline on `\\cell`, `\\celda` or other commands.",
            "Explorer: **drag to move** works on Windows; «New file» and «New folder» create in the selected folder.",
          ],
        },
        {
          nombre: "Compiling",
          cambios: [
            "**Images no longer vanish** while compiling live: the preview that drew them as boxes is gone; and if the PDF were to miss an image, Pyx redoes the step.",
            "User manual 2.5 with the Excel chapter rewritten.",
          ],
        },
      ],
    },
  },
  {
    version: "2.4.1",
    fecha: "2026-11-29",
    titulo: "Excel celda a celda, cierre automático y una página de verdad",
    grupos: [
      {
        nombre: "Excel",
        cambios: [
          "`\\celda[hoja=Datos]{E4}`, `\\celda[libro=otro.xlsx]{B2}` o `\\celda[sedimentos]{E4}`: **cada celda de su libro u hoja**.",
          "Alias en inglés: `\\sheet`, `\\cell` y `\\cellif`. Nuevo `\\celdaif{A1}{>0.35}{sí}{no}`: texto según el valor de una celda.",
          "Pyx **calcula las fórmulas** sin valor guardado: SI anidados con texto, fórmulas arrastradas, SUMAR.SI, CONTAR.SI, INDICE/COINCIDIR y muchas más.",
          "Los números salen **tal cual** (sin cambiar decimales por el formato de la celda); `\\celda[excel]` los muestra como Excel. Tipografía de fórmula dentro de `$…$` y de texto fuera.",
          "`#¡REF!`, `#¡VALOR!`, `#N/A`… se ven en el PDF y en el aviso, sin parar la compilación ni el índice. La fila tras una celda de texto ya no desaparece y no hay subrayado azul.",
        ],
      },
      {
        nombre: "Editor",
        cambios: [
          "**Cierre automático siempre**: `(`, `[`, `{`, `\\[`, `\\(`. Con texto seleccionado, un paréntesis o `$` lo envuelven, y al escribir `\\textbf{` el texto vuelve dentro al cerrar la llave.",
          "Botones de tabla en **cualquier entorno** con columnas (tablas propias, `tabularx`, `longtable`, columnas `P{…}`).",
          "Análisis mucho más rápido con documentos enormes: miles de `\\py` o `\\celda` en milisegundos.",
        ],
      },
      {
        nombre: "Visor y actualizaciones",
        cambios: [
          "**Una página a la vez** de verdad: la rueda, AvPág/RePág, flechas, Inicio y Fin pasan de página.",
          "Las anotaciones ya no desaparecen al hacer zoom mientras se dibuja; la imagen generada por Python no parpadea al compilar.",
          "Una versión publicada de nuevo con arreglos también se ofrece como actualización («corregida»).",
        ],
      },
    ],
    en: {
      titulo: "Excel cell by cell, auto-closing brackets and a real single page",
      grupos: [
        {
          nombre: "Excel",
          cambios: [
            "`\\cell[sheet=Data]{E4}`, `\\cell[book=other.xlsx]{B2}` or `\\cell[sediments]{E4}`: **each cell from its own workbook or sheet**.",
            "English aliases: `\\sheet`, `\\cell` and `\\cellif`. New `\\cellif{A1}{>0.35}{yes}{no}`: text depending on a cell's value.",
            "Pyx **works out formulas** with no saved value: nested IFs with text, dragged formulas, SUMIF, COUNTIF, INDEX/MATCH and many more.",
            "Numbers come out **as they are** (decimals not changed by the cell format); `\\cell[excel]` shows them as Excel does. Math typography inside `$…$`, text typography outside.",
            "`#REF!`, `#VALUE!`, `#N/A`… show in the PDF and in the warning, without stopping the compile or the TOC. The row after a text cell no longer disappears, and no blue underline.",
          ],
        },
        {
          nombre: "Editor",
          cambios: [
            "**Brackets always close**: `(`, `[`, `{`, `\\[`, `\\(`. With text selected, a bracket or `$` wraps it, and typing `\\textbf{` puts the text back inside when you close the brace.",
            "Table buttons in **any environment** with columns (custom tables, `tabularx`, `longtable`, `P{…}` columns).",
            "Much faster analysis of huge documents: thousands of `\\py` or `\\cell` in milliseconds.",
          ],
        },
        {
          nombre: "Viewer and updates",
          cambios: [
            "A **real single page** mode: the wheel, PgDn/PgUp, arrows, Home and End turn the page.",
            "Annotations no longer vanish when zooming while drawing; the image made by Python no longer flickers while compiling.",
            "A version republished with fixes is offered as an update too («fixed»).",
          ],
        },
      ],
    },
  },
  {
    version: "2.4.0",
    fecha: "2026-11-29",
    titulo: "Reglas sobre el PDF, una o dos páginas y Excel tal como se ve",
    grupos: [
      {
        nombre: "Visor",
        cambios: [
          "**Reglas**: regla recta, escuadra y transportador a escala real del papel (mm, cm, pulgadas, puntos; grados, radianes o gon). El lápiz traza rectas a lo largo de su borde, con cualquier inclinación.",
          "**Una página a la vez** o **dos páginas** como un libro abierto, además del modo continuo.",
          "Ctrl+clic con el visor ampliado vuelve al editor; la lupa respeta el modo noche; un documento sin PDF propio ya no muestra el de otro.",
        ],
      },
      {
        nombre: "Documento",
        cambios: [
          "`\\celda` muestra cada número **como Excel**: horas (9:59), decimales, porcentajes, fechas, miles y unidades.",
          "Notas `\\todo`: la portada ya no se ensancha, las páginas con notas se alinean con las demás, y opción para que quepan en el margen.",
          "XeLaTeX escribe el PDF **una sola vez**: compilaciones más rápidas cuando hace falta otra pasada; y **vista previa rápida** opcional con las imágenes como recuadros.",
        ],
      },
      {
        nombre: "Aplicación",
        cambios: [
          "Explorador como el de VS Code: **arrastra archivos** a otra carpeta para moverlos.",
          "Las pestañas vuelven al reabrir Pyx; el diccionario personal en `diccionario.txt`; ajustes y plantillas a salvo al actualizar; pegar sin el aviso de Edge; tiempo de compilación al pasar el ratón.",
          "**Skill para IA** en la web y manual con la referencia completa de ajustes, atajos y botones.",
        ],
      },
    ],
    en: {
      titulo: "Rulers over the PDF, one or two pages and Excel as it looks",
      grupos: [
        {
          nombre: "Viewer",
          cambios: [
            "**Rulers**: a straight ruler, a set square and a protractor at the paper's real scale (mm, cm, inches, points; degrees, radians or gon). The pen draws straight lines along their edge, at any angle.",
            "**One page at a time** or **two pages** like an open book, besides continuous.",
            "Ctrl+click with the viewer maximized brings the editor back; the loupe follows night mode; a document without its own PDF no longer shows someone else's.",
          ],
        },
        {
          nombre: "Document",
          cambios: [
            "`\\celda` shows each number **as Excel does**: times (9:59), decimals, percentages, dates, thousands and units.",
            "`\\todo` notes: the cover no longer widens, pages with notes line up with the others, and an option to fit them in the margin.",
            "XeLaTeX writes the PDF **only once**: faster compiles when another pass is needed; and an optional **fast preview** with images as boxes.",
          ],
        },
        {
          nombre: "Application",
          cambios: [
            "Explorer like VS Code's: **drag files** onto another folder to move them.",
            "Tabs come back when Pyx reopens; the personal dictionary in `diccionario.txt`; settings and templates safe across updates; paste without Edge's prompt; compile time on hover.",
            "**AI skill** on the website and a manual with the complete reference of settings, shortcuts and buttons.",
          ],
        },
      ],
    },
  },
  {
    version: "2.3.1",
    fecha: "2026-11-25",
    titulo: "Notas al margen en su sitio, panel «Por hacer» y símbolos desde SVG",
    grupos: [
      {
        nombre: "Notas y cambios",
        cambios: [
          "Las notas `\\todo` ya no mueven la página: márgenes, cabecera y pie se quedan donde estaban y solo crecen, hacia la derecha y lo justo, las páginas con una nota al margen.",
          "Panel **Por hacer**: notas `\\todo`, figuras pendientes, comentarios `% TODO` (también junto a un `\\py` o un `\\celda`) y `# TODO` de las celdas de Python. Un clic lleva a la nota en el código y en el PDF.",
          "En un documento comparado, la lista de **cambios** en el mismo panel y un botón para ver las correcciones o solo la versión actual.",
        ],
      },
      {
        nombre: "Símbolos",
        cambios: [
          "**Mis símbolos desde un SVG**: el dibujo se convierte en un comando, del tamaño y el color del texto.",
          "Los comandos de símbolo se ven dibujados en el editor: `\\textordfeminine` → ª, `\\S` → §, `\\textdegree` → °.",
        ],
      },
      {
        nombre: "Actualizar",
        cambios: [
          "Arreglado el «Acceso denegado» al actualizar en Windows; si el antivirus bloquea el instalador, Pyx lo reintenta y, si no puede, ofrece la página de descargas.",
        ],
      },
    ],
    en: {
      titulo: "Margin notes in place, a «To do» panel and symbols from SVG",
      grupos: [
        {
          nombre: "Notes and changes",
          cambios: [
            "`\\todo` notes no longer move the page: margins, header and footer stay put and only the pages with a margin note grow, to the right and just enough.",
            "**To do** panel: `\\todo` notes, missing figures, `% TODO` comments (also next to a `\\py` or a `\\celda`) and `# TODO` in the Python cells. A click goes to the note in the code and in the PDF.",
            "In a compared document, the list of **changes** in the same panel and a button to see the corrections or the current version alone.",
          ],
        },
        {
          nombre: "Symbols",
          cambios: [
            "**My symbols from an SVG**: the drawing becomes a command, the size and colour of the text.",
            "Symbol commands show drawn in the editor: `\\textordfeminine` → ª, `\\S` → §, `\\textdegree` → °.",
          ],
        },
        {
          nombre: "Updating",
          cambios: [
            "Fixed the “Access denied” when updating on Windows; if the antivirus blocks the installer, Pyx retries and, failing that, offers the download page.",
          ],
        },
      ],
    },
  },
  {
    version: "2.3.0",
    fecha: "2026-11-24",
    titulo: "Comparar versiones, notas al margen enteras y cualquier motor",
    grupos: [
      {
        nombre: "Comparar versiones",
        cambios: [
          "**Archivo → Revisar → Comparar versiones**, como latexdiff y sin instalar nada: un documento con lo añadido y lo borrado marcados, que Pyx abre y compila.",
          "La versión anterior puede ser otro archivo (`.tex` o `.pltx`) o lo último guardado en el disco. Estilos **UNDERLINE**, **CFONT**, **CCHANGEBAR** y **BOLD**.",
          "Proyectos de varios archivos (`\\input`, `\\include`, `\\subfile`, como `--flatten`), cambios dentro de títulos y pies de figura, y la lista de cambios en las celdas de Python al final.",
        ],
      },
      {
        nombre: "Notas \\todo",
        cambios: [
          "Con `todonotes`, la página se ensancha para que las notas quepan enteras, con una línea punteada donde acaba la hoja; también a doble cara.",
          "Un botón del visor las oculta y la página vuelve a su tamaño. Se imprimen tal como se ven.",
        ],
      },
      {
        nombre: "Motor LaTeX",
        cambios: [
          "Pyx elige solo el motor que pide el documento: órdenes de pdfTeX → pdfLaTeX; `fontspec` o `unicode-math` → XeLaTeX; `\\directlua` → LuaLaTeX. La barra de estado muestra el que se usa.",
          "Los errores fatales del motor aparecen en Problemas, y con MiKTeX los paquetes que faltan se instalan solos.",
          "Hacer zoom con la rueda mientras se arrastra con el botón derecho ya no salta a las primeras páginas.",
        ],
      },
    ],
    en: {
      titulo: "Compare versions, whole margin notes and any engine",
      grupos: [
        {
          nombre: "Compare versions",
          cambios: [
            "**File → Review → Compare versions**, like latexdiff and with nothing to install: a document with what was added and deleted marked, which Pyx opens and compiles.",
            "The older version can be another file (`.tex` or `.pltx`) or what was last saved to disk. Styles **UNDERLINE**, **CFONT**, **CCHANGEBAR** and **BOLD**.",
            "Projects of several files (`\\input`, `\\include`, `\\subfile`, like `--flatten`), changes inside headings and captions, and the list of changes in the Python cells at the end.",
          ],
        },
        {
          nombre: "\\todo notes",
          cambios: [
            "With `todonotes`, the page widens so the notes fit whole, with a dotted line where the sheet ends; two-sided too.",
            "A button of the viewer hides them and the page returns to its size. They print as they look.",
          ],
        },
        {
          nombre: "LaTeX engine",
          cambios: [
            "Pyx picks the engine the document asks for: pdfTeX commands → pdfLaTeX; `fontspec` or `unicode-math` → XeLaTeX; `\\directlua` → LuaLaTeX. The status bar shows the one used.",
            "The engine's fatal errors show in Problems, and with MiKTeX missing packages install by themselves.",
            "Zooming with the wheel while dragging with the right button no longer jumps to the first pages.",
          ],
        },
      ],
    },
  },
  {
    version: "2.2.1",
    fecha: "2026-11-23",
    titulo: "El valor de cada celda de Excel, a la vista en el editor",
    grupos: [
      {
        nombre: "Excel",
        cambios: [
          "El valor de cada `\\celda{…}` aparece en gris junto al comando mientras escribes, leído del libro sin compilar; si no se puede leer, dice por qué.",
          "**Ctrl+clic** en `\\celda{D18}` abre el libro en Excel en esa hoja y celda (si ya está abierto, salta a ella).",
          "Se leen bien las celdas combinadas y las fórmulas que llegan sin resultado guardado; una celda vacía avisa en Problemas.",
        ],
      },
      {
        nombre: "Y además",
        cambios: [
          "Modo noche del PDF sin el halo violeta alrededor de las letras: el texto negro sale blanco y limpio.",
          "Diálogos con el estilo de Pyx (nombre de un entorno, avisos y preguntas) y autocompletado completamente en inglés cuando se elige inglés.",
          "El acceso directo del escritorio se llama «Pyx 2.2.1».",
        ],
      },
    ],
    en: {
      titulo: "The value of every Excel cell, in sight in the editor",
      grupos: [
        {
          nombre: "Excel",
          cambios: [
            "The value of each `\\celda{…}` shows in grey next to the command as you type, read from the workbook without compiling; if it cannot be read, it says why.",
            "**Ctrl+click** on `\\celda{D18}` opens the workbook in Excel on that sheet and cell (if it is already open, it jumps there).",
            "Merged cells and formulas that arrive without a saved result are read properly; an empty cell warns in Problems.",
          ],
        },
        {
          nombre: "And also",
          cambios: [
            "PDF night mode without the violet halo around the letters: black text comes out white and clean.",
            "Dialogs in Pyx's style (environment name, messages and questions) and completion fully in English when English is chosen.",
            "The desktop shortcut is called “Pyx 2.2.1”.",
          ],
        },
      ],
    },
  },
  {
    version: "2.2.0",
    fecha: "2026-11-22",
    titulo: "Excel en el documento, abrir carpeta y un modo noche que respeta los colores",
    destacada: true,
    grupos: [
      {
        nombre: "Datos de Excel y CSV, sin Python",
        cambios: [
          "`\\hoja[Hoja]{libro.xlsx}` vincula un libro y su hoja; `\\celda{E4}` coloca una celda y `\\celda{A2:E7}` un rango entero, listo para una tabla. `\\celda[T]{…}` lo transpone.",
          "Pyx lee el archivo en cada compilación: cambia un número en Excel, guarda y compila. También CSV con «;» y coma decimal.",
          "**Formato como en Python**: `\\celda[.2f]{E4}`, `\\celda[,.0f]{…}`, `\\celda[abs,.1%]{…}` o `\\celda[{:.2f}\\,kN]{E4}`. Y cualquier LaTeX alrededor: `\\textbf{\\celda{E27:K27}}` pone en negrita toda la fila.",
          "Lee los nombres definidos en Excel: `\\celda{Caudal}`.",
        ],
      },
      {
        nombre: "Insertar y arrastrar archivos",
        cambios: [
          "**El clip** de Inicio → Insertar inserta un Excel (eligiendo la hoja), un CSV, un cuaderno de Jupyter, un `.py`, un PDF, una imagen o un `.tex`.",
          "**Arrastra** cualquiera de ellos al editor y se escribe su llamada donde lo sueltes.",
          "**Biblioteca de plantillas** de tablas, figuras y llamadas: edita el código de los asistentes a mano, guárdalo como plantilla y márcala por defecto.",
        ],
      },
      {
        nombre: "Como en VS Code",
        cambios: [
          "**Abrir carpeta**: la carpeta del proyecto queda fija en el explorador, que ahora se ve como el de VS Code.",
          "Autocompletado y panel de problemas con el aspecto de VS Code.",
          "**Tema personalizado** con un único `theme.css`; pestañas que se reordenan arrastrando y se cierran con la rueda; Copiar ruta y ruta relativa en el explorador.",
          "Desplegables con el estilo de la app, panel de símbolos con la letra de las fórmulas y **Mis símbolos**, y toda la interfaz en inglés cuando se elige inglés.",
          "Ctrl+T sobre una palabra comenta solo esa palabra; la negrita con el cursor en un `\\py{}` se aplica al comando entero.",
        ],
      },
      {
        nombre: "Y además",
        cambios: [
          "**Modo noche del PDF**: el papel se oscurece y el texto se aclara, pero los colores y las imágenes se conservan.",
          "Los archivos de trabajo de LaTeX se borran al cerrar Pyx. La configuración, el tema, las plantillas, las macros y los símbolos se guardan solos en la carpeta `config` de la instalación.",
          "El manual y los proyectos de ejemplo, en español y en inglés, y un ejemplo nuevo con Excel.",
          "Los números de línea ya no se desalinean al hacer zoom en el editor; un documento nuevo empieza vacío.",
        ],
      },
    ],
    en: {
      titulo: "Excel in the document, open folder and a night mode that respects colours",
      grupos: [
        {
          nombre: "Excel and CSV data, without Python",
          cambios: [
            "`\\hoja[Sheet]{workbook.xlsx}` links a workbook and its sheet; `\\celda{E4}` places a cell and `\\celda{A2:E7}` a whole range, ready for a table. `\\celda[T]{…}` transposes it.",
            "Pyx reads the file at every compile: change a number in Excel, save and compile. CSV with «;» and decimal comma too.",
            "**Formatting like Python**: `\\celda[.2f]{E4}`, `\\celda[,.0f]{…}`, `\\celda[abs,.1%]{…}` or `\\celda[{:.2f}\\,kN]{E4}`. And any LaTeX around it: `\\textbf{\\celda{E27:K27}}` makes the whole row bold.",
            "It reads the names defined in Excel: `\\celda{Flow}`.",
          ],
        },
        {
          nombre: "Insert and drag files",
          cambios: [
            "**The paper clip** in Home → Insert inserts a workbook (choosing the sheet), a CSV, a Jupyter notebook, a `.py`, a PDF, an image or a `.tex`.",
            "**Drag** any of them onto the editor and its call is written where you drop it.",
            "**A template library** of tables, figures and calls: edit the wizards' code by hand, save it as a template and make it the default.",
          ],
        },
        {
          nombre: "Like VS Code",
          cambios: [
            "**Open folder**: the project folder stays in the explorer, which now looks like VS Code's.",
            "Completion and the problems panel look like VS Code's.",
            "**A custom theme** with a single `theme.css`; tabs that can be reordered by dragging and closed with the wheel; Copy path and relative path in the explorer.",
            "Drop-downs in the app's style, a symbol panel in the formulas' typeface with **My symbols**, and the whole interface in English when English is chosen.",
            "Ctrl+T on a word comments only that word; bold with the caret in a `\\py{}` applies to the whole command.",
          ],
        },
        {
          nombre: "And also",
          cambios: [
            "**PDF night mode**: the paper darkens and the text lightens, but colours and pictures are kept.",
            "LaTeX's working files are deleted when Pyx closes. The settings, theme, templates, macros and symbols are saved by themselves in the installation's `config` folder.",
            "The manual and the example projects, in Spanish and English, and a new example with Excel.",
            "Line numbers no longer drift when zooming the editor; a new document starts empty.",
          ],
        },
      ],
    },
  },
  {
    version: "2.1.0",
    fecha: "2026-11-17",
    titulo: "Un visor que no salta, arrastre a tu gusto y proyectos de ejemplo",
    grupos: [
      {
        nombre: "Visor de PDF",
        cambios: [
          "Al compilar, o tras un cambio grande, **el PDF ya no salta hacia la derecha**: la vista se queda donde estaba.",
          "Elige con qué se arrastra la página: **botón derecho, rueda o los dos**, en `Configuración → Atajos de teclado`.",
        ],
      },
      {
        nombre: "Python",
        cambios: [
          "Las **funciones de un cuaderno** vinculado con `\\pynotebook{}` siguen funcionando al reutilizar los valores guardados.",
          "En `tabletex()` y `tex()`, `prec` son siempre decimales, también en tablas de pandas: `41.2`, no `4e+01`.",
          "Un `\\py{}` dentro del código de una celda o en un comentario de LaTeX ya no se evalúa ni avisa.",
        ],
      },
      {
        nombre: "Y además",
        cambios: [
          "**Compartir** queda en pausa mientras se mejora: ya no aparece en la interfaz.",
          "En la web, una página de **ejemplos**: proyectos completos para descargar y compilar.",
        ],
      },
    ],
    en: {
      titulo: "A viewer that does not jump, dragging your way and example projects",
      grupos: [
        { nombre: "PDF viewer", cambios: ["When compiling, or after a big change, **the PDF no longer jumps to the right**.", "Choose what drags the page: **right button, wheel or both**, in `Settings → Keyboard shortcuts`."] },
        { nombre: "Python", cambios: ["The **functions of a notebook** linked with `\\pynotebook{}` keep working when the saved values are reused.", "In `tabletex()` and `tex()`, `prec` is always decimals, also in pandas tables: `41.2`, not `4e+01`.", "A `\\py{}` inside a cell's code or in a LaTeX comment is no longer evaluated nor reported."] },
        { nombre: "And also", cambios: ["**Sharing** is paused while it is improved: it no longer appears in the interface.", "On the website, an **examples** page: complete projects to download and compile."] },
      ],
    },
  },
  {
    version: "2.0.0",
    fecha: "2026-11-13",
    titulo: "La nueva etapa: compilar más rápido, anotar de verdad y carpetas limpias",
    destacada: true,
    grupos: [
      {
        nombre: "Compilar y ver",
        cambios: [
          "«Compilar y ver» aprovecha el motor de LaTeX con el preámbulo ya cargado, y XeLaTeX escribe el PDF con compresión ligera: en un informe real de 18 páginas, cada pasada baja de **17,3 s a 13,5 s**.",
          "El visor dibuja en segundo plano el resto del documento mientras la vista está quieta: desplazarse es instantáneo.",
          "La página del PDF se mueve arrastrando con el botón derecho.",
          "Ctrl+clic exacto entre el código y el PDF, también debajo de tablas y figuras escritas con `\\py{}` y en páginas sin texto.",
          "Marcadores del PDF fiables tras cada compilación, con número de página.",
          "Las figuras y tablas no pasan de su apartado (opcional, activado).",
        ],
      },
      {
        nombre: "Anotar el PDF",
        cambios: [
          "Marcas editables con tiradores; flechas rectas, curvas o en codo, con una o dos puntas; trazo discontinuo; grosor a medida.",
          "Puntero circular del tamaño de la punta, borrador entero o por partes, cuadros de texto, láser y comentarios plegables a su icono.",
          "Exportar el PDF con las anotaciones.",
          "Mientras una herramienta está en la mano, las páginas no se mueven: ni solas ni al dibujar con un lápiz digital o con el dedo.",
        ],
      },
      {
        nombre: "Escribir",
        cambios: [
          "Pegar una imagen la guarda en la carpeta del proyecto y escribe su figura.",
          "Asistentes de tabla y figura nuevos, con vista previa del código, pegar desde Excel en una rejilla y un estilo propio que se guarda.",
          "Corrector más completo en español: vocabulario técnico, verbos con pronombres, prefijos y adverbios; **rojo** para la ortografía, **azul** para la puntuación y los espacios, **verde** para la redacción.",
          "Ctrl+R reemplaza la palabra seleccionada en todo el documento.",
        ],
      },
      {
        nombre: "Aplicación",
        cambios: [
          "Configuración → General → «Buscar actualizaciones»: descarga, comprueba, instala y reabre Pyx sin más pasos.",
          "Un `.pltx` guarda solo el documento y los resultados de sus celdas, no el PDF ni los archivos de compilación: pesa lo que el texto.",
          "La carpeta de trabajo no acumula basura: el visor no duplica el PDF y al arrancar se borra lo que ya no sirve.",
          "La versión se ve en el título de la ventana. Pestañas más pequeñas, con ancho configurable.",
          "Instaladores comprobados con antivirus antes de publicarse.",
        ],
      },
    ],
  },
  {
    version: "1.8.2",
    fecha: "2026-11-13",
    titulo: "Instalador de Windows que el antivirus deja pasar",
    grupos: [{ nombre: "Aplicación", cambios: ["La versión de Rust queda fijada en la 1.99.1: con la 1.100.0 Kaspersky bloqueaba el instalador."] }],
  },
  {
    version: "1.8.1",
    fecha: "2026-11-13",
    titulo: "Instaladores de Windows publicados de nuevo",
    grupos: [{ nombre: "Aplicación", cambios: ["Los instaladores de la 1.8.0 los bloqueaba Kaspersky; se vuelven a publicar."] }],
  },
  {
    version: "1.8.0",
    fecha: "2026-11-13",
    titulo: "Compilación y visor más rápidos, anotación rehecha y Ctrl+clic exacto",
    grupos: [
      {
        nombre: "Novedades",
        cambios: [
          "Compilación y visor más rápidos.",
          "Modo de anotación del PDF rehecho y marcadores fiables.",
          "Ctrl+clic exacto también bajo tablas y figuras.",
          "Asistentes de tabla y figura rehechos; pegar una captura como figura.",
          "Pegado de tablas de Excel mejorado, Ctrl+R y pestañas más pequeñas.",
          "Configuración ampliada.",
        ],
      },
    ],
  },
  {
    version: "1.7.0",
    fecha: "2026-11-10",
    titulo: "Cada compilación termina en un PDF nuevo",
    grupos: [
      {
        nombre: "Novedades",
        cambios: [
          "Cada compilación termina en un PDF nuevo en pantalla o en un motivo que explica por qué no lo hay.",
          "El visor se desplaza como un lector nativo.",
          "Cinta adaptable al estilo de Word: sin desplazamiento horizontal.",
          "LED de compilación en el modo zen: se ve si compila, si terminó y por qué no hay PDF, sin salir del modo.",
          "Archivos vinculados fiables: una función de un archivo vinculado lee desde su carpeta, la llame quien la llame.",
          "Cerrar pregunta por lo no guardado, guardar no pierde lo escrito mientras tanto y la actualización se verifica siempre.",
        ],
      },
    ],
  },
  {
    version: "1.6.6",
    fecha: "2026-11-04",
    titulo: "Visor rápido, herramientas de revisión y actualizaciones desde la app",
    grupos: [{ nombre: "Novedades", cambios: ["Visor de PDF rápido.", "Herramientas de revisión del PDF.", "Actualizaciones desde la propia aplicación.", "Fin del bloqueo al compilar."] }],
  },
  {
    version: "1.6.5",
    fecha: "2026-11-02",
    titulo: "Cuadernos que solo ejecutan lo que cambia",
    grupos: [{ nombre: "Novedades", cambios: ["Los cuadernos vinculados solo ejecutan las celdas que cambian y las que dependen de ellas.", "Las variables de un Jupyter abierto llegan en milisegundos.", "Cinta de cuatro botones."] }],
  },
  {
    version: "1.6.4",
    fecha: "2026-10-25",
    titulo: "Archivos .py vinculados y funciones de cuadernos en \\py{}",
    grupos: [{ nombre: "Novedades", cambios: ["Archivos `.py` vinculados con `\\pyfile{}`.", "Las funciones de un cuaderno se llaman desde `\\py{}`.", "Cada `\\py{}` toma el valor más próximo por encima."] }],
  },
  {
    version: "1.6.2",
    fecha: "2026-10-22",
    titulo: "Cuadernos de Jupyter vinculados",
    grupos: [{ nombre: "Novedades", cambios: ["`\\pynotebook{…}` trae las variables de un cuaderno de Jupyter.", "Se toman sus valores sin volver a ejecutarlo.", "Ejecución mucho más rápida y tablas como en Jupyter."] }],
  },
  {
    version: "1.6.0",
    fecha: "2026-10-18",
    titulo: "Grafo de dependencias, jedi y Python sin instalar",
    destacada: true,
    grupos: [
      {
        nombre: "Novedades",
        cambios: [
          "Grafo de dependencias de celdas: solo se ejecuta lo que un cambio alcanza.",
          "Autocompletado de Python con jedi, firmas al escribir y ayuda al pasar el ratón.",
          "Autocompletado de LaTeX desde datos: 336 comandos y 51 entornos con su paquete.",
          "Sin instalaciones previas: Pyx prepara Python (uv) y LaTeX (Tectonic) por sí mismo.",
          "Buscar en todo el proyecto (Ctrl+Mayús+F) y pegar tablas de Excel como tabular.",
          "Macros en Python, glosarios, marcadores del PDF e historial del cursor.",
          "Primer manual de usuario, escrito y compilado con Pyx.",
        ],
      },
    ],
  },
  {
    version: "1.5.0",
    fecha: "2026-10-16",
    titulo: "Compilación casi instantánea y diagnósticos en vivo",
    grupos: [
      {
        nombre: "Novedades",
        cambios: [
          "Motor precalentado: LaTeX espera con el preámbulo ya cargado.",
          "Reglas de latexmk para bibliografías e índices.",
          "Diagnósticos de LaTeX mientras escribes (al estilo de texlab) y ChkTeX opcional.",
          "Panel de variables, como el inspector de Jupyter.",
          "El PDF sigue lo que escribes.",
          "Motor Tectonic opcional.",
        ],
      },
    ],
  },
  {
    version: "1.4.0",
    fecha: "2026-09-22",
    titulo: "La celda al estilo de VS Code",
    grupos: [{ nombre: "Novedades", cambios: ["Las celdas se dibujan y se manejan como en VS Code.", "Correcciones de una campaña de pruebas."] }],
  },
  {
    version: "1.3.1",
    fecha: "2026-09-04",
    titulo: "Compilar deja de repetir trabajo ya hecho",
    grupos: [{ nombre: "Novedades", cambios: ["Compilar ya no repite lo que no ha cambiado.", "La lupa del visor."] }],
  },
  {
    version: "1.2.0",
    fecha: "2026-08-31",
    titulo: "Resultados fiables y ejecución incremental",
    grupos: [{ nombre: "Novedades", cambios: ["Ejecución incremental de las celdas.", "Salidas aisladas y resultados fiables.", "Kernel plano, sin librerías privilegiadas (1.2.1)."] }],
  },
  {
    version: "1.1.0",
    fecha: "2026-07-13",
    titulo: "Los primeros instaladores",
    grupos: [{ nombre: "Novedades", cambios: ["Primeros instaladores de Pyx."] }],
  },
];
