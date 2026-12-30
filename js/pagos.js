// Checkout. In this preview nothing is charged and no card field exists: each provider shows what would open and
// two buttons to try an approved and a rejected payment. For real charges see README, "Connecting real payments".
import { PAGOS } from './datos.js'
import { ICONOS } from './iconos.js'
import { S, t, tt, ico, dinero, guardar, folio } from './util.js'
const LOGO = { mp: '<img src="img/pagos/mercado-pago.webp" alt="Mercado Pago">', paypal: '<img src="img/pagos/paypal.webp" alt="PayPal">', stripe: ICONOS.Stripe }
export const logoPago = (id) => `<span class="plogo p-${id}">${LOGO[id]}</span>`
export const opciones = (via, met) => `<div class="vias">${PAGOS.map((p) => `<fieldset class="via ${via === p.id ? 'on' : ''}"><legend class="sr">${p.nom}</legend><button type="button" class="via-cab" data-a="via" data-v="${p.id}" aria-pressed="${via === p.id}">${logoPago(p.id)}<span>${tt(p.de)}</span><i class="punto"></i></button>${via === p.id ? `<div class="mets">${p.met.map(([m, a, b, i]) => `<button type="button" class="met ${met === m ? 'on' : ''}" data-a="metodo" data-v="${m}" aria-pressed="${met === m}">${ico(i)}<span><b>${tt(a)}</b><small>${tt(b)}</small></span></button>`).join('')}</div>` : ''}</fieldset>`).join('')}</div>`
let alTerminar = null
export function cobrar({ via, met, monto, concepto, listo }) {
  const p = PAGOS.find((x) => x.id === via), m = p.met.find((x) => x[0] === met) || p.met[0], lento = m[0] === 'oxxo' || m[0] === 'spei', d = document.getElementById('dialogo'); alTerminar = { listo, via, met: m[0], monto, concepto, lento }
  d.innerHTML = `<div class="caja-pago" style="--tono:${p.tono}"><div class="cp-cab">${logoPago(via)}<button class="cerrar" data-a="cerrar" aria-label="${t('Cerrar', 'Close')}">${ico('X')}</button></div><p class="cp-de">${concepto}</p><p class="cp-monto">${dinero(monto)}</p><p class="cp-met">${ico(m[3])}<span><b>${tt(m[1])}</b><small>${lento ? t('Se confirma cuando llega el pago. Guardamos tu lugar 2 horas.', 'Confirmed when the payment arrives. We hold your place for 2 hours.') : t('Se confirma al momento.', 'Confirmed right away.')}</small></span></p>${lento ? `<p class="cp-ref"><small>${m[0] === 'oxxo' ? t('Referencia de ejemplo', 'Sample reference') : t('CLABE de ejemplo', 'Sample CLABE')}</small><b>${m[0] === 'oxxo' ? '0000 0000 0000 00' : '000 000 0000 0000 0000'}</b></p>` : ''}<p class="cp-nota">${ico('Info')}<span>${t(`Vista previa: aquí se abre la página segura de ${p.nom}. No se cobra nada.`, `Preview: ${p.nom}’s secure page opens here. Nothing is charged.`)}</span></p><button class="bt" data-a="aprobar">${lento ? t('Simular que el pago llegó', 'Simulate the payment arriving') : t('Simular pago aprobado', 'Simulate an approved payment')}</button><button class="bt b2" data-a="rechazar">${t('Simular pago rechazado', 'Simulate a rejected payment')}</button></div>`
  d.showModal()
}
export function resolver(ok) {
  const d = document.getElementById('dialogo'), a = alTerminar; if (!a) return
  if (!ok) { d.querySelector('.cp-nota').outerHTML = `<p class="cp-nota mal" role="alert">${ico('CircleAlert')}<span>${t('El pago no pasó. Tu lugar sigue apartado. Prueba otra vez o cambia de método.', 'The payment did not go through. Your place is still held. Try again or switch method.')}</span></p>`; return }
  alTerminar = null; d.close(); const pago = { id: folio(), via: a.via, met: a.met, monto: a.monto, concepto: a.concepto, cuando: new Date().toISOString() }
  S.pagos.unshift(pago); guardar(); a.listo(pago)
}
