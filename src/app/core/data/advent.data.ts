import { AdventDay } from '../models/advent-day.model';

/**
 * Contenido del calendario. Edita libremente: cada día se desbloquea
 * a las 00:00 (hora de Chile) del día correspondiente de diciembre.
 *
 * Tips:
 *  - Para agregar una foto, déjala en /public/fotos y pon `image: 'fotos/archivo.jpg'`.
 *  - Para canciones, pega el link de Spotify / YouTube en `link.url`.
 */
export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    kind: 'recuerdo',
    emoji: '📸',
    title: 'Nuestra 1ra foto juntos',
    image: 'fotos/dia-1.jpg',
    message:
      'Espero que sean muchos días lindos contigo: seguir haciendo todo con amor, seguir conociéndonos y seguir siendo tú y yo construyendo un nosotros.\n\nEste será un calendario de adviento especial para ti, hecho con mucho amor. Una puertita por día hasta Navidad 🎄',
    signature: 'Con todo mi cariño',
  },
  {
    day: 2,
    kind: 'razon',
    emoji: '✨',
    title: 'Razón #1 por la que te quiero',
    message:
      'Porque desde que te vi por primera vez me encantó todo lo que vi, desde que te hablé por primera vez me encantó todo lo que oí, y desde que sentí por primera vez que me querías, supe que aquí era donde debía estar.',
  },
  {
    day: 3,
    kind: 'vale',
    emoji: '🦶',
    title: 'Vale por un masaje de pies',
    message:
      'Este vale es por un masaje de pies interminable, en donde solo quiero verte, oírte, estar ahí los dos y compartir una linda tarde con la mujer que me encanta.',
  },
  {
    day: 4,
    kind: 'vale',
    emoji: '🍕',
    title: 'Vale por una salida romántica… con pizza',
    message:
      'Quiero que disfrutemos el día comiendo lo que sea, pero compartiendo y siendo un nosotros. No sabes cuánto disfruto los días contigo y cómo me ilusiona pensar en seguir entrando en tu vida.',
  },
  {
    day: 5,
    kind: 'razon',
    emoji: '🌷',
    title: 'Razón #2',
    message:
      'Porque me encanta que seas tú y que me quieras ver mejor. Yo también quiero ser lo mejor para ti, y que juntos seamos algo inolvidable el uno para el otro.\n\nA veces no encontramos el punto de comunicación para decirnos bien las cosas, pero estoy seguro de que con paciencia y tiempo podemos lograr tener lo más lindo juntos.',
  },
  {
    day: 6,
    kind: 'vale',
    emoji: '🍿',
    title: 'Noche de películas navideñas',
    message:
      'Válido por una noche de películas navideñas y algo dulcecito pa\' pasar la noche.\n\nPuedes canjearlo cuando quieras, pero tienes que estar dispuesta a todo el amor que tengo pa\' darte.',
  },
  {
    day: 7,
    kind: 'vale',
    emoji: '🦶',
    title: 'Vale por otro masaje de pies',
    message:
      'Válido por otro masaje de pies, después de un día hermoso contigo.\n\nEl detalle importante es que todos los días son hermosos contigo, preciosa mía.',
  },
  {
    day: 8,
    kind: 'vale',
    emoji: '🎄',
    title: 'Vale por una tarde de decoración navideña',
    message:
      'Hoy es el día de la Virgen, por eso es que en estos días se arma el arbolito, y tú tienes tu casita linda, hermosa y a tu gusto.\n\nEste vale es para que hagamos decoración navideña juntos y tengamos una tarde de compras, nuevamente en un chino si tú quieres, para que tengas el depa tan lindo como te guste.',
  },
  {
    day: 9,
    kind: 'razon',
    emoji: '🫶',
    title: 'Razón #3',
    message:
      'Porque en ti encontré cosas lindas: seguridad, calma, interés, decisión y muchas cosas más que me llenan el corazón. Contigo me siento en paz, tranquilo, y siento que tengo todo lo que necesito a mi lado.',
  },
  {
    day: 10,
    kind: 'carta',
    emoji: '🕯️',
    title: 'Una cartita a mitad de semana',
    message:
      'Quise buscar un método para escribirte una carta, una forma de darte cariño y de demostrarte lo que me haces sentir 💌. Pero me es imposible juntar todo lo que siento en un mensaje, o incluso en palabras.\n\nDesde que te vi por primera vez, siento que a tu lado me enamoro cada día más 🥰. Eres una mujer tan valiosa ✨, y admiro muchísimo todo lo que eres. A pesar de los momentos no tan buenos que hayas pasado, tienes una mentalidad muy fuerte 💪, y eso me inspira.\n\nLo único que quiero para ti es felicidad 🌷. Que todas esas penas pasen y se superen, y que yo pueda estar ahí, de tu mano, en cada paso 🤍.\n\nTe amo ❤️',
    signature: 'Con todo mi corazón',
  },
  {
    day: 11,
    kind: 'vale',
    emoji: '🗺️',
    title: 'Vale por un panorama nuevo',
    message:
      'Este vale es canjeable por un panorama nuevo, algo que no hayamos hecho juntos, para sumar más experiencias de amor y aventuras 💞.\n\nPuede ser subir un cerro ⛰️, ir a la playa 🏖️ o un viajecito ✈️.',
  },
  {
    day: 12,
    kind: 'razon',
    emoji: '🌙',
    title: 'Razón #4',
    message:
      'Porque me haces creer en el amor, en que las cosas se pueden solucionar hablando, y porque día a día aprendo más a tu lado, tanto de ti como de mí mismo. Gracias en verdad por todo.',
  },
  {
    day: 13,
    kind: 'carta',
    emoji: '🤍',
    title: 'Aunque estemos lejos',
    message:
      'Estos días estaremos lejos, pero no quiero que lo sientas así.\n\nQuiero que todos los días de tu vida sepas y recuerdes que te amo, lo que siento y por qué lo siento. No basta solo con decirlo y demostrarlo: quiero que tengas la mejor versión de mí, y que tú seas la mejor versión de ti, para poder tener la mejor versión de nosotros juntos.',
  },
  {
    day: 14,
    kind: 'carta',
    emoji: '💝',
    title: 'Un día especial',
    message:
      'Hoy es un día especial (como todos, en verdad).\n\nNo quiero que lo nuestro sea un querernos a ratos: quiero que sea un por siempre y pa\' siempre. Quiero que tengamos detalles y gestos que nos hagan sentir amados y queridos, y que veas lo especial que eres para mí.\n\nHoy prometo acordarme de los alfajores 😂. Aunque esto lo dejé escrito antes, porque no me traje el note… o probablemente sí. Solo el futuro pasado lo sabrá 😅.',
    signature: 'Tkm',
  },
  {
    day: 15,
    kind: 'carta',
    emoji: '🌻',
    title: 'Otro día sin ti',
    message:
      'Es otro día sin ti, otro día triste y pensándote.\n\nSin embargo, hay cosas en mi mente que nunca olvido: verte por la mañana tan linda con carita de sueño, verte full arreglada cuando salimos a comer, o verte con las líneas en plena maquillada mientras soy tu chofer 😂.\n\nMe gustas en todas tus formas, todos los días y a todas horas.\n\nHoy llego a las 11 pm, creo, así que tengo tiempo para escribirte el día 16 llegando a casa.',
    signature: 'Te mando un beso',
  },
  {
    day: 16,
    kind: 'vale',
    emoji: '🦶',
    title: 'Otro mes juntos (+ 2 vales por masajes en las patitas)',
    message:
      'Hoy cumplimos otro mes de conocernos. De días de amor, de pena o de muchos sentimientos a la vez, pero días contigo, que es lo más importante para mí.\n\nEspero que ambos podamos tener la mente para sacar adelante todo lo que nos propongamos, sobre todo porque sé que juntos podemos lograr cosas aún mejores.\n\nTe quiero, te amo, te extraño.\n\nEste mensaje incluye 2 vales por masajes en las patitas 🦶🦶.',
  },
  {
    day: 17,
    kind: 'recuerdo',
    emoji: '🌊',
    title: 'Mi momento favorito contigo',
    message:
      'Tengo muchos momentos favoritos contigo, pero los que más me gustan son los simples: conversar de todo y de nada, quedarnos en silencio cómodos, reírnos de tonteras. Eso es lo que más extraño cuando no estás.',
  },
  {
    day: 18,
    kind: 'razon',
    emoji: '💫',
    title: 'Razón #5',
    message: 'Porque contigo el futuro me da ilusión en vez de miedo.',
  },
  {
    day: 19,
    kind: 'plan',
    emoji: '🌃',
    title: 'Cita sorpresa',
    message:
      'Guarda una noche de esta semana para mí. Yo organizo todo, tú solo tienes que ponerte linda (cosa que ya eres sin intentarlo).',
  },
  {
    day: 20,
    kind: 'vale',
    emoji: '🫂',
    title: 'Vale por abrazos ilimitados',
    message:
      'Este vale no se gasta. Canjéalo cuantas veces quieras, a la hora que quieras, en el lugar que quieras.',
  },
  {
    day: 21,
    kind: 'carta',
    emoji: '☀️',
    title: 'El día más largo del año',
    message:
      'Hoy es el día con más luz del año acá en el sur del mundo. Y me pareció perfecto para decirte que eso es lo que eres para mí: luz. De la que calienta, de la que ilumina, de la que hace que todo se vea más bonito.',
  },
  {
    day: 22,
    kind: 'razon',
    emoji: '❤️‍🔥',
    title: 'Razón #6',
    message:
      'Porque te elijo. Hoy, mañana y todos los días. No por costumbre, sino porque cada día descubro algo nuevo de ti que me vuelve a enamorar.',
  },
  {
    day: 23,
    kind: 'vale',
    emoji: '🎁',
    title: 'Vale por un deseo',
    message:
      'Pide un deseo (razonable 😅) y haré todo lo posible por cumplirlo. Lo que tú quieras: un panorama, un antojo, un día entero de regaloneo.',
  },
  {
    day: 24,
    kind: 'carta',
    emoji: '🎄',
    title: 'Navidad',
    message:
      'Llegamos al último día, mi amor.\n\nGracias por abrir cada puertita, por ser tú, por quererme como me quieres y por dejarme quererte.\n\nNo hay regalo bajo el árbol que se compare con tenerte a mi lado. Eres mi persona favorita en el mundo, y esta Navidad, y todas las que vengan, quiero pasarlas contigo.\n\nTe amo muchísimo. Feliz Navidad 🎄❤️',
    signature: 'Tuyo, siempre',
  },
];
