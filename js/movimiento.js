// Motion: the style carousel, tiles that arrive once, counters, and the photo that travels from a card to its page.
// With "reduce motion" on, nothing moves by itself and everything is visible from the start.
const calma = matchMedia('(prefers-reduced-motion:reduce)')
export const quieto = () => calma.matches
const PASO = 3800
let ojo = null, reloj = 0, limpia = () => {}

/** Tiles marked data-rv arrive once, when they enter the screen. Only after moving to another page, never on a redraw. */
function llegan(m) {
  ojo?.disconnect(); const L = [...m.querySelectorAll('[data-rv],[data-linea],[data-cuenta],.parte')]
  if (quieto() || !('IntersectionObserver' in window)) return
  ojo = new IntersectionObserver((E) => E.forEach((e) => { if (!e.isIntersecting) return; ojo.unobserve(e.target); e.target.classList.add('ya-ve'); if (e.target.dataset.cuenta) cuenta(e.target) }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
  L.forEach((x) => { x.classList.add('por-ver'); ojo.observe(x) })
}
function cuenta(el) {
  const fin = +el.dataset.cuenta, dec = el.dataset.cuenta.includes('.') ? 1 : 0, t0 = performance.now(), D = 900
  const pinta = (t) => { const k = Math.min(1, (t - t0) / D); el.textContent = (fin * (1 - (1 - k) ** 3)).toFixed(dec); if (k < 1 && el.isConnected) requestAnimationFrame(pinta); else el.textContent = el.dataset.cuenta }
  requestAnimationFrame(pinta)
}

/** Carousel: moves on its own every few seconds; stops while you point at it, focus it, touch it or press pause. */
function carrusel(c, txt) {
  const lista = c.querySelector('.carr-l'), N = lista.children.length, medio = N >> 1, hijos = () => [...lista.children], b = c.querySelector('[data-carr-p]'), barra = c.querySelector('.carr-b i')
  let k = 0, parado = quieto(), encima = false, visible = false
  const centro = (i) => { const x = lista.children[i]; return x.offsetLeft - (lista.clientWidth - x.offsetWidth) / 2 }
  const marca = () => { const L = hijos(), x = lista.scrollLeft + lista.clientWidth / 2; let m = 0, d = Infinity; L.forEach((li, i) => { const y = Math.abs(li.offsetLeft + li.offsetWidth / 2 - x); if (y < d) { d = y; m = i } }); k = m; L.forEach((li, i) => li.classList.toggle('es', i === m)) }
  const ve = (i) => { k = Math.max(0, Math.min(N - 1, i)); lista.scrollTo({ left: centro(k), behavior: quieto() ? 'auto' : 'smooth' }) }
  // Endless: once it stops, cards move from one end to the other so the current one is always in the middle.
  const reparte = () => { if (lista.contains(document.activeElement) && document.activeElement !== lista) return; marca(); if (k === medio) return; const x = lista.scrollLeft - centro(k); while (k !== medio) { if (k > medio) { lista.append(lista.firstElementChild); k-- } else { lista.prepend(lista.lastElementChild); k++ } } lista.style.scrollSnapType = 'none'; lista.scrollLeft = centro(k) + x; marca(); requestAnimationFrame(() => (lista.style.scrollSnapType = '')) }
  const corre = () => { clearTimeout(reloj); barra.classList.remove('va'); if (parado || encima || !visible || document.hidden) return; void barra.offsetWidth; barra.classList.add('va'); reloj = setTimeout(() => { ve(k + 1); corre() }, PASO) }
  const boton = () => { b.setAttribute('aria-label', parado ? txt.sigue : txt.pausa); b.classList.toggle('parado', parado); b.innerHTML = parado ? txt.icoSigue : txt.icoPausa }
  b.addEventListener('click', () => { parado = !parado; encima = false; boton(); corre() })
  c.querySelectorAll('[data-carr-b]').forEach((x) => x.addEventListener('click', () => { ve(k + +x.dataset.carrB); corre() }))
  c.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { encima = true; corre() } }); c.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { encima = false; corre() } })
  c.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && e.target !== b) { encima = true; corre() } }); c.addEventListener('focusout', () => { encima = false; corre() })
  lista.addEventListener('touchstart', () => { encima = true; corre() }, { passive: true }); lista.addEventListener('touchend', () => setTimeout(() => { encima = false; corre() }, 1500), { passive: true })
  let q = 0, fin = 0; lista.addEventListener('scroll', () => { cancelAnimationFrame(q); q = requestAnimationFrame(marca); clearTimeout(fin); fin = setTimeout(reparte, 140) }, { passive: true })
  const v = new IntersectionObserver(([e]) => { visible = e.isIntersecting; corre() }, { threshold: 0.35 }); v.observe(c)
  const oculta = () => corre(); document.addEventListener('visibilitychange', oculta)
  boton(); for (let i = 0; i < medio; i++) lista.prepend(lista.lastElementChild); lista.scrollLeft = centro(medio); marca()
  return () => { clearTimeout(reloj); clearTimeout(fin); v.disconnect(); document.removeEventListener('visibilitychange', oculta) }
}
export function anima(m, nueva, txt) { if (nueva) { limpia(); limpia = () => {}; llegan(m) } const c = m.querySelector('[data-carr]'); if (c) { limpia(); limpia = carrusel(c, txt) } }

/** Changing page: a short crossfade, and the photo you tapped grows into the style page. */
let foto = null
document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#/estilo/"]'); foto = a?.querySelector('img') || null }, true)
export function cambia(pinta) {
  if (!document.startViewTransition || quieto() || document.hidden) return pinta()
  const f = foto; foto = null; document.querySelectorAll('.det-f img').forEach((x) => (x.style.viewTransitionName = 'none')); if (f?.isConnected) f.style.viewTransitionName = 'foto-estilo'
  const v = document.startViewTransition(() => pinta()); v.ready.catch(() => {}); v.finished.catch(() => {})
}
const alto = () => document.body.classList.toggle('baja', scrollY > 8); addEventListener('scroll', alto, { passive: true })
