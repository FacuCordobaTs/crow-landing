/**
 * Ids únicos para los SVG de las réplicas. La misma pantalla puede aparecer varias veces en la
 * página (portada, historia, sección propia) y los `url(#id)` de gradientes o máscaras tienen que
 * apuntar cada uno a los suyos: si compartieran id y el primero quedara dentro de un bloque oculto,
 * los otros dejarían de pintarse.
 */
let cuenta = 0

export const crearUid = (base: string) => `${base}-${++cuenta}`
