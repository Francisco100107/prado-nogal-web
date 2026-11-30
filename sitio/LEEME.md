# Prado Nogal Carpintería · Sitio web

Sitio estático (HTML + CSS + JavaScript, **sin dependencias ni proceso de compilación**).
Se puede publicar en cualquier hosting: Netlify, Cloudflare Pages, GitHub Pages, Vercel o un hosting común (subiendo la carpeta `sitio/`).

## Estructura

```
sitio/
├─ index.html          Página única con todas las secciones
├─ css/styles.css      Estilos (colores y tipografías al inicio, en :root)
├─ js/data.js          ★ Catálogo, proyectos, número de WhatsApp (lo que más se edita)
├─ js/main.js          Navegación, filtros, visor de fotos, formulario → WhatsApp
├─ img/                Fotos en WebP: nombre-sm.webp (640 px) y nombre-lg.webp
├─ logo-mark.svg       Isotipo (⚠ aproximado, ver pendientes)
├─ favicon.svg, robots.txt, sitemap.xml
```

Para probarlo en local: `python -m http.server 8080 --directory sitio` y abrir http://localhost:8080
(o abrir `index.html` directamente; todo funciona igual).

## Diseño

Idea: "el plano del carpintero". Fondo cobalto con papel milimetrado, línea de cota ("tu espacio, tus medidas"),
la ventana de 4 paneles del logo hecha con 4 fotos, y bloques de color detrás de las fotos.
- **Colores y tipografías:** al inicio de `css/styles.css` (`:root`). El azul principal es `--cobalt`.
- **Gris (`--accent`):** se usa en botones, sellos y detalles para destacarlos sobre el azul.
- **Tipografías:** Archivo (títulos) y Figtree (texto), desde Google Fonts.
- **Logo claro:** `logo-mark-light.svg` (para fondos azules); sigue siendo una recreación aproximada del logo.

## Buscador

- **Lupa en la cabecera** (o tecla `/`, `Ctrl+K`): busca en catálogo, trabajos terminados y preguntas frecuentes.
- **Campo en el catálogo:** filtra las tarjetas en vivo y se combina con las categorías.
- Ignora tildes y mayúsculas, acepta plurales y escribir solo el comienzo de la palabra, y entiende **sinónimos**
  (por ejemplo "calzado" → zapateras, "ropero" → placares, "mesada" → cocinas).
  Los sinónimos y las sugerencias se editan en `js/data.js` (`synonyms`, `searchSuggestions`).

## Cómo agregar o cambiar contenido

- **Trabajos terminados:** el primero de la lista (`projects`) se muestra grande como "destacado". El resto se acomoda en filas de
  3 fotos verticales y 2 horizontales, así que conviene mantener ese ritmo (grupos de 3 verticales y 2 horizontales).
- **Nuevo producto o proyecto:** agregar la foto a `img/` como `nombre-sm.webp` (≈640 px de ancho) y
  `nombre-lg.webp` (≈1400–1600 px) y sumar una entrada en `js/data.js` (`catalog` o `projects`).
- **Número de WhatsApp:** `whatsapp` en `js/data.js` (formato `598` + número sin el 0 inicial) y los
  textos "099 066 677" del `index.html` / `JSON-LD`.
- **Preguntas frecuentes:** están escritas en `index.html` (sección `#preguntas`) y resumidas en el bloque `FAQPage` del `<head>`.

## ⚠ Pendientes antes de publicar

### Datos a confirmar con el dueño
- [ ] **Logo original** (SVG o PNG grande). `logo-mark.svg` es una recreación aproximada de los 4 paneles azules del perfil de Instagram; no incluye la tipografía original del logo.
- [ ] **Dominio definitivo.** Reemplazar `https://www.pradonogal.com.uy/` (es un valor de ejemplo) en `index.html` (canonical, og:url, og:image, JSON-LD), `robots.txt` y `sitemap.xml`.
- [ ] **Dirección del taller, horarios y zonas de instalación** (hoy solo figura "envíos a todo el país", confirmado en Instagram). Hay un comentario `PENDIENTE` en la sección Contacto.
- [ ] **Correo electrónico** de contacto (opcional; no se mostró ninguno porque no está confirmado).
- [ ] **Plazos de fabricación, formas de pago, materiales disponibles e instalación:** las respuestas del FAQ son deliberadamente generales ("se confirma con el presupuesto"). Si el dueño quiere publicar datos concretos, completarlos en `#preguntas`.
- [ ] **Cómo se manejan los envíos** (costo, empresa, plazos) si se quiere detallar.
- [ ] El perfil de Instagram tiene destacados "Pago" y "Mercado Líderes": consultar si hay tienda en Mercado Libre para enlazarla.

### Fotos
- [ ] Confirmar con el dueño que autoriza el uso de las fotos de su Instagram.
- [ ] Pedirle las **fotos originales en alta resolución**. Las fotos se tomaron de Instagram (la mayoría de 1125–1440 px de ancho) y solo se redimensionaron con un afilado muy leve; no se alteró ningún mueble, color ni material.
- [ ] Varias publicaciones de Instagram parecen **renders o imágenes generadas** (ambientaciones muy perfectas) y se **dejaron afuera** a propósito, para mostrar solo trabajos reales. Si son fotos reales, se pueden sumar.
- [ ] Idealmente, 3–5 fotos por proyecto (detalle, interior, vista general) para armar un visor con más imágenes.
- [ ] Revisar los nombres y descripciones del catálogo y los proyectos (están redactados solo a partir de lo que se ve en las fotos).

### Publicación
- [ ] Subir la carpeta `sitio/` al hosting y apuntar el dominio.
- [ ] Opcional: registrar el sitio en Google Search Console y Google Business Profile.
- [ ] Opcional: reemplazar la carga de tipografías de Google Fonts por archivos propios (más privacidad y velocidad).

## Cómo funciona el formulario

No hay servidor. Al enviar, el sitio arma un mensaje con los datos y abre `https://wa.me/59899066677?text=...`.
WhatsApp **no permite adjuntar imágenes desde una página web**, por eso el formulario no pide archivos:
le avisa al visitante que la foto de referencia se agrega después, directamente en el chat.
Además se muestra el mensaje con botones "Abrir WhatsApp" y "Copiar mensaje" por si el navegador bloquea la ventana nueva.
