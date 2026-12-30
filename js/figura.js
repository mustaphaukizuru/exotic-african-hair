// Live preview for the booking: a head from behind whose braids change with size, length, color, ends and skin tone.
// Every braid is three strokes (edge, body, chevrons), so the picture redraws at once even on a slow phone.
const r = (n) => Math.round(n * 10) / 10, lerp = (a, b, t) => a + (b - a) * t
const mix = (h, k) => '#' + [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16); return Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0') }).join('')
const FIN = { bob: 600, hombro: 730, media: 900, cintura: 1050, cadera: 1190 }
const CUANTAS = { Mini: 31, Small: 27, Smedium: 23, Medium: 19, 'Med large': 16, Large: 15, Jumbo: 11 }
let uid = 0
export function figura({ tam = 'Medium', largo = 'media', color = '#1B1412', color2 = null, puntas = 'selladas', piel = '#8D5636', tipo = 'trenzas', ropa = '#8E1B3F', fondo = '#F6EBD9' } = {}) {
  const id = 'f' + uid++, n = CUANTAS[tam] || 19, w = 470 / n * 1.12, fin = FIN[largo] || 900, y0 = 392, edge = mix(color, -0.55), hi = mix(color, 0.26), base = color2 || color, luz = [1, 3, 5].reduce((a, i) => a + parseInt(color.slice(i, i + 2), 16), 0) < 190, veta = luz ? mix(color, 0.24) : edge
  let atras = '', frente = '', fx = ''
  const una = (i, capa) => {
    const u = n === 1 ? 0 : (i / (n - 1)) * 2 - 1, abre = fin > 700 ? 292 : 238, x0 = 500 + u * (capa ? 186 : 208), x1 = 500 + u * (capa ? abre * 0.92 : abre), y = y0 + (capa ? 26 : -40) + Math.sqrt(Math.max(0, 1 - u * u)) * 74, f = fin - Math.abs(u) * 46 + ((i * 37) % 29) - 14
    const P = Array.from({ length: 19 }, (_, k) => { const t = k / 18; return [lerp(x0, x1, t ** 0.7) + Math.sin(t * 4.4 + i) * 4 * t, lerp(y, f, t)] })
    const d = 'M' + P.map((p) => p.map(r).join(' ')).join('L')
    // chevrons (braids) or slanted lines (twists and locs)
    let c = ''; const paso = w * 0.62, tot = f - y
    for (let s = paso; s < tot - 4; s += paso) { const t = s / tot, k = Math.min(17, Math.floor(t * 18)), q = t * 18 - k, x = lerp(P[k][0], P[k + 1][0], q), yy = y + s, h = w * 0.4; c += tipo === 'trenzas' || tipo === 'cornrows' || tipo === 'crochet' ? `M${r(x - h)} ${r(yy - h * 0.72)}L${r(x)} ${r(yy + h * 0.2)}L${r(x + h)} ${r(yy - h * 0.72)}` : `M${r(x - h)} ${r(yy + h * 0.62)}L${r(x + h)} ${r(yy - h * 0.62)}` }
    let o = `<path d="${d}" stroke="${edge}" stroke-width="${r(w)}"/><path d="${d}" stroke="url(#${id})" stroke-width="${r(w * 0.8)}"/><path d="${c}" stroke="${veta}" stroke-width="${r(w * 0.11)}" opacity=".85"/>`
    const [ex, ey] = P[18]
    if (puntas === 'rizadas') { const a = w * 0.62, dir = i % 2 ? 1 : -1; for (const [q, s] of [[-0.25, 1], [0.25, -1]]) { let k = `M${r(ex + q * w)} ${r(ey - 6)}`; for (let j = 0; j < 3; j++) k += `q${r(a * dir * s * (j % 2 ? -1 : 1))} ${r(w * 0.7 + 8)} 0 ${r(w * 1.3 + 14)}`; o += `<path d="${k}" stroke="${mix(base, -0.12)}" stroke-width="${r(w * 0.3 + 2)}"/>` } }
    if (puntas === 'cuentas') for (let j = 0; j < 3; j++) fx += `<circle cx="${r(ex)}" cy="${r(ey - 4 + j * w * 0.62)}" r="${r(w * 0.36)}" fill="${['#E0A526', '#FFFDF9', '#8E1B3F'][(i + j) % 3]}" stroke="#20120E" stroke-width="1.4"/>`
    return o
  }
  for (let i = 0; i < n; i++) { atras += una(i, 0); frente += una(i, 1) }
  // crown with its partings
  let rayas = ''; const filas = Math.round(n / 2.6) + 2
  for (let j = 1; j <= filas; j++) { const v = j / filas; rayas += `M${r(500 - 205 * Math.sin(Math.acos(Math.max(-1, 1 - v * 1.25))))} ${r(118 + v * 285)}Q500 ${r(118 + v * 285 + 78 * v)} ${r(500 + 205 * Math.sin(Math.acos(Math.max(-1, 1 - v * 1.25))))} ${r(118 + v * 285)}` }
  for (let i = 1; i < n * 0.62; i++) { const u = (i / (n * 0.62)) * 2 - 1; rayas += `M${r(500 + u * 40)} 104Q${r(500 + u * 210)} 210 ${r(500 + u * 208)} 470` }
  return `<svg viewBox="0 60 1000 1200" role="img" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${fin}"><stop offset=".32" stop-color="${color}"/><stop offset=".82" stop-color="${base}"/></linearGradient><clipPath id="${id}c"><path d="M292 330A208 236 0 0 1 708 330L708 420Q500 560 292 420Z"/></clipPath></defs>
<path d="M404 560H596L612 800H388Z" fill="${piel}"/><path d="M30 1300C40 1000 170 880 392 822Q500 900 608 822C830 880 960 1000 970 1300Z" fill="${ropa}"/><path d="M392 822Q500 900 608 822L596 780H404Z" fill="${piel}"/><ellipse cx="287" cy="372" rx="21" ry="44" fill="${piel}"/><ellipse cx="713" cy="372" rx="21" ry="44" fill="${piel}"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${atras}</g><path d="M292 330A208 236 0 0 1 708 330L708 420Q500 560 292 420Z" fill="${color}"/><g clip-path="url(#${id}c)"><path d="${rayas}" fill="none" stroke="${piel}" stroke-width="4.4"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round">${frente}</g>${fx}<path d="M352 214Q420 138 516 132" fill="none" stroke="${hi}" stroke-width="10" stroke-linecap="round" opacity=".5"/></svg>`
}
