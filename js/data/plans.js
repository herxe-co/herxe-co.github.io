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

// Cómo se paga, en tres pasos (va arriba de los planes).
export const planSteps = Object.freeze([
  {
    title: { es: 'Pagas de contado o das la cuota inicial', en: 'Pay in full or make a down payment' },
    text: {
      es: 'De contado sale más barato. Si prefieres cuotas, das una parte para empezar a diseñarla y construirla.',
      en: 'Paying in full costs less. If you prefer installments, you pay a part so we can start designing and building it.',
    },
  },
  {
    title: { es: 'Publicamos tu página', en: 'We publish your site' },
    text: {
      es: 'En 1 a 3 semanas, con tu dominio y hasta 2 rondas de ajustes incluidas.',
      en: 'In 1 to 3 weeks, on your domain, with up to 2 rounds of changes included.',
    },
  },
  {
    title: { es: 'La página es tuya', en: 'The site is yours' },
    text: {
      es: 'De contado, desde el primer día; en cuotas, al pagar la última. Aparte va el soporte mensual.',
      en: 'Paid in full, from day one; in installments, after the last one. Monthly support is separate.',
    },
  },
]);

// Condiciones, al lado de lo incluido.
export const planTerms = Object.freeze([
  {
    title: { es: 'Soporte mínimo 6 meses', en: '6-month minimum support' },
    text: { es: 'Después sigues mes a mes y puedes cancelarlo avisando con 30 días.', en: 'After that it is month to month; cancel with 30 days notice.' },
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
