# Exotic & African Hair · vista previa / preview

**https://mustaphaukizuru.github.io/exotic-african-hair/**

Vista previa de diseño para un salón de trenzas en la Ciudad de México. La preparó [Mustapha Ukizuru](https://mustaphaukizuru.com) como parte de una propuesta. **No es el sitio oficial del salón: no cobra, no guarda datos y no confirma citas.**

*Design preview for a braiding salon in Mexico City, made by Mustapha Ukizuru as part of a proposal. It is not the salon's official website: it charges nothing, stores nothing on a server and confirms no bookings.*

## Qué se puede probar / What you can try

| | |
|---|---|
| **Cartel numerado** | 36 estilos: ella, él, niñez y mayores. Escribe el número y abre su ficha |
| **Sitio** | Encabezado, pie, carrusel de estilos, reseñas, blog y página del salón. La barra lateral es solo del panel |
| **Reserva en siete pasos** | Quién, estilo, diseño (tamaño, largo, color, puntas), extras, horario, datos y pago del 10% |
| **Pago final** | El 90% restante se paga al terminar el servicio, en el salón o desde «Mi cita» |
| **Pago en cuatro pasos** | Revisa, método, paga y listo. Con pantallas de confirmando, rechazado y pendiente |
| **Lista de precios** | Estilos, extras y productos. Cada renglón dice si el precio es real, de ejemplo o por confirmar |
| **Diseñador en vivo** | Las trenzas cambian al elegir color, dos tonos, largo y tono de piel |
| **Horarios reales** | Solo aparecen las horas en que el estilo termina antes del cierre |
| **Tienda** | Productos vistos en las repisas del salón, con pedido y pago |
| **Métodos** | Mercado Pago (tarjeta, SPEI, OXXO), Stripe (Apple Pay, Google Pay, tarjeta de otro país) y PayPal, simulados |
| **WhatsApp Business** | Enlaces con el mensaje escrito y siete mensajes automáticos de muestra |
| **Panel del salón** | Agenda, cobros, WhatsApp, existencias y menú |

Español e inglés. Teléfono, tableta y computadora. Cinco iconos fijos abajo en el celular. El movimiento se puede pausar y se apaga si tu equipo pide menos movimiento.

## Cómo está hecho / How it is built

HTML, CSS y JavaScript, sin dependencias ni compilación. Para verlo en tu equipo:

```sh
npx serve .
```

| Archivo | Contenido |
|---|---|
| `js/datos.js` | Estilos, precios, colores, aceites, productos, equipo |
| `js/reserva.js` | La reserva, los horarios y la cita |
| `js/figura.js` | El dibujo de las trenzas |
| `js/pagos.js` | Los cuatro pasos del pago y la pantalla de cada método, en modo de prueba |
| `js/whatsapp.js` | Mensajes y enlaces de WhatsApp |
| `js/panel.js` | El panel del salón |
| `js/sitio.js` | Encabezado, pie, inicio y página del salón |
| `js/blog.js` | Seis artículos en borrador, en español e inglés |
| `js/movimiento.js` | Carrusel, entradas y transiciones |

## Conectar cobros reales / Connecting real payments

Esta vista previa no contiene llaves ni campos de tarjeta. Para cobrar de verdad se necesita un servidor que:

1. Calcule el monto con la lista de precios del salón (nunca con el que manda el navegador).
2. Cree el cobro: preferencia de Mercado Pago, Checkout de Stripe u orden de PayPal.
3. Confirme la cita cuando el proveedor avise por webhook, con la firma revisada.

Las cuentas de los tres proveedores deben estar a nombre del salón. Las llaves viven en el servidor, no en este repositorio.

## Datos

- Los precios y tiempos de los estilos salen de la página pública de citas del salón (30 de diciembre de 2026). Los cortes y las trenzas de boxeadora aparecen como «por confirmar».
- Los precios de extras y productos, las existencias y las clientas del panel son ejemplos.
- La dirección y el horario están por confirmar con el salón.
- Calificación, número de reseñas y la cita textual: perfil de Google del salón, 30 de diciembre de 2026. No hay reseñas inventadas.
- Los artículos del blog son borradores para que el salón los revise.

## Derechos / Rights

© 2026 Mustapha Ukizuru. Todos los derechos reservados: el código, el logotipo y el diseño se publican solo para revisión. *All rights reserved; published for review only.*

- Fotos de estilos: modelos, con licencia de Freepik. No se pueden reutilizar fuera de esta vista previa.
- Fotos de repisas: reels públicos del salón.
- Letra: Archivo, SIL Open Font License (`fonts/OFL.txt`). Iconos: Lucide (ISC) y Font Awesome Brands.
- Mercado Pago, Stripe, PayPal, WhatsApp y las marcas de los productos pertenecen a sus dueños.
