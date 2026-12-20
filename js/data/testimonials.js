// Opiniones REALES de clientes. Mientras la lista esté vacía, la sección no se muestra.
//
// Para agregar una, copia este formato (con permiso de la persona para publicarla):
//
//   {
//     name: 'Nombre Apellido',
//     role: { es: 'Dueña de Panadería La Esquina', en: 'Owner, La Esquina Bakery' },
//     quote: {
//       es: 'Lo que dijo el cliente, con sus palabras.',
//       en: 'The same quote translated to English.',
//     },
//     project: 'Página web',   // opcional: qué se le hizo
//     logo: 'assets/clients/negocio.webp', // opcional: logo cuadrado del negocio (si no hay, se ve la inicial)
//   },

export const testimonials = Object.freeze([
  {
    // Resumen de lo que el equipo de la tienda le ha dicho a Iván sobre su web.
    name: 'Vivap',
    logo: 'assets/clients/vivap.webp',
    role: { es: 'Tienda', en: 'Store' },
    quote: {
      es: 'Antes llevábamos todo en Excel y era tedioso. Ahora solo entramos, registramos y listo. La web es fácil de usar y nos facilitó la vida.',
      en: 'We used to keep everything in Excel and it was tedious. Now we just log in, record it and that’s it. The web is easy to use and made our lives easier.',
    },
    project: { es: 'web de ventas e inventario', en: 'sales and inventory web' },
  },
]);
