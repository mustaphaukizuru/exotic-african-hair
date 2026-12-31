import { ICONOS } from './iconos.js'
import { ESTILOS, BOHO, EXTRAS, COLORES } from './datos.js'
const CLAVE = 'exotic-vista-previa'
const VALIDO = 2
const guardado = (() => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {} } catch { return {} } })()
if (guardado.v !== VALIDO) guardado.carrito = {}
export const S = { lang: guardado.lang || (navigator.language?.startsWith('es') ? 'es' : 'en'), citas: guardado.citas || [], carrito: guardado.carrito || {}, pagos: guardado.pagos || [], filtro: { q: 'todos', tipo: 'todos', tiempo: 0 }, res: null, wa: 'confirmacion', autos: guardado.autos || { confirmacion: 1, recordatorio: 1, resto: 1, cuidado: 1, aceite: 1, retiro: 1, resena: 0 } }
/** Everything stays in this browser. There is no server behind this preview. */
export const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify({ v: VALIDO, lang: S.lang, citas: S.citas, carrito: S.carrito, pagos: S.pagos, autos: S.autos })) } catch { /* private mode */ } }
export const t = (es, en) => (S.lang === 'es' ? es : en)
export const tt = (par) => (par ? par[S.lang === 'es' ? 0 : 1] : '')
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
export const ico = (n, c = '') => `<span class="ico ${c}" aria-hidden="true">${ICONOS[n] || ''}</span>`
export const dinero = (n) => (n < 0 ? '\u2212' : '') + 'MX$' + Math.abs(Math.round(n)).toLocaleString('en-US')
export const dura = (m) => { const h = Math.floor(m / 60), x = m % 60; return h ? `${h}\u00a0h${x ? `\u00a0${String(x).padStart(2, '0')}` : ''}` : `${x}\u00a0min` }
export const reloj = (m) => { const h = Math.floor(m / 60), x = String(m % 60).padStart(2, '0'); return S.lang === 'es' ? `${h}:${x}` : `${h % 12 || 12}:${x} ${h >= 12 ? 'PM' : 'AM'}` }
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const deIso = (s) => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c) }
export const fecha = (s, op = { weekday: 'long', day: 'numeric', month: 'long' }) => { const x = deIso(s).toLocaleDateString(S.lang === 'es' ? 'es-MX' : 'en-US', op); return x[0].toUpperCase() + x.slice(1) }
export const estilo = (n) => ESTILOS.find((e) => e.n === +n)
export const colorDe = (id) => COLORES.find((c) => c.id === id)
export const foto = (f, alt = '', c = '', eager = false) => `<img class="${c}" src="img/fotos/${f}.webp" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
/** Lowest price and shortest time, for cards. */
export const desde = (e) => (e.n === 2 ? { p: 3000, m: 180, d: 1 } : e.tam ? { p: Math.min(...e.tam.map((x) => x[1])), m: Math.min(...e.tam.map((x) => x[2])), d: 1 } : { p: e.precio, m: e.min, d: e.desde })
export const precioTxt = (e) => { if (e.conf) return t('Precio por confirmar', 'Price to confirm'); const x = desde(e); return `${x.d ? t('desde ', 'from ') : ''}${dinero(x.p)}` }
/** Price and minutes of a booking in progress, line by line. */
export function cuenta(r) {
  const e = estilo(r.estilo); if (!e) return { lineas: [], total: 0, min: 0 }
  let p = e.precio || 0, m = e.min || 0
  if (e.tam) { const x = e.tam.find((q) => q[0] === r.tam) || e.tam[e.def || 0]; p = x[1]; m = x[2] }
  if (e.n === 2) { const k = { bob: 0, hombro: 0, media: 1, cintura: 1, cadera: 2 }[r.largo] ?? 1; [p, m] = BOHO[r.fibra || 'sintetico'][r.tam || 'Medium'][k] }
  if ((e.n === 1 || e.n === 3) && r.puntas === 'rizadas') { p = 4500; m = 300 }
  const lineas = [{ t: tt(e.nom) + (r.tam ? ` · ${tamTxt(r.tam)}` : ''), p, conf: e.conf }]
  for (const x of EXTRAS) if (r.extras?.[x.id]) { p += x.precio; m += x.min; lineas.push({ t: tt(x.nom), p: x.precio, ej: x.ej }) }
  return { lineas, total: p, min: m, conf: e.conf }
}
export const tamTxt = (x) => (x === 'Hacia atrás' ? t('Hacia atrás', 'Straight back') : x)
export const anticipo = (total) => Math.round(total * 0.1)
export const folio = () => 'EX-' + Math.random().toString(36).slice(2, 6).toUpperCase()
export const aviso = (txt) => { const a = document.getElementById('aviso'); a.textContent = txt; a.classList.add('ver'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('ver'), 3200) }
