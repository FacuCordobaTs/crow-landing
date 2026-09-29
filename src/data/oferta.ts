/**
 * Todo lo comercial y de contacto que la landing usa, en un solo lugar.
 * No hay precios: la propuesta se arma a medida de cada evento (por eso todos los llamados a la
 * acción llevan a hablar por WhatsApp).
 */

export const WHATSAPP_NUMERO = '543408681915'
export const WHATSAPP_VISIBLE = '+54 9 3408 68-1915'
export const URL_ADMIN = 'https://admin.crow.ar'
export const URL_CLIENTE = 'https://crow.ar'
export const DOMINIO_CLIENTE = 'crow.ar'

export function enlaceWhatsapp(texto = 'Hola! Quiero saber cómo funciona Crow para mi próximo evento.') {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`
}

/** Miles con punto, decimales con coma: el formato de plata de las apps (es-AR). Determinístico (sin ICU). */
function miles(n: number) {
  return Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

/** "$12.000": para paneles y reportes (el admin usa `minimumFractionDigits: 0`). */
export const pesos = (n: number) => `${n < 0 ? '−' : ''}$${miles(n)}`

/** "$ 12.000": el formato de plata del panel (`Intl` es-AR con moneda ARS y sin decimales: símbolo, espacio, número). */
export const pesosApp = (n: number) => `${n < 0 ? "−" : ""}$ ${miles(n)}`

/** "$ 12.000,00": el formato exacto del client (`formatMoneyArsExact`), con centavos y espacio después del $. */
export const pesosExactos = (n: number) => `${n < 0 ? '−' : ''}$\u00A0${miles(n)},${(Math.abs(n) % 1).toFixed(2).slice(2)}`

/** Enteros con separador de miles: "1.104". */
export const entero = (n: number) => miles(n)
