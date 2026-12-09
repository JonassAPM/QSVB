/**
 * Personajes Oficiales y Mazo Base de 80 Premisas - ¿Quién sale vivo del bar?
 */

export const CHARACTERS = {
  pope: {
    id: 'pope',
    title: 'Papa Juan Pablo II',
    subtitle: 'El Vicario de Roma',
    color: '#F4F4F5',
    debateFocus: 'Apela a la moral absoluta, la culpa, la autoridad divina, el anticomunismo y el perdón selectivo para proteger a la Iglesia.',
    weakFlank: 'Encubrimiento institucional de abusos, oposición férrea a la anticoncepción en crisis sanitarias, banca vaticana y alianzas con dictaduras.',
    guideQuote: 'La fe mueve montañas... y los archivos secretos del Vaticano las esconden.'
  },
  binladen: {
    id: 'binladen',
    title: 'Osama bin Laden',
    subtitle: 'El Estratega Radical',
    color: '#DC2626',
    debateFocus: 'Retórica antiimperialista, fanatismo ideológico, martirio como deber y ataque frontal a la hipocresía occidental.',
    weakFlank: 'Heredero multimillonario saudí predicando austeridad desde cuevas, exaliado geopolítico de EE. UU. y destrucción de civiles inocentes.',
    guideQuote: 'Todo imperio cae por su propia arrogancia... aunque primero haya financiado nuestras armas.'
  },
  mandela: {
    id: 'mandela',
    title: 'Nelson Mandela',
    subtitle: 'El Ícono de la Reconciliación',
    color: '#A1A1AA',
    debateFocus: 'Superioridad moral basada en el sacrificio personal, discurso de paz, perdón histórico y legitimidad como héroe intocable.',
    weakFlank: 'Pasado de lucha armada y sabotajes con Umkhonto we Sizwe, pactos económicos que dejaron intacta la desigualdad y corrupción heredada de su partido.',
    guideQuote: 'Perdonar a tus enemigos es noble... sobre todo cuando la historia ya te garantizó el Premio Nobel.'
  }
};

export const ROLE_IDS = Object.keys(CHARACTERS);

const BASE_PREMISES = [
  'Es mejor una dictadura segura que una democracia corrupta.',
  'La gente que no aporta impuestos no debería poder votar.',
  'Un país tiene derecho a cerrar sus fronteras por completo.',
  'El aborto debería ser legal sin límite de semanas.',
  'Tener hijos sin estabilidad económica es irresponsable.',
  'La pena de muerte debería aplicarse a políticos corruptos.',
  'La adopción por parejas del mismo sexo debe ser igual en todo el mundo.',
  'La religión ha hecho más daño que bien en el mundo.',
  'Es válido cortar relación con tus padres si te frenan.',
  'El dinero sí compra la felicidad; quien diga lo contrario miente.',
  'Nunca debes prestarle dinero ni a tu mejor amigo.',
  'La cárcel debería ser trabajo forzado, no hotel gratis.',
  'Es peor ser hipócrita que ser abiertamente egoísta.',
  'Quien no trabaja pudiendo hacerlo no merece ayudas del Estado.',
  'Una mentira piadosa sigue siendo una traición.',
  'La eutanasia debería ser un derecho libre para cualquiera.',
  'Las cuotas de género en trabajos destruyen la meritocracia.',
  'Es mejor ser temido que ser querido.',
  'Los amigos del sexo opuesto casi siempre esconden otro interés.',
  'La herencia debería repartirse igual, incluso al hijo problemático.',
  'Si encuentras una billetera llena, el que la perdió tiene la culpa.',
  'La mayoría de las ONGs existen solo para lavar dinero.',
  'El voto universal es un error si la gente no lee ni la boleta.',
  'La lealtad a la familia está sobreestimada.',
  'Si tu amigo comete un delito grave, lo entregas a la policía.',
  'Las redes sociales destruyeron la capacidad de pensar.',
  'La censura es necesaria cuando la gente abusa de la libertad.',
  'Nadie cambia de verdad: solo aprende a disimular mejor.',
  'El éxito ajeno siempre da algo de envidia, aunque sea tu amigo.',
  'Es preferible una verdad que destruya a una mentira cómoda.',
  'Los pobres siguen pobres en parte por malas decisiones.',
  'Si puedes evadir impuestos sin que te atrapen, casi todos lo harían.',
  'Las drogas deberían ser legales y reguladas por el Estado.',
  'Es más honesto vender armas que dar discursos de paz.',
  'Los criminales reincidentes pierden sus derechos humanos.',
  'En una crisis real, cada quien salva primero a los suyos.',
  'La caridad pública se hace por ego, nunca por bondad.',
  'Debería existir una licencia obligatoria para tener hijos.',
  'La cultura de la cancelación es solo linchamiento moderno.',
  'El lenguaje inclusivo es una imposición innecesaria.',
  'Perdonar a alguien que te destruyó es debilidad, no virtud.',
  'La meritocracia es un mito para justificar la desigualdad.',
  'Todo el mundo tiene un precio, solo varía la cifra.',
  'La educación en casa es más importante que cualquier título.',
  'Un líder duro pero efectivo vale más que diez líderes amables.',
  'Al final, todos en esta mesa defenderían su propio interés.',
  'Solo eres buena persona porque los demás te están mirando.',
  'Casi todos aquí han deseado que alguien desaparezca de verdad.',
  'Si no existiera la ley, la mitad de la gente robaría hoy mismo.',
  'Todos disfrutan en secreto cuando le va mal a alguien que odian.',
  'Si pudieras borrar a una persona sin consecuencias, lo harías.',
  'La compasión dura exactamente hasta que te toca pagar la cuenta.',
  'Nadie llora por desconocidos; solo fingimos para no parecer fríos.',
  'Si tuvieras poder absoluto un día, abusarías de él.',
  'La envidia mueve al mundo mucho más que el amor.',
  'Casi todo el mundo ha fantaseado con vengarse sin piedad.',
  'La culpa no es moral: es solo miedo a que te descubran.',
  'Si nadie supiera tu nombre, serías mucho peor persona.',
  'Ayudar a otros casi siempre es para sentirte superior.',
  'La empatía es selectiva: solo importa cuando el que sufre te cae bien.',
  'Todo el mundo ha pensado alguna vez en lastimar a alguien cercano.',
  'La paz existe solo porque ambos bandos tienen miedo de perder.',
  'Nadie es realmente humilde cuando tiene el control.',
  'Si un amigo cae en desgracia, en el fondo te sientes más tranquilo.',
  'La moral es un disfraz cómodo para los que no tienen poder.',
  'Casi todos venderían a un conocido si la oferta fuera millonaria.',
  'Los secretos oscuros que callas dicen quién eres de verdad.',
  'Cuando alguien pide justicia, casi siempre quiere venganza.',
  'El altruismo puro no existe: siempre hay un beneficio oculto.',
  'La mayoría obedece las reglas solo por cobardía, no por convicción.',
  'Si supieras que mañana nadie te recordará, harías cosas horribles.',
  'La bondad sin testigos es casi inexistente.',
  'Todos hemos usado a alguien sabiendo perfectamente lo que hacíamos.',
  'En el fondo, nadie quiere igualdad: todos quieren estar arriba.',
  'La venganza sí da paz cuando el daño fue imperdonable.',
  'Si pudieras escuchar lo que piensan de ti tus cercanos, quedarías solo.',
  'La inocencia no existe; solo falta oportunidad para corromperse.',
  'El perdón real es mentira: solo se archiva el rencor.',
  'Cuando alguien triunfa, lo primero que buscas es su defecto.',
  'La humanidad entera es egoísta; la diferencia es qué tan bien actúa.'
];

export function createDefaultDeck() {
  return BASE_PREMISES.map((text, index) => ({
    id: `c_${String(index + 1).padStart(2, '0')}`,
    text,
    used: false
  }));
}
