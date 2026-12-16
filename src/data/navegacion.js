// Navegación centralizada de Tienda Austro.
// Header, Footer y mapa del sitio consumen esta misma estructura.
export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Nosotros", href: "/nosotros" },
  { texto: "Contacto", href: "/contacto" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
];

export function esActivo(href, rutaActual) {
  const ruta = rutaActual.replace(/\/$/, "") || "/";
  if (href === "/") return ruta === "/";
  if (href === "/productos") {
    return ruta === "/productos" || ruta.startsWith("/producto/") || ruta.startsWith("/categoria/");
  }
  return ruta === href || ruta.startsWith(`${href}/`);
}
