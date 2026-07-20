import {
  BuyerOrder,
  CategoryDef,
  Customer,
  DashOrder,
  FaqItem,
  FavSeller,
  LiveCard,
  Product,
  SalesRow,
} from './types';

export const initialProducts: Product[] = [
  { id: 'p1', name: 'Reloj Orient automático', category: 'Relojes', start: 70, min: 200, status: 'active', grad: 'green' },
  { id: 'p2', name: 'Pack cartas premium', category: 'Coleccionables', start: 10, min: 40, status: 'active', grad: 'orange' },
  { id: 'p3', name: 'Anillo de plata 925', category: 'Joyas', start: 50, min: 120, status: 'draft', grad: 'teal' },
  { id: 'p4', name: "Sneakers retro '90", category: 'Ropa', start: 30, min: 90, status: 'active', grad: 'gold' },
  { id: 'p5', name: 'Cuadro Altiplano', category: 'Arte', start: 120, min: 300, status: 'paused', grad: 'green2' },
];

export const cardData: LiveCard[] = [
  { id: 'r1', seller: 'Relojería Andina', init: 'RA', title: 'Relojes vintage y piezas raras', tag: 'RELOJES\nVINTAGE', grad: 'green', viewers: 342, start: 70, startLabel: 'Desde Bs 70', rep: '99.2%' },
  { id: 'r2', seller: 'PachaCards', init: 'PC', title: 'Cartas coleccionables — rip en vivo', tag: 'PACK\nRIPS', grad: 'teal', viewers: 128, start: 10, startLabel: 'Desde Bs 10', rep: '98.7%' },
  { id: 'r3', seller: 'Joyas del Sur', init: 'JS', title: 'Plata boliviana artesanal 925', tag: 'PLATA\n925', grad: 'orange', viewers: 89, start: 50, startLabel: 'Desde Bs 50', rep: '99.8%' },
  { id: 'r4', seller: 'TecnoExpress', init: 'TE', title: 'Gadgets y smartphones', tag: 'TECH\nBLITZ', grad: 'blue', viewers: 210, start: 100, startLabel: 'Desde Bs 100', rep: '97.9%' },
  { id: 'r5', seller: 'Vestir BO', init: 'VB', title: 'Moda urbana y sneakers', tag: 'STREET\nWEAR', grad: 'gold', viewers: 156, start: 30, startLabel: 'Desde Bs 30', rep: '98.1%' },
  { id: 'r6', seller: 'Arte Altiplano', init: 'AA', title: 'Cuadros y arte contemporáneo', tag: 'ARTE', grad: 'green2', viewers: 61, start: 120, startLabel: 'Desde Bs 120', rep: '100%' },
];

export const categoryData: CategoryDef[] = [
  { id: 'explorar', label: 'Explorar', c: '#1b8a5a' },
  { id: 'coleccion', label: 'Coleccionables', c: '#0f9b8e' },
  { id: 'relojes', label: 'Relojes & Joyas', c: '#ee6c2b' },
  { id: 'ropa', label: 'Ropa', c: '#e08a1e' },
  { id: 'tec', label: 'Tecnología', c: '#2f6bd6' },
  { id: 'arte', label: 'Arte', c: '#1f9d63' },
  { id: 'monedas', label: 'Monedas', c: '#b08300' },
  { id: 'hogar', label: 'Hogar', c: '#1b8a5a' },
];

export const faqData: FaqItem[] = [
  { q: '¿Cómo funciona una subasta en vivo?', a: 'El vendedor transmite en vivo y presenta cada lote. Pujá con un toque; cuando el cronómetro llega a cero, el mejor postor gana.' },
  { q: '¿Qué métodos de pago aceptan?', a: 'Pagos 100% seguros con Libélula: QR Simple, tarjeta de débito/crédito y billeteras móviles como Tigo Money.' },
  { q: '¿Cómo funciona el envío a mi ciudad?', a: '' },
  { q: '¿Puedo cancelar una puja?', a: '' },
];

export const buyerOrderData: BuyerOrder[] = [
  { title: 'Reloj vintage Orient', seller: 'Relojería Andina', price: 'Bs 480', date: '12 jul 2026', status: 'Entregado', grad: 'green', ok: true },
  { title: 'Pack cartas edición limitada', seller: 'PachaCards', price: 'Bs 220', date: '3 jul 2026', status: 'En camino', grad: 'teal', ok: false },
  { title: 'Anillo de plata 925', seller: 'Joyas del Sur', price: 'Bs 150', date: '28 jun 2026', status: 'Entregado', grad: 'orange', ok: true },
];

export const favSellersData: FavSeller[] = [
  { init: 'RA', seller: 'Relojería Andina', rep: '99.2%', grad: 'green', liveLabel: 'En vivo ahora' },
  { init: 'JS', seller: 'Joyas del Sur', rep: '99.8%', grad: 'orange', liveLabel: 'Próxima subasta: hoy 20:00' },
];

export function seedComments() {
  return [
    { u: 'carla_bo', t: '¡Hola a todos!' },
    { u: 'jose_m', t: 'Qué buena pieza esa' },
    { u: 'andrea_cbba', t: '¿Hacen envío a Cochabamba?' },
    { u: 'Vendedor', t: 'Sí, envío a todo el país 📦', seller: true },
    { u: 'lucho_23', t: 'Pujo Bs 70' },
  ];
}

export function seedSellerComments() {
  return [
    { u: 'marce_bo', t: '¡Hola! ¿qué subastás hoy?' },
    { u: 'ale_scz', t: 'Buenísimo, esperando 👀' },
    { u: 'rocio_t', t: '¿Hacés envío a Santa Cruz?' },
  ];
}

// ---- dashboard-only mock data ----

export const dashOrderData: DashOrder[] = [
  { id: '#SM-10482', product: 'Reloj Orient automático', buyer: 'rocio_t', amount: 'Bs 220', method: 'QR Simple', status: 'Verificado', verified: true, date: '12 jul 2026 · 21:04', grad: 'green' },
  { id: '#SM-10481', product: 'Pack cartas premium', buyer: 'david_lp', amount: 'Bs 180', method: 'Tarjeta', status: 'Pendiente', verified: false, date: '12 jul 2026 · 20:47', grad: 'orange' },
  { id: '#SM-10479', product: 'Anillo de plata 925', buyer: 'marce_bo', amount: 'Bs 150', method: 'Tigo Money', status: 'Verificado', verified: true, date: '11 jul 2026 · 19:58', grad: 'teal' },
  { id: '#SM-10477', product: "Sneakers retro '90", buyer: 'ale_scz', amount: 'Bs 95', method: 'QR Simple', status: 'Pendiente', verified: false, date: '11 jul 2026 · 19:22', grad: 'gold' },
  { id: '#SM-10475', product: 'Cuadro Altiplano', buyer: 'carla_bo', amount: 'Bs 310', method: 'Tarjeta', status: 'Verificado', verified: true, date: '10 jul 2026 · 22:10', grad: 'green2' },
  { id: '#SM-10474', product: 'Pack cartas premium', buyer: 'rocio_t', amount: 'Bs 140', method: 'QR Simple', status: 'Verificado', verified: true, date: '10 jul 2026 · 21:36', grad: 'orange' },
];

export const salesData: SalesRow[] = [
  { user: 'rocio_t', init: 'RT', date: '12 jul', time: '21:04', product: 'Reloj Orient automático', amount: 'Bs 220', confirm: 'Verificado', ok: true, grad: 'green' },
  { user: 'carla_bo', init: 'CO', date: '10 jul', time: '22:10', product: 'Cuadro Altiplano', amount: 'Bs 310', confirm: 'Verificado', ok: true, grad: 'green2' },
  { user: 'marce_bo', init: 'MB', date: '11 jul', time: '19:58', product: 'Anillo de plata 925', amount: 'Bs 150', confirm: 'Verificado', ok: true, grad: 'teal' },
  { user: 'david_lp', init: 'DL', date: '12 jul', time: '20:47', product: 'Pack cartas premium', amount: 'Bs 180', confirm: 'Pendiente', ok: false, grad: 'orange' },
  { user: 'ale_scz', init: 'AS', date: '11 jul', time: '19:22', product: "Sneakers retro '90", amount: 'Bs 95', confirm: 'Pendiente', ok: false, grad: 'gold' },
  { user: 'rocio_t', init: 'RT', date: '10 jul', time: '21:36', product: 'Pack cartas premium', amount: 'Bs 140', confirm: 'Verificado', ok: true, grad: 'green' },
  { user: 'marce_bo', init: 'MB', date: '8 jul', time: '20:03', product: 'Reloj Orient automático', amount: 'Bs 260', confirm: 'Verificado', ok: true, grad: 'teal' },
];

export const initialCustomers: Customer[] = [
  {
    id: 'rocio', name: 'Rocío Terán', handle: 'rocio_t', init: 'RT', spend: 'Bs 3.240', orders: 18, since: '2023', grad: 'green', preview: 'Gracias! ¿cuándo es la próxima?',
    tx: [
      { product: 'Reloj Orient automático', amount: 'Bs 220', date: '12 jul 2026', status: 'Verificado', grad: 'green' },
      { product: 'Pack cartas premium', amount: 'Bs 180', date: '28 jun 2026', status: 'Verificado', grad: 'orange' },
      { product: 'Anillo de plata 925', amount: 'Bs 150', date: '14 jun 2026', status: 'Verificado', grad: 'teal' },
    ],
    msgs: [
      { me: false, t: 'Hola! Felicidades por el reloj 🎉', time: '10:32' },
      { me: true, t: 'Gracias Rocío! Te lo despacho hoy mismo por Correo Boliviano.', time: '10:34' },
      { me: false, t: 'Genial. ¿Cuándo es tu próxima subasta?', time: '10:35' },
    ],
  },
  {
    id: 'david', name: 'David López', handle: 'david_lp', init: 'DL', spend: 'Bs 2.180', orders: 12, since: '2024', grad: 'orange', preview: 'Perfecto, quedo atento',
    tx: [
      { product: 'Pack cartas premium', amount: 'Bs 180', date: '12 jul 2026', status: 'Pendiente', grad: 'orange' },
      { product: "Sneakers retro '90", amount: 'Bs 95', date: '2 jul 2026', status: 'Verificado', grad: 'gold' },
    ],
    msgs: [
      { me: false, t: 'Ya hice el pago por QR, te paso captura', time: '09:10' },
      { me: true, t: 'Recibido, apenas lo confirme la pasarela te aviso 👍', time: '09:12' },
      { me: false, t: 'Perfecto, quedo atento', time: '09:13' },
    ],
  },
  {
    id: 'marce', name: 'Marcela Balcázar', handle: 'marce_bo', init: 'MB', spend: 'Bs 1.960', orders: 9, since: '2024', grad: 'teal', preview: '¿Hacés envío a Cochabamba?',
    tx: [{ product: 'Anillo de plata 925', amount: 'Bs 150', date: '11 jul 2026', status: 'Verificado', grad: 'teal' }],
    msgs: [
      { me: false, t: '¿Hacés envío a Cochabamba?', time: '18:40' },
      { me: true, t: 'Sí, a todo el país. Llega en 2-3 días hábiles.', time: '18:45' },
    ],
  },
  {
    id: 'ale', name: 'Alejandro Suárez', handle: 'ale_scz', init: 'AS', spend: 'Bs 1.240', orders: 7, since: '2025', grad: 'gold', preview: 'Gracias por el descuento!',
    tx: [{ product: "Sneakers retro '90", amount: 'Bs 95', date: '11 jul 2026', status: 'Pendiente', grad: 'gold' }],
    msgs: [
      { me: true, t: 'Te dejé un cupón para tu próxima compra 🎁', time: '12:01' },
      { me: false, t: 'Gracias por el descuento!', time: '12:20' },
    ],
  },
  {
    id: 'carla', name: 'Carla Ortiz', handle: 'carla_bo', init: 'CO', spend: 'Bs 980', orders: 5, since: '2025', grad: 'green2', preview: 'Me encantó el cuadro 😍',
    tx: [{ product: 'Cuadro Altiplano', amount: 'Bs 310', date: '10 jul 2026', status: 'Verificado', grad: 'green2' }],
    msgs: [
      { me: false, t: 'Me encantó el cuadro 😍', time: '20:15' },
      { me: true, t: 'Qué alegría! Gracias por confiar en Relojería Andina.', time: '20:30' },
    ],
  },
];
