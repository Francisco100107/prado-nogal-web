/* ==========================================================================
   Prado Nogal Carpintería · Datos editables del sitio
   Para agregar o cambiar un producto/proyecto, editá las listas de abajo.
   Las fotos van en la carpeta /img con dos tamaños: nombre-sm.webp (640 px)
   y nombre-lg.webp (grande). Ver LEEME.md.
   ========================================================================== */

window.PN = {
  // Número en formato internacional, sin "+" ni espacios (Uruguay = 598, quitando el 0 inicial)
  whatsapp: "59899066677",
  whatsappVisible: "099 066 677",
  instagram: "https://www.instagram.com/pradonogal.carpinteria/",

  // Categorías del catálogo (id → nombre visible)
  categories: [
    { id: "zapateras",  name: "Zapateras" },
    { id: "placares",   name: "Placares y armarios" },
    { id: "cocinas",    name: "Cocinas" },
    { id: "banos",      name: "Baños y columnas" },
    { id: "estantes",   name: "Estantes y cajoneras" },
    { id: "especiales", name: "Escritorios y otros" }
  ],

  // Sinónimos para el buscador: quien escribe una palabra del grupo encuentra también las demás.
  synonyms: [
    ["zapatera", "zapatero", "zapato", "calzado"],
    ["placard", "placar", "ropero", "armario", "closet", "guardarropa", "baulera"],
    ["cocina", "mesada", "bajomesada", "alacena", "aereo", "isla", "barra", "desayunadora", "anafe", "heladera", "microondas", "despensa"],
    ["bano", "toallero", "termotanque", "calefon", "columna"],
    ["estante", "estanteria", "biblioteca", "repisa", "cajonera", "libro"],
    ["escritorio", "oficina", "estudio", "flotante"],
    ["juego", "casita", "nino", "infantil"]
  ],

  // Sugerencias que se muestran al abrir el buscador
  searchSuggestions: ["Zapatera", "Placard", "Cocina", "Baño", "Estantes", "Escritorio", "Nogal", "Blanco"],

  // Opciones del selector "Tipo de mueble o trabajo" del formulario
  quoteTypes: [
    "Zapatera",
    "Placard / armario",
    "Cocina (muebles bajos y aéreos)",
    "Mueble de baño / columna",
    "Estante / biblioteca / cajonera",
    "Escritorio",
    "Otro mueble a medida"
  ],

  // ---------------------------------------------------------------- CATÁLOGO
  // img: nombre base del archivo (sin -sm/-lg ni .webp); w/h: tamaño del archivo -lg
  catalog: [
    { cat: "zapateras", img: "zapatera-roble-laterales", w: 1125, h: 1484, quote: "Zapatera",
      name: "Zapatera con estantes laterales",
      desc: "Puerta central y estantes a los costados para ordenar todo el calzado de la casa.",
      alt: "Zapatera alta símil roble con puerta central y estantes laterales" },
    { cat: "zapateras", img: "zapatera-blanca-corrediza", w: 1125, h: 1472, quote: "Zapatera",
      name: "Zapatera corrediza blanca",
      desc: "Puerta corrediza que ahorra espacio, con estantes laterales abiertos.",
      alt: "Zapatera blanca con puerta corrediza central y estantes laterales" },
    { cat: "zapateras", img: "zapatera-nogal-corrediza", w: 1106, h: 1470, quote: "Zapatera",
      name: "Zapatera corrediza en nogal",
      desc: "Frente corredizo símil nogal que oculta los estantes inclinados para calzado.",
      alt: "Zapatera con puerta corrediza símil nogal y estantes inclinados a la vista" },
    { cat: "zapateras", img: "zapatera-nogal-puerta", w: 1125, h: 1447, quote: "Zapatera",
      name: "Zapatera alta con puerta batiente",
      desc: "Columna con muchos estantes y puerta con bisagras para aprovechar la altura.",
      alt: "Zapatera alta símil nogal con la puerta abierta mostrando los estantes" },
    { cat: "zapateras", img: "zapatera-columna-blanca", w: 768, h: 1024, quote: "Zapatera",
      name: "Zapatera columna blanca",
      desc: "Diseño angosto para pasillos y entradas, con estantes de punta a punta.",
      alt: "Zapatera columna blanca angosta con estantes y puerta" },
    { cat: "zapateras", img: "zapatera-gris-corrediza", w: 768, h: 1024, quote: "Zapatera",
      name: "Zapatera corrediza en gris",
      desc: "Terminación gris con detalle metálico y puerta corrediza.",
      alt: "Zapatera gris con puerta corrediza y estantes laterales" },
    { cat: "zapateras", img: "zapatera-blanca-laterales", w: 1125, h: 1500, quote: "Zapatera",
      name: "Zapatera con módulo superior",
      desc: "Zapatera blanca con puerta corrediza, estantes laterales y baulera superior.",
      alt: "Zapatera blanca con estantes laterales, baulera superior y un mueble auxiliar al costado" },

    { cat: "placares", img: "placard-nogal-corredizo", w: 1125, h: 1421, quote: "Placard / armario",
      name: "Placard corredizo en nogal",
      desc: "Puertas corredizas símil nogal con moldura superior, a la medida de tu pared.",
      alt: "Placard con puertas corredizas símil nogal y moldura superior" },
    { cat: "placares", img: "placard-blanco-baulera", w: 1131, h: 1500, quote: "Placard / armario",
      name: "Placard blanco con baulera",
      desc: "Puertas corredizas y baulera arriba para guardar lo que no se usa a diario.",
      alt: "Placard blanco con puertas corredizas y baulera superior" },
    { cat: "placares", img: "armario-corredizo-blanco", w: 1125, h: 1450, quote: "Placard / armario",
      name: "Armario corredizo blanco",
      desc: "Armario de puertas corredizas, simple y fácil de integrar en cualquier ambiente.",
      alt: "Armario blanco con puertas corredizas" },
    { cat: "placares", img: "placard-blanco-corredizo", w: 768, h: 960, quote: "Placard / armario",
      name: "Placard con baulera y estantes",
      desc: "Combina puertas corredizas, baulera y estantes abiertos a un costado.",
      alt: "Placard blanco con baulera superior, puertas corredizas y estantes abiertos" },

    { cat: "cocinas", img: "bajomesada-cajones", w: 1600, h: 1203, wide: true, quote: "Cocina (muebles bajos y aéreos)",
      name: "Bajomesada con cajones",
      desc: "Cajones y puertas con tiradores de cazoleta para el mueble bajo de la cocina.",
      alt: "Bajomesada blanca con cuatro cajones y puertas con tiradores de cazoleta" },
    { cat: "cocinas", img: "mueble-bajo-anafe", w: 768, h: 1024, quote: "Cocina (muebles bajos y aéreos)",
      name: "Mueble bajo para anafe",
      desc: "Mueble de dos puertas pensado para recibir el anafe y guardar abajo.",
      alt: "Mueble blanco de dos puertas con anafe de cuatro hornallas encima" },
    { cat: "cocinas", img: "cajonera-isla", w: 768, h: 1024, quote: "Cocina (muebles bajos y aéreos)",
      name: "Cajonera para isla de cocina",
      desc: "Módulo de cajones amplios, ideal como isla o mueble de apoyo.",
      alt: "Mueble blanco de tres cajones con tiradores metálicos para cocina" },

    { cat: "banos", img: "columna-alacena-blanca", w: 1440, h: 1920, quote: "Mueble de baño / columna",
      name: "Columna alta de dos cuerpos",
      desc: "Columna de puertas altas y bajas, útil para baño, lavadero o cocina.",
      alt: "Columna blanca de dos cuerpos con puertas y tiradores negros" },
    { cat: "banos", img: "mueble-termotanque", w: 1440, h: 1920, quote: "Mueble de baño / columna",
      name: "Mueble para termotanque",
      desc: "Cubre el termotanque y suma guardado, con puertas a medida del espacio.",
      alt: "Mueble blanco abierto que contiene un termotanque eléctrico" },
    { cat: "cocinas", img: "mueble-microondas-blanco", w: 1107, h: 1460, quote: "Cocina (muebles bajos y aéreos)",
      name: "Mueble bajo con nicho",
      desc: "Mueble blanco con puertas y un nicho abierto para microondas o electrodomésticos.",
      alt: "Mueble bajo blanco con puertas y un nicho abierto" },

    { cat: "estantes", img: "biblioteca-blanca-estantes", w: 1125, h: 1500, quote: "Estante / biblioteca / cajonera",
      name: "Biblioteca blanca de estantes",
      desc: "Estantes amplios de punta a punta para libros, cajas u objetos.",
      alt: "Biblioteca blanca alta con estantes abiertos" },
    { cat: "estantes", img: "estanteria-blanca-alta", w: 768, h: 960, quote: "Estante / biblioteca / cajonera",
      name: "Estantería alta",
      desc: "Estantería de piso a techo para aprovechar cada centímetro de pared.",
      alt: "Estantería blanca alta con muchos estantes" },
    { cat: "estantes", img: "cajonera-estantes-baja", w: 839, h: 634, wide: true, quote: "Estante / biblioteca / cajonera",
      name: "Mueble bajo de estantes",
      desc: "Mueble bajo con compartimentos abiertos y patas, para el dormitorio o el living.",
      alt: "Mueble bajo blanco con estantes abiertos y patas de madera" },
    { cat: "estantes", img: "modulo-estantes-columna", w: 768, h: 960, quote: "Estante / biblioteca / cajonera",
      name: "Módulo mixto de estantes y puertas",
      desc: "Combina estantes abiertos con un cuerpo cerrado para guardar lo que no querés a la vista.",
      alt: "Módulo blanco con estantes abiertos y un cuerpo con puertas" },
    { cat: "estantes", img: "biblioteca-roble-corrediza", w: 600, h: 750, quote: "Estante / biblioteca / cajonera",
      name: "Biblioteca con puertas corredizas",
      desc: "Estantes abiertos arriba y guardado cerrado con puertas corredizas abajo.",
      alt: "Mueble símil roble con estantes arriba y puertas corredizas negras abajo" },

    { cat: "especiales", img: "escritorio-flotante-madera", w: 720, h: 1018, quote: "Escritorio",
      name: "Escritorio flotante en madera",
      desc: "Escritorio flotante en madera finger: aprovecha el espacio y separa el lugar de trabajo o estudio.",
      alt: "Escritorio flotante de madera junto a una ventana, con plantas y elementos de trabajo" },
    { cat: "especiales", img: "casita-juegos", w: 1119, h: 1492, quote: "Otro mueble a medida",
      name: "Casita de juegos en madera",
      desc: "Una pieza especial para los más chicos, fabricada en madera.",
      alt: "Casita de juegos de madera en un jardín" }
  ],

  // --------------------------------------------------------------- PROYECTOS
  // Fotos reales de trabajos terminados.
  projects: [
    { img: "cocina-nogal-aereos", w: 1440, h: 1920, cat: "Cocina",
      title: "Cocina en tonos nogal",
      desc: "Muebles aéreos y bajomesada con cajones en terminación símil nogal, con luces de apoyo bajo los aéreos.",
      alt: "Cocina con muebles aéreos y bajomesada con cajones en terminación símil nogal" },
    { img: "placard-nogal-baulera", w: 1440, h: 1920, cat: "Placard",
      title: "Placard con baulera",
      desc: "Placard de puertas corredizas con baulera superior, instalado en una habitación.",
      alt: "Placard símil nogal con baulera superior instalado en una habitación" },
    { img: "barra-desayunadora", w: 1440, h: 1751, cat: "Cocina",
      title: "Barra desayunadora",
      desc: "Barra a medida con tapa clara y frente símil madera, junto a los aéreos de la cocina.",
      alt: "Barra desayunadora con frente símil madera y aéreos con luces" },
    { img: "placard-corredizo-baulera", w: 1440, h: 1920, cat: "Placard",
      title: "Placard corredizo blanco",
      desc: "Frente corredizo blanco con baulera superior, adaptado a la altura del ambiente.",
      alt: "Placard blanco con puertas corredizas y baulera superior" },
    { img: "mueble-bajo-nogal", w: 1600, h: 932, cat: "Mueble bajo",
      title: "Mueble bajo en nogal",
      desc: "Mueble bajo de puertas y estantes laterales abiertos, en terminación símil nogal.",
      alt: "Mueble bajo símil nogal con puertas y estantes laterales" },
    { img: "cocina-blanca-isla", w: 1440, h: 1080, cat: "Cocina",
      title: "Cocina blanca con isla",
      desc: "Cocina en L con muebles blancos y una isla con cajones.",
      alt: "Cocina con muebles blancos, isla con cajones y piso de madera" },
    { img: "muebles-heladera", w: 1440, h: 1920, cat: "Cocina",
      title: "Muebles alrededor de la heladera",
      desc: "Columnas y módulos altos blancos que enmarcan la heladera y suman guardado.",
      alt: "Muebles altos blancos a ambos lados de una heladera" },
    { img: "rincon-estantes-roble", w: 1440, h: 1920, cat: "Estantes",
      title: "Estantes de rincón",
      desc: "Estantes y repisas a medida que aprovechan un rincón, en terminación símil roble.",
      alt: "Estantes símil roble armados en un rincón de la habitación" },
    { img: "mueble-alto-nicho", w: 1440, h: 1920, cat: "Mueble alto",
      title: "Mueble alto con nicho",
      desc: "Mueble de dos cuerpos con puertas arriba y abajo y un nicho abierto al medio.",
      alt: "Mueble blanco alto con puertas y nicho central abierto" },
    { img: "isla-tapa-madera", w: 640, h: 483, cat: "Cocina",
      title: "Isla con tapa de madera",
      desc: "Isla con estantes abiertos y tapa de madera para apoyo y guardado.",
      alt: "Isla de cocina blanca con estantes abiertos y tapa de madera" },
    { img: "aereos-roble-gris", w: 1440, h: 1080, cat: "Aéreos",
      title: "Aéreos símil roble",
      desc: "Aéreos con tiradores largos instalados bajo la pendiente del techo, con luz de apoyo.",
      alt: "Muebles aéreos símil roble con tiradores metálicos instalados bajo el techo" }
  ],

  // Textos del mensaje de WhatsApp
  messages: {
    greeting: "Hola, quisiera consultar por un mueble a medida."
  }
};
