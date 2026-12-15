/* ============================================================
   NOVEDADES  —  historial de versiones
   ============================================================
   La PRIMERA versión de la lista es «la última»: su número aparece
   automáticamente en el botón «Descargar vX.Y» de toda la web.

   Para publicar una versión nueva: copia un bloque { ... } al
   PRINCIPIO de la lista (con coma detrás) y cambia los datos.

   Campos de cada versión:
     version   "2.2"
     fecha     "AAAA-MM-DD" (o "" si no la sabes)
     titulo    Frase corta que resume la versión.
     cambios   (opcional) lista simple de textos entre comillas.
     apartados (opcional) bloques con título, para versiones largas:
               [ { titulo: "Nombre del apartado", cambios: [ "...", "..." ] } ]
     descarga  (opcional) enlace a un zip de esa versión antigua,
               p. ej. "descargas/versiones/kendostream-2.0.zip".
               La última versión siempre se descarga de
               descargas/kendostream.zip.

   Dentro de los textos usa «así» para citar (no comillas rectas).
   ============================================================ */
window.KS_NOVEDADES = [
  {
    version: "2.2",
    fecha: "2026-12-15",
    titulo: "Dos diseños de temporada nuevos, el Analizador de resultados y un Organizador de campeonatos rehecho para varios shiaijos y varias competiciones",
    apartados: [
      {
        titulo: "Nuevos diseños de overlay",
        cambios: [
          "Invierno: azul glacial con cristales de nieve y detalles de escarcha. El lado Rojo va en rojo oscuro con detalles helados (no azul), para que Blanco y Rojo se distingan siempre. Incluye un efecto de nieve cayendo de forma sutil sobre el combate.",
          "Navidad: neón rojo y verde con árboles y regalos. Las luces parpadean de forma sutil.",
          "Ya son ocho diseños disponibles en /config: Clásico, KendoSTREAM, Neón, Samurai, Otoño, Halloween, Invierno y Navidad.",
          "Los recursos de cada tema viven en temas/recursos/<tema>/."
        ]
      },
      {
        titulo: "Analizador de resultados (nuevo)",
        cambios: [
          "Nueva sección /analizador: una página que funciona entera en el navegador (ningún registro se sube a ningún servidor) y que también puede publicarse en la web.",
          "Lee los registros de combates de KendoSTREAM (esquemas 1 y 2) y permite cargar varios a la vez.",
          "Personas y clubes: agrupa las variantes de un mismo nombre (por ejemplo «JL ANSON» y «JL. ANSON»), pregunta en los casos dudosos y separa club y equipo por el prefijo común («KANKU 1» y «KANKU 2» pertenecen a «KANKU»). La tabla de alias se guarda en un archivo aparte y se reutiliza entre campeonatos.",
          "Podios: calcula el podio desde el cuadro cuando puede y pregunta cuando no, siempre con dos terceros puestos. El espíritu de lucha (puede haber varios, o ninguno) lo elige el usuario. Todo se puede editar a mano.",
          "Guarda un registro nuevo con personas, podio y espíritu de lucha, sin tocar el original.",
          "Las victorias por incomparecencia cuentan como victoria, pero aparte y fuera del porcentaje de victorias."
        ]
      },
      {
        titulo: "Organizador de campeonatos (rehecho)",
        cambios: [
          "Varios shiaijos (de 1 a 4, con letras A a D y pista editable) y shiaijo de finales elegible. Cada combate muestra su etiqueta Shiaijo – Ronda – Combate.",
          "Varias competiciones por campeonato, en pestañas, cada una individual o por equipos (3 o 5 integrantes) y con su categoría (masculino, femenino, junior u otro).",
          "Personas, clubes y equipos con identificador propio (UUID). Los homónimos se distinguen por id y el programa pregunta antes de dar por buena a una persona con el mismo nombre. Una persona puede cambiar de club entre torneos, y un integrante puede ser de otro club que su equipo (se escribe «Nombre (Club)»).",
          "Listas de competidores v2 (.json), con ids, orden, cabezas de serie, clubes e imagen de cada persona. Sigue leyendo las listas antiguas.",
          "Importar el archivo de alias del analizador: reutiliza sus ids de personas, clubes y equipos y no duplica a quien ya está en la lista.",
          "Cabezas de serie sin límite; en grupos se reparten por vueltas entre los grupos.",
          "Sorteo con semilla: cada sorteo guarda su semilla y su fecha, y un campo opcional permite repetirlo y obtener el mismo cuadro.",
          "Reparto automático entre shiaijos: cada grupo entero en un shiaijo (el de menos combates), tramos equilibrados en la eliminatoria y semifinales y final en el shiaijo de finales.",
          "Liguillas en orden de kendo (quien combate dos veces seguidas conserva su color). De 4 competidores, dos combates por persona; con la casilla «Ligas de 4: todos contra todos» se juegan todos los cruces.",
          "Cuadros de hasta 128 plazas.",
          "Clasificación de grupos: victorias, luego ippones. Los empates cuentan como jugados, y el motor admite desempates anotados aparte, sin sumar ippones ni modificar la clasificación original.",
          "Exportación de campeonato.json con el plan completo (competiciones, encuentros y combates con ids estables), validado antes de exportar y con un número de revisión que sube en cada exportación. Solo es obligatorio el nombre del campeonato, así que sirve también para combates sueltos o como plantilla.",
          "Nombre corto automático al exportar («Nuria Hernández García» pasa a «N. HERNÁNDEZ»), con los casos dudosos señalados.",
          "Imágenes: lista de las fotos y logos necesarios y un informe de los que faltan, comparado con las carpetas del servidor. Son opcionales: si falta alguna, no falla.",
          "El estado de trabajo se guarda en el servidor (/api/campeonato) con escritura temporal, copia de seguridad y límite de 5 MB. El torneo guardado con la versión anterior (data/torneo.json) no se migra."
        ]
      },
      {
        titulo: "Pendiente",
        cambios: [
          "La pantalla de resultados de grupos (ippones, empates y desempates) sigue oculta en el organizador mientras se decide cómo integrarlo con el panel en directo.",
          "Integrar el panel con el archivo de campeonato de un organizador externo: cargar los emparejamientos, elegir el shiaijo, precargar competidores e imágenes, cargar el siguiente combate y elegir la alineación de los equipos antes de cada ronda. En fase de diseño.",
          "La sincronización entre varios paneles queda en espera."
        ]
      }
    ]
  },
  {
    version: "2.1",
    fecha: "2026-10-18",
    titulo: "Registro de resultados de los combates y estrenos en el overlay y el organizador",
    apartados: [
      {
        titulo: "Registro de resultados (nuevo)",
        cambios: [
          "Cada evento se guarda en un archivo .json, independiente del marcador: si falla, el resto del programa sigue funcionando. Se activa y se desactiva desde el panel.",
          "Se puede empezar un registro nuevo o continuar una competición eligiendo el archivo anterior.",
          "La carpeta de resultados queda fuera del programa y la elige el usuario (por defecto, Documentos), con botón «Probar carpeta». Está protegida mientras el guardado esté en uso, con copia de respaldo, y el programa avisa si se va a cerrar mientras registra. Al cerrarlo con Ctrl+C deja escrito el último estado.",
          "Combate terminado: al llegar un competidor a 2 puntos, o con el botón de tiempo agotado, que decide ganador por puntos o empate. Solo cuentan los puntos (Men, Kote, Do, Tsuki o 2 hansoku): un hansoku suelto no decide nada.",
          "Victoria por motivos técnicos (lesión, incomparecencia…), que da 2 puntos automáticamente, y hantei (decisión arbitral) para cuando el encho tiene límite de tiempo.",
          "Con 2 hansoku, el rival recibe un ippon y se registran ambas cosas.",
          "Se guardan datos para estadísticas: quién metió cada punto en el encho y el orden de los puntos, además de los resultados.",
          "Mensajes en el overlay al terminar el combate («Gana Rojo», «Gana Blanco», «Empate», hantei, motivos técnicos…), con el estilo del tema activo y con traducción para cuando el panel esté en inglés.",
          "Deshacer actúa sobre los puntos del combate, sin afectar a los nombres ni a otros datos editables.",
          "Se pueden corregir resultados ya guardados."
        ]
      },
      {
        titulo: "Equipos",
        cambios: [
          "El número de integrantes (3 o 5) se define al inicio del encuentro.",
          "Los puntos de cada equipo (victorias, empates e ippones) se suman solos, sin escribirlos a mano.",
          "Si hay empate en una ronda eliminatoria, se juega un último combate de desempate."
        ]
      },
      {
        titulo: "Nuevos diseños de overlay",
        cambios: [
          "Otoño: hojas de arce en naranjas y rojos.",
          "Halloween: calabazas, telarañas y murciélagos en morado y naranja.",
          "Ambos incluyen marcador de equipos, banner con el nombre de la competición, logo KendoSTREAM temático y la barra del modo Campeonato Importante."
        ]
      },
      {
        titulo: "Organizador de torneos",
        cambios: [
          "Torneos por equipos: selector Individual / Por equipos en la lista de participantes. En equipos se indica el equipo (obligatorio), el club (opcional) y los integrantes (3 o 5, con huecos permitidos: 1 en equipos de 3 y hasta 2 en equipos de 5). Los equipos no llevan grado, así que el campo Dan se oculta. Los equipos sin club se muestran bien en el cuadro, en la clasificación de grupos y en los PDF.",
          "Guardar y cargar la lista de competidores en un archivo .json, con mensajes claros si el archivo no es válido y aviso si trae más cabezas de serie de las permitidas.",
          "La regla de evitar cruces del mismo club es ahora opcional (casilla activada por defecto), tanto en el reparto de grupos como en la primera ronda. En grupos se avisa cuando una coincidencia es inevitable.",
          "Grupos de 3 con prioridad cuando dan un cuadro posterior más limpio (12 competidores dan 4 grupos de 3). Los grupos son de 4 o de 3, con un solo grupo de 2 como máximo.",
          "Los pases directos (byes) desde grupos son siempre para primeros de grupo; si con un número concreto de participantes no se puede evitar, la aplicación lo avisa.",
          "El PDF de plantilla de grupos refleja exactamente el mismo cruce que el cuadro real.",
          "Corregido: el Dan ya aparece en el cuadro (pantalla y PDF) con la opción «Mostrar el Dan en el cuadro», y el campo «Clasificados por grupo» se oculta al elegir eliminatoria directa."
        ]
      },
      {
        titulo: "Otros",
        cambios: [
          "Aviso de versión nueva: al arrancar, el servidor consulta una vez si hay una versión más reciente. Sin internet no pasa nada.",
          "Manual de instalación y uso actualizado con todas las funciones nuevas y la gestión de errores. Indica abrir la terminal con clic derecho en la carpeta → «Abrir en Terminal», que la fuente del overlay en OBS debe ser de 1920x1080 y qué hacer si npm install falla porque los scripts no están habilitados."
        ]
      }
    ]
  },
  {
    version: "2.0",
    fecha: "",
    titulo: "Primera versión que va más allá del marcador en directo: llega el Organizador de torneos",
    apartados: [
      {
        titulo: "Organizador de torneos (nuevo)",
        cambios: [
          "Nueva sección /organizador, enlazada desde el panel junto a Configuración.",
          "Eliminatoria directa: siembra estándar en serpentina, byes priorizados a cabezas de serie (máximo 2) y mejor esfuerzo automático para evitar coincidencias de club en la 1.ª ronda.",
          "Fase de grupos + eliminatoria: tamaño de grupo calculado automáticamente (2-4 competidores, lo más parecido a 4 posible); nº de clasificados por grupo configurable por el organizador; reparto en grupos evitando coincidencias de club y separando cabezas de serie.",
          "Cruce entre grupos por siembra en serpentina (1.º del primer grupo contra 2.º del último, etc.), verificado matemáticamente para garantizar que dos clasificados del mismo grupo original solo puedan volver a encontrarse en la final, para cualquier número de grupos, no solo potencias de 2.",
          "Clasificación en vivo por grupo (victorias, luego ippones), con detección automática de empates en el corte de clasificación y resolución mediante combate de desempate.",
          "Botón único «Generar Torneo»: según el formato elegido, genera y descarga automáticamente el PDF correspondiente — el cuadro completo en eliminatoria directa, o los grupos (solo competidores) más el cruce con huecos tipo «1º Grupo A» / «2º Grupo D» en formato grupos.",
          "PDF a doble ala automático para cuadros de más de 32 plazas (dos mitades del cuadro convergiendo hacia el centro), pensado para que se pueda imprimir y leer bien en cuadros grandes.",
          "Los byes ya no se muestran como combate: el competidor con bye aparece directo en la ronda donde juega de verdad.",
          "Guardado automático en el propio servidor (data/torneo.json)."
        ]
      },
      {
        titulo: "Pendiente",
        cambios: [
          "Formato suizo: queda para una fase futura aparte, dada su complejidad.",
          "La pantalla de gestión de resultados de grupo (calendario editable, ippones, desempates) está construida y funcional, pero se mantiene oculta por ahora hasta integrarla de forma más sólida con el panel en directo."
        ]
      }
    ]
  },
  {
    version: "1.3.1",
    fecha: "",
    titulo: "Instalación en Windows simplificada",
    cambios: [
      "Retirado instalar.bat (el instalador de doble clic para Windows): quedaba desaconsejado en la práctica por los bloqueos de Smart App Control, y mantenerlo generaba confusión sin aportar una vía fiable. El método de comandos de terminal es ahora la única vía documentada para Windows.",
      "Manual actualizado: eliminada la sección del instalador de doble clic y simplificados los apartados de solución de problemas relacionados."
    ]
  },
  {
    version: "1.3",
    fecha: "",
    titulo: "Nuevos diseños: Neón y Samurai",
    cambios: [
      "Nuevos diseños de overlay, «Neón» y «Samurai».",
      "Medidas del overlay actualizadas en Clásico y KendoSTREAM (fotos, logos, tipografía y elementos en general, más grandes)."
    ]
  },
  {
    version: "1.2",
    fecha: "",
    titulo: "Diseño «Campeonato Importante»",
    apartados: [
      {
        titulo: "Diseño «Campeonato Importante»",
        cambios: [
          "Nuevo modo, activable desde /config, compatible con los dos diseños de overlay existentes (Clásico y KendoSTREAM).",
          "Categoría (Masculino/Femenino/Junior/Otro) y Modalidad (Individual/Equipos/Otro), editables desde el panel, mostradas en el overlay.",
          "El nombre del torneo pasa a una cajita propia en la parte superior de la pantalla cuando este modo está activo.",
          "Fotos de competidores y logos de club/selección: el organizador los coloca en public/fotos-competidores/ y public/logos-clubes/, y se eligen desde desplegables en el panel. El logo se superpone sobre la foto y también aparece junto al nombre en la tabla de equipos."
        ]
      },
      {
        titulo: "Reglas del combate",
        cambios: [
          "Límite de 2 puntos por combate: al llegar un competidor a 2 puntos (ippon), se bloquean los botones de punto y hansoku de ambos lados hasta deshacer o reiniciar.",
          "Marca de hansoku reducida a una sola (al segundo hansoku se convierte automáticamente en ippon)."
        ]
      },
      {
        titulo: "Configuración y diseños",
        cambios: [
          "El desplegable de diseños de /config detecta automáticamente los archivos disponibles en public/overlay/temas/: un diseño nuevo (propio o personalizado para un club) solo requiere añadir el archivo, sin tocar código.",
          "Página de configuración reorganizada en filas de 3 columnas."
        ]
      },
      {
        titulo: "Otros",
        cambios: [
          "Paquete de idiomas del panel (español/inglés), seleccionable desde /config. En esta versión solo traduce la interfaz del panel, ya que el contenido del overlay lo escribe el propio operador.",
          "Texto del indicador «ENCHO» ampliado a «ENCHO (PRÓRROGA)».",
          "Separador central del diseño KendoSTREAM simplificado a una línea recta (se quitó un recorte angular que generaba un artefacto visual).",
          "Nombre del torneo y categoría-modalidad del diseño KendoSTREAM: cambiado de texto con contorno a un cuadro de fondo sólido, para que se lea bien sobre cualquier vídeo de fondo.",
          "Corregido: los campos del modo Campeonato Importante en el panel (categoría, modalidad, foto, logo) ahora se ocultan correctamente cuando el modo está desactivado.",
          "Manual ampliado: uso del diseño Campeonato Importante, idioma del panel, y nueva sección explicando cómo añadir el marcador a vídeos ya grabados (no solo en directo)."
        ]
      }
    ]
  },
  {
    version: "1.1",
    fecha: "",
    titulo: "Identidad de marca y segundo diseño de marcador",
    apartados: [
      {
        titulo: "Identidad de marca",
        cambios: [
          "Integrado el logo real de KendoSTREAM (favicon en panel/overlay/configuración, cabecera del panel, marca de agua en el overlay).",
          "Icono .ico propio para el acceso directo de Windows.",
          "Panel de control rediseñado con la paleta e identidad de marca (negro #0D1117, rojo #E02424, gris #6B7280, blanco #F2F2F2; tipografías Orbitron/Montserrat)."
        ]
      },
      {
        titulo: "Nuevo diseño de marcador",
        cambios: [
          "Segundo diseño de overlay, «KendoSTREAM»: fondo oscuro, cortes angulados, tipografía de marca — inspirado en el manual de identidad, manteniendo el sistema de iconos M/K/D/T.",
          "El diseño original se renombra «Clásico» y se mantiene como predeterminado, sin cambios.",
          "Nueva página de configuración del organizador (/config) con un desplegable para elegir el diseño activo, pensada para poder añadir más diseños en el futuro sin tocar nada más."
        ]
      },
      {
        titulo: "Funcionalidad del marcador",
        cambios: [
          "Marca de agua del logo, activable/desactivable desde el panel.",
          "Indicador visual de Encho / Prórroga, activable desde el panel, con insignia destacada en el overlay (ambos diseños).",
          "Campo Empates añadido a cada equipo (junto a Victorias e Ippones).",
          "Bloque de equipos rediseñado como tabla (nombres en filas, Victorias/Empates/Ippones en columnas) en ambos diseños de overlay."
        ]
      },
      {
        titulo: "Correcciones",
        cambios: [
          "El bloque de equipos ahora se oculta correctamente al desactivar el modo equipos.",
          "El nombre del torneo, que se guardaba pero no se mostraba, ahora aparece en el overlay.",
          "«Reiniciar combate completo» ahora borra también los datos de equipos (antes se mantenían).",
          "Contraste de las marcas de hansoku corregido en el lado Aka del diseño KendoSTREAM (se perdían por ser rojo sobre rojo).",
          "Nombre del torneo con contorno y mayor tamaño en el diseño KendoSTREAM, para que se lea sobre cualquier fondo de vídeo.",
          "Marca de agua ligeramente más grande, para que el logo se distinga mejor."
        ]
      },
      {
        titulo: "Instalación y distribución",
        cambios: [
          "Cambio importante: la instalación en Windows pasa a hacerse mediante comandos de terminal (npm install / npm start) como método principal, en vez de un instalador de doble clic, porque los sistemas de seguridad modernos de Windows (Smart App Control) bloquean cualquier script sin firma digital de pago.",
          "Se mantiene un acceso directo opcional (sin script propio, apunta directamente a cmd.exe) para no repetir los comandos cada vez.",
          "Arranque automático al encender el ordenador eliminado por completo (evita conflictos con antivirus): el servidor solo se inicia cuando el usuario lo pide.",
          "Desinstaladores añadidos para Windows y Mac.",
          "LICENSE.txt (PolyForm Noncommercial License 1.0.0) y avisos de copyright añadidos en todo el código fuente.",
          "Manual de instalación ampliado significativamente: configuración de OBS paso a paso, solución de problemas (antivirus, Smart App Control, fallos de npm install), página de configuración, acceso desde móvil/tablet, uso en pabellón."
        ]
      }
    ]
  },
  {
    version: "1.0",
    fecha: "",
    titulo: "Versión inicial: panel de control y overlay para retransmisiones de kendo",
    cambios: [
      "Registro de puntos (Men, Kote, Do, Tsuki) y gestión de Hansoku, con ippon automático al segundo hansoku.",
      "Distinción entre ippon por técnica e ippon por hansoku.",
      "Modo equipos (activable), edición en tiempo real de nombres, clubes e información general.",
      "Deshacer, reiniciar combate, intercambiar competidores.",
      "Sincronización en tiempo real por WebSocket entre panel y overlay, con guardado automático en JSON.",
      "Atajos de teclado, diseño responsive del panel.",
      "Overlay compatible con OBS (Browser Source, fondo transparente).",
      "Instaladores iniciales para Windows y Mac, manual de instalación básico."
    ]
  }
];
