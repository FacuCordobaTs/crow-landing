/**
 * El evento de ejemplo que recorre toda la landing. Es inventado: los nombres, cifras y ventas son
 * datos de muestra para mostrar las pantallas, no métricas de una productora real.
 * La historia es una sola: Nocturna publica «Aurora», Lucía compra su entrada y un fernet desde el
 * celular, entra por la puerta con un QR, retira en la barra sin fila y, al final, el reporte cierra.
 */

export const PRODUCTORA = { nombre: 'Nocturna', iniciales: 'NO' }

export const EVENTO = {
  id: 'evt_aurora',
  nombre: 'Aurora',
  slug: 'aurora',
  /** `formatEventDay` del client en mayúsculas (la app lo pinta con `uppercase`). */
  dia: 'sáb, 24 oct',
  fechaLarga: '24 de octubre de 2026',
  fechaEncabezado: '24 de octubre de 2026',
  lugar: 'Salón Mirador',
  puertas: '23:00',
  estado: 'En venta',
}

export type TipoEntrada = {
  id: string
  nombre: string
  precio: number
  cupo: number
  vendidas: number
  /** Ventana de ingreso (`formatAdmissionWindow`): sólo los tipos que la tienen. */
  ingreso?: string
}

export const ENTRADAS: TipoEntrada[] = [
  { id: 'early', nombre: 'Early', precio: 9000, cupo: 200, vendidas: 180, ingreso: 'Ingreso hasta el 25/10/2026 01:00 (hora Argentina)' },
  { id: 'general', nombre: 'General', precio: 14000, cupo: 800, vendidas: 520 },
  { id: 'vip', nombre: 'VIP', precio: 26000, cupo: 200, vendidas: 112 },
]

export type Consumo = {
  id: string
  nombre: string
  precio: number
  tipo: 'GLASS' | 'BOTTLE'
  categoria: string
  /** Ilustración de la tarjeta (ver replicas/cliente/Bebida.astro). */
  arte: 'fernet' | 'gin' | 'aperol' | 'cranberry' | 'cerveza' | 'botella-fernet' | 'botella-gin' | 'champagne' | 'botella-vodka'
}

export const TRAGOS: Consumo[] = [
  { id: 'gin', nombre: 'Gin Tonic', precio: 7500, tipo: 'GLASS', categoria: 'Clásicos', arte: 'gin' },
  { id: 'fernet', nombre: 'Fernet con Coca', precio: 6500, tipo: 'GLASS', categoria: 'Clásicos', arte: 'fernet' },
  { id: 'aperol', nombre: 'Aperol Spritz', precio: 8000, tipo: 'GLASS', categoria: 'Clásicos', arte: 'aperol' },
  { id: 'cranberry', nombre: 'Vodka Cranberry', precio: 7000, tipo: 'GLASS', categoria: 'Clásicos', arte: 'cranberry' },
]

export const BOTELLAS: Consumo[] = [
  { id: 'b-fernet', nombre: 'Fernet 750 ml', precio: 58000, tipo: 'BOTTLE', categoria: 'Botellas', arte: 'botella-fernet' },
  { id: 'b-gin', nombre: 'Gin premium', precio: 92000, tipo: 'BOTTLE', categoria: 'Botellas', arte: 'botella-gin' },
  { id: 'b-champagne', nombre: 'Champagne brut', precio: 84000, tipo: 'BOTTLE', categoria: 'Botellas', arte: 'champagne' },
  { id: 'b-vodka', nombre: 'Vodka 700 ml', precio: 64000, tipo: 'BOTTLE', categoria: 'Botellas', arte: 'botella-vodka' },
]

/** Quien compra en la historia. */
export const COMPRADORA = {
  nombre: 'Lucía Benítez',
  primerNombre: 'Lucía',
  email: 'lucia.benitez@mail.com',
  telefono: '341 555-0182',
}

/** El pedido de la historia: 2 General + 1 VIP + 2 Gin Tonic (5 ítems). */
export const CARRITO = {
  entradas: { general: 2, vip: 1 } as Record<string, number>,
  consumos: { gin: 2 } as Record<string, number>,
}
export const CARRITO_ITEMS = 5
export const CARRITO_TOTAL = 2 * 14000 + 26000 + 2 * 7500

export const ALIAS = 'nocturna.aurora.k7q2m'

/* ─────────────────────────────────────────────────────────────────────────────
   Panel de la productora (admin). Todo inventado, coherente entre pantallas.
   ───────────────────────────────────────────────────────────────────────────── */

/** Resumen «En venta» (una semana antes): 812 vendidas de 1.200, con los costos cargados. */
export const RESUMEN = {
  vendidas: 812,
  capacidad: 1200,
  recaudado: 11812000,
  /** Entradas que hacen falta para cubrir costos (`~N` en el resumen). */
  equilibrio: 1030,
}

export const PROMOTORES = [
  { nombre: 'Carla Fernández', telefono: '341 555-0143', entradas: 148, consumos: 176, recaudado: 3472000 },
  { nombre: 'Mateo Ruiz', telefono: '341 555-0177', entradas: 119, consumos: 88, recaudado: 2418000 },
  { nombre: 'Sofía Luna', telefono: '341 555-0129', entradas: 86, consumos: 41, recaudado: 1592000 },
]

export const ASISTENTES = [
  { n: 812, nombre: 'Lucía Benítez', tipo: 'General', estado: 'emitida', correo: 'lucia@example.com', origen: 'Web' },
  { n: 811, nombre: 'Tomás Herrera', tipo: 'VIP', estado: 'emitida', correo: 'tomas.h@example.com', origen: 'Promotor · Carla Fernández' },
  { n: 810, nombre: 'Julieta Ríos', tipo: 'Early', estado: 'emitida', correo: 'juli.rios@example.com', origen: 'Web' },
  { n: 809, nombre: 'Martín Aguirre', tipo: 'General', estado: 'emitida', correo: 'martin.a@example.com', origen: 'Promotor · Mateo Ruiz' },
  { n: 808, nombre: 'Agustina Paz', tipo: 'General', estado: 'emitida', correo: 'agus.paz@example.com', origen: 'Directa' },
  { n: 807, nombre: 'Nicolás Sosa', tipo: 'VIP', estado: 'emitida', correo: 'nico.sosa@example.com', origen: 'Web' },
]

export const BARRAS = [
  { nombre: 'Principal', general: true, productos: 8, personas: 3, insumos: 6, ventas: 2911000 },
  { nombre: 'VIP', general: false, productos: 6, personas: 2, insumos: 5, ventas: 1598500 },
  { nombre: 'Terraza', general: false, productos: 5, personas: 2, insumos: 4, ventas: 1361000 },
]

/**
 * Menú del evento: el mismo catálogo que ve el invitado y el que vende la barra (tragos + botellas),
 * con el precio base del catálogo global, el precio para este evento y lo que alcanza con el stock.
 */
const PRECIO_BASE: Record<string, number> = {
  gin: 7000, fernet: 6000, aperol: 8000, cranberry: 7000,
  'b-fernet': 55000, 'b-gin': 92000, 'b-champagne': 80000, 'b-vodka': 62000,
}
const ALCANZA: Record<string, string> = {
  gin: '~640 tragos', fernet: '~820 tragos', aperol: '~310 tragos', cranberry: '~405 tragos',
  'b-fernet': '~24 botellas', 'b-gin': '~26 botellas', 'b-champagne': '~14 botellas', 'b-vodka': '~18 botellas',
}
export const MENU_EVENTO = [...TRAGOS, ...BOTELLAS].map((p) => ({
  nombre: p.nombre,
  base: PRECIO_BASE[p.id],
  precio: p.precio,
  alcanza: ALCANZA[p.id],
  activo: true,
}))

/** Stock de insumos: lo que hay y para cuántos tragos alcanza. */
export const STOCK = [
  { nombre: 'Fernet 750 ml', tenes: 24, alcanza: '~820 tragos' },
  { nombre: 'Gin', tenes: 26, alcanza: '~640 tragos' },
  { nombre: 'Aperol', tenes: 12, alcanza: '~310 tragos' },
  { nombre: 'Vodka 700 ml', tenes: 18, alcanza: '~405 tragos' },
  { nombre: 'Champagne brut', tenes: 14, alcanza: null },
]

export const EQUIPO = {
  barra: [
    { nombre: 'Bruno Acosta', barra: 'Principal' },
    { nombre: 'Camila Ledesma', barra: 'Principal' },
    { nombre: 'Franco Duarte', barra: 'VIP' },
    { nombre: 'Ana Molina', barra: 'Terraza' },
  ],
  seguridad: [{ nombre: 'Gonzalo Pereyra' }, { nombre: 'Diego Sandoval' }, { nombre: 'Rocío Vera' }],
  promotores: PROMOTORES.map((p) => ({ nombre: p.nombre })),
}

/** «En vivo» (la noche del evento). */
export const EN_VIVO = {
  total: 19436500,
  adentro: 812,
  vendidas: 1104,
  ventasHora: 148,
  barraTotal: 3184500,
  critico: [
    { nombre: 'Fernet', tragos: 8 },
    { nombre: 'Gin', tragos: 11 },
  ],
  actividad: [
    { hora: '01:14', detalle: '2× Gin Tonic, 1× Fernet con Coca', monto: 21500 },
    { hora: '01:14', detalle: '1× Aperol Spritz', monto: 8000 },
    { hora: '01:13', detalle: '3× Fernet con Coca', monto: 19500 },
    { hora: '01:12', detalle: '1× Champagne brut', monto: 84000 },
    { hora: '01:11', detalle: '2× Vodka Cranberry, 2× Gin Tonic', monto: 29000 },
    { hora: '01:10', detalle: '4× Fernet con Coca', monto: 26000 },
    { hora: '01:09', detalle: '1× Gin Tonic', monto: 7500 },
    { hora: '01:08', detalle: '2× Aperol Spritz', monto: 16000 },
  ],
}

/** Reporte de cierre (congelado al cerrar el evento). */
export const CIERRE = {
  netoReal: 12712000,
  netoProyectado: 11400000,
  entradas: 16252000,
  barra: 5870500,
  bruto: 22122500,
  gastosOperativos: 7480000,
  mercaderia: 1930500,
  sobrante: 842000,
  merma: 96500,
  origen: { entradas: 16252000, tragos: 5312000, saldo: 558500, total: 22122500 },
  metodos: [
    { nombre: 'Mercado Pago', monto: 12480000 },
    { nombre: 'Transferencia', monto: 6840000 },
    { nombre: 'Efectivo', monto: 2234500 },
    { nombre: 'Tarjeta', monto: 568000 },
  ],
  saldoConsumos: 412000,
  cajas: [
    { puesto: 'Principal', esperado: 1184000, contado: 1184000 },
    { puesto: 'VIP', esperado: 612000, contado: 606500 },
    { puesto: 'Terraza', esperado: 438500, contado: 441000 },
  ],
  pendiente: { monto: 214500, cantidad: 31 },
  /** Ventas por hora (00:00 a 23:00), en miles de pesos. */
  porHora: [420, 980, 1320, 1050, 460, 120, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 90, 220, 340, 610, 980, 1240],
  top: [
    { nombre: 'Fernet con Coca', unidades: 262, monto: 1703000 },
    { nombre: 'Gin Tonic', unidades: 214, monto: 1605000 },
    { nombre: 'Aperol Spritz', unidades: 118, monto: 944000 },
    { nombre: 'Vodka Cranberry', unidades: 96, monto: 672000 },
    { nombre: 'Champagne brut', unidades: 9, monto: 756000 },
  ],
  barras: [
    { nombre: 'Principal', ventas: 486, monto: 2911000 },
    { nombre: 'VIP', ventas: 214, monto: 1598500 },
    { nombre: 'Terraza', ventas: 226, monto: 1361000 },
  ],
  promotores: [
    { nombre: 'Carla Fernández', entradas: 236, consumos: 312, monto: 6184000 },
    { nombre: 'Mateo Ruiz', entradas: 188, consumos: 141, monto: 4602000 },
    { nombre: 'Sofía Luna', entradas: 141, consumos: 87, monto: 3117000 },
  ],
}

/** POS de la barra (una venta en curso). */
export const POS = {
  cajero: 'Bruno Acosta',
  barra: 'Principal',
  carrito: [
    { nombre: 'Gin Tonic', precio: 7500, cantidad: 2 },
    { nombre: 'Fernet con Coca', precio: 6500, cantidad: 1 },
  ],
  historial: [
    { hora: '01:12', total: 29000, medio: 'Mercado Pago' },
    { hora: '01:10', total: 26000, medio: 'Efectivo' },
    { hora: '01:09', total: 7500, medio: 'Tarjeta' },
    { hora: '01:08', total: 16000, medio: 'Saldo' },
    { hora: '01:06', total: 13000, medio: 'Efectivo' },
  ],
}
