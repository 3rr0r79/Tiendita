// =========================================================
// Tienda Austro · Datos de productos
// Diseño Web · Semana 8 · Sistemas de maquetación con Astro
// ---------------------------------------------------------
// Por ahora los productos viven en un arreglo de JavaScript.
// Más adelante vendrán de una base de datos o de una API.
// Precios en dólares, con IVA 15 % incluido.
// =========================================================

export const productos = [


    {
        id: 1,
        nombre: "Sombrero de paja toquilla",
        categoria: "Sombreros",
        precio: 45.0,
        imagen: "/img/sombrero.svg",
        descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
        destacado: true,
    },
    {
        id: 2,
        nombre: "Jarrón de cerámica",
        categoria: "Cerámica",
        precio: 28.5,
        imagen: "/img/jarron.svg",
        descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
        destacado: true,
    },
    {
        id: 3,
        nombre: "Aretes de filigrana",
        categoria: "Joyería",
        precio: 35.0,
        imagen: "/img/aretes.svg",
        descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
        destacado: true,
    },
    {
        id: 4,
        nombre: "Macana de Gualaceo",
        categoria: "Textiles",
        precio: 60.0,
        imagen: "/img/poncho.svg",
        descripcion: "Chal tejido con la técnica ancestral del ikat.",
        destacado: false,
    },
    {
        id: 5,
        nombre: "Taza de barro",
        categoria: "Cerámica",
        precio: 8.75,
        imagen: "/img/taza.svg",
        descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
        destacado: false,
    },
    {
        id: 6,
        nombre: "Bolso de paja",
        categoria: "Accesorios",
        precio: 22.0,
        imagen: "/img/bolso.svg",
        descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
        destacado: false,
    },

    //----------------------
    //3 PRODUCTOS NUEVOS
    //----------------------
    {
        id: 7,
        nombre: "Bufanda tejida artesanal",
        categoria: "Textiles",
        precio: 18.50,
        imagen: "/img/bufanda.svg",
        descripcion: "Bufanda tejida con diseño artesanal, ideal para complementar cualquier atuendo.",
        destacado: true,
    },
    {
        id: 8,
        nombre: "Cinturón de cuero",
        categoria: "Accesorios",
        precio: 24.00,
        imagen: "/img/cinturon.svg",
        descripcion: "Cinturón de estilo clásico elaborado en cuero, ideal para combinar con diferentes prendas.",
        destacado: false,
    },
    {
        id: 9,
        nombre: "Cartera artesanal",
        categoria: "Accesorios",
        precio: 35.00,
        imagen: "/img/cartera.svg",
        descripcion: "Cartera artesanal con diseño elegante, perfecta para el uso diario.",
        destacado: true,
    },
    {
        id: 10,
        nombre: "Pulsera de cuero trenzado",
        categoria: "Accesorios",
        precio: 12.50,
        imagen: "/img/pulsera.svg",
        descripcion: "Pulsera elaborada artesanalmente con cuero trenzado, un accesorio sencillo y resistente.",
        destacado: true,
    },
    {
        id: 11,
        nombre: "Plato decorativo de cerámica",
        categoria: "Cerámica",
        precio: 19.75,
        imagen: "/img/plato.svg",
        descripcion: "Plato decorativo de cerámica con motivos inspirados en la identidad cultural del Austro.",
        destacado: false,
    },
];
// Convierte un texto en un "slug" para usarlo como id o ruta:
// "Cerámica" → "ceramica" · "Joyería" → "joyeria"
export function crearSlug(texto) {
  return texto
    .normalize("NFD") // separa la tilde de la letra: "é" → "e" + "´"
    .replace(/[\u0300-\u036f]/g, "") // borra las tildes
    .toLowerCase()
    .replaceAll(" ", "-");
}

// Lista de categorías SIN repetir, sacada de los productos.
// new Set() elimina los duplicados: si agregas un producto con una
// categoría nueva, aparece sola en la barra lateral.
export const categorias = [...new Set(productos.map((p) => p.categoria))];