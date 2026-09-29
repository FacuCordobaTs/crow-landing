import QRCode from 'qrcode'

/**
 * QR real (escaneable) generado en el build, sin JavaScript en el navegador. Mismo formato que el
 * client: nivel de corrección M, oscuro #09090b sobre blanco y 4 módulos de zona de silencio
 * (client/src/components/qr-block.tsx). El texto es un token de ejemplo, no una entrada verdadera.
 */
export function qrSvg(texto: string) {
  const qr = QRCode.create(texto, { errorCorrectionLevel: 'M' })
  const n = qr.modules.size
  const datos = qr.modules.data as unknown as ArrayLike<number>
  let d = ''
  for (let y = 0; y < n; y++) {
    let x = 0
    while (x < n) {
      if (!datos[y * n + x]) { x++; continue }
      let ancho = 1
      while (x + ancho < n && datos[y * n + x + ancho]) ancho++
      d += `M${x + 4} ${y + 4}h${ancho}v1h-${ancho}z`
      x += ancho
    }
  }
  return { d, lado: n + 8 }
}
