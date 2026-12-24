import { AdventDay } from '../models/advent-day.model';

/** Mensaje escondido: un carácter por día (día N → carácter N). Exactamente 24. */
export const SECRET_PHRASE = 'quieres pololear conmigo';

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
    kind: 'carta',
    emoji: '💗',
    title: 'Con amor',
    message:
      'Quiero que hagamos todo con amor, desde el amor, para poder hacer todo de mejor manera: tener una vida juntos, ser algo juntos, hacer vida juntos y estar siempre el uno pa el otro.\n\nQuiero que seamos compañeros, que seamos apañe, ser quien siempre esté en tu mente para contarle lo bueno y lo malo.\n\nEspero poder darte siempre lo mejor de mi vida, porque eres y mereces todo lo bueno de este mundo.\n\nGracias por el día de hoy y por el de mañana. Espero que podamos hacer futuro y vida juntos.',
  },
  {
    day: 18,
    kind: 'carta',
    emoji: '💞',
    title: 'Ojalá que sí',
    message:
      'Amor:\n\nTengo muchas preguntas en mi mente. Muchos días sin verte, muchas horas que son sin ti, pero al final no sabes cuánto me llenan el corazón las horas que son contigo.\n\nMe impacienta y me llena de ansiedad saber cómo serán los días contigo, netamente porque me gustaría que mi vida fuese contigo. No sé qué me depare el destino, pero ojalá sea junto a ti.\n\nEspero que tu mente esté siempre clara, y que dentro de esa claridad esté yo, para darte aún más seguridad y cariño.\n\nOjalá que sí.',
  },
  {
    day: 19,
    kind: 'carta',
    emoji: '🎂',
    title: 'Mi mejor regalo',
    message:
      'Hoy es mi cumple, pero el mejor regalo que me ha dado la vida es tu cariño, tu amor. Los días a tu lado pa mí no tienen comparación.\n\nSé que tenemos diferencias y momentos en los que dudamos de lo que somos, pero soy fiel creyente de que, si ponemos de ambas partes, podemos lograr lo que sea, siempre y cuando lo hagamos juntos.\n\nEspero quererte, amarte y tenerte toda la vida. Te cuidaría y te daría lo que mereces aunque no estuvieses junto a mí, porque una mujer como tú se merece el mundo entero.\n\nEste no incluye vales porque es mi cumple, y me merezco mínimo 1 millón de besitos tuyos.',
  },
  {
    day: 20,
    kind: 'recuerdo',
    emoji: '🌅',
    title: 'Despertar contigo',
    image: 'fotos/dia-20.jpg',
    message:
      'Un día después de mi cumple, y todavía con el corazón lleno.\n\nEl mejor regalo que podría haber recibido fue tenerte en mis 30, y poder despertar contigo. Abrir los ojos y ver a la hermosa mujer que tengo a mi lado.\n\nY poder presentarle mi mundo a quien quiero que sea mi mundo.\n\nTuvimos un día increíble, de esos que no quería que llegaran a su fin. Esta foto es el reflejo de lo feliz que me haces a tu lado.',
  },
  {
    day: 21,
    kind: 'vale',
    emoji: '🥹',
    title: 'Te extraño (+ vale por las próximas 2 de Avatar con masaje de pies)',
    message:
      'Te extraño. Te extraño y te pienso, y me hace muy feliz saber que estás para mí.\n\nSaber que eres tú la mujer que tengo al lado. Saber que puedo ser yo mismo, tranquilamente, y que puedo darte todo el amor que tengo para dar.\n\nEste día incluye un vale para ver las próximas 2 películas de Avatar juntos… con masaje en los pies 💙🦶.',
  },
  {
    day: 22,
    kind: 'vale',
    emoji: '⛰️',
    title: 'Un día muy especial (+ vale por subir un cerrito juntos)',
    message:
      'Este día es muy especial, como todos los días contigo.\n\nQuiero que cada día que compartas a mi lado tengas lo mejor, que seas muy feliz y que tu sonrisa siempre esté pa iluminarme los días.\n\nEste día incluye un vale para que subamos un cerrito juntos 🥾, y sigamos sumando momentos y experiencias juntos.',
  },
  {
    day: 23,
    kind: 'carta',
    emoji: '🏡',
    title: 'Un hogar contigo',
    message:
      'Hoy tuvimos una cita: increíble como todas, inolvidable como siempre.\n\nMe impresiona la manera que tienes de hacerme feliz, de llenar mi corazón con tan solo ser tú, y cómo me acoges en tu vida y en tu corazón. Hay cosas que no puedo explicar hoy, y que probablemente nunca pueda, pero sí sé que me haces enormemente feliz.\n\nDesde que me levanto hasta que me acuesto pienso en ti. Quiero siempre darte lo mejor, y que seamos lo mejor juntos.\n\nEste día previo a Navidad me hace sentir en un hogar contigo, que es justo lo que me encantaría construir, y seguir adelante cada vez con más ganas.\n\nNo sé si mañana logre tener tu regalo 🎁, pero ten por seguro que sí tendrás detalles de parte de mí: no solo en tu cumple, no solo en Navidad, sino toda la vida.',
  },
  {
    day: 24,
    kind: 'vale',
    emoji: '🎄',
    title: 'Nochebuena (+ vale por una vida juntos)',
    message:
      'Nochebuena. La última que pasamos separados, la última que te extrañaré, porque quiero comenzar a construir la vida contigo.\n\nEspero que tengamos más momentos, y poder lograr en tu corazón y en tu mente lo que tú logras en mí.\n\nEste es el último vale de este año: vale por una vida juntos.\n\nTú decides si quieres canjearlo, porque si de mí depende, lo canjeo altoque: sin dudarlo, sin titubear, sin pensar en nada más.\n\nGracias por estos meses que llevas en mi vida, por estar cada día intentando ser mejor y remando en este lindo bote juntos 🚣.\n\nTe amo. Feliz Navidad, amor mío.',
  },
];
