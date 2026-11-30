// Inventario editorial de traducciones parciales del proyecto León / Atila.
// No se confunde con el estado personal de lectura. Referencias r027–r054 del catálogo privado.
export const completed = [
  {id:'r030', title:'Hidacio · Chronicon', finished:15, coverage:'Selección pertinente cerrada en primera versión: prólogo 5 y 7; §§ 92–96, 98–101, 103, 107–108, 110–112, 116–117, 128, 133, 135, 145–154, 156–157, 159–167, 169–170, 173, 183–185, 216 (numeración CODOLGA). Incluye todas las menciones directas de Atila en el tramo central, contexto de Aecio y León, providencia, diplomacia y crisis imperial. Se excluyen noticias locales sin conexión directa. §§ 150 y 154 completos y unificados con CODOLGA. Queda la revisión crítica de las quince lecturas con Mommsen (1894) y Burgess (1993). La fuente siguiente, r031, tiene su selección cerrada.'},
  {id:'r031', title:'Chronica Gallica a. 452', finished:10, coverage:'Selección pertinente cerrada en primera versión: §§ 34, 52, 57–58, 61–65, 72–73, 77, 91–95, 99–103, 106, 108–109, 111–120 (excepto 114 ya incluido en la lectura de Aecio), 122–124, 127–141. Diez lecturas y 53 entradas o encabezamientos. Se incluyen las menciones directas de los hunos, Rugila, Bleda y Atila, antecedentes del poder de Aecio, política matrimonial, crisis imperial y cristología. Se excluyen otras noticias sin vínculo directo con el dossier. Texto base Kötter–Scardino (2017), contraste selectivo con Burgess (2001), especialmente § 135; revisión final del aparato pendiente. La fuente siguiente, r032, tiene su selección cerrada.'},
  {id:'r032', title:'Marcelino Comes · Chronicon', finished:11, coverage:'Selección pertinente cerrada en primera versión: prólogo; a. 379.1–2, 395.3, 406.2–3, 410, 414.1–2, 419.1, 422.3–4, 424.1–3, 425.1–2, 427.1, 428.1, 430.2–3, 432.1–3, 434, 437, 439.3, 440.2, 441.1–3, 442.1–2, 445.1, 446.1, 447.1–5, 448.2–3, 449.2, 450.1–3, 451, 452.1–3, 453.5, 454.1–2, 455.1–3, 457.1–2, 458, 459, 461.1–2, 463, 466, 467.1 y 469. Once lecturas, 68 unidades bilingües. Se cubren las noticias nucleares sobre Atila y su entorno, Aecio, la continuidad dinástica, las dos cortes y la autoridad eclesiástica. Se excluyen conflictos posteriores sin conexión directa con Atila y León. Marcelino es un autor retrospectivo del siglo VI, no testigo contemporáneo; se conserva r032 en el orden de trabajo acordado. Base Mommsen (1894), contraste selectivo con Migne. Cotejo crítico final pendiente. La fuente siguiente, r033, ya está en curso.'}
];
export const inProgress = [
  {id:'r033', title:'Sidonio Apolinar · Carmina V y VII', finished:15, remaining:'Quince lecturas, 61 bloques bilingües. V.198–211, 274–338, 353–369, 470–489, 499–510, 527–538, 549–552; VII.207–387, 398–436, 450–518 (v. 337 y 486 compartidos sin repetir texto). Siguiente: V.212–274 hasta Commotus in iras, prólogos IV y VI y contexto de legitimidad anterior a V.198, V.490–498 si procede con marca de laguna, V.553 ss.; VII.388–397, 437–449 y 519 ss. (proclamación de Avito). Revisar otras referencias pertinentes; cerrar selección sin traducir obras completas. Cotejo crítico definitivo pendiente. Después r034, Epistulae.'},
  {id:'r027', title:'Prisco de Panio · embajada a Atila', finished:13,
   remaining:'La audiencia posterior con Atila; el diálogo con los embajadores occidentales y la hipótesis de una campaña persa; los banquetes, gestos y negociaciones ulteriores de la misión.'},
  {id:'r029', title:'Próspero de Aquitania · Chronicon', finished:2,
   remaining:'Revisar la entrada de 453 y otros pasajes pertinentes, cotejando la cronología y la transmisión del texto.'},
  {id:'r041', title:'Jordanes · Getica', finished:2,
   remaining:'Retrato de Atila; orígenes y ascenso; batalla de los Campos Cataláunicos; muerte y memoria funeraria.'}
];
export const pending = [
  {id:'r028',priority:'alta',group:'Testimonios cercanos',author:'Prisco de Panio',title:'Fragmentos adicionales (Blockley)',focus:'Contrastar fragmentos complementarios y variantes; evitar duplicar la embajada ya traducida.'},
  {id:'r034',priority:'media',group:'Testimonios cercanos',author:'Sidonio Apolinar',title:'Epistulae',focus:'Cultura aristocrática y reconstrucción retrospectiva del poder romano.'},
  {id:'r035',priority:'alta',group:'Testimonios cercanos',author:'Salviano de Marsella',title:'De gubernatione Dei',focus:'Representación moral de romanos y bárbaros; crítica interna del Imperio.'},
  {id:'r036',priority:'media',group:'Testimonios cercanos',author:'Flavio Merobaudes',title:'Panegyrici de Aetio',focus:'Panegíricos de Aecio y vocabulario militar y político.'},
  {id:'r037',priority:'media',group:'Testimonios cercanos',author:'Actas conciliares',title:'Concilio de Calcedonia',focus:'Pasajes sobre el Tomo de León y la autoridad eclesiástica.'},
  {id:'r038',priority:'media',group:'Testimonios cercanos',author:'Valentiniano III',title:'Novellae',focus:'Jerarquía y jurisdicción episcopal; selección de normas relevantes.'},
  {id:'r042',priority:'baja',group:'Tradiciones posteriores',author:'Jordanes',title:'Romana',focus:'Paralelos con la Getica y la historia política del siglo V.'},
  {id:'r043',priority:'media',group:'Tradiciones posteriores',author:'Gregorio de Tours',title:'Historia Francorum II',focus:'Memoria franca de las campañas y construcción historiográfica de los hunos.'},
  {id:'r044',priority:'alta',group:'Tradiciones posteriores',author:'Compilación romana',title:'Liber Pontificalis · Vita Leonis',focus:'El pontificado de León y su memoria institucional posterior.'},
  {id:'r045',priority:'baja',group:'Tradiciones posteriores',author:'Pablo Diácono',title:'Historia Romana',focus:'Transmisión altomedieval de las noticias sobre Atila y León.'},
  {id:'r046',priority:'media',group:'Tradiciones posteriores',author:'Anónimo',title:'Chronica Gallica a. 511',focus:'Pasajes sobre invasiones y continuación de la tradición cronística gala.'},
  {id:'r047',priority:'baja',group:'Tradiciones posteriores',author:'Juan Malalas',title:'Chronographia',focus:'Noticias tardías que permitan estudiar cambios en la narración.'},
  {id:'r048',priority:'alta',group:'Contexto antiguo',author:'Amiano Marcelino',title:'Res gestae XXXI, 2',focus:'Descripción temprana de los hunos y sus estereotipos etnográficos.'},
  {id:'r049',priority:'media',group:'Contexto antiguo',author:'Claudiano',title:'In Rufinum',focus:'Imágenes poéticas de los pueblos de la estepa y de la amenaza bárbara.'},
  {id:'r050',priority:'media',group:'Contexto antiguo',author:'Orosio',title:'Historiae adversus paganos VII',focus:'Interpretación cristiana de las crisis y guerras romanas.'},
  {id:'r051',priority:'alta',group:'Contexto antiguo',author:'Compilación administrativa',title:'Notitia dignitatum',focus:'Pasajes institucionales sobre magistraturas, mandos y organización del ejército.'},
  {id:'r052',priority:'media',group:'Contexto antiguo',author:'Compilación imperial',title:'Codex Theodosianus',focus:'Selección de leyes sobre poder imperial, obispos y tribunales.'},
  {id:'r053',priority:'media',group:'Contexto antiguo',author:'Vegecio',title:'Epitoma rei militaris',focus:'Selección de procedimientos y vocabulario militar pertinente.'},
  {id:'r054',priority:'media',group:'Contexto antiguo',author:'Constancio de Lyon',title:'Vita Germani',focus:'La acción diplomática y política de un obispo en contexto de crisis.'}
];
