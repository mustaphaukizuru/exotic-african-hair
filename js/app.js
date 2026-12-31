import { LINKS } from './datos.js'
import { S, t, tt, ico, guardar, aviso } from './util.js'
import * as V from './vistas.js'
import * as B from './reserva.js'
import { panel, mueveDia, irA, TABS } from './panel.js'
import { inicio, salon, cabecera, pie, lengua, REDES_L, redIco } from './sitio.js'
import { blog } from './blog.js'
import { anima, cambia } from './movimiento.js'
import { boton } from './whatsapp.js'
import { pagar, iniciar, ACCIONES } from './pagos.js'
const $ = (q, d = document) => d.querySelector(q)
const PRIN = () => [['', 'House', t('Inicio', 'Home')], ['estilos', 'LayoutGrid', t('Estilos', 'Styles')], ['reservar', 'CalendarPlus', t('Reservar', 'Book')], ['tienda', 'ShoppingBag', t('Tienda', 'Shop')], ['cita', 'Ticket', t('Mi cita', 'My booking')]] // always five
const MAS = () => [['cartel', 'Images', t('Cartel de estilos', 'Style poster')], ['lista', 'ReceiptText', t('Lista de precios', 'Price list')], ['cuidado', 'Droplets', t('Aceite y cuidado', 'Oil and care')], ['blog', 'Newspaper', 'Blog'], ['salon', 'Armchair', t('El salón', 'The salon')], ['carrito', 'ShoppingCart', t('Mi pedido', 'My order')]]
const ruta = () => location.hash.replace(/^#\/?/, '').split('/')
const item = ([h, i, n], act) => `<a href="#/${h}" ${act === h.split('/')[0] ? 'aria-current="page"' : ''}>${ico(i)}<span>${n}</span></a>`
function marco(act, tab) {
  const panel = act === 'panel', cinco = (L, es) => L.map(([h, i, n]) => `<a href="#/${h}" class="${h === 'reservar' ? 'centro' : ''}" ${es(h) ? 'aria-current="page"' : ''}>${ico(i)}<span>${n}</span></a>`).join(''), T = TABS().map(([id, i, n]) => ['panel/' + id, i, n])
  $('#cinta').innerHTML = `${t('Vista previa de diseño. No es el sitio oficial, no cobra y no guarda datos.', 'Design preview. Not the official site: it charges nothing and stores no data.')} <a href="https://mustaphaukizuru.com" target="_blank" rel="noopener">Mustapha Ukizuru</a>`
  $('#arriba').innerHTML = cabecera(act); $('#abajo').innerHTML = panel ? cinco(T, (h) => h === 'panel/' + tab) : cinco(PRIN(), (h) => h === act)
  $('#hoja').innerHTML = `<div class="hoja-c"><button class="ib hoja-x" data-a="menu" aria-label="${t('Cerrar menú', 'Close menu')}">${ico('X')}</button><nav aria-label="${t('Principal', 'Main')}">${PRIN().map((x) => item(x, act)).join('')}</nav><nav aria-label="${t('Más', 'More')}">${MAS().map((x) => item(x, act)).join('')}</nav><nav class="fuera" aria-label="${t('Contacto', 'Contact')}">${REDES_L().map(([id, n, h]) => `<a href="${h}" target="_blank" rel="noopener">${redIco(id)}<span>${n}</span></a>`).join('')}<a href="${LINKS.mapa}" target="_blank" rel="noopener">${ico('MapPin')}<span>${t('Cómo llegar', 'Directions')}</span></a><a href="${LINKS.tel}">${ico('Phone')}<span>${t('Llamar', 'Call')}</span></a></nav><nav aria-label="${t('Equipo', 'Team')}">${item(['panel/agenda', 'LayoutDashboard', t('Panel del salón', 'Salon panel')], act)}</nav>${lengua()}</div>`
  $('#lado').innerHTML = panel ? `<a class="logo" href="#/panel/agenda"><img src="img/logo/horizontal-oscuro.svg" alt="Exotic & African Hair" width="196" height="100"></a><nav aria-label="${t('Panel del salón', 'Salon panel')}">${T.map(([h, i, n]) => `<a href="#/${h}" ${h === 'panel/' + tab ? 'aria-current="page"' : ''}>${ico(i)}<span>${n}</span></a>`).join('')}</nav><nav aria-label="${t('Más', 'More')}">${item(['lista', 'ReceiptText', t('Lista de precios', 'Price list')], '')}${item(['', 'Globe', t('Ver el sitio', 'See the site')], '-')}</nav><div class="lado-p">${lengua()}</div>` : ''
  $('#pie').innerHTML = ['panel', 'reservar', 'pagar'].includes(act) ? '' : pie()
  $('#flota').innerHTML = boton()
}
let antes = ''
function pinta({ foco = false } = {}) {
  const [a = '', b] = ruta(), m = $('#main'), act = document.activeElement, clave = act?.dataset?.a ? [act.dataset.a, act.dataset.k, act.dataset.v] : null, y = scrollY
  if (a === 'reservar' && b) { B.empezar(b); history.replaceState(null, '', '#/reservar') }
  document.documentElement.lang = S.lang === 'es' ? 'es-MX' : 'en'
  marco(a === 'pagar' ? 'pagar' : a, b || 'agenda'); if (a === 'pagar') $(`#abajo [href="#/${S.pago?.tipo === 'pedido' ? 'tienda' : S.pago?.tipo === 'resto' ? 'cita' : 'reservar'}"]`)?.setAttribute('aria-current', 'page'); document.body.dataset.r = a || 'inicio'
  m.innerHTML = a === '' ? inicio() : a === 'blog' ? blog(b) : a === 'salon' ? salon() : a === 'estilos' ? V.estilos() : a === 'estilo' ? V.detalle(b) : a === 'cartel' ? V.cartel() : a === 'reservar' ? B.reservar() : a === 'tienda' ? V.tienda() : a === 'carrito' ? V.carrito() : a === 'pagar' ? pagar(b) : a === 'lista' ? V.lista() : a === 'cuidado' ? V.cuidado() : a === 'cita' ? B.cita() : a === 'panel' ? panel(b || 'agenda') : V.detalle(0)
  const h = $('h1', m); document.title = `${h ? h.textContent.trim() + ' · ' : ''}Exotic & African Hair`
  const lugar = a + (b || '') + (a === 'reservar' ? B.R().paso : '') + (a === 'pagar' ? S.pago?.estado : '')
  if (lugar !== antes || foco) { scrollTo(0, 0); if (antes) h?.focus({ preventScroll: true }) } else { scrollTo(0, y); if (clave) [...m.querySelectorAll('[data-a]')].find((e) => e.dataset.a === clave[0] && e.dataset.k === clave[1] && e.dataset.v === clave[2])?.focus({ preventScroll: true }) }
  anima(m, lugar !== antes, { pausa: t('Pausar', 'Pause'), sigue: t('Reanudar', 'Play'), icoPausa: ico('Pause'), icoSigue: ico('Play') }); antes = lugar
  $('.pasos .on', m)?.scrollIntoView({ block: 'nearest', inline: 'center' })
}
const abreHoja = (si) => { const h = $('#hoja'); h.classList.toggle('ver', si); h.inert = !si; $('.cab-m')?.setAttribute('aria-expanded', si); document.body.classList.toggle('quieto', si) }
const suma = (id, n) => { S.carrito[id] = Math.max(0, (S.carrito[id] || 0) + n); guardar() }
const demo = (k, v) => { V.cambiaDemo(k, v); $('#demo-fig').innerHTML = V.figDemo(); document.querySelectorAll(`[data-a="demo-${k}"]`).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)) }
const A = {
  lang: (v) => { S.lang = v; guardar(); abreHoja(false); pinta() }, menu: () => abreHoja(!$('#hoja').classList.contains('ver')),
  wa: () => { const m = $('#wa-menu'); m.hidden = !m.hidden; $('.wa-bt').setAttribute('aria-expanded', !m.hidden) },
  'demo-color': (v) => demo('color', v), 'demo-largo': (v) => demo('largo', v), 'demo-tam': (v) => demo('tam', v),
  'f-q': (v) => { S.filtro.q = v; pinta() }, 'f-tipo': (v) => { S.filtro.tipo = v; pinta() }, 'f-tiempo': () => { S.filtro.tiempo = S.filtro.tiempo ? 0 : 180; pinta() }, 'f-tienda': (v) => { S.filtro.tienda = v; pinta() }, 'f-limpia': () => { S.filtro = { q: 'todos', tipo: 'todos', tiempo: 0 }; pinta() },
  r: (v, k) => { B.poner(k, v); pinta() }, 'r-edad': (v) => { B.poner('edad', v); pinta() }, 'r-estilo': (v) => { B.poner('estilo', v); B.R().paso = 3; pinta() },
  'r-color': (v) => { B.poner('color', v); pinta() }, 'r-color2': (v) => { B.poner('color2', v); pinta() }, 'r-dos': () => { const r = B.R(); r.dos = r.dos ? 0 : 1; r.color2 = r.dos ? '27' : null; pinta() },
  'r-extra': (v) => { const x = B.R().extras; x[v] ? delete x[v] : (x[v] = 1); B.R().hora = null; pinta() }, 'r-fecha': (v) => { B.R().fecha = v; B.R().hora = null; pinta() }, 'r-hora': (v) => { B.R().hora = +v; pinta() },
  sigue: () => { B.R().paso++; pinta() }, atras: () => { B.R().paso--; pinta() }, ir: (v) => { B.R().paso = +v; pinta() },
  apartar: () => B.apartar((c, pagada) => { if (c?.error) { pinta(); $('[aria-invalid]')?.focus(); return } if (!c) { if (ruta()[0] === 'reservar') pinta(); else location.hash = '#/reservar'; return aviso(t('Esa hora se acaba de ocupar. Elige otra.', 'That time was just taken. Choose another.')) } irA(c.fecha); if (!pagada) location.hash = '#/cita' }),
  'r-ejemplo': () => { B.ejemplo(); pinta() }, hecho: () => { B.terminar(); pinta() }, resto: () => B.pagarResto(), imprime: () => print(),
  agregar: (v) => { suma(v, 1); aviso(t('Agregado a tu pedido', 'Added to your order')); pinta() }, menos: (v) => { suma(v, -1); pinta() },
  'pagar-pedido': () => { const L = V.lineasCarrito(), n = L.reduce((a, x) => a + x.q, 0); iniciar({ tipo: 'pedido', titulo: t('Pedido de la tienda', 'Shop order'), sub: `${n} ${n === 1 ? t('producto', 'product') : t('productos', 'products')}`, lineas: L.map(({ p, q }) => [`${q} × ${tt(p.nom)}`, p.precio * q, t('precio de ejemplo', 'sample price')]), total: L.reduce((a, x) => a + x.p.precio * x.q, 0), volver: '#/carrito', listo: () => { S.carrito = {}; guardar() } }) },
  ...ACCIONES,
  dia: (v) => { mueveDia(+v); pinta() }, 'wa-ver': (v) => { S.wa = v; pinta() }, 'wa-auto': (v) => { S.autos[v] = S.autos[v] ? 0 : 1; guardar(); aviso(S.autos[v] ? t('Mensaje activado', 'Message on') : t('Mensaje en pausa', 'Message paused')) },
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]')
  if (b && b.type !== 'checkbox') { e.preventDefault(); A[b.dataset.a]?.(b.dataset.v, b.dataset.k); return }
  if (!e.target.closest('[data-wa]')) { const m = $('#wa-menu'); if (m && !m.hidden) A.wa() }
  if (e.target.id === 'hoja' || e.target.closest('#hoja a')) abreHoja(false)
})
document.addEventListener('change', (e) => { const b = e.target; if (b.type === 'checkbox' && b.dataset.a) A[b.dataset.a]?.(b.dataset.v); if (b.type === 'radio' && b.dataset.r) { A[b.dataset.r](b.value); $(`input[data-r="${b.dataset.r}"]:checked`)?.focus({ preventScroll: true }) } })
document.addEventListener('input', (e) => { if (e.target.dataset.i) B.R()[e.target.dataset.i] = e.target.value })
document.addEventListener('submit', (e) => { e.preventDefault(); if (e.target.dataset.f === 'numero') { const n = +e.target.n.value; if (n) location.hash = `#/estilo/${n}`; else e.target.n.focus() } })
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { abreHoja(false); const m = $('#wa-menu'); if (m && !m.hidden) A.wa() } })
let previa = ruta()[0]
addEventListener('hashchange', () => { abreHoja(false); const a = ruta()[0], fijo = ['reservar', 'pagar', 'panel']; if (fijo.includes(a) && fijo.includes(previa)) pinta(); else cambia(pinta); previa = a })
Object.assign(S, { pinta, aviso })
pinta(); abreHoja(false)
setTimeout(() => document.body.classList.remove('entrada'), 2200)
