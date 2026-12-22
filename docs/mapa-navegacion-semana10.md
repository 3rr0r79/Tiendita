# Mapa de navegación — Tienda Austro (Semana 10)

## Convenciones de conexión
- **MENÚ:** enlaces del encabezado generados desde `menuPrincipal`.
- **PIE:** enlaces del footer.
- **BARRA LATERAL:** acceso a categorías desde el catálogo.
- **TARJETA:** enlace desde una tarjeta de producto o artesano.
- **MIGAS:** navegación jerárquica hacia páginas superiores.
- **ANTERIOR/SIGUIENTE:** navegación secuencial entre productos.
- **MAPA:** enlaces desde `/mapa-del-sitio`.

## Jerarquía
- **Nivel 0:** Inicio (`/`).
- **Nivel 1:** Productos (`/productos`), Nosotros (`/nosotros`), Contacto (`/contacto`) y Mapa del sitio (`/mapa-del-sitio`).
- **Nivel 2:** cinco categorías (`/categoria/[slug]`) y tres páginas de artesanos (`/artesano/[slug]`).
- **Nivel 3:** once páginas individuales (`/producto/[id]`), accesibles desde el catálogo, la categoría correspondiente, el mapa del sitio y la navegación anterior/siguiente.

## Tabla de páginas

| Página | URL | Nivel | Desde dónde se llega |
|---|---|---:|---|
| Inicio | `/` | 0 | Logotipo del encabezado; enlace Inicio |
| Productos | `/productos` | 1 | Menú, pie, mapa del sitio, migas |
| Nosotros | `/nosotros` | 1 | Menú, pie, mapa del sitio |
| Contacto | `/contacto` | 1 | Menú, pie, mapa del sitio |
| Mapa del sitio | `/mapa-del-sitio` | 1 | Menú, pie |
| Sombreros | `/categoria/sombreros` | 2 | Catálogo, barra lateral, mapa, migas |
| Cerámica | `/categoria/ceramica` | 2 | Catálogo, barra lateral, mapa, migas |
| Joyería | `/categoria/joyeria` | 2 | Catálogo, barra lateral, mapa, migas |
| Textiles | `/categoria/textiles` | 2 | Catálogo, barra lateral, mapa, migas |
| Accesorios | `/categoria/accesorios` | 2 | Catálogo, barra lateral, mapa, migas |
| Taller de Cerámica Andina | `/artesano/taller-de-ceramica-andina` | 2 | Tarjeta de artesano en inicio, mapa, migas |
| Tejidos del Austro | `/artesano/tejidos-del-austro` | 2 | Tarjeta de artesano en inicio, mapa, migas |
| Manos de Chordeleg | `/artesano/manos-de-chordeleg` | 2 | Tarjeta de artesano en inicio, mapa, migas |
| Sombrero de paja toquilla | `/producto/1` | 3 | Catálogo, categoría Sombreros, destacados, mapa, anterior/siguiente |
| Jarrón de cerámica | `/producto/2` | 3 | Catálogo, categoría Cerámica, destacados, mapa, anterior/siguiente |
| Aretes de filigrana | `/producto/3` | 3 | Catálogo, categoría Joyería, destacados, mapa, anterior/siguiente |
| Macana de Gualaceo | `/producto/4` | 3 | Catálogo, categoría Textiles, mapa, anterior/siguiente |
| Taza de barro | `/producto/5` | 3 | Catálogo, categoría Cerámica, mapa, anterior/siguiente |
| Bolso de paja | `/producto/6` | 3 | Catálogo, categoría Accesorios, mapa, anterior/siguiente |
| Bufanda tejida artesanal | `/producto/7` | 3 | Catálogo, categoría Textiles, destacados, mapa, anterior/siguiente |
| Cinturón de cuero | `/producto/8` | 3 | Catálogo, categoría Accesorios, mapa, anterior/siguiente |
| Cartera artesanal | `/producto/9` | 3 | Catálogo, categoría Accesorios, destacados, mapa, anterior/siguiente |
| Pulsera de cuero trenzado | `/producto/10` | 3 | Catálogo, categoría Accesorios, destacados, mapa, anterior/siguiente |
| Plato decorativo de cerámica | `/producto/11` | 3 | Catálogo, categoría Cerámica, mapa, anterior/siguiente |

## Explicación de la organización
La navegación parte de Inicio como punto de entrada general. El menú y el pie permiten llegar a las secciones principales e informativas sin depender del recorrido previo. El catálogo funciona como nivel intermedio: desde él se accede a las categorías mediante la barra lateral y a cada producto mediante sus tarjetas. Las categorías agrupan los productos por tipo, mientras que las páginas individuales muestran la información detallada. Las páginas de artesanos se mantienen como una rama propia de segundo nivel y se abren desde la sección «Nuestros artesanos» del inicio. Las migas de pan ayudan a regresar a niveles anteriores y los enlaces anterior/siguiente facilitan recorrer los productos. El mapa del sitio reúne todos los destinos en una vista alternativa.
