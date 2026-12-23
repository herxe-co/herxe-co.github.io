// Planes: la página se paga en cuotas y aparte va una mensualidad de soporte. Valores en COP.
// Son valores de EJEMPLO: el precio final y las cuotas se acuerdan con cada cliente.
// cash: precio de la página pagando de contado, desde (más barato). price: precio total en cuotas (null = se cotiza).
// setup: cuota inicial (parte del precio). installments: cuántas cuotas mensuales para el resto.
// monthly: soporte, hosting y dominio al mes, desde.
// icon: emblema de js/ui/emblems.js. featured: el plan que se destaca con el color de la marca.

export const plans = Object.freeze([
  {
    id: 'presencia',
    icon: 'window',
    name: { es: 'Presencia', en: 'Presence' },
    short: { es: 'Página informativa o menú', en: 'Info site or menu' },
    text: {
      es: 'Página informativa, menú o catálogo para que te encuentren y te escriban al WhatsApp.',
      en: 'An informational site, menu or catalog so customers find you and message you on WhatsApp.',
    },
    cash: 800000,
    price: 900000,
    setup: 300000,
    installments: 3,
    monthly: 70000,
    quote: { es: 'el plan Presencia', en: 'the Presence plan' },
  },
  {
    id: 'negocio',
    icon: 'bag',
    featured: true,
    name: { es: 'Negocio', en: 'Business' },
    short: { es: 'Web con panel y pedidos', en: 'Site with panel and orders' },
    text: {
      es: 'Web con panel y base de datos: inventario, pedidos o reservas que manejas tú mismo.',
      en: 'A site with an admin panel and database: inventory, orders or bookings you manage yourself.',
    },
    cash: 1600000,
    price: 1800000,
    setup: 600000,
    installments: 6,
    monthly: 180000,
    quote: { es: 'el plan Negocio', en: 'the Business plan' },
  },
  {
    id: 'medida',
    icon: 'stack',
    name: { es: 'A medida', en: 'Custom' },
    short: { es: 'Sistemas y apps', en: 'Systems and apps' },
    text: {
      es: 'Sistemas grandes o con funciones especiales, pensados para cómo trabaja tu negocio.',
      en: 'Larger systems or special features, built around how your business works.',
    },
    cash: null,
    price: null,
    setup: null,
    installments: null,
    monthly: 250000,
    quote: { es: 'un sistema a medida', en: 'a custom system' },
  },
]);

export const planIncludes = Object.freeze([
  { es: 'Hosting y dominio .com registrado a tu nombre', en: 'Hosting and a .com domain registered in your name' },
  { es: 'Certificado de seguridad (el candado)', en: 'Security certificate (the padlock)' },
  { es: 'Copias de seguridad', en: 'Backups' },
  { es: 'Soporte por WhatsApp', en: 'WhatsApp support' },
  { es: 'Hasta 2 cambios pequeños al mes: textos, fotos o precios', en: 'Up to 2 small changes a month: text, photos or prices' },
]);

// Condiciones, al lado de lo incluido.
export const planTerms = Object.freeze([
  {
    title: { es: 'Sin permanencia', en: 'No long-term commitment' },
    text: { es: 'El soporte va mes a mes y lo cancelas cuando quieras, avisando con 30 días.', en: 'Support is month to month; cancel anytime with 30 days notice.' },
  },
  {
    title: { es: 'Pago anual: 12 por 10', en: 'Pay yearly: 12 for 10' },
    text: { es: 'Si pagas el soporte del año por adelantado, pagas 10 meses y recibes 12.', en: 'Pay a year of support upfront and get 12 months for the price of 10.' },
  },
  {
    title: { es: 'Valores de ejemplo', en: 'Sample prices' },
    text: { es: 'El precio, la cuota inicial y el número de cuotas se acuerdan contigo según lo que necesite tu negocio.', en: 'The price, down payment and number of installments are agreed with you based on what your business needs.' },
  },
]);
