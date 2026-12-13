# Nabil Maamar — Poker Dealer

Web estática bilingüe para presentar los servicios de crupier de póker y eventos privados de Nabil Maamar. Incluye una portada en español, su versión en inglés y páginas de destino locales.

**Web:** [https://poker.naweeknd.com/](https://poker.naweeknd.com/)

> **English summary:** A bilingual static portfolio for freelance poker dealer and private poker event services, with city landing pages across Spain and Europe.

## Estructura

El sitio contiene **13 páginas HTML independientes**. Cada ruta se sirve desde el `index.html` de su carpeta:

- Portadas: `/` (español) y `/en/` (inglés).
- Páginas en español: `/es/madrid/`, `/es/sevilla/` y `/es/poker-dealer-barcelona/`.
- Páginas en inglés: `/en/madrid/`, `/en/sevilla/`, `/en/poker-dealer-barcelona/`, `/en/lisboa/`, `/en/paris/`, `/en/milan/`, `/en/prague/` y `/en/cyprus/`.

Archivos y recursos principales:

- `styles.css`: estilos compartidos por las páginas.
- `main.js`: interacciones de navegación y elementos visuales.
- `recorrido-map.js`: datos y comportamiento del mapa interactivo de destinos.
- `img/`: fotografías y recursos gráficos personales/de marca.
- `images/casinos/`: imágenes WebP utilizadas por el mapa.
- `sitemap.xml` y `robots.txt`: sitemap de URLs indexables y directiva de rastreo.
- `favicon.svg`, otros iconos y `site.webmanifest`: iconos y metadatos de instalación.
- `AGENTS.md`: convenciones de mantenimiento, rutas, localización, SEO y comportamiento del sitio.

## Ejecutar y probar en local

No se necesita instalar dependencias ni ejecutar un paso de compilación. Desde la raíz del proyecto, inicia un servidor estático con Python:

```bash
python -m http.server 8000
```

Abre [http://localhost:8000/](http://localhost:8000/) para la portada española o [http://localhost:8000/en/](http://localhost:8000/en/) para la portada inglesa. Las rutas de ciudades se pueden probar, por ejemplo, en `/es/madrid/`, `/en/lisboa/` y `/en/cyprus/`. Detén el servidor con `Ctrl+C`.

Es importante iniciar el servidor desde la raíz: algunas rutas de iconos, SEO e imágenes del mapa son absolutas desde `/`.

## Idiomas, SEO y mantenimiento

- Las páginas de idioma y ciudad son documentos HTML separados; no se generan desde una plantilla ni se traducen con JavaScript. Cada documento declara su idioma con `html[lang]` y mantiene su propio contenido y metadatos.
- Solo Madrid, Sevilla y Barcelona tienen actualmente páginas equivalentes en español e inglés. Al editar `hreflang` y el selector de idioma, enlaza únicamente rutas existentes y conserva la reciprocidad entre equivalentes.
- Cada ruta debe mantener título, descripción, canonical, metadatos Open Graph/Twitter y JSON-LD coherentes con su idioma y ubicación. Al añadir, retirar o cambiar materialmente rutas, revisa `sitemap.xml` y su fecha `lastmod`.
- Las páginas anidadas usan rutas relativas para los recursos compartidos. Las URLs canonical, el sitemap y varios recursos raíz asumen publicación en `https://poker.naweeknd.com/`; para GitHub Pages hay que configurar ese dominio o revisar la base de las rutas si se publica bajo una subruta.
- El mapa es independiente de las páginas de destino: sus ubicaciones y conexiones se editan en `recorrido-map.js`, con imágenes bajo `images/casinos/`.
- Cuando una página carga ambos scripts, conserva el orden `main.js` y después `recorrido-map.js`. Consulta `AGENTS.md` antes de realizar cambios estructurales.

## Licencia y contenido

Las fotografías, el contenido y los recursos de marca pertenecen a sus respectivos titulares. Añade o redistribuye esos archivos únicamente con autorización.
