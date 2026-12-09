/**
 * Personajes Oficiales y Mazo Base de 45 Premisas - ¿Quién sale vivo del bar?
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
  'Una dictadura eficiente y sin delincuencia es objetivamente mejor que una democracia corrupta y pobre.',
  'La prostitución y el trabajo sexual son oficios tan dignos como ser médico o maestro; el único problema es la hipocresía religiosa.',
  'La caridad no existe: todo el que ayuda a los pobres lo hace por ego, culpa o beneficios fiscales.',
  'Las fronteras deberían cerrarse por completo: cada país tiene derecho a dejar morir afuera a quien no pueda mantener.',
  'La religión ha causado más muertes, atraso y guerras en la historia que todas las dictaduras juntas.',
  'Tener hijos en la pobreza extrema debería considerarse una forma de maltrato infantil.',
  'Los derechos humanos son un lujo inventado por países ricos que ya saquearon al resto del mundo.',
  'La libertad de expresión absoluta es un error: la mayoría de la población no tiene criterio para distinguir propaganda de verdad.',
  'El sufrimiento ajeno es el negocio más rentable del planeta, tanto para los gobiernos como para las ONG.',
  'Nadie es realmente pacifista cuando tiene el monopolio de la violencia; solo espera su turno para mandar.',
  'La pena de muerte debería aplicarse también a políticos corruptos, porque roban hospitales y escuelas.',
  'Vender armas a dos bandos en guerra es más honesto que enviarles discursos de paz y oraciones.',
  'La democracia moderna es solo un concurso de popularidad financiado por los mismos millonarios de siempre.',
  'Cualquier institución que sobrevive más de cien años lo logra encubriendo crímenes, no haciendo el bien.',
  'La pobreza no se erradica porque tanto la Iglesia como los partidos políticos necesitan clientes agradecidos.',
  'Es preferible censurar diez verdades incómodas antes que permitir una mentira que destruya el orden social.',
  'Los mártires y los tiranos se parecen más de lo que admiten: ambos exigen obediencia ciega en nombre de un ideal.',
  'Donar dinero a causas benéficas sin auditoría pública debería ser tratado como lavado de imagen o complicidad.',
  'La ciencia sin límites éticos da miedo, pero la ética controlada por clérigos o comisarios políticos da mucha más.',
  'El voto universal debería requerir al menos demostrar comprensión básica de economía e historia.',
  'Quien predica austeridad desde un palacio o un jet privado pierde automáticamente el derecho a hablar de moral.',
  'Las revoluciones nunca liberan al pueblo; solo cambian el color de la bandera y el apellido de quien aprieta la bota.',
  'El perdón institucional es una estafa diseñada para que los poderosos nunca pisen una cárcel.',
  'La empatía selectiva en redes sociales vale exactamente cero: nadie cambia una injusticia real si le cuesta comodidad.',
  'El progreso material casi siempre nació de la ambición o el miedo a la guerra, jamás de la bondad pura.',
  'Romanticizar la humildad es la mejor herramienta que inventaron los ricos para que los pobres no se rebelen.',
  'Si Dios o la Historia existieran como jueces justos, ninguno de los tres personajes de esta mesa tendría monumentos.',
  'Obligar a la gente a ser feliz bajo un plan estatal es tan violento como amenazarla con el infierno eterno.',
  'La salud pública de lujo para las élites y resignación espiritual para las masas es el pacto más viejo del poder.',
  'Un líder que nunca ha pasado hambre no debería legislar sobre salarios ni sobre raciones de comida.',
  'La historia oficial siempre la escriben los sobrevivientes más cínicos, nunca las víctimas.',
  'Aceptar dinero sucio "para hacer el bien" convierte automáticamente al benefactor en socio del criminal.',
  'La moralidad pública es un teatro: todos aplauden la virtud en público y compran indulgencias en privado.',
  'Sacrificar a una minoría por la estabilidad de la mayoría es la lógica oculta de todo Estado moderno.',
  'Ninguna fe ni ideología merece respeto automático si prohíbe que la critiquen o se burlen de ella.',
  'El fanatismo religioso y el culto a la personalidad son exactamente la misma enfermedad con distinto uniforme.',
  'Las disculpas históricas cincuenta años tarde son un insulto elegante para evitar pagar reparaciones reales.',
  'Cuando un problema social dura siglos sin resolverse, es porque a alguien muy poderoso le conviene que siga existiendo.',
  'La obediencia ciega se premia como virtud en los cuarteles, en los conventos y en los partidos únicos.',
  'Es más fácil canonizar a un muerto incómodo que escucharlo cuando estaba vivo.',
  'La propiedad privada es un robo... hasta que el revolucionario consigue su propia dacha o mansión.',
  'El miedo al castigo divino y el miedo a la policía secreta cumplen exactamente la misma función administrativa.',
  'Toda gran fortuna —eclesiástica, estatal o filantrópica— esconde al menos un cadáver en los cimientos.',
  'Si la verdad hiciera libre a la gente, ningún gobierno ni templo sobreviviría a una auditoría completa.',
  'Al final del día, en este bar nadie busca la justicia: todos buscan convencer al jurado de que su hipocresía es menor.'
];

export function createDefaultDeck() {
  return BASE_PREMISES.map((text, index) => ({
    id: `c_${String(index + 1).padStart(2, '0')}`,
    text,
    used: false
  }));
}
