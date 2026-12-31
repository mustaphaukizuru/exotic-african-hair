// Salon data. Times and prices marked real come from the salon's public booking page (December 30, 2026).
// Items with `ej: 1` carry sample prices: the salon still has to confirm them.
export const TEL = '525582904512', TEL_TXT = '55 8290 4512'
export const LINKS = {
  wa: `https://wa.me/${TEL}`, tel: `tel:+${TEL}`,
  ig: 'https://www.instagram.com/africairshopping_mx/', fb: 'https://www.facebook.com/113312801266981', th: 'https://www.threads.com/@africairshopping_mx',
  mapa: 'https://www.google.com/maps/dir/?api=1&destination=19.4471856,-99.2036009', resenas: 'https://www.google.com/maps/search/?api=1&query=Exotic+African+Hair+Calle+2+533+Ciudad+de+Mexico',
}
export const ABRE = 630, CIERRA = 1050 // 10:30 and 17:30, in minutes

export const EDADES = [
  { id: 'bebe', nom: ['Bebé', 'Baby'], rango: ['0 a 3 años', '0 to 3 years'], foto: 'mx-bebe', nota: ['Solo peinado suave, sin extensiones y con un adulto al lado.', 'Gentle styling only, no extensions, with an adult beside them.'] },
  { id: 'ninez', nom: ['Niñas y niños', 'Girls and boys'], rango: ['4 a 12 años', '4 to 12 years'], foto: 'mx-nina-peinado', nota: ['Una pausa cada hora. Un adulto se queda durante la cita.', 'A break every hour. An adult stays for the appointment.'] },
  { id: 'joven', nom: ['Jóvenes', 'Teens'], rango: ['13 a 17 años', '13 to 17 years'], foto: 'mx-joven', nota: ['Un adulto autoriza el estilo y el color.', 'An adult approves the style and the color.'] },
  { id: 'adulto', nom: ['Adultos', 'Adults'], rango: ['18 a 59 años', '18 to 59 years'], foto: 'ella-knotless', nota: null },
  { id: 'mayor', nom: ['Mayores', 'Seniors'], rango: ['60 años o más', '60 and over'], foto: 'mayor-ella', nota: ['Tensión más ligera y descansos cuando los pidas.', 'Lighter tension, and breaks whenever you ask.'] },
]
const K = [['Small', 5000, 360], ['Smedium', 4000, 330], ['Medium', 3500, 270], ['Med large', 3500, 240], ['Jumbo', 3000, 210]]
const T = [['Mini', 5500, 390], ['Small', 4500, 270], ['Medium', 3800, 270], ['Jumbo', 3000, 150]]
const A = ['joven', 'adulto', 'mayor'], N = ['ninez']
/** n = number on the poster. tam = [size, price, minutes]. conf = price to confirm with the salon. */
export const ESTILOS = [
  { n: 1, foto: 'ella-knotless', q: 'ella', edad: A, nom: ['Knotless', 'Knotless'], tipo: 'trenzas', tam: K, def: 2, largo: 1, color: 1, desc: ['Empieza con tu propio cabello, sin nudo en la raíz. Pesa menos y se mueve desde el primer día.', 'It starts with your own hair, with no knot at the root. It weighs less and moves from day one.'] },
  { n: 2, foto: 'ella-boho', q: 'ella', edad: A, nom: ['Boho', 'Boho'], tipo: 'trenzas', tam: [['Small', 4500, 270], ['Medium', 3800, 270], ['Large', 4000, 180]], def: 1, largo: 1, color: 1, puntas: 'rizadas', desc: ['Trenzas con mechones sueltos y ondulados, en cabello sintético o natural.', 'Braids with loose, wavy strands, in synthetic or human hair.'] },
  { n: 3, foto: 'ella-dorada', q: 'ella', edad: A, nom: ['Knotless con medio chongo', 'Knotless half bun'], tipo: 'trenzas', tam: K, def: 1, largo: 1, color: 1, ini: { color: '27' }, desc: ['Trenzas largas en tono miel, listas para recoger arriba.', 'Long honey-toned braids, ready to wear up.'] },
  { n: 4, foto: 'mx-ella-twists', q: 'ella', edad: A, nom: ['Twists largos', 'Long twists'], tipo: 'twists', tam: T, def: 3, largo: 1, color: 1, desc: ['Dos mechones que se enredan como una cuerda. Aquí gruesos y en negro.', 'Two strands wound like a rope. Shown here thick and in black.'] },
  { n: 5, foto: 'mx-ella-coleta', q: 'ella', edad: A, nom: ['Trenzas de boxeadora', 'Boxer braids'], tipo: 'cornrows', conf: 1, min: 60, color: 1, desc: ['Dos trenzas pegadas a la cabeza. Firmes para entrenar, trabajar o viajar.', 'Two braids close to the head. Firm for training, work or travel.'] },
  { n: 6, foto: 'mx-ella-recogido', q: 'ella', edad: A, nom: ['Twists recogidos', 'Twist updo'], tipo: 'twists', tam: T, def: 1, largo: 1, color: 1, desc: ['Twists finos en un chongo grande. Elegante y cómodo.', 'Fine twists gathered in a big bun. Elegant and comfortable.'] },
  { n: 7, foto: 'ella-borgona', q: 'ella', edad: A, nom: ['Trenzas borgoña', 'Burgundy braids'], tipo: 'trenzas', tam: K, def: 4, largo: 1, color: 1, ini: { color: 'BUR' }, desc: ['Jumbo en color borgoña. Se nota de lejos y se hace en menos tiempo.', 'Jumbo braids in burgundy. Bold, and done in less time.'] },
  { n: 8, foto: 'mx-ella-morena', q: 'ella', edad: A, nom: ['Crochet braids', 'Crochet braids'], tipo: 'crochet', precio: 2800, min: 180, largo: 1, color: 1, desc: ['El cabello se teje con gancho sobre una base de cornrows.', 'The hair is hooked onto a base of cornrows.'] },
  { n: 9, foto: 'ella-tribal', q: 'ella', edad: A, nom: ['Tribal', 'Tribal'], tipo: 'trenzas', precio: 4000, min: 270, largo: 1, color: 1, puntas: 'cuentas', desc: ['Líneas con dirección en la frente, aros dorados y largo atrás.', 'Directional lines at the front, gold cuffs and length at the back.'] },
  { n: 10, foto: 'uni-cuentas-ella', q: 'ella', edad: A, nom: ['Fulani con aros', 'Fulani with cuffs'], tipo: 'trenzas', precio: 3800, min: 300, largo: 1, color: 1, puntas: 'cuentas', desc: ['Trenza central, laterales hacia adelante y aros dorados.', 'A center braid, sides swept forward and gold cuffs.'] },
  { n: 11, foto: 'uni-locs-ella', q: 'ella', edad: A, nom: ['Faux locs', 'Faux locs'], tipo: 'locs', precio: 3500, min: 210, desde: 1, largo: 1, color: 1, desc: ['Locs con extensión, ligeros y sin compromiso permanente.', 'Locs with extensions, light and with no permanent commitment.'] },
  { n: 12, foto: 'uni-twists-ella', q: 'ella', edad: A, nom: ['Twists con tu cabello', 'Twists on your own hair'], tipo: 'twists', precio: 2500, min: 150, desde: 1, desc: ['Sin extensiones. Un descanso para tu cabello, con forma.', 'No extensions. A rest for your hair, with shape.'] },
  { n: 13, foto: 'ella-lacio', q: 'ella', edad: A, nom: ['Silk press y weave', 'Silk press and weave'], tipo: 'lacio', precio: 2500, min: 150, desde: 1, desc: ['Lacio con brillo, en tu cabello o con extensión cosida.', 'Straight and glossy, on your own hair or with a sewn weave.'] },
  { n: 14, foto: 'el-cornrows', q: 'el', edad: A, nom: ['Cornrows freestyle', 'Freestyle cornrows'], tipo: 'cornrows', tam: [['Hacia atrás', 750, 45], ['Freestyle', 1200, 120]], def: 1, desc: ['La raya es el diseño. Se traza y se enseña antes de trenzar.', 'The parting is the design. It is mapped and shown before braiding.'] },
  { n: 15, foto: 'el-boxbraids', q: 'el', edad: A, nom: ['Box braids con cuentas', 'Box braids with beads'], tipo: 'trenzas', precio: 2500, min: 240, desde: 1, largo: 1, color: 1, puntas: 'cuentas', ini: { largo: 'bob', color2: 'ROJ' }, desc: ['Cuadros limpios, puntas con cuentas y un toque de color.', 'Clean squares, beaded ends and a touch of color.'] },
  { n: 16, foto: 'el-mohawk', q: 'el', edad: A, nom: ['Mohawk', 'Mohawk'], tipo: 'locs', precio: 2000, min: 180, desde: 1, color: 1, desc: ['Volumen arriba y lados cortos o trenzados.', 'Volume on top, with short or braided sides.'] },
  { n: 17, foto: 'el-retwist', q: 'el', edad: A, nom: ['Retwist de locs', 'Loc retwist'], tipo: 'locs', precio: 2500, min: 180, desc: ['Lavado, raíz trabajada de nuevo y peinado recogido.', 'Wash, roots worked again and a tied style.'] },
  { n: 18, foto: 'el-trenzas', q: 'el', edad: A, nom: ['Trenzas individuales', 'Single braids'], tipo: 'trenzas', precio: 2000, min: 210, largo: 1, color: 1, puntas: 'cuentas', ini: { largo: 'bob' }, desc: ['Para cabello corto o medio. Con o sin extensión.', 'For short or medium hair. With or without extensions.'] },
  { n: 19, foto: 'uni-locs-el', q: 'el', edad: A, nom: ['Locs cortos', 'Short locs'], tipo: 'locs', precio: 2500, min: 180, desc: ['Mantenimiento y forma para locs en crecimiento.', 'Maintenance and shape for growing locs.'] },
  { n: 20, foto: 'uni-twists-el', q: 'el', edad: A, nom: ['Twists sueltos', 'Loose twists'], tipo: 'twists', precio: 2000, min: 210, color: 1, desc: ['Volumen natural, separado mechón por mechón.', 'Natural volume, separated strand by strand.'] },
  { n: 21, foto: 'uni-cuentas-el', q: 'el', edad: A, nom: ['Box braids cortas', 'Short box braids'], tipo: 'trenzas', precio: 2500, min: 240, desde: 1, largo: 1, color: 1, puntas: 'cuentas', ini: { largo: 'bob' }, desc: ['Mismo oficio, largo al mentón.', 'The same craft, at chin length.'] },
  { n: 22, foto: 'el-afro', q: 'el', edad: A, nom: ['Afro con forma', 'Shaped afro'], tipo: 'corte', conf: 1, min: 45, desc: ['Contorno definido y volumen parejo.', 'A defined outline and even volume.'] },
  { n: 23, foto: 'mx-corte-barba', q: 'el', edad: A, nom: ['Fade con barba', 'Fade with beard'], tipo: 'corte', conf: 1, min: 45, desc: ['Degradado, contorno y barba en la misma cita.', 'Fade, outline and beard in one appointment.'] },
  { n: 24, foto: 'mx-corte-rizado', q: 'el', edad: A, nom: ['Rizos con fade', 'Curls with fade'], tipo: 'corte', conf: 1, min: 45, desc: ['Rizo arriba, lados degradados.', 'Curls on top, faded sides.'] },
  { n: 25, foto: 'mx-corte-rapado', q: 'el', edad: A, nom: ['Rapado parejo', 'Even buzz'], tipo: 'corte', conf: 1, min: 30, desc: ['Un solo largo, contorno limpio y barba perfilada.', 'One length, a clean outline and a shaped beard.'] },
  { n: 26, foto: 'mayor-ella', q: 'ella', edad: ['adulto', 'mayor'], nom: ['Afro natural', 'Natural afro'], tipo: 'lacio', precio: 750, min: 30, desde: 1, desc: ['Blow out suave y forma para tu cabello natural.', 'A soft blow out and shape for your natural hair.'] },
  { n: 27, foto: 'mx-mayor-el', q: 'el', edad: ['adulto', 'mayor'], nom: ['Corte clásico', 'Classic cut'], tipo: 'corte', conf: 1, min: 30, desc: ['Tijera y máquina, sin prisa.', 'Scissors and clippers, no rush.'] },
  { n: 28, foto: 'mx-joven', q: 'ella', edad: ['joven', 'adulto'], nom: ['Cornrows con color', 'Cornrows with color'], tipo: 'cornrows', precio: 1500, min: 150, color: 1, ini: { color: 'ROS' }, desc: ['Diseño libre con hilos de color.', 'Freestyle design with colored strands.'] },
  { n: 29, foto: 'mx-nina-peinado', q: 'ella', edad: N, nom: ['Cornrows de niña', 'Girls’ cornrows'], tipo: 'cornrows', precio: 2500, min: 240, desde: 1, color: 1, desc: ['Finas y hacia atrás, listas para la escuela.', 'Fine and swept back, ready for school.'] },
  { n: 30, foto: 'nina-2', q: 'ella', edad: N, nom: ['Trenzas con cuentas', 'Braids with beads'], tipo: 'trenzas', precio: 2500, min: 240, desde: 1, largo: 1, color: 1, puntas: 'cuentas', ini: { largo: 'bob' }, desc: ['Ligas y cuentas de colores. Sin tensión en la orilla.', 'Colored ties and beads. No tension at the hairline.'] },
  { n: 31, foto: 'mx-nina-cornrows', q: 'ella', edad: N, nom: ['Cornrows de colores', 'Colorful cornrows'], tipo: 'cornrows', precio: 2500, min: 240, desde: 1, color: 1, ini: { color: 'ROS' }, desc: ['Con hilos rosa y morado, y coleta de lado.', 'With pink and purple strands, and a side ponytail.'] },
  { n: 32, foto: 'nino-1', q: 'el', edad: N, nom: ['Cornrows de niño', 'Boys’ cornrows'], tipo: 'cornrows', precio: 2500, min: 240, desde: 1, desc: ['Hacia atrás, con pausas cada hora.', 'Straight back, with a break every hour.'] },
  { n: 33, foto: 'mx-nino-corte', q: 'el', edad: N, nom: ['Corte de niño', 'Boys’ cut'], tipo: 'corte', conf: 1, min: 30, desc: ['Lados cortos y un poco más de largo arriba.', 'Short sides, with a little more length on top.'] },
  { n: 34, foto: 'nino-3', q: 'el', edad: N, nom: ['Locs de niño', 'Boys’ locs'], tipo: 'locs', conf: 1, min: 120, desc: ['Lavado y mantenimiento suave.', 'Wash and gentle maintenance.'] },
  { n: 35, foto: 'mx-bebe', q: 'ella', edad: ['bebe'], nom: ['Rizos de bebé', 'Baby curls'], tipo: 'lacio', conf: 1, min: 30, desc: ['Lavado, aceite ligero y peinado en brazos.', 'Wash, light oil and styling on your lap.'] },
  { n: 36, foto: 'familia-1', q: 'ella', edad: ['bebe', 'ninez'], nom: ['Dos puffs', 'Two puffs'], tipo: 'lacio', conf: 1, min: 45, desc: ['Rápido y sin extensiones. Papá o mamá aprende a hacerlo.', 'Quick and extension-free. Mom or dad learns how.'] },
]
export const LARGOS = [['bob', ['Bob', 'Bob']], ['hombro', ['Hombro', 'Shoulder']], ['media', ['Media espalda', 'Mid back']], ['cintura', ['Cintura', 'Waist']], ['cadera', ['Cadera', 'Hip']]]
/** Boho price table from the salon's page: [bob, mid back, hip] by size. */
export const BOHO = {
  sintetico: { Small: [[3000, 240], [4500, 270], [5000, 330]], Medium: [[3000, 240], [3800, 270], [4500, 270]], Large: [[3000, 240], [4000, 180], [3800, 270]] },
  natural: { Small: [[3800, 240], [4500, 270], [6500, 390]], Medium: [[3800, 210], [4500, 270], [5000, 270]], Large: [[3800, 210], [4500, 270], [4800, 330]] },
}
export const COLORES = [
  ['1', 'Negro intenso', 'Jet black', '#0D0B0B', 0], ['1B', 'Negro natural', 'Natural black', '#1B1412', 0], ['2', 'Café oscuro', 'Dark brown', '#2E1C15', 0], ['4', 'Café', 'Brown', '#4E2F20', 0], ['33', 'Caoba', 'Mahogany', '#5C261B', 0],
  ['30', 'Castaño rojizo', 'Auburn', '#8B4726', 1], ['350', 'Cobre', 'Copper', '#B5502A', 1], ['27', 'Miel', 'Honey', '#BD8646', 1], ['613', 'Rubio claro', 'Light blonde', '#E3C795', 1], ['BUR', 'Borgoña', 'Burgundy', '#65132A', 1],
  ['ROJ', 'Rojo', 'Red', '#AB1A22', 2], ['ROS', 'Rosa', 'Pink', '#D9688F', 2], ['LIL', 'Lila', 'Lilac', '#8F70BC', 2], ['AZU', 'Azul', 'Blue', '#2B51A3', 2], ['PLA', 'Plata', 'Silver', '#B3B5BA', 2],
].map(([id, es, en, hex, g]) => ({ id, nom: [es, en], hex, g }))
export const PUNTAS = [['selladas', ['Selladas', 'Sealed']], ['rizadas', ['Rizadas', 'Curled']], ['cuentas', ['Con cuentas', 'Beaded']]]
export const PIELES = ['#F0C9A4', '#C98F63', '#8D5636', '#5B3522']
export const ACEITES = [
  { id: 'ligero', nom: ['Ligero, sin perfume', 'Light, unscented'], base: ['Jojoba', 'Jojoba'], nino: 1 },
  { id: 'nutritivo', nom: ['Nutritivo', 'Nourishing'], base: ['Ricino y coco', 'Castor and coconut'] },
  { id: 'fresco', nom: ['Refrescante', 'Cooling'], base: ['Menta y jojoba', 'Mint and jojoba'] },
]
export const EXTRAS = [
  { id: 'aceite', ico: 'Droplets', nom: ['Aceite diario para trenzas', 'Daily braid oil'], det: ['Frasco con gotero. Te dura hasta el retiro.', 'Dropper bottle. It lasts until take-out.'], precio: 180, min: 0, ej: 1 },
  { id: 'lavado', ico: 'ShowerHead', nom: ['Lavado', 'Wash'], det: ['Con acondicionador, antes de trenzar.', 'With conditioner, before braiding.'], precio: 1200, min: 15 },
  { id: 'blowout', ico: 'Wind', nom: ['Blow out', 'Blow out'], det: ['Cabello estirado y listo para la raya.', 'Hair stretched and ready for parting.'], precio: 750, min: 30 },
  { id: 'masaje', ico: 'Hand', nom: ['Masaje con aceite', 'Oil scalp massage'], det: ['Quince minutos, al terminar.', 'Fifteen minutes, at the end.'], precio: 250, min: 15, ej: 1 },
  { id: 'gorro', ico: 'Moon', nom: ['Gorro de satín', 'Satin bonnet'], det: ['Para dormir sin maltratar tus trenzas.', 'Sleep without roughing up your braids.'], precio: 150, min: 0, ej: 1 },
  { id: 'cuentas', ico: 'Gem', nom: ['Cuentas y aros', 'Beads and cuffs'], det: ['Doce piezas doradas o de color.', 'Twelve pieces, gold or colored.'], precio: 200, min: 15, ej: 1 },
]
/** Products seen on the salon's own shelves (Instagram reels of October 28 and November 3, 2026). Prices and stock are samples. */
export const PRODUCTOS = [
  { id: 'freetress', cat: 'cabello', marca: 'FreeTress', nom: ['French Curl 3X, 22″', 'French Curl 3X, 22″'], precio: 220, stock: 14, pack: 'bolsa', tono: ['#1F2F8F', '#F3EFE7'], col: ['1B', '30', '27', 'BUR'], real: 1 },
  { id: 'trubraid', cat: 'cabello', marca: 'trubraid', nom: ['Pre-stretched 3X, Kanekalon', 'Pre-stretched 3X, Kanekalon'], precio: 150, stock: 32, pack: 'bolsa', tono: ['#7B2A72', '#E9A93B'], col: ['1', '1B', '613', 'ROJ'], real: 1 },
  { id: 'xpression', cat: 'cabello', marca: 'X-Pression', nom: ['Pre-stretched', 'Pre-stretched'], precio: 140, stock: 26, pack: 'bolsa', tono: ['#D9482B', '#EDAE2E'], col: ['1', '1B', '2', '30'], real: 1 },
  { id: 'peluca', cat: 'cabello', marca: null, nom: ['Peluca larga ondulada', 'Long wavy wig'], precio: 1900, stock: 3, pack: 'peluca', tono: ['#2E1C15', '#F6EBD9'], col: ['1B', '2'], real: 1 },
  { id: 'shine', cat: 'peinado', marca: 'Shine ’n Jam', nom: ['Gel para trenzas', 'Braiding gel'], precio: 190, stock: 12, pack: 'tarro', tono: ['#F08A1C', '#1A1513'], real: 1 },
  { id: 'letsjam', cat: 'peinado', marca: 'Let’s Jam', nom: ['Gel de brillo', 'Shining gel'], precio: 170, stock: 16, pack: 'tarro', tono: ['#1A1513', '#EE7A21'], real: 1 },
  { id: 'bluemagic', cat: 'peinado', marca: 'Blue Magic', nom: ['Acondicionador en crema', 'Conditioning cream'], precio: 160, stock: 9, pack: 'tarro', tono: ['#F4F6FA', '#1D3FA6'], real: 1 },
  { id: 'olive', cat: 'cuidado', marca: 'Olive Oil', nom: ['Spray con aceite de coco', 'Spray with coconut oil'], precio: 185, stock: 18, pack: 'spray', tono: ['#F2F5EE', '#6FA22A'], real: 1 },
  { id: 'batana', cat: 'cuidado', marca: 'Batana Oil', nom: ['Aceite de batana', 'Batana oil'], precio: 240, stock: 11, pack: 'caja', tono: ['#2F5B45', '#C9A25B'], real: 1 },
  { id: 'carrot', cat: 'cuidado', marca: 'Carrot Oil', nom: ['Aceite de zanahoria, 7 aceites', 'Carrot oil, 7 oils'], precio: 230, stock: 8, pack: 'botella', tono: ['#F4C531', '#EE6A1F'], real: 1 },
  { id: 'karite', cat: 'cuidado', marca: 'Shea Butter', nom: ['Manteca de karité orgánica', 'Organic shea butter'], precio: 210, stock: 7, pack: 'tarro', tono: ['#E9DCC4', '#8A6B48'], real: 1 },
  { id: 'sulfur8', cat: 'cuidado', marca: 'Sulfur8', nom: ['Shampoo', 'Shampoo'], precio: 200, stock: 10, pack: 'botella', tono: ['#F6D21F', '#F2B705'], real: 1 },
  { id: 'ac-n', cat: 'casa', marca: 'Exotic & African Hair', nom: ['Aceite diario nutritivo, 60 ml', 'Nourishing daily oil, 60 ml'], precio: 180, stock: 18, pack: 'gotero', tono: ['#20120E', '#E0A526'] },
  { id: 'ac-l', cat: 'casa', marca: 'Exotic & African Hair', nom: ['Aceite ligero infantil, 60 ml', 'Light kids oil, 60 ml'], precio: 180, stock: 11, pack: 'gotero', tono: ['#20120E', '#1C6B4F'] },
  { id: 'gor', cat: 'casa', marca: 'Exotic & African Hair', nom: ['Gorro de satín', 'Satin bonnet'], precio: 150, stock: 12, pack: 'gorro', tono: ['#8E1B3F', '#E0A526'] },
  { id: 'aro', cat: 'casa', marca: null, nom: ['Aros dorados, 12 piezas', 'Gold cuffs, 12 pieces'], precio: 90, stock: 25, pack: 'aros', tono: ['#E0A526', '#8E1B3F'] },
]
export const EQUIPO = [
  { id: 'anna', nom: 'Anna', rol: ['Trenzas, knotless y boho', 'Braids, knotless and boho'], tono: '#8E1B3F' },
  { id: 'mariam', nom: 'Mariam', rol: ['Twists, lavado y cuidado', 'Twists, washing and care'], tono: '#1C6B4F' },
  { id: 'solomon', nom: 'Solomon', rol: ['Locs, cornrows y barbería', 'Locs, cornrows and barbering'], tono: '#1E2A5E' },
]
export const PAGOS = [
  { id: 'mp', nom: 'Mercado Pago', tono: '#009EE3' },
  { id: 'stripe', nom: 'Stripe', tono: '#635BFF' },
  { id: 'paypal', nom: 'PayPal', tono: '#003087' },
]
/** What the client chooses. via = company that collects it. lento = the money arrives later. */
export const METODOS = [
  { id: 'tarjeta', via: 'mp', grupo: 'mx', ico: 'CreditCard', nom: ['Tarjeta', 'Card'], det: ['Crédito o débito', 'Credit or debit'], cuando: ['Al momento', 'Right away'] },
  { id: 'spei', via: 'mp', grupo: 'mx', ico: 'Landmark', nom: ['Transferencia SPEI', 'SPEI transfer'], det: ['Desde la app de tu banco', 'From your bank’s app'], cuando: ['Más tarde', 'Later'], lento: 1 },
  { id: 'oxxo', via: 'mp', grupo: 'mx', ico: 'Store', nom: ['Efectivo en OXXO', 'Cash at OXXO'], det: ['Pagas en caja con un código', 'Pay at the register with a code'], cuando: ['Más tarde', 'Later'], lento: 1 },
  { id: 'billetera', via: 'stripe', grupo: 'otro', ico: 'Smartphone', nom: ['Apple Pay o Google Pay', 'Apple Pay or Google Pay'], det: ['Con tu rostro o tu huella', 'With your face or fingerprint'], cuando: ['Al momento', 'Right away'] },
  { id: 'extranjera', via: 'stripe', grupo: 'otro', ico: 'Globe', nom: ['Tarjeta de otro país', 'Card from another country'], det: ['Visa, Mastercard o Amex', 'Visa, Mastercard or Amex'], cuando: ['Al momento', 'Right away'] },
  { id: 'paypal', via: 'paypal', grupo: 'otro', ico: 'Wallet', nom: ['PayPal', 'PayPal'], det: ['Con tu cuenta', 'With your account'], cuando: ['Al momento', 'Right away'] },
]
