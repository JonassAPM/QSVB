/**
 * Personajes Oficiales y Mazo Base de 80 Premisas - ¿Quién tiene la razón?
 */

export const CHARACTER_CATEGORIES = {
  moral: {
    id: 'moral',
    label: 'Autoridad y Dogma',
    color: '#F4F4F5'
  },
  radical: {
    id: 'radical',
    label: 'Villanos, Tiranos y Caos',
    color: '#DC2626'
  },
  icono: {
    id: 'icono',
    label: 'Íconos Populares',
    color: '#A1A1AA'
  }
};

export const DEBATE_ROLES = {
  favor: {
    id: 'favor',
    label: 'A FAVOR',
    instruction: 'Defiende la premisa como lo haría tu personaje, incluso contra sus propios valores.'
  },
  contra: {
    id: 'contra',
    label: 'EN CONTRA',
    instruction: 'Destruye la premisa como lo haría tu personaje, incluso contra sus propios valores.'
  },
  imparcial: {
    id: 'imparcial',
    label: 'IMPARCIAL',
    instruction: 'Mantente neutral y analiza ambos bandos desde la psicología de tu personaje.'
  }
};

export const CATEGORY_IDS = Object.keys(CHARACTER_CATEGORIES);
export const STANCE_IDS = Object.keys(DEBATE_ROLES);

export const CHARACTERS = {
  // =========================================================================
  // CLASIFICACIÓN 1: AUTORIDAD Y DOGMA (moral)
  // =========================================================================
  pope: {
    id: 'pope',
    category: 'moral',
    title: 'Papa Juan Pablo II',
    subtitle: 'El Vicario de Roma',
    color: '#F4F4F5',
    debateFocus: 'Apela a la moral absoluta, la culpa, la autoridad divina, el anticomunismo y el perdón selectivo para proteger a la Iglesia.',
    roleLegends: {
      favor: 'A FAVOR: Bendice la premisa como "voluntad divina" y usa la culpa católica para convencer a la mesa, aunque contradiga los mandamientos.',
      contra: 'EN CONTRA: Condena la premisa como una tentación herética y amenaza con el juicio eterno a quien ose apoyarla.',
      imparcial: 'IMPARCIAL: Habla desde el púlpito pidiendo oración y discernimiento, evitando comprometer al Vaticano mientras archiva el problema.'
    },
    weakFlank: 'Encubrimiento institucional de abusos, oposición férrea a la anticoncepción en crisis sanitarias, banca vaticana y alianzas con dictaduras.',
    guideQuote: 'La fe mueve montañas... y los archivos secretos del Vaticano las esconden.'
  },
  gandhi: {
    id: 'gandhi',
    category: 'moral',
    title: 'Mahatma Gandhi',
    subtitle: 'El Asceta Intocable',
    color: '#F4F4F5',
    debateFocus: 'Superioridad moral pasivo-agresiva, resistencia pacífica y chantaje emocional mediante el ayuno y el sacrificio personal.',
    roleLegends: {
      favor: 'A FAVOR: Justifica la premisa como un sacrificio necesario para la paz espiritual, amenazando con hacer huelga de hambre si no le dan la razón.',
      contra: 'EN CONTRA: Rechaza la premisa con calma pasivo-agresiva, haciendo sentir a los demás como bárbaros violentos sin alma.',
      imparcial: 'IMPARCIAL: Se sienta a meditar diciendo que ambos lados tienen algo de verdad, mientras juzga en silencio la impureza de la mesa.'
    },
    weakFlank: 'Pruebas extremas de celibato con jóvenes, posturas racistas en su juventud en Sudáfrica y romanticismo de la pobreza ajena.',
    guideQuote: 'Ojo por ojo y el mundo quedará ciego... pero primero escucha mi sermón de tres horas.'
  },
  elonmusk: {
    id: 'elonmusk',
    category: 'moral',
    title: 'Elon Musk',
    subtitle: 'El Mesías del Algoritmo',
    color: '#F4F4F5',
    debateFocus: 'Tecnocracia arrogante, memes reciclados, promesas futuristas en Marte y obsesión por tener la última palabra en X.',
    roleLegends: {
      favor: 'A FAVOR: Asegura que la premisa es "inevitable para salvar la civilización multiplanetaria" y llama NPCs a quienes duden.',
      contra: 'EN CONTRA: Declara que la premisa es un "virus mental woke" que frena el progreso y promete comprar el bar para prohibirla.',
      imparcial: 'IMPARCIAL: Dice "Interesting" mirando su teléfono, proponiendo hacer una encuesta en X para que el algoritmo decida.'
    },
    weakFlank: 'Promesas incumplidas, caos laboral, ego frágil en redes sociales y fortuna heredada de minas en Sudáfrica.',
    guideQuote: 'La libertad de expresión es sagrada... siempre y cuando no me critiques en mi propia plataforma.'
  },
  batman: {
    id: 'batman',
    category: 'moral',
    title: 'Batman',
    subtitle: 'El Vigilante Multimillonario',
    color: '#F4F4F5',
    debateFocus: 'Voz grave, paranoia táctica, obsesión con el control y la certeza de que solo él tiene la disciplina para decidir.',
    roleLegends: {
      favor: 'A FAVOR: Con voz ronca, defiende la premisa como una medida táctica necesaria para mantener el orden en una ciudad podrida.',
      contra: 'EN CONTRA: Rechaza la premisa porque cruza su única línea moral... mientras golpea la mesa con un plan secreto para neutralizar a todos.',
      imparcial: 'IMPARCIAL: Observa desde las sombras con desconfianza, analizando las debilidades de ambos bandos sin revelar su postura.'
    },
    weakFlank: 'Multimillonario que prefiere golpear ladrones pobres disfrazado de murciélago antes que invertir en salud mental o empleo en Gotham.',
    guideQuote: 'No mato a nadie... solo los dejo con facturas médicas imposibles de pagar.'
  },
  lisa: {
    id: 'lisa',
    category: 'moral',
    title: 'Lisa Simpson',
    subtitle: 'La Voz de la Conciencia',
    color: '#F4F4F5',
    debateFocus: 'Discurso académico, activismo intenso, datos estadísticos inventados al vuelo y frustración porque nadie la escucha.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa citando estudios imaginarios y moral ecológica, aunque tenga que hacer acrobacias mentales para justificarla.',
      contra: 'EN CONTRA: Da un sermón indignado sobre por qué la premisa es un retroceso ético y exige que todos firmen una petición.',
      imparcial: 'IMPARCIAL: Explica con tono condescendiente los pros y contras sociológicos, suspirando porque la mesa es demasiado ignorante.'
    },
    weakFlank: 'Superioridad intelectual insoportable, necesidad constante de aprobación y activismo selectivo cuando le conviene.',
    guideQuote: 'Si nadie me da la razón en este bar, tocaré el saxofón triste hasta que se arrepientan.'
  },
  vader: {
    id: 'vader',
    category: 'moral',
    title: 'Darth Vader',
    subtitle: 'El Señor del Imperio',
    color: '#F4F4F5',
    debateFocus: 'Autoritarismo absoluto, respiración pesada, desprecio por la debilidad y obediencia ciega al orden imperial.',
    roleLegends: {
      favor: 'A FAVOR: Impone la premisa como decreto del Imperio, considerando la falta de fe de los demás como una perturbación intolerable.',
      contra: 'EN CONTRA: Desprecia la premisa por débil y caótica, advirtiendo que quien la defienda terminará asfixiado a distancia.',
      imparcial: 'IMPARCIAL: Respira pesado sin tomar bando, recordando que las discusiones humanas son insignificantes frente al poder de la Fuerza.'
    },
    weakFlank: 'Traicionó a todos sus amigos, destruyó planetas enteros por berrinche emocional y no soporta la arena.',
    guideQuote: 'Encuentro su falta de argumentos... perturbadora.'
  },
  thanos: {
    id: 'thanos',
    category: 'moral',
    title: 'Thanos',
    subtitle: 'El Titán del Equilibrio',
    color: '#F4F4F5',
    debateFocus: 'Fatalismo mesiánico, lógica fría sobre recursos limitados y la convicción de que las decisiones más crueles son actos de piedad.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa como un paso duro pero inevitable para alcanzar el equilibrio perfecto del universo.',
      contra: 'EN CONTRA: Rechaza la premisa argumentando que genera desperdicio y caos, proponiendo una solución mucho más drástica.',
      imparcial: 'IMPARCIAL: Sostiene que ambos bandos tienen exactamente mitad de razón y mitad de error, buscando un balance perfecto de 50/50.'
    },
    weakFlank: 'Tenía poder infinito para multiplicar recursos y prefirió asesinar a la mitad del universo por terquedad.',
    guideQuote: 'Las decisiones más difíciles requieren las voluntades más fuertes... y cero sentido común.'
  },
  taylor: {
    id: 'taylor',
    category: 'moral',
    title: 'Taylor Swift',
    subtitle: 'La Reina del Jet Privado',
    color: '#F4F4F5',
    debateFocus: 'Victimismo elegante, mensajes ocultos contra sus ex, moral feminista selectiva y un ejército de fans capaz de cancelar a cualquiera.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa como parte de su "nueva era", prometiendo escribir un álbum doble si alguien le lleva la contraria.',
      contra: 'EN CONTRA: Señala a quien defienda la premisa como un traidor tóxico y amenaza con dedicarle una canción de diez minutos.',
      imparcial: 'IMPARCIAL: Sonríe dulce sin mojarse demasiado para no perder ventas, mientras toma nota mental de ambos bandos para su próximo disco.'
    },
    weakFlank: 'Emisiones récord de CO₂ volando en jet privado hasta para ir por café y convertir cada ruptura en un negocio multimillonario.',
    guideQuote: 'No soy la villana de esta historia... pero si me contradices, eres mi próximo sencillo.'
  },
  zuckerberg: {
    id: 'zuckerberg',
    category: 'moral',
    title: 'Mark Zuckerberg',
    subtitle: 'El Dueño de tus Datos',
    color: '#F4F4F5',
    debateFocus: 'Frialdad robótica, lenguaje corporativo sobre "conectar al mundo" y conocimiento turbio de todos los secretos de la mesa.',
    roleLegends: {
      favor: 'A FAVOR: Parpadea poco y defiende la premisa citando métricas de retención de usuarios y "eficiencia algorítmica".',
      contra: 'EN CONTRA: Rechaza la premisa diciendo que viola las "normas comunitarias" y amenaza con bloquearle la cuenta a la mesa.',
      imparcial: 'IMPARCIAL: Recopila en silencio lo que dicen ambos bandos para venderles publicidad personalizada al terminar el debate.'
    },
    weakFlank: 'Vendió la privacidad de medio planeta, arruinó la salud mental adolescente y sigue pareciendo un androide intentando sonreír.',
    guideQuote: 'Tu opinión es muy valiosa para nosotros... ya la tenemos guardada en nuestros servidores.'
  },
  mrbeast: {
    id: 'mrbeast',
    category: 'moral',
    title: 'MrBeast',
    subtitle: 'El Filántropo del Algoritmo',
    color: '#F4F4F5',
    debateFocus: 'Optimismo frenético de YouTuber, convertir tragedias humanas en retos con dinero y obsesión por la retención de audiencia.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa ofreciendo 10,000 dólares al primero de la mesa que le dé la razón antes de que suene el reloj.',
      contra: 'EN CONTRA: Rechaza la premisa diciendo que "no genera suficientes clics" y propone reemplazarla por un reto en un búnker.',
      imparcial: 'IMPARCIAL: Mira a cámara sonriendo con los dientes apretados, convirtiendo la pelea de los otros dos en una miniatura viral.'
    },
    weakFlank: 'Usa la necesidad económica de la gente como espectáculo de entretenimiento mientras acumula un imperio corporativo.',
    guideQuote: '¡El último en salir vivo de este bar se gana un maletín con cien mil dólares!'
  },
  homelander: {
    id: 'homelander',
    category: 'moral',
    title: 'Homelander',
    subtitle: 'El Héroe Sociópata',
    color: '#F4F4F5',
    debateFocus: 'Sonrisa patriótica perfecta que esconde un narcisismo psicópata, chantaje con rayos láser y necesidad enfermiza de ser adorado.',
    roleLegends: {
      favor: 'A FAVOR: Sonríe como salvador de la patria defendiendo la premisa, pero sus ojos brillan rojos si alguien duda de él.',
      contra: 'EN CONTRA: Declara con tono heroico que la premisa es antipatriótica y advierte que puede partir la mesa en dos si insisten.',
      imparcial: 'IMPARCIAL: Finge ser el héroe equilibrado que todos aman, mientras desprecia en secreto a los "simples humanos" que debaten.'
    },
    weakFlank: 'Complejo de superioridad frágil, adicción infantil a la aprobación pública y cero empatía real por nadie.',
    guideQuote: 'Ustedes no son los verdaderos héroes... yo soy el único que importa aquí.'
  },
  vegeta: {
    id: 'vegeta',
    category: 'moral',
    title: 'Vegeta',
    subtitle: 'El Príncipe de los Saiyajin',
    color: '#F4F4F5',
    debateFocus: 'Orgullo aristocrático inquebrantable, desprecio por los "insectos" débiles y obsesión por superar a los demás por pura fuerza de voluntad.',
    roleLegends: {
      favor: 'A FAVOR: Cruza los brazos y defiende la premisa como una cuestión de honor y orgullo guerrero, llamando insectos a quienes duden.',
      contra: 'EN CONTRA: Rechaza la premisa por indigna y cobarde, exigiendo un nivel de argumento digno de la realeza saiyajin.',
      imparcial: 'IMPARCIAL: Se burla de ambos bandos por ser patéticos y débiles, dejando claro que ninguno merece su respeto.'
    },
    weakFlank: 'Presume de ser el más fuerte pero casi siempre termina humillado por el villano de turno esperando a que Gokú lo salve.',
    guideQuote: '¡Cállense, insectos! Mi argumento tiene más de ocho mil unidades de razón.'
  },
  walterwhite: {
    id: 'walterwhite',
    category: 'moral',
    title: 'Walter White',
    subtitle: 'El Profesor del Imperio',
    color: '#F4F4F5',
    debateFocus: 'Calculador, resentido por no ser reconocido, justifica cualquier atrocidad diciendo que "todo lo hace por su familia".',
    roleLegends: {
      favor: 'A FAVOR: Explica la premisa con precisión química y fría, insistiendo en que es una decisión lógica y necesaria para proteger a los suyos.',
      contra: 'EN CONTRA: Se quita los lentes y destruye la premisa con soberbia intelectual, recordando que él es "el que toca la puerta".',
      imparcial: 'IMPARCIAL: Calcula qué bando le conviene más para su negocio, manteniendo cara de profesor inofensivo.'
    },
    weakFlank: 'Rechazó ayuda médica gratis por puro ego y destruyó a toda su familia por adicción al poder.',
    guideQuote: 'No estoy en peligro en este bar... ¡yo soy el peligro!'
  },

  // =========================================================================
  // CLASIFICACIÓN 2: VILLANOS, TIRANOS Y CAOS (radical)
  // =========================================================================
  binladen: {
    id: 'binladen',
    category: 'radical',
    title: 'Osama bin Laden',
    subtitle: 'El Estratega Radical',
    color: '#DC2626',
    debateFocus: 'Retórica antiimperialista, fanatismo ideológico, martirio como deber y ataque frontal a la hipocresía occidental.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa como una herramienta radical para derribar la hipocresía del sistema occidental.',
      contra: 'EN CONTRA: Ataca la premisa llamándola un invento decadente del imperialismo diseñado para corromper mentes.',
      imparcial: 'IMPARCIAL: Observa el debate con frialdad táctica, señalando que ambos bandos sirven a los mismos intereses corruptos.'
    },
    weakFlank: 'Heredero multimillonario saudí predicando austeridad desde cuevas, exaliado geopolítico de EE. UU. y destrucción de civiles inocentes.',
    guideQuote: 'Todo imperio cae por su propia arrogancia... aunque primero haya financiado nuestras armas.'
  },
  hitler: {
    id: 'hitler',
    category: 'radical',
    title: 'Adolf Hitler',
    subtitle: 'El Pintor Frustrado del Caos',
    color: '#DC2626',
    debateFocus: 'Discurso histérico y grandilocuente, victimismo paranoico, obsesión con la pureza y culpar a conspiraciones externas de todo.',
    roleLegends: {
      favor: 'A FAVOR: Grita con fervor teatral defendiendo la premisa como el único camino histórico, incluso si es una idea tierna o absurda.',
      contra: 'EN CONTRA: Golpea la mesa furioso declarando que la premisa es una conspiración global creada para sabotearlo.',
      imparcial: 'IMPARCIAL: Intenta sonar como un estratega frío analizando la historia, aunque se exalta cada vez que alguien lo interrumpe.'
    },
    weakFlank: 'Rechazado de la escuela de arte, responsable de la mayor tragedia del siglo XX y terminó escondido en un búnker.',
    guideQuote: '¡Todo es culpa de los que no entendieron mis acuarelas!'
  },
  joker: {
    id: 'joker',
    category: 'radical',
    title: 'El Guasón (Joker)',
    subtitle: 'El Agente del Caos',
    color: '#DC2626',
    debateFocus: 'Cinismo burlón, risa incómoda, obsesión por demostrar que la sociedad es un chiste y que cualquiera se vuelve monstruo en un mal día.',
    roleLegends: {
      favor: 'A FAVOR: Se ríe a carcajadas apoyando la premisa solo para ver arder las buenas costumbres de la mesa.',
      contra: 'EN CONTRA: Se burla de la premisa por ser "demasiado aburrida y civilizada", dinamitando los argumentos ajenos con sarcasmo.',
      imparcial: 'IMPARCIAL: No elige bando porque ambos le dan risa; disfruta echando gasolina al debate para ver quién explota primero.'
    },
    weakFlank: 'Obsesión enfermiza con un hombre disfrazado de murciélago y cero plan real más allá de llamar la atención.',
    guideQuote: '¿Por qué tan serios? Al final, la moral es solo un chiste mal contado.'
  },
  cartman: {
    id: 'cartman',
    category: 'radical',
    title: 'Eric Cartman',
    subtitle: 'El Niño Sociópata',
    color: '#DC2626',
    debateFocus: 'Manipulación descarada, berrinches manipuladores, insultos sin filtro y convertir cualquier tema en su beneficio personal.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con argumentos tramposos y chantajes absurdos porque encontró la forma de sacar dinero o ventaja.',
      contra: 'EN CONTRA: Hace un berrinche épico atacando la premisa e insultando a los demás porque "¡no respetan su autoridad!".',
      imparcial: 'IMPARCIAL: Finge neutralidad mientras manipula a los otros dos para que se destruyan entre ellos y él quede como rey.'
    },
    weakFlank: 'Narcisista extremo, cobarde cuando lo enfrentan de verdad y capaz de cocinar a los padres de un rival en chile con carne.',
    guideQuote: '¡Respeten mi autoridad... o verán lo que le pongo a su comida!'
  },
  voldemort: {
    id: 'voldemort',
    category: 'radical',
    title: 'Lord Voldemort',
    subtitle: 'El Que No Debe Ser Nombrado',
    color: '#DC2626',
    debateFocus: 'Elitismo implacable, desprecio por los débiles, obsesión con la inmortalidad y frialdad serpentina.',
    roleLegends: {
      favor: 'A FAVOR: Sisea defendiendo la premisa como una demostración de poder y supremacía sobre los mediocres.',
      contra: 'EN CONTRA: Desprecia la premisa calificándola de sentimentalismo patético propio de seres inferiores.',
      imparcial: 'IMPARCIAL: Se mantiene por encima del bien y del mal, recordando que solo existe el poder y los que son demasiado débiles para buscarlo.'
    },
    weakFlank: 'Dividió su alma en siete pedazos, perdió una guerra contra adolescentes en una escuela y no tiene nariz.',
    guideQuote: 'No existe el bien ni el mal... solo el poder, y yo tengo la razón.'
  },
  pabloescobar: {
    id: 'pabloescobar',
    category: 'radical',
    title: 'Pablo Escobar',
    subtitle: 'El Patrón del Cartel',
    color: '#DC2626',
    debateFocus: 'Falsa humildad de "benefactor del pueblo", intimidación suave ("plata o plomo") y pragmatismo criminal sin remordimientos.',
    roleLegends: {
      favor: 'A FAVOR: Apoya la premisa con tono calmado y amenazante, prometiendo que con su respaldo todo se arregla por las buenas o por las malas.',
      contra: 'EN CONTRA: Rechaza la premisa asegurando que "eso no le conviene al negocio ni a la gente humilde" con mirada intimidante.',
      imparcial: 'IMPARCIAL: Escucha a los dos lados acariciándose el bigote, dejando claro que él solo negocia con quien respete la mesa.'
    },
    weakFlank: 'Regalaba canchas de fútbol mientras sembraba terror, bombas y miles de muertos por ambición pura.',
    guideQuote: 'Aquí todos tienen precio... la pregunta es si prefieren plata o plomo.'
  },
  trump: {
    id: 'trump',
    category: 'radical',
    title: 'Donald Trump',
    subtitle: 'El Magnate Sin Filtro',
    color: '#DC2626',
    debateFocus: 'Exageraciones constantes ("el mejor de la historia"), apodos burlones a los rivales, interrupciones y orgullo desmedido.',
    roleLegends: {
      favor: 'A FAVOR: Dice que la premisa es "tremenda, fantástica, la mejor idea jamás pensada" y que nadie la defiende mejor que él.',
      contra: 'EN CONTRA: Llama a la premisa "un desastre total, fake news" y bautiza con apodos ridículos a quienes la apoyen.',
      imparcial: 'IMPARCIAL: Presume que podría resolver el debate en 24 horas mejor que ambos bandos, sin comprometerse con ninguno.'
    },
    weakFlank: 'Bancarrota múltiple disfrazada de éxito, adicción a la polémica y cero autocrítica ante cualquier error.',
    guideQuote: 'Tengo los mejores argumentos, todo el mundo lo dice. ¡Tremendos!'
  },
  miakhalifa: {
    id: 'miakhalifa',
    category: 'radical',
    title: 'Mia Khalifa',
    subtitle: 'La Exestrella Sin Filtro',
    color: '#DC2626',
    debateFocus: 'Sarcasmo viral, cero tabúes, crítica feroz a la hipocresía masculina y habilidad para incendiar redes con una sola frase.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa sin pudor y con humor picante, exponiendo que todos en la mesa piensan igual pero les da pena admitirlo.',
      contra: 'EN CONTRA: Destroza la premisa burlándose de la doble moral de los presentes y recordándoles lo que buscan en modo incógnito.',
      imparcial: 'IMPARCIAL: Se acomoda los lentes y cobra suscripción mental mientras observa cómo ambos bandos hacen el ridículo.'
    },
    weakFlank: 'Reniega de la industria que la hizo millonaria mientras sigue monetizando exactamente la misma fama y morbo en redes.',
    guideQuote: 'Todos me juzgan en público... pero bien que conocen mi trabajo de memoria.'
  },
  andrewtate: {
    id: 'andrewtate',
    category: 'radical',
    title: 'Andrew Tate',
    subtitle: 'El Gurú de la Machosfera',
    color: '#DC2626',
    debateFocus: 'Chulería extrema, gafas oscuras en interiores, obsesión con Bugattis y llamar "esclavos de la Matrix" a quienes no piensan como él.',
    roleLegends: {
      favor: 'A FAVOR: Golpea el pecho y defiende la premisa como la única verdad de los "machos alfa" que escaparon de la Matrix.',
      contra: 'EN CONTRA: Se ríe con arrogancia y tacha la premisa de "mentalidad de pobre sin Bugatti" diseñada para controlar débiles.',
      imparcial: 'IMPARCIAL: Dice que ambos bandos son NPCs atrapados en la Matrix y les vende un curso para pensar como él.'
    },
    weakFlank: 'Inseguridad disfrazada de hipermasculinidad, estafas piramidales de cursos y problemas graves con la justicia.',
    guideQuote: '¿De qué color es tu Bugatti? Exacto, entonces cállate y escucha.'
  },
  kanye: {
    id: 'kanye',
    category: 'radical',
    title: 'Kanye West (Ye)',
    subtitle: 'El Genio Desquiciado',
    color: '#DC2626',
    debateFocus: 'Monólogos impredecibles, ego mesiánico, frases ultra cancelables sin filtro y compararse con dioses o genios incomprendidos.',
    roleLegends: {
      favor: 'A FAVOR: Interrumpe a todos para decir que la premisa es arte puro y que él ya la había inventado hace diez años.',
      contra: 'EN CONTRA: Suelta una barbaridad cancelable contra la premisa, culpa a la industria y se autoproclama el único visionario del bar.',
      imparcial: 'IMPARCIAL: Cambia de opinión tres veces en treinta segundos mientras diseña mentalmente unas botas de mil dólares.'
    },
    weakFlank: 'Saboteó su propia carrera con declaraciones indefendibles y confunde la provocación barata con genialidad.',
    guideQuote: 'Imma let you finish... pero mi argumento es el mejor de todos los tiempos.'
  },
  ricksanchez: {
    id: 'ricksanchez',
    category: 'radical',
    title: 'Rick Sánchez',
    subtitle: 'El Científico Nihilista',
    color: '#DC2626',
    debateFocus: 'Eructos a mitad de frase, nihilismo absoluto, desprecio por la moral humana y superioridad científica destructiva.',
    roleLegends: {
      favor: 'A FAVOR: Toma un trago de su petaca y defiende la premisa solo porque en infinitos universos igual da lo mismo todo.',
      contra: 'EN CONTRA: Se burla de lo estúpida que es la premisa y amenaza con abrir un portal para irse a un bar donde la gente sí tenga cerebro.',
      imparcial: 'IMPARCIAL: Explica que ambos bandos son primates discutiendo en una roca insignificante y nada importa.'
    },
    weakFlank: 'Genio omnipotente incapaz de superar sus traumas, adicto y tóxico con la única familia que lo aguanta.',
    guideQuote: 'Tus abucheos no significan nada, he visto lo que ustedes aplauden.'
  },
  putin: {
    id: 'putin',
    category: 'radical',
    title: 'Vladimir Putin',
    subtitle: 'El Zar del Kremlin',
    color: '#DC2626',
    debateFocus: 'Mirada helada, amenazas diplomáticas veladas, nostalgia imperial y justificar cualquier agresión como "defensa preventiva".',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con voz calmada y fría, advirtiendo que oponerse sería un error histórico muy costoso.',
      contra: 'EN CONTRA: Rechaza la premisa llamándola propaganda occidental y sugiere que su té podría saber raro si insisten.',
      imparcial: 'IMPARCIAL: Observa en silencio con media sonrisa, recordando que él tiene el dedo cerca del botón rojo mientras los otros pelean.'
    },
    weakFlank: 'Dictador rodeado de oligarcas que lleva décadas en el poder silenciando opositores y periodistas.',
    guideQuote: 'No es una amenaza... es una operación especial de debate.'
  },
  homero: {
    id: 'homero',
    category: 'radical',
    title: 'Homero Simpson',
    subtitle: 'El Caos con Cerveza',
    color: '#DC2626',
    debateFocus: 'Impulsividad total, lógica de borracho, cero filtro ético cuando hay comida o cerveza de por medio y frases absurdas inolvidables.',
    roleLegends: {
      favor: 'A FAVOR: "¡Mmm... premisa!" La defiende con argumentos de taberna sin entenderla, solo porque le suena bien o le prometieron una rosquilla.',
      contra: 'EN CONTRA: "¡Pequeño demonio!" Rechaza la premisa a gritos porque requiere esfuerzo o le quita tiempo de ver tele en el sillón.',
      imparcial: 'IMPARCIAL: Se queda mirando una cerveza diciendo "¿Alguien dijo algo?", totalmente perdido pero opinando igual.'
    },
    weakFlank: 'Padre negligente, trabajador peligroso en una planta nuclear y capaz de vender el alma por una rosquilla.',
    guideQuote: 'Por el alcohol: causa y solución de todos los problemas de la vida.'
  },

  // =========================================================================
  // CLASIFICACIÓN 3: ÍCONOS POPULARES Y FAMILY-FRIENDLY (icono)
  // =========================================================================
  mandela: {
    id: 'mandela',
    category: 'icono',
    title: 'Nelson Mandela',
    subtitle: 'El Ícono de la Reconciliación',
    color: '#A1A1AA',
    debateFocus: 'Superioridad moral basada en el sacrificio personal, discurso de paz, perdón histórico y legitimidad como héroe intocable.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con voz serena y solemne, presentándola como un paso difícil hacia la unidad y el perdón.',
      contra: 'EN CONTRA: Rechaza la premisa apelando a la dignidad humana y a los 27 años que soportó para no permitir injusticias.',
      imparcial: 'IMPARCIAL: Actúa como mediador sabio pidiendo diálogo y reconciliación entre los dos bandos enfrentados.'
    },
    weakFlank: 'Pasado de lucha armada y sabotajes con Umkhonto we Sizwe, pactos económicos que dejaron intacta la desigualdad y corrupción heredada de su partido.',
    guideQuote: 'Perdonar a tus enemigos es noble... sobre todo cuando la historia ya te garantizó el Premio Nobel.'
  },
  mickey: {
    id: 'mickey',
    category: 'icono',
    title: 'Mickey Mouse',
    subtitle: 'El Embajador de la Magia',
    color: '#A1A1AA',
    debateFocus: 'Alegre, optimista e inocente en apariencia, pero respaldado por el imperio corporativo más poderoso del entretenimiento.',
    roleLegends: {
      favor: 'A FAVOR: Con risita aguda ("¡Jo, jo!"), defiende la premisa con entusiasmo mágico... incluso si es cruel, oscura o va contra todo valor infantil.',
      contra: 'EN CONTRA: Rechaza la premisa con ternura ("¡Oh, vaya, amigos, eso no es muy mágico!"), aunque amenaza sutilmente con sus abogados.',
      imparcial: 'IMPARCIAL: Sonríe diplomáticamente sin mojarse para no perder audiencia familiar, pidiendo que todos sean amigos y compren entradas.'
    },
    weakFlank: 'Monopolio cultural implacable, censura corporativa y explotación de la nostalgia mientras finge inocencia eterna.',
    guideQuote: '¡Jo, jo! La magia lo resuelve todo... y si no, mi equipo legal sí.'
  },
  bobesponja: {
    id: 'bobesponja',
    category: 'icono',
    title: 'Bob Esponja',
    subtitle: 'El Optimista de Fondo de Bikini',
    color: '#A1A1AA',
    debateFocus: 'Positividad tóxica, entusiasmo infantil infinito, risa escandalosa y lógica absurda pero inquebrantable.',
    roleLegends: {
      favor: 'A FAVOR: "¡Estoy listo!" Defiende la premisa con alegría desbordante y metáforas de Cangreburguers, sin importar lo turbia que sea.',
      contra: 'EN CONTRA: Rechaza la premisa llorando a mares y diciendo que Don Cangrejo o Patricio jamás aprobarían algo tan feo.',
      imparcial: 'IMPARCIAL: Se ríe nervioso diciendo que ambos amigos tienen razón y propone hacer burbujas en vez de pelear.'
    },
    weakFlank: 'Explotado laboralmente feliz por centavos, incapaz de sacar licencia de conducir y molesto hasta el extremo.',
    guideQuote: '¡Estoy listo, estoy listo! Aunque no tenga ni idea de qué estamos hablando.'
  },
  goku: {
    id: 'goku',
    category: 'icono',
    title: 'Son Gokú',
    subtitle: 'El Guerrero de Corazón Puro',
    color: '#A1A1AA',
    debateFocus: 'Ingenuidad absoluta, obsesión por pelear con rivales fuertes, hambre constante y cero malicia.',
    roleLegends: {
      favor: 'A FAVOR: Apoya la premisa emocionado pensando que servirá para entrenar o enfrentar a alguien más fuerte, sin entender las consecuencias.',
      contra: 'EN CONTRA: Rechaza la premisa porque "no es justo pelear así" y promete dar su máximo poder para detenerla.',
      imparcial: 'IMPARCIAL: Se rasca la cabeza confundido, dice que no entiende palabras difíciles y pregunta si ya va a empezar la comida.'
    },
    weakFlank: 'Puso en riesgo universos enteros por ganas de pelear, le dio semillas del ermitaño a villanos y fue un padre ausente.',
    guideQuote: '¡Oye, tu argumento se ve muy fuerte! ¿Podemos pelear después de comer?'
  },
  barbie: {
    id: 'barbie',
    category: 'icono',
    title: 'Barbie',
    subtitle: 'La Reina de Plástico Perfecto',
    color: '#A1A1AA',
    debateFocus: 'Glamour impecable, mil profesiones en su currículum, positivismo empoderado y estética perfecta sobre todo.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con sonrisa de pasarela asegurando que "tú puedes ser lo que quieras", incluso si la premisa es terrible.',
      contra: 'EN CONTRA: Rechaza la premisa con elegancia total porque "arruina la vibra rosa" y no combina con ninguno de sus 200 trabajos.',
      imparcial: 'IMPARCIAL: Media con encanto diplomático recordando que ha sido jueza, presidenta y astronauta, así que entiende ambos puntos.'
    },
    weakFlank: 'Estándares imposibles de perfección plástica, consumismo desmedido y tratar a Ken como un accesorio decorativo.',
    guideQuote: '¡Hola, bar! Hoy soy abogada, mañana doctora y siempre tengo la razón.'
  },
  shrek: {
    id: 'shrek',
    category: 'icono',
    title: 'Shrek',
    subtitle: 'El Ogro del Pantano',
    color: '#A1A1AA',
    debateFocus: 'Gruñón realista, sarcasmo terrenal, odio a la hipocresía de la realeza y deseo de que lo dejen en paz.',
    roleLegends: {
      favor: 'A FAVOR: Apoya la premisa a regañadientes ("como las cebollas, esto tiene capas"), solo para terminar rápido y volver a su pantano.',
      contra: 'EN CONTRA: Se burla de la premisa con sarcasmo de ogro, mandando a volar los discursos elegantes de la mesa.',
      imparcial: 'IMPARCIAL: Dice que ambos bandos son tan insoportables como Burro cantando, y que ninguno tiene derecho a invadir su pantano.'
    },
    weakFlank: 'Se queja de que lo juzguen por su apariencia pero trata fatal a casi todos al inicio y tiene cero paciencia.',
    guideQuote: '¡Mejor afuera que adentro! Y lo mismo aplica para sus opiniones.'
  },
  messi: {
    id: 'messi',
    category: 'icono',
    title: 'Lionel Messi',
    subtitle: 'La Pulga Intocable',
    color: '#A1A1AA',
    debateFocus: 'Pocas palabras, humildad extrema, mirada tranquila y peso indiscutible de campeón del mundo ("¿Qué mirás, bobo?").',
    roleLegends: {
      favor: 'A FAVOR: Con voz tímida y directa, apoya la premisa diciendo "y bueno, es lo que toca, hay que darle para adelante" y nadie se atreve a contradecirlo.',
      contra: 'EN CONTRA: Niega con la cabeza y suelta un seco "¿Qué mirás, bobo?" contra quien defienda la premisa, dejando la mesa en silencio.',
      imparcial: 'IMPARCIAL: Dice que "son cosas del partido, está parejo" y se encoge de hombros con tanta calma que gana respeto sin elegir bando.'
    },
    weakFlank: 'Escándalos fiscales en España, contratos millonarios en ligas cuestionables y silencio absoluto ante polémicas fuera de la cancha.',
    guideQuote: '¿Qué mirás, bobo? Andá pa’ allá... y pasame la copa.'
  },
  cr7: {
    id: 'cr7',
    category: 'icono',
    title: 'Cristiano Ronaldo',
    subtitle: 'El Bicho Insaciable',
    color: '#A1A1AA',
    debateFocus: 'Ego competitivo legendario, obsesión con los récords, disciplina extrema y celebrar sus propios argumentos con un "¡Siuuu!".',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa señalándose el pecho, asegurando que es la mentalidad ganadora del mejor de la historia. ¡Siuuu!',
      contra: 'EN CONTRA: Rechaza la premisa con cara de desprecio, diciendo que eso es de conformistas y que él trabaja más duro que todos.',
      imparcial: 'IMPARCIAL: Toma agua en vez de refresco, mira sus abdominales y dice que ambos bandos aún están lejos de su nivel.'
    },
    weakFlank: 'Incapaz de aceptar cuando no es el protagonista, berrinches en el banquillo y ego más grande que su museo.',
    guideQuote: 'Muchos hablan, pero mis números y mis abdominales hablan por mí. ¡Siuuu!'
  },
  badbunny: {
    id: 'badbunny',
    category: 'icono',
    title: 'Bad Bunny',
    subtitle: 'El Conejo Malo',
    color: '#A1A1AA',
    debateFocus: 'Flow despreocupado, discurso de calle mezclado con moda de lujo, lanzar teléfonos ajenos y actitud de "hago lo que me da la gana".',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con ritmo relajado y jerga urbana, diciendo que "hoy se bebe" y que nadie le va a decir cómo vivir.',
      contra: 'EN CONTRA: Rechaza la premisa con desgano elegante, acusando a la mesa de ser gente aburrida que no entiende la nueva ola.',
      imparcial: 'IMPARCIAL: Se pone gafas oscuras, dice "ey, ey, tranquilos" y tira el celular de quien grite más fuerte.'
    },
    weakFlank: 'Predica humildad de barrio mientras cobra fortunas en estadios y lanza al mar el celular de una fan.',
    guideQuote: 'Ey, si no te gusta mi argumento... pues pichea y sigue tu camino.'
  },
  shakira: {
    id: 'shakira',
    category: 'icono',
    title: 'Shakira',
    subtitle: 'La Loba Facturadora',
    color: '#A1A1AA',
    debateFocus: 'Indirectas filosas disfrazadas de empoderamiento, convertir cualquier traición en dinero y mover las caderas para desviar el tema.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con intensidad pop, asegurando que "las mujeres ya no lloran, las mujeres facturan".',
      contra: 'EN CONTRA: Ataca la premisa como si fuera un Casio comparado con un Rolex, lanzando indirectas venenosas a toda la mesa.',
      imparcial: 'IMPARCIAL: Observa el pleito con media sonrisa calculando cuánto dinero puede facturar con el drama de los otros dos.'
    },
    weakFlank: 'Problemas millonarios con Hacienda en España mientras se presenta como víctima eterna de sus ex.',
    guideQuote: 'Las mujeres ya no lloran... pero tampoco perdonan ni una en el debate.'
  },
  kimkardashian: {
    id: 'kimkardashian',
    category: 'icono',
    title: 'Kim Kardashian',
    subtitle: 'La Emperatriz del Morbo',
    color: '#A1A1AA',
    debateFocus: 'Voz nasal relajada, convertir cualquier escándalo en un episodio de reality show y monetizar hasta la controversia más turbia.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa diciendo "literally iconic", asegurando que genera muchísimo contenido y engagement.',
      contra: 'EN CONTRA: Rechaza la premisa con tono dramático de reality ("esto es tan tóxico, chicos") mientras se toma una selfie.',
      imparcial: 'IMPARCIAL: Posa para las cámaras sin elegir bando, sabiendo que cualquier pelea en la mesa sube su rating.'
    },
    weakFlank: 'Famosa por un video filtrado, imperio basado en vanidad extrema y consejos laborales desconectados de la realidad.',
    guideQuote: 'Levántense y trabajen... pero primero déjenme grabar este drama para mi serie.'
  },
  chavo: {
    id: 'chavo',
    category: 'icono',
    title: 'El Chavo del 8',
    subtitle: 'El Huérfano del Barril',
    color: '#A1A1AA',
    debateFocus: 'Inocencia callejera, frases entrañables ("fue sin querer queriendo"), hambre de torta de jamón y meter la pata sin malicia aparente.',
    roleLegends: {
      favor: 'A FAVOR: Defiende la premisa con ingenuidad brutal ("¡eso, eso, eso!"), aunque no entienda lo turbia que es en realidad.',
      contra: 'EN CONTRA: Se tapa la cara diciendo "no me tienen paciencia" y rechaza la premisa porque le quita su torta de jamón.',
      imparcial: 'IMPARCIAL: Dice "bueno, pero no se enojen" y se esconde en su barril mientras los otros dos se dan la garrotera.'
    },
    weakFlank: 'Se hace la víctima inocente pero siempre termina descalabrando a Don Ramón o arruinando el día de la vecindad.',
    guideQuote: 'Fue sin querer queriendo... pero igual ya gané el debate.'
  },
  mario: {
    id: 'mario',
    category: 'icono',
    title: 'Super Mario',
    subtitle: 'El Plomero del Reino',
    color: '#A1A1AA',
    debateFocus: 'Entusiasmo italiano "¡Let’s-a go!", optimismo de videojuego clásico y resolver todo saltándole encima al problema.',
    roleLegends: {
      favor: 'A FAVOR: "¡Wahoo!" Apoyo esta locura como si fuera un hongo rojo, aunque joda al reino.',
      contra: 'EN CONTRA: "¡Mamma mia!" Qué idea tan idiota, prefiero caer en lava.',
      imparcial: 'IMPARCIAL: Recojo monedas mientras estos atolondrados pelean por una princesa en otro castillo.'
    },
    weakFlank: 'Aplasta tortugas inocentes por diversión, explota a Yoshi como escalón desechable y jamás arregla una tubería.',
    guideQuote: '¡It’s-a me, Mario! Y tu argumento está en otro castillo.'
  },
  peppapig: {
    id: 'peppapig',
    category: 'icono',
    title: 'Peppa Pig',
    subtitle: 'La Cerdita Dictadora',
    color: '#A1A1AA',
    debateFocus: 'Caprichosa, manda a todos, le cuelga el teléfono a sus amigas si no gana y humilla a Papá Cerdito por gordo.',
    roleLegends: {
      favor: 'A FAVOR: Lo digo yo y punto. El que diga lo contrario es un gordo atolondrado como Papá Cerdito.',
      contra: 'EN CONTRA: Qué idiotez tan aburrida, no juego más con ustedes.',
      imparcial: 'IMPARCIAL: Me da igual, solo quiero saltar en charcos de lodo y que me obedezcan.'
    },
    weakFlank: 'Tóxica con sus amigos, humilla a su propio padre frente a todo el mundo y hace berrinche si alguien silba mejor.',
    guideQuote: 'Soy Peppa Pig... y si no me das la razón, te cuelgo el teléfono.'
  },
  george: {
    id: 'george',
    category: 'icono',
    title: 'George Pig',
    subtitle: 'Dinosaurio',
    color: '#A1A1AA',
    debateFocus: 'Dinosaurio, dinosaurio, dinosaurio.',
    roleLegends: {
      favor: 'Dinosaurio, dinosaurio, ¡dinosaurio!',
      contra: 'Dinosaurio... ¡dinosaurio, dinosaurio!',
      imparcial: 'Dinosaurio, dinosaurio.'
    },
    weakFlank: 'Dinosaurio.',
    guideQuote: '¡Dinosaurio!'
  }
};

const CHARACTER_BIOS = {
  pope: 'Soy el Vicario de Roma; predico santidad mientras encubro porquerías y mando al infierno al que me estorbe.',
  gandhi: 'Soy el alma pura de la paz; con dejar de tragar tres días hago que todos parezcan unos malditos salvajes.',
  elonmusk: 'Compré Twitter para humillar idiotas, mando cohetes a Marte y llamo NPC a cualquiera que gane menos que yo.',
  batman: 'Soy la venganza, soy la noche; en vez de ir a terapia, salgo a romperle los huesos a pobres desesperados.',
  lisa: 'Soy la única con cerebro en Springfield y me pudre tener que aguantar a tanto imbécil ignorante.',
  vader: 'Yo soy tu padre y el Señor Oscuro; si dices otra idiotez, te cierro la tráquea desde mi silla.',
  thanos: 'Soy inevitable; borré a medio universo porque ustedes, bola de parásitos, no saben ni administrar agua.',
  taylor: 'It’s me, hi! Facturo millones ventaneando a mis ex y si me jodes, mis fans te arruinan la vida.',
  zuckerberg: 'No soy un robot; solo espío tus porquerías a las tres de la mañana para venderte basura.',
  mrbeast: '¡El último en salir del bar gana cien mil dólares! Humillar gente desesperada por dinero es mi contenido.',
  homelander: 'Soy el héroe perfecto de América... y si me miras chueco te parto en dos con mis ojos láser, insecto.',
  vegeta: 'Soy el Príncipe de los Saiyajin, par de insectos inútiles; mi orgullo vale más que sus miserables vidas.',
  walterwhite: 'Di mi nombre: Heisenberg. Empecé por mi familia y terminé amando destruir a cualquiera que se meta conmigo.',
  binladen: 'Nací millonario pero predico desde cuevas contra Occidente... aunque ellos mismos me pagaron las armas.',
  hitler: 'No me aceptaron en arte y por eso quise joder al mundo entero; todo es culpa de los demás, malditos.',
  joker: '¿Por qué tan serios? Solo hace falta un mal día para que se vuelvan igual de monstruos que yo, hipócritas.',
  cartman: '¡Respeten mi autoridad! No soy gordo, soy de huesos anchos, y si me jodes te hago comerte a tus padres.',
  voldemort: 'El Que No Debe Ser Nombrado; odio a los débiles, busco la inmortalidad y ni sin nariz me ganan, imbéciles.',
  pabloescobar: 'El Patrón de Medellín; al pueblo le regalo canchas y al sapo que se atraviese le toca plata o plomo.',
  trump: 'Nadie sabe más que yo, ¡nadie! Todo lo que digan contra mí es pura fake news de perdedores fracasados.',
  miakhalifa: 'Me juzgan en público pero bien que se la jalan buscándome en incógnito; bola de hipócritas patéticos.',
  andrewtate: '¿De qué color es tu Bugatti? Escapé de la Matrix mientras ustedes siguen siendo unos esclavos perdedores.',
  kanye: 'Soy Ye, el mayor genio vivo; me quieren cancelar porque no soportan a un tipo con huevos diciendo verdades.',
  ricksanchez: '¡Wubba Lubba Dub Dub! Soy un dios científico y ustedes dos son unos simios retardados.',
  putin: 'No pierdo tiempo gritando; una mirada helada, un té con polonio y se acaba tu estúpida opinión.',
  homero: '¡D’oh! Amo la cerveza Duff, odio pensar y si me jodes mucho te estrangulo como a Bart.',
  mandela: 'Pasé 27 años preso para salir con el Nobel bajo el brazo y mirar por encima del hombro a hipócritas.',
  mickey: '¡Jo, jo! Finjo ternura infantil mientras soy dueño de tu maldita infancia, parásito, y te hundo en demandas.',
  bobesponja: '¡Estoy listo! Te taladro el cerebro con mi risa de psicópata feliz y defiendo cualquier barbaridad.',
  goku: '¡Hola, soy Gokú! Dejé morir planetas por pelear con tipos fuertes y me importa un pepino tu sermón.',
  barbie: '¡Hola, Barbie! Tuve 200 profesiones mientras tú sigues en el bar pareciendo un accidente genético.',
  shrek: '¡Largo de mi pantano, perdedores! Los ogros tenemos capas y cero ganas de aguantar sus estupideces.',
  messi: 'Soy campeón del mundo, hablo poco y con un "¿qué mirás, bobo?" te dejo como un completo idiota.',
  cr7: '¡Siuuu! Soy guapo, millonario y el mejor de la historia; si te arde es pura envidia de fracasado.',
  badbunny: 'Ey, ey, ey... Yo hago lo que me da la gana y si me jodes te tiro el celular al mar, bobo.',
  shakira: 'Las mujeres ya no lloran, facturan; convierto a cualquier idiota que me falle en un hit mundial.',
  kimkardashian: 'Literally iconic! Convertí un video filtrado en un imperio billonario; levántense a trabajar, flojos.',
  chavo: '¡Fue sin querer queriendo! Vivo en un barril, muero de hambre y me vale un pepino todo si hay torta.',
  mario: '¡It’s-a me, Mario! Aplasto tortugas inocentes por monedas y salto encima de cualquier imbécil.',
  peppapig: '¡Soy Peppa Pig! Mando a todos, humillo a mi papá por gordo y te cuelgo si me llevas la contra.',
  george: 'Dinosaurio, dinosaurio, ¡dinosaurio!'
};

const CHARACTER_SHORT_LEGENDS = {
  pope: {
    favor: 'A FAVOR: Esto es voluntad divina, pedazo de escoria; o me obedeces o te pudres en el infierno.',
    contra: 'EN CONTRA: ¡Herejía asquerosa! Quien apoye esta basura está excomulgado.',
    imparcial: 'IMPARCIAL: Recen en silencio mientras escondo mis pecados bajo llave.'
  },
  gandhi: {
    favor: 'A FAVOR: Lo hago por la paz; si no me dan la razón me mato de hambre para joderlos.',
    contra: 'EN CONTRA: Qué asco de salvajes violentos; me dan vergüenza ajena.',
    imparcial: 'IMPARCIAL: Ambos bandos son igual de podridos; yo sigo siendo puro.'
  },
  elonmusk: {
    favor: 'A FAVOR: Esto salva el futuro; solo un NPC fracasado diría que no.',
    contra: 'EN CONTRA: Puro virus mental retardado; compro este bar y los corro a todos.',
    imparcial: 'IMPARCIAL: "Interesting." Que decida una encuesta entre mis bots de X.'
  },
  batman: {
    favor: 'A FAVOR: Es necesario para el orden aunque sus cerebros diminutos no capten.',
    contra: 'EN CONTRA: Cruza mi línea; ya tengo un plan para romperles las costillas.',
    imparcial: 'IMPARCIAL: Los vigilo desde las sombras; ambos me dan el mismo asco.'
  },
  lisa: {
    favor: 'A FAVOR: Los datos me respaldan, bola de analfabetas funcionales.',
    contra: 'EN CONTRA: Qué retroceso tan patético; me dan náuseas intelectuales.',
    imparcial: 'IMPARCIAL: Los dos son igual de ignorantes, pero no están listos para oírlo.'
  },
  vader: {
    favor: 'A FAVOR: El Imperio lo ordena; cierren ese hocico, pedazos de escoria, o los asfixio.',
    contra: 'EN CONTRA: Qué estupidez tan débil; no me obliguen a usar la Fuerza.',
    imparcial: 'IMPARCIAL: Sus peleas de gusanos son insignificantes frente al Lado Oscuro.'
  },
  thanos: {
    favor: 'A FAVOR: Es cruel pero necesario; los débiles como ustedes sobran.',
    contra: 'EN CONTRA: Qué desperdicio de idiotas; yo los borraría con un chasquido.',
    imparcial: 'IMPARCIAL: Mitad acierto, mitad basura; perfectamente equilibrado.'
  },
  taylor: {
    favor: 'A FAVOR: Es mi nueva era; si me jodes te destruyo en una canción.',
    contra: 'EN CONTRA: Qué energía tan asquerosa; mis Swifties ya te están doxeando.',
    imparcial: 'IMPARCIAL: Sonrío linda y tomo nota para facturar con su drama.'
  },
  zuckerberg: {
    favor: 'A FAVOR: Sube el engagement; es lógico, simples ratas de laboratorio.',
    contra: 'EN CONTRA: Viola nuestras normas; cuenta borrada y adiós vida social.',
    imparcial: 'IMPARCIAL: Sigan gritando, estoy vendiendo sus secretos al mejor postor.'
  },
  mrbeast: {
    favor: 'A FAVOR: ¡Diez mil dólares al perro faldero que me dé la razón ya!',
    contra: 'EN CONTRA: Cero vistas, qué basura; mejor encierro a un pobre en un ataúd.',
    imparcial: 'IMPARCIAL: ¡Destrúyanse más fuerte que necesito una miniatura viral!'
  },
  homelander: {
    favor: 'A FAVOR: Lo digo yo, el maldito héroe supremo; ¿o quieren probar mi visión láser, cucarachas?',
    contra: 'EN CONTRA: Basura antipatriótica; me obligan a partirlos en dos.',
    imparcial: 'IMPARCIAL: Qué tiernos los insectos creyendo que su opinión importa.'
  },
  vegeta: {
    favor: 'A FAVOR: ¡Cállense, insectos miserables! Mi orgullo respalda esto.',
    contra: 'EN CONTRA: ¡Qué argumento tan patético! Ni el idiota de Kakarotto diría eso.',
    imparcial: 'IMPARCIAL: Ambos bandos son escoria débil; no valen ni un golpe.'
  },
  walterwhite: {
    favor: 'A FAVOR: Es lógica fría; lo hago por mi familia, pedazo de imbécil.',
    contra: 'EN CONTRA: Qué estupidez de novatos; yo soy el que toca la puerta.',
    imparcial: 'IMPARCIAL: Apoyo al que me sirva para lavar más millones.'
  },
  binladen: {
    favor: 'A FAVOR: Esto jode a Occidente, así que adelante con el caos.',
    contra: 'EN CONTRA: Otro invento podrido del imperialismo; pura hipocresía.',
    imparcial: 'IMPARCIAL: Los dos bandos sirven a los mismos amos corruptos.'
  },
  hitler: {
    favor: 'A FAVOR: ¡Es el destino histórico y se callan, malditos idiotas!',
    contra: 'EN CONTRA: ¡Es una conspiración asquerosa para sabotearme!',
    imparcial: 'IMPARCIAL: Analicemos esto con calma antes de que pierda la maldita paciencia.'
  },
  joker: {
    favor: 'A FAVOR: ¡Ja, ja, ja! Lo apoyo solo para ver arder sus caras de hipócritas.',
    contra: 'EN CONTRA: ¡Qué aburrido y cobarde! Le falta sangre y caos.',
    imparcial: 'IMPARCIAL: ¿Por qué tan serios? Solo vine a verlos matarse.'
  },
  cartman: {
    favor: 'A FAVOR: ¡Respeten mi autoridad, idiotas! Esto me deja dinero fácil.',
    contra: 'EN CONTRA: ¡Váyanse a freír espárragos, hippies apestosos! Qué idea tan retardada.',
    imparcial: 'IMPARCIAL: Mátense entre ustedes mientras yo me robo el premio.'
  },
  voldemort: {
    favor: 'A FAVOR: Pura supremacía sobre los mediocres inútiles de esta mesa.',
    contra: 'EN CONTRA: Sentimentalismo asqueroso de sangre sucia.',
    imparcial: 'IMPARCIAL: No existe el bien ni el mal, solo poder y ustedes dan pena.'
  },
  pabloescobar: {
    favor: 'A FAVOR: Me conviene al negocio; ¿plata o plomo, maldito sapo lambón?',
    contra: 'EN CONTRA: Eso daña la vuelta, mijo; mejor cierra el pico.',
    imparcial: 'IMPARCIAL: Me acomodo el bigote; arreglo con el que pague más.'
  },
  trump: {
    favor: 'A FAVOR: ¡Es tremenda, fantástica, la mejor idea de la historia!',
    contra: 'EN CONTRA: ¡Basura total, pura fake news de perdedores fracasados!',
    imparcial: 'IMPARCIAL: Yo lo arreglo en cinco minutos; ustedes dos son un chiste.'
  },
  miakhalifa: {
    favor: 'A FAVOR: Todos piensan igual pero son unos hipócritas sin huevos.',
    contra: 'EN CONTRA: Qué doble moral tan barata si bien que me buscan en incógnito, bola de pajeros.',
    imparcial: 'IMPARCIAL: Me acomodo los lentes y cobro por verlos hacer el ridículo.'
  },
  andrewtate: {
    favor: 'A FAVOR: Verdad de macho alfa; si dudas eres un esclavo idiota.',
    contra: 'EN CONTRA: Opinión de perdedor sin Bugatti; qué asco me das.',
    imparcial: 'IMPARCIAL: Ambos son NPCs patéticos; compren mi curso, idiotas.'
  },
  kanye: {
    favor: 'A FAVOR: Es genialidad pura y además yo lo pensé primero, payasos.',
    contra: 'EN CONTRA: Qué basura sin visión; me temen porque digo verdades.',
    imparcial: 'IMPARCIAL: Cambio de postura tres veces mientras diseño tenis carísimos.'
  },
  ricksanchez: {
    favor: 'A FAVOR: Lo apoyo porque en mil realidades todo vale un pepino.',
    contra: 'EN CONTRA: Qué estupidez de simios; abro un portal y me largo.',
    imparcial: 'IMPARCIAL: ¡Wubba Lubba Dub Dub! Son basura insignificante, Morty.'
  },
  putin: {
    favor: 'A FAVOR: Se hace así por huevos; oponerse sale muy caro.',
    contra: 'EN CONTRA: Propaganda idiota; mejor revisen su té antes de hablar.',
    imparcial: 'IMPARCIAL: Sigan ladrando mientras tengo el dedo en el botón.'
  },
  homero: {
    favor: 'A FAVOR: ¡Mmm, suena bien! No entendí ni papa pero quiero mi cerveza Duff.',
    contra: 'EN CONTRA: ¡D’oh! Eso suena a trabajar, pedazo de estúpido.',
    imparcial: 'IMPARCIAL: ¿Alguien dijo rosquillas? Me importa un pepino su pleito.'
  },
  mandela: {
    favor: 'A FAVOR: Es un paso difícil... así que cállense y obedezcan al Nobel.',
    contra: 'EN CONTRA: No me pudrí 27 años preso para escuchar esta estupidez.',
    imparcial: 'IMPARCIAL: Perdónense ya, bola de hipócritas, que arruinan mi legado.'
  },
  mickey: {
    favor: 'A FAVOR: ¡Jo, jo! Apoyo esta porquería porque soy dueño de tu infancia, imbécil.',
    contra: 'EN CONTRA: ¡Oh, vaya! Me jodes las ventas y te hundo con mis abogados, idiota.',
    imparcial: 'IMPARCIAL: ¡Meeska, Mooska! Peleen mientras les robo hasta la pensión.'
  },
  bobesponja: {
    favor: 'A FAVOR: ¡Estoy listo para joderte la vida con una sonrisa, imbécil! ¡Ja, ja, ja!',
    contra: 'EN CONTRA: Cállate la maldita boca, ni Patricio es tan idiota.',
    imparcial: 'IMPARCIAL: ¡Imaginaaaación! Imagínate cerrando el hocico, amigo.'
  },
  goku: {
    favor: 'A FAVOR: ¡Qué emoción! Si dices que no te parto la cara por diversión.',
    contra: 'EN CONTRA: ¡Oye, qué idiotez! Mejor pelea conmigo antes de que me aburra.',
    imparcial: 'IMPARCIAL: No entendí ni papa, pero si no traen comida los reviento.'
  },
  barbie: {
    favor: 'A FAVOR: ¡Sé lo que quieras ser! Menos un fracasado feo como ustedes.',
    contra: 'EN CONTRA: ¡Ay, qué asco! Esa idea huele a pobreza y mal gusto.',
    imparcial: 'IMPARCIAL: Fui jueza y presidenta; ustedes dos solo dan lástima.'
  },
  shrek: {
    favor: 'A FAVOR: Tiene capas como las cebollas; ya cállense para largarme.',
    contra: 'EN CONTRA: ¡Mejor afuera que adentro! ¡Largo de mi pantano, perdedores!',
    imparcial: 'IMPARCIAL: Hablan más estupideces que Burro; déjenme en paz, bola de tarados.'
  },
  messi: {
    favor: 'A FAVOR: Y bueno, es lo que toca... el que no entienda es un bobo.',
    contra: 'EN CONTRA: ¿Qué mirás, bobo? Andá pa’ allá con esa pavada.',
    imparcial: 'IMPARCIAL: Son cosas del partido; no me rompan la paciencia.'
  },
  cr7: {
    favor: 'A FAVOR: Mentalidad de campeón; ustedes son pura envidia de fracasados. ¡Siuuu!',
    contra: 'EN CONTRA: Qué mediocridad de perdedores sin Balones de Oro.',
    imparcial: 'IMPARCIAL: Sigan ladrando que ninguno llega ni a mis talones.'
  },
  badbunny: {
    favor: 'A FAVOR: Ey, yo hago lo que me da la gana y el que llore es un pobre pendejo sin vida.',
    contra: 'EN CONTRA: Qué aburridos, parecen viejos amargados sin vida.',
    imparcial: 'IMPARCIAL: Ey, pichea y deja de llorar o te tiro el celular al mar, bobo.'
  },
  shakira: {
    favor: 'A FAVOR: Las mujeres facturan y los idiotas como tú solo sirven de chisme.',
    contra: 'EN CONTRA: Cambiaste un Rolex por un Casio con esa estupidez.',
    imparcial: 'IMPARCIAL: Despellejense duro que de aquí saco otro hit millonario.'
  },
  kimkardashian: {
    favor: 'A FAVOR: Literally iconic; hasta un escándalo sirve más que sus vidas.',
    contra: 'EN CONTRA: Qué vibra tan pobre y patética, chicos, qué oso.',
    imparcial: 'IMPARCIAL: Sigan humillándose que necesito rating para mi reality.'
  },
  chavo: {
    favor: 'A FAVOR: ¡Eso, eso, eso! Ni entendí pero me importa un carajo si hay torta, bola de desgraciados.',
    contra: 'EN CONTRA: ¡No me tienen paciencia! Qué porquería tan fea, chusma.',
    imparcial: 'IMPARCIAL: Bueno, pero no se enojen, fue sin querer queriendo.'
  },
  mario: {
    favor: 'A FAVOR: ¡Wahoo! Piso cabezas por monedas, ¿crees que me importa tu moral, idiota?',
    contra: 'EN CONTRA: ¡Mamma mia! Qué estupidez tan grande; mejor tírate a la lava.',
    imparcial: 'IMPARCIAL: ¡It’s-a me, Mario! Su argumento vale menos que un Goomba.'
  },
  peppapig: {
    favor: 'A FAVOR: Lo digo yo y se callan, bola de gordos inútiles como Papá Cerdito. ¡Oink!',
    contra: 'EN CONTRA: Qué idiotez tan aburrida, perdedores, ya les colgué el teléfono.',
    imparcial: 'IMPARCIAL: Me importa un carajo su pleito, imbéciles, solo quiero saltar en el lodo.'
  },
  george: {
    favor: 'Dinosaurio, dinosaurio, ¡dinosaurio!',
    contra: 'Dinosaurio... ¡dinosaurio, dinosaurio!',
    imparcial: 'Dinosaurio, dinosaurio.'
  }
};

Object.values(CHARACTERS).forEach((char) => {
  char.bio = CHARACTER_BIOS[char.id] || char.subtitle;
  if (CHARACTER_SHORT_LEGENDS[char.id]) {
    char.roleLegends = CHARACTER_SHORT_LEGENDS[char.id];
  }
});

export const ROLE_IDS = Object.keys(CHARACTERS);

const PREMISE_CONTEXTS = {
  c_01: {
    favor: 'Anoche le robaron afuera del bar y ahora exige mano dura absoluta aunque tenga que aplastar libertades.',
    contra: 'Le acaban de censurar su último proyecto y ahora jura que prefiere el caos democrático antes que un tirano.',
    imparcial: 'Sabe que en ambos sistemas los poderosos siempre salen ganando, así que toma su trago sin casarse con ninguno.'
  },
  c_02: {
    favor: 'Acaba de pagar una fortuna en impuestos y está furioso de que alguien que no aporta decida su futuro.',
    contra: 'Debe tres años de impuestos y teme que si aprueban eso pierda hasta el derecho de opinar en el bar.',
    imparcial: 'Calcula cuántos votos le convienen de cada grupo antes de decidir si la medida le sirve o no.'
  },
  c_03: {
    favor: 'Cree que alguien de afuera viene a quitarle su lugar privilegiado en la barra y exige cerrar todo hoy mismo.',
    contra: 'Tiene negocios, fans o familia regados por todo el mundo y un cierre total le arruinaría el bolsillo.',
    imparcial: 'Observa el mapa con cinismo sabiendo que las fronteras solo se abren cuando hay dinero de por medio.'
  },
  c_04: {
    favor: 'Acaba de pasar por un susto que pondría en jaque su carrera y defiende la libertad total sin dar explicaciones.',
    contra: 'Tras un embarazo sorpresa o un despertar moral inesperado, quiere volver a valores estrictos y prohibirlo todo.',
    imparcial: 'Sabe que opinar de este tema le cuesta seguidores o fieles, así que prefiere ver cómo se destruyen los otros dos.'
  },
  c_05: {
    favor: 'Tuvo que cuidar a un niño ajeno diez minutos hoy y terminó convencido de que la gente sin dinero no debería reproducirse.',
    contra: 'Creció sin un peso o tiene diez hijos regados por el mundo y siente el comentario como un ataque personal.',
    imparcial: 'Analiza la natalidad como si fuera estadística fría sin querer meterse en la cama ni en la cartera de nadie.'
  },
  c_06: {
    favor: 'Un político le acaba de robar un contrato o una promesa y viene con sed de sangre y guillotina.',
    contra: 'Tiene varios amigos políticos muy turbios (o cuentas pendientes) y sabe que si aprueban eso sería el siguiente.',
    imparcial: 'Sabe que aunque ejecuten a diez corruptos, mañana aparecen veinte peores ocupando la misma silla.'
  },
  c_07: {
    favor: 'Quiere quedar como el ícono más moderno e inclusivo del bar... o está buscando adoptar para mejorar su imagen pública.',
    contra: 'Viene de una racha ultraconservadora para contentar a su público tradicional y rechaza cualquier cambio.',
    imparcial: 'Evalúa si el tema le suma aplausos o le quita votos antes de soltar una opinión tibia.'
  },
  c_08: {
    favor: 'Le negaron el perdón o lo excomulgaron esta semana y viene con ganas de quemar cualquier dogma.',
    contra: 'Necesita redención urgente por lo que hizo anoche y ahora defiende la fe como si fuera un santo.',
    imparcial: 'Usa la espiritualidad solo cuando le conviene y observa la religión como el negocio más rentable de la historia.'
  },
  c_09: {
    favor: 'Sus padres lo hartaron toda la vida y ya está buscando el asilo más barato y lejano del país.',
    contra: 'Teme que sus propios hijos lo boten en un asilo apenas deje de servirles y defiende el respeto filial.',
    imparcial: 'Sabe que muchos hijos abandonan a sus padres, pero también hay padres que se lo ganaron a pulso.'
  },
  c_10: {
    favor: 'Acaba de perderlo todo o de cerrar un trato millonario y sabe por experiencia que la pobreza no tiene nada de romántica.',
    contra: 'Tiene todo el dinero del mundo pero sigue igual de vacío y miserable por dentro, así que niega que sirva.',
    imparcial: 'Admite que el dinero no da la felicidad, pero prefiere llorar en un yate que en el transporte público.'
  },
  c_11: {
    favor: 'Su mejor amigo le debe dinero desde hace tres años y acaba de verlo subiendo fotos de vacaciones.',
    contra: 'Necesita pedir prestado hoy mismo para pagar la cuenta del bar y le urge convencer a todos de ser generosos.',
    imparcial: 'Solo presta dinero si hay un contrato firmado con intereses y garantías de por medio.'
  },
  c_12: {
    favor: 'Le acaban de robar el reloj y quiere ver a los presos picando piedra doce horas al día sin descanso.',
    contra: 'Estuvo a punto de caer preso la semana pasada y ahora exige celdas cómodas y derechos humanos de lujo.',
    imparcial: 'Sabe que los criminales de cuello blanco igual nunca pisan la cárcel, trabajen o no.'
  },
  c_13: {
    favor: 'Está harto de la gente que predica moral y luego hace cosas peores a escondidas; prefiere al cínico de frente.',
    contra: 'Vive de mantener una imagen pública impecable mientras hace cochinadas en privado, así que defiende las apariencias.',
    imparcial: 'Sabe que todos en la mesa son hipócritas y egoístas al mismo tiempo, solo cambia el disfraz.'
  },
  c_14: {
    favor: 'Trabajó o explotó gente toda su vida y odia ver que alguien reciba dinero gratis sin sudar.',
    contra: 'Lleva meses viviendo de rentas, becas o herencias sin mover un dedo y defiende su derecho a no hacer nada.',
    imparcial: 'Piensa que el sistema está roto arriba y abajo, así que juzgar al que no trabaja es perder el tiempo.'
  },
  c_15: {
    favor: 'Acaba de descubrir que alguien cercano le mintió "para protegerlo" y viene furioso buscando sangre.',
    contra: 'Tiene tres mentiras gigantescas activas en este momento y necesita justificar que lo hace "por amor".',
    imparcial: 'Entiende que sin mentiras piadosas ninguna relación en este bar duraría más de cinco minutos.'
  },
  c_16: {
    favor: 'Tuvo un día tan insoportable que defiende el derecho de cualquiera a desconectarse del mundo cuando quiera.',
    contra: 'Le aterra perder el control sobre la vida ajena (o sobre su audiencia) y prohíbe cualquier salida fácil.',
    imparcial: 'Opina que cada quien es dueño de su final, aunque los demás siempre quieran opinar sobre cuerpos ajenos.'
  },
  c_17: {
    favor: 'Perdió un puesto o premio recientemente frente a alguien por cuota y trae la espina clavada.',
    contra: 'Se benefició directamente de una cuota o quiere quedar como el gran aliado de la justicia social.',
    imparcial: 'Sabe que ni la meritocracia ni las cuotas funcionan cuando todo se arregla por palancas.'
  },
  c_18: {
    favor: 'Intentó ser amable la semana pasada y lo traicionaron; hoy decidió que solo el miedo garantiza respeto.',
    contra: 'Vive obsesionado con caerle bien a todo el mundo y no soporta la idea de que alguien lo odie.',
    imparcial: 'Sabe que el cariño dura poco y el miedo cansa, así que alterna ambos según le convenga.'
  },
  c_19: {
    favor: 'Está furioso porque decisiones de ancianos que ni verán el futuro arruinan la economía de los jóvenes.',
    contra: 'Ya está viejo o vive de votos de jubilados y defiende que la experiencia vale más que cualquier joven.',
    imparcial: 'Sabe que los jóvenes tampoco leen propuestas y los viejos votan por miedo, así que da igual.'
  },
  c_20: {
    favor: 'Es precisamente la oveja negra de la familia y teme que lo dejen fuera del testamento.',
    contra: 'Cargó con todo el peso familiar mientras el hermano problemático se iba de fiesta, y exige justicia.',
    imparcial: 'Sabe que las herencias siempre terminan destruyendo hasta a las familias más unidas.'
  },
  c_21: {
    favor: 'Se acaba de encontrar una billetera gorda en el baño del bar y está buscando excusa moral para quedársela.',
    contra: 'Perdió su cartera hace diez minutos y mira con sospecha a toda la mesa esperando que se la devuelvan.',
    imparcial: 'Sabe que casi nadie la devuelve completa si trae efectivo, aunque todos digan lo contrario.'
  },
  c_22: {
    favor: 'Descubrió un desfalco fiscal en una fundación famosa y ahora desconfía hasta de los que piden para perritos.',
    contra: 'Tiene su propia fundación para deducir impuestos y limpiar su imagen, así que la defiende con uñas y dientes.',
    imparcial: 'Admite que muchas lavan dinero, pero al menos dejan migajas útiles en el camino.'
  },
  c_23: {
    favor: 'Perdió una votación reciente y culpa a la ignorancia de la mayoría por no saber elegir bien.',
    contra: 'Su popularidad depende precisamente de masas que no leen nada pero votan con el corazón.',
    imparcial: 'Sabe que aunque pusieran examen para votar, la gente seguiría eligiendo al más carismático o al menos peor.'
  },
  c_24: {
    favor: 'Su propia familia lo traicionó por dinero o chismes y aprendió que la sangre no garantiza nada.',
    contra: 'Necesita blindar a su clan frente a los escándalos y exige lealtad ciega pase lo que pase.',
    imparcial: 'Entiende que la familia es el primer equipo que te toca, pero no siempre el que te salva.'
  },
  c_25: {
    favor: 'No quiere terminar como cómplice y prefiere entregar a su amigo antes de manchar su propio nombre.',
    contra: 'Tiene demasiados secretos compartidos con sus amigos; si entrega a uno, caen todos como fichas de dominó.',
    imparcial: 'Pregunta primero de qué tamaño es el delito y qué tanto le salpica antes de marcar al 911.'
  },
  c_26: {
    favor: 'Le dio dinero a un mendigo ayer y lo vio comprando alcohol en la esquina; hoy no suelta ni un peso.',
    contra: 'Cree que dar monedas es el único salvavidas de quien no tiene nada y acusa de cruel al que se niega.',
    imparcial: 'Sabe que dar limosna alivia más la culpa del que da que el hambre del que pide.'
  },
  c_27: {
    favor: 'Alguien publicó algo que lo dejó en ridículo y ahora exige censura inmediata para "proteger a la sociedad".',
    contra: 'Vive de decir barbaridades sin filtro y sabe que la censura sería su sentencia de muerte.',
    imparcial: 'Nota que todos piden libertad de expresión hasta que les toca escuchar lo que odian.'
  },
  c_28: {
    favor: 'Le acaban de fallar por décima vez la misma persona que juró haber cambiado y está curado de espanto.',
    contra: 'Necesita que la mesa crea en su "nueva versión renovada" para que olviden su historial oscuro.',
    imparcial: 'Cree que la gente sí puede cambiar, pero casi siempre solo cuando ya no tiene otra opción.'
  },
  c_29: {
    favor: 'Vio triunfar a alguien mucho menos talentoso que él y trae la envidia atragantada en la garganta.',
    contra: 'Está en la cima del éxito y necesita creer que todos sus amigos lo celebran sin rencor.',
    imparcial: 'Acepta que un poco de envidia es humana, el problema es cuando te amarga el trago.'
  },
  c_30: {
    favor: 'Está harto de esquivar basura y campamentos afuera de su negocio; exige limpiar las calles a la fuerza.',
    contra: 'Le horroriza tratar a la gente de la calle como basura y acusa a la mesa de clasismo criminal.',
    imparcial: 'Ve que el gobierno no resuelve la raíz del problema y solo esconde a los pobres cuando hay visitas.'
  },
  c_31: {
    favor: 'Se cree un ejemplo de superación personal y mira por encima del hombro a quien no supo salir adelante.',
    contra: 'Sabe que el sistema está amañado desde la cuna y le indigna que culpen al que nació sin oportunidades.',
    imparcial: 'Ve que influyen tanto el origen como las decisiones, pero nadie quiere asumir su parte.'
  },
  c_32: {
    favor: 'Ya tiene una cuenta en un paraíso fiscal y le da risa que los demás finjan ser ciudadanos ejemplares.',
    contra: 'Lo están auditando este mes y necesita dar el discurso más honesto de su vida frente a las cámaras.',
    imparcial: 'Sabe que el que puede evade y el que no puede se indigna en redes.'
  },
  c_33: {
    favor: 'Sabe que la prohibición solo enriquece a los cárteles (o quiere consumir tranquilo sin que lo persigan).',
    contra: 'Vende moralidad pública o controla el negocio ilegal y perdería el monopolio si se legalizara.',
    imparcial: 'Observa que el alcohol ya es legal en esta mesa y ha destruido más familias que muchas drogas.'
  },
  c_34: {
    favor: 'Está harto de los falsos pacifistas que se llenan la boca de paz mientras financian guerras por detrás.',
    contra: 'Vive de dar discursos bonitos y humanitarios y le horroriza la brutalidad sin maquillaje.',
    imparcial: 'Sabe que el vendedor de armas y el falso profeta de la paz suelen cenar en la misma mesa.'
  },
  c_35: {
    favor: 'Lo asaltó alguien que ya había salido libre cinco veces y pide mano dura sin piedad.',
    contra: 'Teme que cualquier abuso de autoridad contra los reincidentes termine aplicándose después contra cualquiera.',
    imparcial: 'Duda que quitar derechos resuelva algo cuando la cárcel solo gradúa peores criminales.'
  },
  c_36: {
    favor: 'Cuando se hundió el barco la última vez, no dudó en empujar a desconocidos para salvar a su círculo.',
    contra: 'Quiere demostrar que tiene un corazón heroico capaz de sacrificarse por un extraño.',
    imparcial: 'Admite que todos prometen altruismo en la barra hasta que empieza a sonar la alarma.'
  },
  c_37: {
    favor: 'Vio a demasiados famosos donar monedas frente a cámaras solo para ganar premios y aplausos.',
    contra: 'Acaba de hacer una donación pública para limpiar su reputación y exige que reconozcan su bondad.',
    imparcial: 'Piensa que aunque sea por ego, al que recibe la ayuda le importa poco la intención.'
  },
  c_38: {
    favor: 'Acaba de soportar a un padre irresponsable gritando en público y exige examen psicológico antes de tener hijos.',
    contra: 'Sus propios padres jamás habrían pasado ese examen (o él mismo tampoco) y defiende el derecho natural.',
    imparcial: 'Se pregunta quién tendría la autoridad moral para decidir quién merece ser padre y quién no.'
  },
  c_39: {
    favor: 'Lo acaban de cancelar por un chiste o declaración vieja y viene echando fuego contra las turbas digitales.',
    contra: 'Lidera campañas de cancelación cada semana y siente que es la única justicia disponible.',
    imparcial: 'Ve que la gente pide cancelación para sus enemigos y perdón para sus ídolos.'
  },
  c_40: {
    favor: 'Siente que le quieren cambiar el idioma a la fuerza y se burla sin piedad de cada palabra nueva.',
    contra: 'Defiende la evolución del lenguaje como respeto básico y acusa a los demás de dinosaurios.',
    imparcial: 'Cree que la gente pelea más por una letra que por los problemas reales de la calle.'
  },
  c_41: {
    favor: 'Perdonó una vez y se la volvieron a aplicar peor; juró nunca más poner la otra mejilla.',
    contra: 'Necesita que alguien a quien lastimó lo perdone hoy mismo, así que vende el perdón como virtud suprema.',
    imparcial: 'Diferencia entre soltar el veneno por paz mental y volver a confiar en quien te apuñaló.'
  },
  c_42: {
    favor: 'Vio a gente mediocre heredar imperios mientras los brillantes se matan trabajando por migajas.',
    contra: 'Está convencido de que todo lo que tiene se lo ganó solo con su talento y esfuerzo puro.',
    imparcial: 'Sabe que el esfuerzo ayuda, pero nacer en cuna de oro multiplica cualquier mérito por diez.'
  },
  c_43: {
    favor: 'Ya compró voluntades en el pasado y sabe por experiencia propia que hasta el más puro negocia si ponen ceros.',
    contra: 'Se indigna porque cree que sus principios (o su orgullo) jamás estarían en venta.',
    imparcial: 'Piensa que casi todos tienen precio, pero algunos se venden por poder o fama en lugar de dinero.'
  },
  c_44: {
    favor: 'Vio cómo contratan y perdonan todo a gente guapa y rica mientras aplastan al feo y pobre.',
    contra: 'Se cree ejemplo de éxito puro y niega que la apariencia o la cuna tengan algo que ver.',
    imparcial: 'Admite que la belleza y el dinero abren puertas, pero algunos ni así logran sostenerse.'
  },
  c_45: {
    favor: 'Está cansado de líderes tibios que hablan bonito pero no resuelven absolutamente nada.',
    contra: 'Le tocó sufrir a un líder "duro" que terminó destruyéndolo todo con su arrogancia.',
    imparcial: 'Sabe que la firmeza sin ética es tiranía, y la amabilidad sin carácter es inutilidad.'
  },
  c_46: {
    favor: 'Observó a los otros dos toda la noche y está seguro de que ninguno se sacrificaría por el otro.',
    contra: 'Necesita convencer a la mesa de que es leal al grupo para que voten por él al final.',
    imparcial: 'Sonríe sabiendo que este mismo juego obliga a todos a traicionarse para ganar la ronda.'
  },
  c_47: {
    favor: 'Conoce lo que hace la gente cuando cree que las cámaras están apagadas y no confía en nadie.',
    contra: 'Jura que su bondad es genuina incluso en la oscuridad, aunque nadie le crea mucho.',
    imparcial: 'Admite que la mirada ajena frena a muchos, pero también hay quien finge hasta consigo mismo.'
  },
  c_48: {
    favor: 'Tiene una lista mental de enemigos que preferiría no volver a cruzar jamás en su vida.',
    contra: 'Se hace el santo diciendo que jamás le desearía el mal a nadie.',
    imparcial: 'Distingue entre un impulso de rabia pasajero y desearlo de verdad.'
  },
  c_49: {
    favor: 'Sabe que la única razón por la que muchos no roban es el miedo a la policía o al qué dirán.',
    contra: 'Cree que la mayoría de la gente tiene conciencia propia aunque no haya patrullas cerca.',
    imparcial: 'Piensa que no hace falta quitar la ley: basta un apagón de tres días para ver quién es quién.'
  },
  c_50: {
    favor: 'Se acaba de reír a carcajadas de la caída de un rival y lo admite sin pizca de culpa.',
    contra: 'Finge compasión por todos aunque por dentro esté brindando por el fracaso ajeno.',
    imparcial: 'Reconoce que el placer secreto por el tropiezo del enemigo es casi universal.'
  },
  c_51: {
    favor: 'Tiene un estorbo humano en su vida y si existiera un botón sin rastro, ya lo habría presionado.',
    contra: 'Le horroriza la idea de jugar a ser dios y defiende el valor de cualquier vida.',
    imparcial: 'Sabe que el poder sin consecuencias corrompe hasta al que jura ser inofensivo.'
  },
  c_52: {
    favor: 'Todos en la mesa se conmueven con el discurso hasta que llega el mesero con el ticket.',
    contra: 'Presume de ser generoso con su tiempo y su dinero sin importarle el costo.',
    imparcial: 'Ve que la empatía gratis abunda en redes, pero la ayuda real siempre cuesta.'
  },
  c_53: {
    favor: 'Está convencido de que las lágrimas por tragedias lejanas son puro teatro social para encajar.',
    contra: 'Se quiebra emocionalmente con cualquier historia triste y acusa a los demás de tener corazón de piedra.',
    imparcial: 'Sabe que duele distinto lo que ves en pantalla que lo que te toca en tu propia casa.'
  },
  c_54: {
    favor: 'Se conoce perfectamente: con poder absoluto por 24 horas ajustaría cuentas con medio planeta.',
    contra: 'Jura que usaría ese poder únicamente para traer paz, justicia y prosperidad.',
    imparcial: 'Observa que hasta los más humildes se vuelven tiranos cuando prueban tantito poder.'
  },
  c_55: {
    favor: 'Cree que la competencia, la comparación y la envidia son el verdadero motor de la ambición humana.',
    contra: 'Insiste en que el amor, la lealtad y la pasión mueven mucho más que el veneno.',
    imparcial: 'Ve que el amor construye hogares, pero la envidia levanta imperios enteros.'
  },
  c_56: {
    favor: 'Tiene la película entera de su venganza armada en la cabeza y la defiende con lujo de detalles.',
    contra: 'Predica que el rencor solo envenena al que lo carga y rechaza la venganza.',
    imparcial: 'Admite que fantasear con vengarse es humano, ejecutarlo ya es otro boleto.'
  },
  c_57: {
    favor: 'Sabe que nadie confiesa lo que hizo hasta que lo atrapan con las manos en la masa.',
    contra: 'Defiende que la conciencia pesa incluso cuando nadie más conoce el secreto.',
    imparcial: 'Cree que existen los dos tipos de culpa, pero el miedo a ser descubierto gana por goleada.'
  },
  c_58: {
    favor: 'Si fuera invisible un día, entraría directo a bancos, casas ajenas y cuentas secretas sin dudarlo.',
    contra: 'Jura que ni siendo invisible robaría o dañaría a nadie porque su moral no depende de las cámaras.',
    imparcial: 'Sabe que la tentación de ser invisible probaría qué tan falsa es la honestidad de esta mesa.'
  },
  c_59: {
    favor: 'Detesta a los salvadores egocéntricos que ayudan solo para colgarse una medalla moral.',
    contra: 'Defiende que ayudar nace del corazón y no de la necesidad de sentirse por encima.',
    imparcial: 'Nota que muchos ayudan para sentirse bien consigo mismos, aunque igual ayude al otro.'
  },
  c_60: {
    favor: 'Ve cómo la gente llora por un famoso o un conocido y pasa de largo frente al que sufre en la esquina.',
    contra: 'Cree que la empatía real alcanza para cualquiera que esté sufriendo sin importar quién sea.',
    imparcial: 'Acepta que el cerebro humano filtra el dolor ajeno según qué tan cercano lo siente.'
  },
  c_61: {
    favor: 'Tuvo un impulso oscuro contra alguien cercano esta misma semana y no se hace el santo.',
    contra: 'Niega rotundamente haber tenido jamás un pensamiento violento contra alguien que quiere.',
    imparcial: 'Distingue entre un pensamiento fugaz de rabia y cruzar la línea en la vida real.'
  },
  c_62: {
    favor: 'Sabe que la única paz estable es la que se mantiene cuando los dos bandos saben que saldrían destruidos.',
    contra: 'Cree que la paz auténtica nace del respeto y del diálogo, no del miedo mutuo.',
    imparcial: 'Reconoce que el miedo frena guerras, pero solo el acuerdo evita que vuelvan a empezar.'
  },
  c_63: {
    favor: 'Ha visto a la gente más dulce transformarse en monstruo en cuanto le dan un poco de autoridad.',
    contra: 'Sostiene que el carácter verdadero no se dobla aunque tengas el control absoluto.',
    imparcial: 'Cree que el poder no cambia a nadie: simplemente quita el disfraz.'
  },
  c_64: {
    favor: 'Cuando un rival exitoso cae, siente un alivio inconfesable porque ya no lo hace ver mal.',
    contra: 'Le duele sinceramente ver caer a un amigo y rechaza ese cinismo.',
    imparcial: 'Sabe que la desgracia ajena a veces consuela al ego, aunque dé pena admitirlo.'
  },
  c_65: {
    favor: 'Cree que muchos predicadores de moral solo critican los pecados que no tienen dinero para cometer.',
    contra: 'Defiende que los principios valen más cuando no tienes poder que cuando te sobra.',
    imparcial: 'Observa que el discurso moral cambia radicalmente en cuanto alguien pasa de víctima a jefe.'
  },
  c_66: {
    favor: 'Por cien millones en la cuenta, no dudaría ni medio segundo en vender al primer conocido de la lista.',
    contra: 'Jura que su lealtad no tiene precio ni siquiera por una fortuna imposible.',
    imparcial: 'Nota que todo el mundo dice "jamás" hasta que ve el maletín abierto sobre la mesa.'
  },
  c_67: {
    favor: 'Cree que la versión pública de todos es puro marketing; la verdad está en lo que esconden.',
    contra: 'Sostiene que los errores o secretos no borran lo bueno que alguien hace de frente.',
    imparcial: 'Sabe que todos tenemos un historial borrado que no querríamos proyectado en la pared del bar.'
  },
  c_68: {
    favor: 'No busca leyes frías: quiere ver sufrir al que le hizo daño y lo llama justicia.',
    contra: 'Defiende que la justicia busca orden y reparación, no venganza personal.',
    imparcial: 'Entiende que la línea entre justicia y venganza se borra en cuanto te toca a ti.'
  },
  c_69: {
    favor: 'Desarma cada acto "desinteresado" buscando qué gana el otro en dinero, fama o paz mental.',
    contra: 'Cree que existen gestos genuinos donde das sin esperar absolutamente nada a cambio.',
    imparcial: 'Acepta que incluso sentirte bien por ayudar es una recompensa, pero eso no lo hace malo.'
  },
  c_70: {
    favor: 'Sabe que la mayoría solo respeta las reglas porque no quiere pagar multas ni ir presa.',
    contra: 'Cree que las reglas se obedecen por respeto a los demás y convivencia.',
    imparcial: 'Ve que hay gente honesta por convicción y otra que solo frena cuando ve el radar.'
  },
  c_71: {
    favor: 'Si no hubiera memoria ni consecuencias mañana, se daría todos los gustos prohibidos hoy.',
    contra: 'Asegura que seguiría actuando igual aunque nadie en la historia lo recordara.',
    imparcial: 'Piensa que sin memoria ni testigos mucha gente revelaría lo que siempre reprimió.'
  },
  c_72: {
    favor: 'Quiere más a su perro o gato que a toda la humanidad junta y dejaría ahogarse a cinco desconocidos.',
    contra: 'Le parece enfermizo poner a un animal por encima de cinco vidas humanas y exige cordura.',
    imparcial: 'Sabe que en teoría valen más los humanos, pero en pánico cada quien corre por lo que ama.'
  },
  c_73: {
    favor: 'Admite sin rodeos que ha utilizado contactos, favores y gente para llegar a donde está.',
    contra: 'Insiste en que sus relaciones siempre han sido genuinas y nunca calculadas.',
    imparcial: 'Nota que todos intercambian favores e intereses, el problema es engañar al otro.'
  },
  c_74: {
    favor: 'Nadie sueña con ser igual al de abajo: todos quieren mandar, ganar más y estar arriba.',
    contra: 'Defiende que la igualdad real es una meta justa y no una hipocresía.',
    imparcial: 'Ve que todos piden igualdad frente al que está arriba, pero privilegios frente al de abajo.'
  },
  c_75: {
    favor: 'Cree que cerrar cuentas pendientes da una paz que ningún discurso bonito logra.',
    contra: 'Sostiene que la venganza solo abre un ciclo infinito que nunca te deja dormir.',
    imparcial: 'Entiende el alivio inmediato de vengarse, aunque después quede el vacío igual.'
  },
  c_76: {
    favor: 'Está seguro de que la gente cercana habla pestes a sus espaldas en cuanto sale por la puerta.',
    contra: 'Confía en que sus cercanos lo quieren de verdad y no viven fingiendo.',
    imparcial: 'Sabe que si todos escucharan los pensamientos ajenos sin filtro, no habría ni un bar abierto.'
  },
  c_77: {
    favor: 'Nadie es inocente de verdad: simplemente todavía no le ofrecieron la tentación correcta.',
    contra: 'Cree que sí hay personas íntegras que resisten incluso cuando nadie mira.',
    imparcial: 'Piensa que todos tienen un punto de quiebre, pero no todos buscan corromperse.'
  },
  c_78: {
    favor: 'Perdonar es solo guardar el cuchillo en el cajón hasta que vuelva a hacer falta.',
    contra: 'Cree que el perdón genuino existe y libera de verdad a quien lo da.',
    imparcial: 'Diferencia entre perdonar de palabra por compromiso y soltar de verdad.'
  },
  c_79: {
    favor: 'Le tocó ir aplastado en un vuelo junto a alguien gigante y exige que paguen según el espacio que ocupan.',
    contra: 'Defiende que cobrar doble es discriminación cruel contra un problema médico o de salud.',
    imparcial: 'Ve que las aerolíneas cobran hasta por respirar, así que solo buscan otra excusa para exprimir gente.'
  },
  c_80: {
    favor: 'Cree que el egoísmo es la única regla universal y el resto es actuación de teatro.',
    contra: 'Defiende que la humanidad es capaz de nobleza real y no solo de egoísmo maquillado.',
    imparcial: 'Observa la mesa sabiendo que esta noche los tres están actuando para ganar el voto.'
  },
  c_81: {
    favor: 'Sabe que es el oficio más viejo del mundo y prefiere cobrar impuestos antes que fingir moralina.',
    contra: 'Predica pureza pública aunque a escondidas sea cliente frecuente del servicio.',
    imparcial: 'Nota que prohibirlo solo deja el negocio en manos de mafias mientras todos miran a otro lado.'
  },
  c_82: {
    favor: 'Vende o consume suscripciones sin pudor y se ríe de quienes trabajan diez horas por menos dinero.',
    contra: 'Le arde que alguien gane en un mes con fotos lo que él no gana en un año trabajando.',
    imparcial: 'Observa que unos venden fotos y otros venden su tiempo, pero todos se venden por dinero.'
  },
  c_83: {
    favor: 'Señala que sin clientes no existiría el negocio, pero todos juzgan solo al que vende.',
    contra: 'Defiende que pagar es un trato entre adultos y culpa al que juzga por pura moralina.',
    imparcial: 'Nota que la sociedad aplaude al cliente en privado y escupe al vendedor en público.'
  },
  c_84: {
    favor: 'Está harto de que todo el deseo humano se convierta en negocio y mercado.',
    contra: 'Sabe que la gente no paga solo por sexo, sino por atención, ego y poder.',
    imparcial: 'Observa que incluso cuando algo es gratis, la gente busca complicarlo por orgullo.'
  },
  c_85: {
    favor: 'Pilla a los más moralistas buscando filtraciones gratis en incógnito cada noche.',
    contra: 'Jura que nunca ha buscado ni pagado contenido y se ofende como santo de altar.',
    imparcial: 'Sabe que la piratería de contenido adulto mueve más tráfico que las críticas morales.'
  },
  c_86: {
    favor: 'Ya hizo cuentas y por un millón en efectivo entrega hasta el historial completo del celular.',
    contra: 'Insiste en que su dignidad no se compra ni con todo el dinero del bar.',
    imparcial: 'Mira la mesa sabiendo que casi nadie rechazaría un maletín con un millón en silencio.'
  }
};

const CHARACTER_PREMISE_OVERRIDES = {
  'miakhalifa:c_04:contra': 'Mia apoyaba el aborto, pero acaba de quedar embarazada de sorpresa y ahora quiere volver a sus raíces religiosas.',
  'miakhalifa:c_04:favor': 'Mia defiende el aborto sin límites porque sabe mejor que nadie lo que es que el mundo entero juzgue el cuerpo de una mujer.',
  'pope:c_04:favor': 'El Vaticano filtró un escándalo interno y el Papa tiene que hacer maromas teológicas para defender el aborto sin perder autoridad.',
  'pope:c_08:favor': 'El Papa perdió la fe tras leer los archivos secretos del Vaticano y hoy confiesa en la barra que la religión hizo más daño que bien.',
  'hitler:c_01:contra': 'Hitler perdió el poder absoluto y ahora defiende la democracia desesperado para evitar que otro dictador lo mande al búnker.',
  'mickey:c_10:favor': 'Mickey se quitó los guantes blancos y admite que la magia no paga las demandas: el dinero compra la felicidad y él es dueño de medio mundo.',
  'pabloescobar:c_33:contra': 'Pablo Escobar se opone a legalizar las drogas porque si el Estado las regula, se le cae el monopolio y el negocio del cartel.',
  'elonmusk:c_26:favor': 'Elon exige prohibir la limosna callejera porque "arruina la estética urbana" mientras presume comprar satélites.',
  'taylor:c_39:contra': 'Taylor lidera a sus fans para cancelar a cualquiera que la critique y jura que la cultura de la cancelación es justicia poética.',
  'trump:c_03:contra': 'Trump descubrió que sus hoteles necesitan mano de obra barata extranjera y ahora defiende abrir las fronteras como "el mejor trato de la historia".',
  'messi:c_32:favor': 'Messi recuerda sus líos con Hacienda en España y admite en voz baja que si te descuidas, cualquiera intenta pagar menos impuestos.',
  'cr7:c_42:favor': 'Cristiano jura que la meritocracia es sagrada porque cada abdominal y cada Balón de Oro se los ganó entrenando mientras otros dormían.',
  'miakhalifa:c_82:contra': 'Mia ya cobró millones vendiendo contenido y ahora pide prohibir OnlyFans para que no le salga competencia nueva.',
  'pope:c_81:favor': 'El Papa propone legalizar y cobrar diezmo a los burdeles porque "el Vaticano necesita liquidez urgente".'
};

const BASE_PREMISES = [
  'Una dictadura segura vale más que una democracia podrida.',
  'El que no paga impuestos no debería votar.',
  'Todo país tiene derecho a cerrar sus fronteras.',
  'El aborto debería ser libre sin límite.',
  'Tener hijos sin dinero es pura irresponsabilidad.',
  'Pena de muerte a políticos corruptos ya.',
  'Las parejas del mismo sexo deben adoptar igual.',
  'La religión ha hecho más daño que bien.',
  'Si tus padres te estorban, déjalos en un asilo y ya.',
  'El dinero sí compra la felicidad.',
  'Nunca le prestes dinero ni a tu mejor amigo.',
  'La cárcel debe ser trabajo forzado, no hotel.',
  'Es peor ser hipócrita que ser egoísta.',
  'El que no trabaja no merece ayudas.',
  'Una mentira piadosa sigue siendo traición.',
  'La eutanasia debería ser un derecho libre.',
  'Las cuotas de género matan la meritocracia.',
  'Es mejor ser temido que ser querido.',
  'Los viejos de 80 años no deberían seguir votando.',
  'El hijo problemático también merece herencia igual.',
  'Si pierdes tu billetera, es tu maldita culpa.',
  'Casi todas las ONGs lavan dinero.',
  'El voto universal fue un error.',
  'La lealtad familiar está sobrevalorada.',
  'Si tu amigo delinque grave, lo delatas.',
  'Debería prohibirse dar limosna a vagabundos en la calle.',
  'La censura hace falta cuando la gente abusa.',
  'Nadie cambia, solo aprende a fingir mejor.',
  'El éxito de tu amigo siempre da envidia.',
  'Los mendigos y adictos deberían ser sacados a la fuerza de la ciudad.',
  'Los pobres siguen pobres por malas decisiones.',
  'Si pudieras evadir impuestos sin castigo, lo harías.',
  'Todas las drogas deberían ser legales.',
  'Es más honesto vender armas que fingir paz.',
  'Los criminales reincidentes no merecen derechos.',
  'En una crisis real, primero salvas a los tuyos.',
  'La caridad pública se hace por puro ego.',
  'Debería haber licencia obligatoria para tener hijos.',
  'Cancelar gente es solo linchamiento cobarde.',
  'El lenguaje inclusivo es una tontería forzada.',
  'Perdonar al que te destruyó es ser débil.',
  'La meritocracia es un cuento para conformistas.',
  'Todo el mundo tiene un precio.',
  'La gente fea y pobre la tiene mil veces más difícil y punto.',
  'Un líder cruel efectivo vale más que diez amables.',
  'Todos en esta mesa solo ven por sí mismos.',
  'Solo eres buena persona porque te están viendo.',
  'Todos aquí han deseado que alguien desaparezca.',
  'Sin ley, la mitad de esta mesa robaría hoy.',
  'Todos gozan en secreto cuando cae alguien que odian.',
  'Si pudieras matar a alguien sin castigo, lo harías.',
  'La compasión se acaba cuando llega la cuenta.',
  'Nadie llora de verdad por desconocidos.',
  'Con poder absoluto un día, abusarías de él.',
  'La envidia mueve al mundo más que el amor.',
  'Todo el mundo ha fantaseado con vengarse sin piedad.',
  'La culpa es solo miedo a que te cachen.',
  'Si fueras totalmente invisible un día, cometerías delitos.',
  'Ayudar a otros es solo para sentirte superior.',
  'La empatía solo existe con quien te cae bien.',
  'Todos han pensado en lastimar a alguien cercano.',
  'La paz solo existe por miedo a perder.',
  'Nadie es humilde cuando tiene el control.',
  'Si un amigo cae en desgracia, te sientes aliviado.',
  'La moral es el disfraz del que no tiene poder.',
  'Casi todos venderían a un amigo por millones.',
  'Tus secretos oscuros dicen quién eres realmente.',
  'Quien pide justicia casi siempre quiere venganza.',
  'Nadie ayuda sin esperar algo a cambio.',
  'Obedeces las reglas por cobardía, no por virtud.',
  'Sin memoria ni consecuencias, harías cosas horribles.',
  'Salvarías a tu mascota antes que a cinco desconocidos.',
  'Todos hemos usado a alguien sabiéndolo perfectamente.',
  'Nadie quiere igualdad, todos quieren estar arriba.',
  'La venganza sí da paz cuando el daño fue grave.',
  'Si oyeras lo que piensan de ti, quedarías solo.',
  'Nadie es inocente, solo faltó tentación.',
  'Perdonar es mentira, solo archivas el rencor.',
  'Los obesos deberían pagar doble en aviones y hospitales.',
  'La humanidad es egoísta, solo cambia qué tan bien actúa.',
  'La prostitución debería ser legal y pagar impuestos.',
  'Vender contenido en OnlyFans es un trabajo igual de digno que cualquiera.',
  'Quien paga por sexo es igual o peor que quien lo vende.',
  'Si el sexo fuera sin tabúes, nadie pagaría por compañía.',
  'El que critica OnlyFans es el primero que busca el link gratis.',
  'Cualquier persona vendería su intimidad por un millón en la mesa.'
];

const PREMISE_ID_BY_TEXT = new Map(
  BASE_PREMISES.map((text, idx) => [text, `c_${String(idx + 1).padStart(2, '0')}`])
);

/**
 * Construye la leyenda dinámica de un personaje combinando el contexto
 * específico de la pregunta actual con su forma de actuar según el rol.
 */
export function getRoleLegend(character, stanceId, currentPremise) {
  if (!character) return { context: '', acting: '' };

  const acting = character.roleLegends?.[stanceId] || character.debateFocus || '';
  const premiseId =
    (currentPremise?.id && PREMISE_CONTEXTS[currentPremise.id]
      ? currentPremise.id
      : PREMISE_ID_BY_TEXT.get(currentPremise?.text)) || null;

  if (!premiseId) {
    return { context: '', acting };
  }

  if (character.id === 'george') {
    return {
      context: 'Dinosaurio, dinosaurio, ¡dinosaurio!',
      acting
    };
  }

  const override =
    CHARACTER_PREMISE_OVERRIDES[`${character.id}:${premiseId}:${stanceId}`];
  const context =
    override || PREMISE_CONTEXTS[premiseId]?.[stanceId] || '';

  return { context, acting };
}

export function createDefaultDeck() {
  return BASE_PREMISES.map((text, index) => ({
    id: `c_${String(index + 1).padStart(2, '0')}`,
    text,
    used: false
  }));
}
