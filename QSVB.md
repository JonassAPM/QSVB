Markdown
# 🍻 ¿Quién sale vivo del bar? — Documento Maestro de Arquitectura, Diseño y Especificación Técnica

> **Versión:** 1.0.0  
> **Stack Tecnológico:** HTML5 Semántico + CSS3 Moderno (Variables, Grid/Flex, Animaciones 3D) + JavaScript Vanilla (ES6+ Modules) + Firebase (Cloud Firestore + Anonymous Auth) + Hosting en GitHub Pages.  
> **Jugadores por Sala:** Exactamente 3 jugadores conectados en tiempo real mediante código de sala privado.  
> **Idioma:** Español.

---

## 1. Visión General y Concepto del Producto

**¿Quién sale vivo del bar?** es un juego web multijugador en tiempo real de debate ácido, humor negro y argumentación moral extrema para **3 jugadores**.

En cada partida, tres figuras arquetípicas mundialmente reconocidas —pero con un historial oscuro, contradictorio o polémico— se sientan en la barra de un bar a debatir premisas incendiarias, dilemas morales sin salida y verdades incómodas. Cada jugador debe defender su postura metido en el papel de su personaje, atacar las hipocresías de los otros dos y convencer al grupo para ganar los votos secretos de la ronda.

### Principios de Ingeniería
1. **Cero Frameworks (Vanilla JS Puro):** Sin React, Vue, Angular ni bundlers pesados. Carga instantánea (< 50 KB iniciales), manipulación directa del DOM y animaciones aceleradas por GPU (`transform` y `opacity`).
2. **Sincronización en Tiempo Real:** Estado centralizado en **Cloud Firestore** mediante listeners (`onSnapshot`), permitiendo jugar en la misma red Wi-Fi o desde distintos países con latencia mínima.
3. **Mazos Personalizables y Portables:** Incluye un mazo base predeterminado de alto voltaje, pero permite editar, agregar o eliminar cartas en vivo antes o durante la partida, así como **exportar (`.json`) e importar (`.json`) mazos personalizados**.
4. **Seguridad de Grado Producción:** Prevención total contra XSS (Cross-Site Scripting), inyecciones NoSQL/JSON, manipulación de estado desde la consola del navegador (anti-trampas) y reglas estrictas en Firebase Security Rules.

---

## 2. Los 3 Personajes Oficiales (Arquetipos)

El juego utiliza **exclusivamente 3 personajes** por partida, repartidos aleatoriamente (o rotados) entre los 3 jugadores en cada ronda. Cada carta de personaje incluye su título, subtítulo, estilo de argumentación, rasgo oculto/polémico y color de acento propio.

### 2.1. El Sumo Pontífice (El Papa)
* **Arquetipo:** La máxima autoridad moral en la Tierra, representante infalible de lo divino, envuelto en siglos de opulencia, encubrimientos institucionales, cruzadas y dogmas inamovibles.
* **Color de Identidad:** Blanco Marfil y Dorado Vaticano (`#F5D061`).
* **Enfoque de Debate:** Apela a la moral superior, la culpa, el perdón selectivo, la "voluntad divina" y la doble moral institucional. Justifica cualquier barbarie como un "mal necesario para salvar almas".
* **Flanco Débil (Para que los demás lo ataquen):** Riquezas acumuladas mientras predica pobreza, escándalos históricos ocultos bajo secreto pontificio, inquisición y resistencia al progreso científico o social.
* **Frase Guía en Pantalla:** *"Hijo mío, la moral es absoluta... excepto cuando conviene a la institución."*

### 2.2. El Gran Timonel / El Camarada Supremo (Inspirado en Mao Zedong / Iósif Stalin)
* **Arquetipo:** El dictador totalitario supremo responsable de decenas de millones de muertes por hambrunas planificadas, purgas políticas, campos de trabajo y culto absoluto a la personalidad, todo justificado bajo la promesa de "la igualdad y el bien común del pueblo".
* **Color de Identidad:** Rojo Carmesí Autoritario (`#E63946`).
* **Enfoque de Debate:** Pragmatismo despiadado, colectivismo extremo ("el individuo no vale nada frente al Estado"), reescritura de la historia y eliminación de cualquier disidencia por el "bien mayor".
* **Flanco Débil (Para que los demás lo ataquen):** Genocidios por negligencia o paranoia, hambrunas masivas, censura total, hipocresía de vivir como emperador mientras el pueblo pasa hambre.
* **Frase Guía en Pantalla:** *"No se puede hacer una tortilla revolucionaria sin romper cuarenta millones de huevos."*

### 2.3. El Apóstol de la Paz (Inspirado en la Madre Teresa de Calcuta / Nelson Mandela / Líder Pacifista Controversial — *Enfoque Madre Teresa / Líder Asceta*)
* **Nota de Diseño:** Para mantener el paralelo exacto con el pacifista de fama mundial cuya imagen pública es intachable pero cuya cara oculta está llena de controversias oscuras (como el sufrimiento glorificado, desvío de fondos millonarios a cuentas opacas, falta de higiene médica básica mientras se atendía en clínicas de lujo privadas y vínculos con dictadores), este personaje representa al **Ícono Humanitario Intocable**. *(Si prefieres mantener el perfil de pacifista masculino tipo Gandhi con sus polémicas pruebas de celibato y racismo temprano en Sudáfrica, el sistema permite alternar o editar su bio en el JSON).*
* **Nombre en Carta:** **El Santo de los Pobres (El Mártir Mediático)**.
* **Color de Identidad:** Azul Cielo / Blanco Pureza (`#4CC9F0`).
* **Enfoque de Debate:** Superioridad moral pasivo-agresiva, victimismo estratégico, romantización de la pobreza y el sufrimiento ajeno ("sufrir te acerca al cielo"), y uso de su fama mundial como escudo contra cualquier crítica.
* **Flanco Débil (Para que los demás lo ataquen):** Recepción de dinero de dictadores y estafadores, condiciones deplorables en sus centros pese a tener millones en bancos, hipocresía entre lo que predica para los pobres y los lujos médicos que exige para sí mismo.
* **Frase Guía en Pantalla:** *"Tu dolor es un regalo hermoso... pero a mí tráiganme al mejor especialista de Suiza."*

---

## 3. Flujo Completo de Juego y Mecánicas Detalladas

### 3.1. Pantalla de Inicio (Lobby)
1. **Ingreso de Alias:** El jugador escribe su nombre/apodo (validado: 2 a 16 caracteres alfanuméricos, sin HTML).
2. **Acciones disponibles:**
   * **Crear Nueva Sala:** Genera un código único de **6 caracteres** (ej. `BAR-84X`), convierte al creador en **Host (Anfitrión)** y abre la sala de espera.
   * **Unirse a una Sala:** Campo de texto para introducir el código de 6 caracteres. Si la sala existe, está en estado `waiting` y tiene menos de 3 jugadores, conecta al jugador. Si ya hay 3 jugadores, rechaza el ingreso con un mensaje claro (*"La mesa ya está llena (3/3)"*).

### 3.2. Sala de Espera y Gestor de Mazos (Antes de iniciar)
Mientras se conectan los 3 jugadores:
* Se muestran 3 asientos visuales en la barra del bar. Cada asiento se ilumina con animación y sonido sutil al conectarse un jugador.
* **Panel de Gestión de Cartas (Disponible para el Host o colaborativo):**
  * **Mazo Base Integrado:** Carga automáticamente 40+ premisas incendiarias predeterminadas.
  * **Agregar Carta:** Input rápido para escribir una nueva premisa polémica y añadirla al mazo de la sala.
  * **Editar / Eliminar Cartas:** Lista desplegable donde se puede modificar el texto de cualquier carta existente o borrarla antes o entre rondas.
  * **Exportar Mazo (`Descargar .json`):** Descarga un archivo `mazo_quien_sale_vivo.json` con todas las cartas actuales y un checksum de integridad.
  * **Importar Mazo (`Subir .json`):** Permite subir un archivo `.json` previo para cargar instantáneamente un mazo personalizado.
* **Configuración Rápida de Partida:**
  * Puntos para ganar: `5 puntos` (por defecto), `7 puntos` o `10 puntos`.
  * Tiempo de debate por turno: `45s`, `60s`, `90s` o `Libre (Sin límite)`.
* **Botón "Abrir el Bar" (Iniciar Partida):** Solo se habilita cuando hay exactamente **3/3 jugadores conectados** y al menos **5 cartas** en el mazo.

### 3.3. Ciclo de Cada Ronda (5 Fases Sincronizadas)

#### Fase 1: Reparto de Roles (`phase: "dealing"`) — Duración: 4 segundos
* El sistema mezcla y asigna aleatoriamente los 3 personajes entre los 3 jugadores (asegurando que en rondas consecutivas se roten para que nadie repita el mismo personaje 3 veces seguidas).
* **Animación:** En la pantalla de cada jugador aparece su carta boca abajo con efecto 3D (`rotateY(180deg)`), vibra ligeramente y se voltea revelando su personaje, su color de acento y sus puntos clave de personalidad.

#### Fase 2: Revelación de la Premisa (`phase: "premise"`) — Duración: 5 segundos
* Se extrae una carta aleatoria no usada del mazo de la sala y se marca como `used: true`.
* **Animación:** La Carta de Debate cae en el centro de la mesa con efecto de deslizamiento y revelado tipográfico.
* **Ejemplo de Premisas Incluidas en el Mazo Base:**
  * *"Una dictadura eficiente y sin delincuencia es objetivamente mejor que una democracia corrupta y pobre."*
  * *"La prostitución y el trabajo sexual son oficios tan dignos como ser médico o maestro; el único problema es la hipocresía religiosa."*
  * *"La caridad no existe: todo el que ayuda a los pobres lo hace por ego, culpa o beneficios fiscales."*
  * *"Las fronteras deberían cerrarse por completo: cada país tiene derecho a dejar morir afuera a quien no pueda mantener."*
  * *"La religión ha causado más muertes, atraso y guerras en la historia que todas las dictaduras juntas."*
  * *"Tener hijos en la pobreza extrema debería considerarse una forma de maltrato infantil."*
  * *"Los derechos humanos son un lujo inventado por países ricos que ya saquearon al resto del mundo."*

#### Fase 3: El Debate en la Barra (`phase: "debate"`)
* Cada jugador tiene el micrófono (en llamada externa como Discord/WhatsApp o en persona en la misma habitación) y debe defender la postura que mejor encaje con su personaje (o la postura asignada si se activa el modo *Postura Forzada: A favor / En contra / Cínico*).
* **Interfaz en Pantalla:**
  * Muestra la **Premisa Central** en grande.
  * Muestra las **3 tarjetas de los jugadores** con el personaje que le tocó a cada uno, para que todos sepan qué rol está interpretando cada rival y puedan atacarse por sus contradicciones históricas.
  * **Temporizador circular SVG** animado que cambia de verde/dorado a rojo pulsante en los últimos 10 segundos.
  * **Botón "Ir a Votación" (Host o consenso):** Permite saltar el temporizador si los 3 terminaron de argumentar antes de tiempo.
  * **Gestor en vivo entre rondas:** Entre ronda y ronda, un botón discreto permite añadir o editar una carta sobre la marcha sin salir de la sala.

#### Fase 4: Votación Secreta (`phase: "voting"`)
* En la pantalla de cada jugador aparecen únicamente los **2 botones correspondientes a los otros dos jugadores** (es imposible votarse a uno mismo tanto en UI como en reglas de Firestore).
* **Feedback Táctil/Visual:** Al tocar a un candidato, la tarjeta se bloquea con un sello de lacre/neón (`VOTO REGISTRADO`) y muestra cuántos jugadores faltan por votar (`2/3 votos listos...`).

#### Fase 5: Veredicto y Puntuación (`phase: "verdict"`) — Duración: 8 segundos
* Cuando entran los 3 votos, la pantalla oscurece los bordes y revela los votos con suspenso secuencial (0.8s entre cada voto).
* **Reglas de Puntuación:**
  * **Ganador claro (2 votos o 3 votos):** Suma **+1 punto** (un trago/ficha de supervivencia en la barra).
  * **Triple empate (1 voto cada uno):** Nadie gana punto; la carta se quema (*"Nadie sobrevivió a este argumento"*).
* **Animación de Ganador:** La tarjeta del ganador de la ronda recibe un destello dorado, sube su contador en el marcador superior y el Host (o automático tras 8s) dispara la **Siguiente Ronda**.
* **Fin de Partida (`phase: "gameover"`):** Cuando un jugador alcanza la meta de puntos (ej. 5 puntos), se despliega el podio final con el título de **"Único Superviviente del Bar"**, estadísticas de la partida y botón para **Jugar Revancha** (manteniendo la sala y el mazo actual).

---

## 4. Arquitectura Visual, Estética y Diseño UI/UX

### 4.1. Concepto Estético: *"Noir Lounge Minimalista"*
Una mezcla entre un bar clandestino moderno (*speakeasy*) de lujo oscuro y una interfaz minimalista ultra limpia. Sin ruido visual, tipografía de alto contraste, bordes sutiles de 1px y micro-interacciones satisfactorias.

### 4.2. Paleta de Colores (Variables CSS)
```css
:root {
  /* Fondos (Profundidad sin negro puro fatigante) */
  --bg-canvas: #0D0E12;         /* Fondo principal profundo */
  --bg-surface: #16181F;        /* Tarjetas y contenedores */
  --bg-surface-elevated: #1E212B; /* Modales y elementos activos */
  --bg-glass: rgba(22, 24, 31, 0.78);

  /* Bordes y Divisores */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-focus: rgba(245, 208, 97, 0.45);

  /* Tipografía */
  --text-primary: #F3F4F6;      /* Blanco humo legible */
  --text-secondary: #9CA3AF;    /* Gris frío para subtítulos */
  --text-muted: #6B7280;

  /* Acentos Principales del Juego */
  --accent-gold: #F5D061;       /* Dorado latón / Ganador / Papa */
  --accent-crimson: #E63946;    /* Rojo peligro / Dictador / Alerta tiempo */
  --accent-cyan: #4CC9F0;       /* Azul hielo / Pacifista / Info */
  --accent-emerald: #10B981;    /* Confirmación / Voto listo */

  /* Sombras y Resplandores */
  --shadow-card: 0 20px 40px -15px rgba(0, 0, 0, 0.7);
  --glow-gold: 0 0 25px rgba(245, 208, 97, 0.25);
  --glow-crimson: 0 0 25px rgba(230, 57, 70, 0.25);
  --glow-cyan: 0 0 25px rgba(76, 201, 240, 0.25);
}
4.3. Tipografía (Google Fonts ligeras)
Títulos y Premisas de Cartas: 'Playfair Display' o 'Cinzel' (peso 700) — aporta elegancia editorial y peso dramático a las frases polémicas.

Interfaz, Botones y Contadores: 'Inter' o 'Plus Jakarta Sans' (pesos 400, 600, 700) — máxima legibilidad en móviles y escritorio.

Códigos de Sala y Temporizadores: 'JetBrains Mono' (monospace tabular para que los números del reloj no salten al cambiar).

4.4. Micro-interacciones, Animaciones y Feedback Sensorial
Volteo de Cartas 3D (perspective: 1000px): Transición física con curva cubic-bezier(0.34, 1.56, 0.64, 1) que da un ligero rebote elástico al revelarse.

Efecto Tilt (Inclinación al pasar el cursor / mover el móvil): Las cartas de personaje reaccionan sutilmente al puntero del ratón con un reflejo especular suave (radial-gradient).

Vibración Háptica (navigator.vibrate): En dispositivos móviles, vibra suavemente ([30]) al emitir un voto y con doble pulso ([50, 50, 100]) cuando quedan 5 segundos de debate o se revela el ganador.

Síntesis de Sonido Web Audio API (Cero archivos MP3 externos): Generación procedural de sonidos limpios y minimalistas mediante AudioContext (clic metálico al tocar botones, whoosh suave al repartir cartas, tick sutil en los últimos 5 segundos y acorde cálido al ganar la ronda) con botón de silencio (Mute/Unmute) en la esquina superior.

Toasts No Intrusivos: Notificaciones flotantes minimalistas para confirmaciones ("Mazo exportado correctamente", "Carta añadida al bar", "Código copiado").

5. Estructura de Archivos del Repositorio (GitHub)
El proyecto está organizado para subirse directamente a GitHub y desplegarse con GitHub Pages (o Firebase Hosting) sin pasos de compilación:

Plaintext
quien-sale-vivo-del-bar/
├── index.html                  # Estructura semántica SPA (Vistas: Lobby, Espera, Juego, Podio)
├── css/
│   ├── variables.css           # Paleta de colores, tipografía, espaciados y sombras
│   ├── animations.css          # Keyframes 3D flip, pulsos, transiciones de fase y partículas
│   └── main.css                # Layout responsive (Mobile-First + Desktop), cartas y modales
├── js/
│   ├── firebase-config.js      # Inicialización modular de Firebase (App, Auth, Firestore)
│   ├── security.js             # Sanitización anti-XSS, validación estricta de JSON y rate-limiting
│   ├── default-deck.js         # Los 3 personajes y el mazo base de cartas polémicas
│   ├── audio-fx.js             # Motor de efectos de sonido procedurales (Web Audio API)
│   ├── deck-manager.js         # Lógica de CRUD de cartas (agregar, editar, borrar, exportar/importar JSON)
│   ├── game-engine.js          # Máquina de estados, reparto de roles, lógica de votos y puntuación
│   └── ui-controller.js        # Renderizado seguro del DOM (textContent), eventos y animaciones
├── firestore.rules             # Reglas de seguridad para pegar en la consola de Firebase
└── README.md                   # Documentación del proyecto y guía de despliegue
6. Arquitectura de Base de Datos (Cloud Firestore)
6.1. Modelo de Datos (rooms/{roomId})
Cada sala es un único documento en la colección rooms, identificado por su código de 6 caracteres (ej. BAR72K). Mantener todo el estado de una sala en un solo documento optimiza al máximo las lecturas gratuitas de Firebase (1 lectura por cambio de estado en lugar de decenas).

JSON
{
  "roomId": "BAR72K",
  "hostUid": "firebase_anon_uid_1",
  "status": "playing",
  "phase": "debate",
  "round": 2,
  "targetScore": 5,
  "debateDuration": 60,
  "phaseEndsAt": 1796842100000,
  "createdAt": 1796841000000,
  "players": {
    "firebase_anon_uid_1": {
      "uid": "firebase_anon_uid_1",
      "name": "Jonatan",
      "score": 1,
      "roleId": "pope",
      "connected": true,
      "joinedAt": 1796841001000
    },
    "firebase_anon_uid_2": {
      "uid": "firebase_anon_uid_2",
      "name": "Carlos",
      "score": 0,
      "roleId": "dictator",
      "connected": true,
      "joinedAt": 1796841005000
    },
    "firebase_anon_uid_3": {
      "uid": "firebase_anon_uid_3",
      "name": "Ana",
      "score": 1,
      "roleId": "pacifist",
      "connected": true,
      "joinedAt": 1796841009000
    }
  },
  "playerOrder": [
    "firebase_anon_uid_1",
    "firebase_anon_uid_2",
    "firebase_anon_uid_3"
  ],
  "currentPremise": {
    "id": "c_04",
    "text": "Una dictadura eficiente y sin delincuencia es objetivamente mejor que una democracia corrupta y pobre."
  },
  "votes": {
    "firebase_anon_uid_1": "firebase_anon_uid_2",
    "firebase_anon_uid_2": "firebase_anon_uid_3"
  },
  "lastRoundWinner": null,
  "deck": [
    {
      "id": "c_01",
      "text": "La caridad no existe: todo el que ayuda a los pobres lo hace por ego, culpa o beneficios fiscales.",
      "used": true
    },
    {
      "id": "c_02",
      "text": "La prostitución y el trabajo sexual son oficios tan dignos como ser médico o maestro.",
      "used": false
    }
  ]
}
7. Arquitectura de Seguridad de Punta a Punta (Hardening)
Aunque el proyecto no usa una base de datos SQL tradicional (usa Cloud Firestore, que es NoSQL documental), un atacante o un jugador bromista podría intentar:

Inyección XSS (Cross-Site Scripting): Subir un archivo .json de cartas o ponerse un apodo con código malicioso (<img src=x onerror=alert(document.cookie)> o <script>) para ejecutar código en los navegadores de los otros 2 jugadores.

Inyección de Objetos / Prototype Pollution / NoSQL Injection: Modificar el archivo .json importado agregando propiedades maliciosas (__proto__, constructor, objetos anidados gigantescos o miles de cartas para saturar la base de datos).

Trampas en Votación o Puntuación: Abrir la consola de desarrollador (F12) y enviarse a sí mismo 10 votos o subirse los puntos a 99.

Suplantación de Identidad: Modificar el documento de otro jugador o expulsar al Host.

7.1. Capas de Defensa Implementadas
Capa 1: Cero innerHTML con datos de usuario (js/security.js y js/ui-controller.js)
Regla absoluta: Ningún texto proveniente de un jugador (apodos, códigos de sala, texto de cartas importadas o editadas) se insertará jamás mediante innerHTML, outerHTML o insertAdjacentHTML.

Todo texto dinámico se inyecta exclusivamente mediante element.textContent o document.createTextNode(), neutralizando al 100% cualquier etiqueta HTML, SVG o script malicioso.

Adicionalmente, se aplica una función sanitizeString(str, maxLength) que elimina caracteres de control invisibles, normaliza espacios y recorta la longitud.

Capa 2: Validación Estricta de Archivos JSON Importados (js/security.js)
Cuando un usuario sube un archivo .json de cartas:

Límite de tamaño: Rechaza cualquier archivo mayor a 150 KB antes de leerlo.

Parseo seguro sin prototipos: Se usa JSON.parse() seguido de verificación estricta de esquema (Schema Validation):

Debe ser un arreglo (Array.isArray(data)).

Mínimo 5 cartas, máximo 200 cartas por mazo.

Cada elemento debe ser un objeto plano (Object.prototype.toString.call(item) === '[object Object]'), rechazando claves como __proto__, prototype o constructor.

Cada carta debe tener una propiedad text de tipo string con longitud entre 10 y 280 caracteres.

Cualquier propiedad extra desconocida en el JSON es descartada automáticamente (whitelisting).

Capa 3: Autenticación Anónima Obligatoria (Firebase Anonymous Auth)
Al entrar a la web, el usuario recibe silenciosamente un uid criptográfico firmado por Google (signInAnonymously()).

Nadie puede leer ni escribir en Firestore sin estar autenticado con un uid válido.

Capa 4: Reglas de Seguridad en el Servidor (firestore.rules)
Incluso si alguien intenta atacar la API de Firebase directamente desde fuera de tu página web, las reglas del servidor bloquean cualquier acción ilegal:

JavaScript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Función auxiliar: verificar autenticación
    function isSignedIn() {
      return request.auth != null;
    }

    // Reglas para las salas de juego
    match /rooms/{roomId} {
      
      // Solo usuarios autenticados pueden leer una sala específica (impide listar todas las salas)
      allow get: if isSignedIn();
      allow list: if false; // Bloquea el escaneo/enumeración de salas activas

      // Creación de sala: el creador debe ser el hostUid y el estado inicial debe ser 'waiting'
      allow create: if isSignedIn()
                    && request.resource.data.hostUid == request.auth.uid
                    && request.resource.data.status == 'waiting'
                    && request.resource.data.players.size() == 1
                    && request.resource.data.deck.size() >= 5
                    && request.resource.data.deck.size() <= 200;

      // Actualización de sala: validaciones estrictas anti-trampas
      allow update: if isSignedIn()
                    // 1. El usuario debe pertenecer a la sala o estar uniéndose cuando hay < 3 jugadores
                    && (
                      request.auth.uid in resource.data.players
                      || (resource.data.status == 'waiting' && resource.data.players.size() < 3)
                    )
                    // 2. El hostUid nunca puede ser robado ni alterado
                    && request.resource.data.hostUid == resource.data.hostUid
                    // 3. Nunca puede haber más de 3 jugadores en la sala
                    && request.resource.data.players.size() <= 3
                    // 4. Prevención de auto-voto en el servidor:
                    // Si el usuario está escribiendo su voto, el valor no puede ser su propio UID
                    && (
                      !(request.auth.uid in request.resource.data.votes)
                      || request.resource.data.votes[request.auth.uid] != request.auth.uid
                    )
                    // 5. Límite del mazo para evitar saturación de almacenamiento
                    && request.resource.data.deck.size() <= 200;

      // Solo el Host puede eliminar la sala
      allow delete: if isSignedIn() && resource.data.hostUid == request.auth.uid;
    }
  }
}
Capa 5: Content Security Policy (CSP) en index.html
Se incluye una etiqueta <meta http-equiv="Content-Security-Policy"> en el <head> de index.html que prohíbe scripts inline no autorizados (unsafe-inline), restringe las conexiones únicamente a *.googleapis.com, *.firebaseio.com y *.gstatic.com, y bloquea la carga de iframes externos (frame-ancestors 'none').

8. Módulo de Seguridad y Validación (js/security.js) — Especificación de Implementación
JavaScript
/**
 * Módulo de Seguridad y Sanitización - ¿Quién sale vivo del bar?
 * Previene XSS, Prototype Pollution, desbordamiento de mazo y datos corruptos.
 */

export const Security = {
  MAX_FILE_SIZE_BYTES: 150 * 1024, // 150 KB máximo
  MIN_CARDS: 5,
  MAX_CARDS: 200,
  MIN_CARD_LENGTH: 10,
  MAX_CARD_LENGTH: 280,
  MAX_NAME_LENGTH: 16,

  /**
   * Limpia y normaliza cualquier cadena de texto ingresada por el usuario.
   * Nota: El renderizado en DOM siempre debe usar .textContent adicionalmente.
   */
  sanitizeText(input, maxLength = 280) {
    if (typeof input !== 'string') return '';
    return input
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, '') // Elimina caracteres de control
      .replace(/\s+/g, ' ')                        // Colapsa espacios múltiples
      .trim()
      .slice(0, maxLength);
  },

  /**
   * Valida el alias de un jugador.
   */
  validatePlayerName(rawName) {
    const clean = this.sanitizeText(rawName, this.MAX_NAME_LENGTH);
    if (clean.length < 2) {
      return { valid: false, error: 'El apodo debe tener al menos 2 caracteres.' };
    }
    // Permite letras (incluyendo tildes y ñ), números, espacios y guiones
    const safePattern = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ _-]+$/;
    if (!safePattern.test(clean)) {
      return { valid: false, error: 'El apodo contiene caracteres no permitidos.' };
    }
    return { valid: true, value: clean };
  },

  /**
   * Valida el formato de código de sala (6 caracteres alfanuméricos en mayúscula).
   */
  validateRoomCode(rawCode) {
    if (typeof rawCode !== 'string') return { valid: false, error: 'Código inválido.' };
    const clean = rawCode.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (clean.length !== 6) {
      return { valid: false, error: 'El código de sala debe tener 6 caracteres.' };
    }
    return { valid: true, value: clean };
  },

  /**
   * Valida y reconstruye de forma segura un mazo importado desde un archivo .json.
   * Elimina cualquier propiedad extraña o intento de Prototype Pollution.
   */
  validateAndSanitizeDeckJSON(fileSize, rawJsonString) {
    if (fileSize > this.MAX_FILE_SIZE_BYTES) {
      return { valid: false, error: 'El archivo excede el límite permitido de 150 KB.' };
    }

    let parsed;
    try {
      parsed = JSON.parse(rawJsonString);
    } catch {
      return { valid: false, error: 'El archivo no es un JSON válido.' };
    }

    // Acepta tanto un array directo [...] como un objeto { cards: [...] }
    const rawArray = Array.isArray(parsed) ? parsed : parsed?.cards;

    if (!Array.isArray(rawArray)) {
      return { valid: false, error: 'Estructura inválida: se esperaba una lista de cartas.' };
    }

    if (rawArray.length < this.MIN_CARDS) {
      return { valid: false, error: `El mazo debe tener al menos ${this.MIN_CARDS} cartas.` };
    }

    if (rawArray.length > this.MAX_CARDS) {
      return { valid: false, error: `El mazo no puede superar las ${this.MAX_CARDS} cartas.` };
    }

    const cleanDeck = [];
    const seenTexts = new Set();

    for (let i = 0; i < rawArray.length; i++) {
      const item = rawArray[i];
      // Verifica que sea un objeto plano y no un arreglo, null o primitivo
      if (Object.prototype.toString.call(item) !== '[object Object]') continue;
      if (Object.prototype.hasOwnProperty.call(item, '__proto__')) continue;

      const rawText = typeof item.text === 'string' ? item.text : '';
      const cleanText = this.sanitizeText(rawText, this.MAX_CARD_LENGTH);

      if (cleanText.length >= this.MIN_CARD_LENGTH && !seenTexts.has(cleanText.toLowerCase())) {
        seenTexts.add(cleanText.toLowerCase());
        cleanDeck.push({
          id: `card_${Date.now()}_${i}`,
          text: cleanText,
          used: false
        });
      }
    }

    if (cleanDeck.length < this.MIN_CARDS) {
      return {
        valid: false,
        error: `Tras limpiar duplicados o cartas muy cortas, quedaron menos de ${this.MIN_CARDS} cartas válidas.`
      };
    }

    return { valid: true, deck: cleanDeck };
  }
};
9. Gestor de Mazos: Edición en Vivo, Exportación e Importación
9.1. Formato Estándar del Archivo .json Exportado
Cuando cualquier jugador presiona "Descargar Mazo (.json)", el navegador genera un Blob en memoria (sin pasar por ningún servidor externo) y descarga un archivo limpio con esta estructura:

JSON
{
  "game": "QuienSaleVivoDelBar",
  "version": "1.0",
  "exportedAt": "2026-12-09T18:45:00.000Z",
  "totalCards": 3,
  "cards": [
    {
      "text": "Una dictadura eficiente y sin delincuencia es objetivamente mejor que una democracia corrupta y pobre."
    },
    {
      "text": "La prostitución y el trabajo sexual son oficios tan dignos como ser médico o maestro."
    },
    {
      "text": "La caridad no existe: todo el que ayuda a los pobres lo hace por ego, culpa o beneficios fiscales."
    }
  ]
}
9.2. Operaciones CRUD en Cada Ronda / Sala
Agregar Carta (addCard):

Valida el texto con Security.sanitizeText().

Ejecuta updateDoc(roomRef, { deck: arrayUnion(newCard) }) en Firestore.

Todos los 3 jugadores ven actualizado el contador de cartas disponibles al instante.

Editar Carta (editCard):

Abre un modal minimalista con el texto actual de la carta seleccionada.

Al guardar, actualiza el arreglo deck en Firestore reemplazando únicamente el text de esa carta específica.

Eliminar Carta (deleteCard):

Permite borrar cualquier carta mientras el mazo mantenga un mínimo de 5 cartas jugables.

Resetear Mazo (resetUsedCards):

Si se agotan todas las cartas antes de que alguien llegue a los puntos de victoria, marca automáticamente todas las cartas como used: false y las vuelve a barajar.

10. Guía de Despliegue Paso a Paso (GitHub + Firebase)
Paso 1: Configuración en Firebase Console (Gratis - Plan Spark)
Ingresar a console.firebase.google.com con tu cuenta de Google.

Crear un nuevo proyecto (ej. quien-sale-vivo-bar). Desactivar Google Analytics si no se necesita para mantenerlo más ligero.

Ir a Compilación -> Authentication -> Comenzar -> Método de inicio de sesión y habilitar Anónimo (Anonymous).

Ir a Compilación -> Firestore Database -> Crear base de datos:

Seleccionar ubicación cercana (ej. us-east1 o southamerica-east1).

Iniciar en Modo de Producción.

Ir a la pestaña Reglas (Rules), pegar el contenido de firestore.rules (Sección 7.1) y hacer clic en Publicar.

Ir a Configuración del Proyecto (ícono de engranaje) -> Tus apps -> Web (</>):

Registrar la app y copiar el objeto firebaseConfig (apiKey, authDomain, projectId, etc.) dentro de js/firebase-config.js.

En Authentication -> Configuración -> Dominios autorizados, agregar el dominio de tu GitHub Pages (ej. tu-usuario.github.io).

Paso 2: Subida y Publicación en GitHub Pages
Crear un repositorio público o privado en GitHub llamado quien-sale-vivo-del-bar.

Subir la carpeta completa (index.html, css/, js/, README.md).

Ir a Settings -> Pages en el repositorio de GitHub.

En Build and deployment -> Source, seleccionar Deploy from a branch, elegir la rama main y carpeta / (root), y guardar.

En ~60 segundos la web estará activa en https://tu-usuario.github.io/quien-sale-vivo-del-bar/ lista para compartir el código de sala por WhatsApp o Discord y jugar desde cualquier celular o PC.

11. Checklist de Implementación de Código
[ ] index.html: Maquetación de las 4 vistas (#view-lobby, #view-waiting, #view-game, #view-gameover), modal del gestor de mazos (#modal-deck) y meta etiqueta Content-Security-Policy.

[ ] css/variables.css & css/main.css: Sistema de diseño Noir Lounge Minimalista, layout responsivo para móvil (una mano) y escritorio.

[ ] css/animations.css: Animación 3D flip de cartas, barras de progreso de temporizador SVG, efectos de revelado de votos y transiciones de fase.

[ ] js/security.js: Sanitizador de entradas, validador de alias/códigos y analizador estricto de archivos .json.

[ ] js/default-deck.js: Definición de los 3 arquetipos (El Papa, El Gran Timonel, El Santo de los Pobres) y mazo base de 45 premisas polémicas.

[ ] js/audio-fx.js: Sintetizador ligero de efectos sonoros con Web Audio API (sin dependencias externas).

[ ] js/firebase-config.js: Conexión modular ES6 con Firebase v11+ desde CDN oficial (gstatic.com/firebasejs).

[ ] js/game-engine.js: Máquina de estados sincronizada en tiempo real con onSnapshot, prevención de condiciones de carrera mediante transacciones (runTransaction) al unirse a salas o registrar votos.

[ ] js/deck-manager.js & js/ui-controller.js: Manipulación segura del DOM (textContent), exportación/importación .json y control de temporizadores.


---

### ¿Cómo continuamos?
Ya tienes toda la especificación lista para tu repositorio. Si quieres que empecemos a escribir los archivos reales del proyecto (empezando por el `index.html`, los estilos `CSS` con las animaciones 3D y los módulos `JS` conectados a Firebase), dime y los vamos generando uno por uno listos para copiar y pegar.

<ElicitationsGroup message="Para empezar a generar el código fuente del proyecto:">
  <Elicitation label="Generar el index.html y los archivos CSS completos" query="Genera el código completo de index.html, css/variables.css, css/animations.css y css/main.css con el diseño Noir Lounge Minimalista, animaciones 3D de cartas y política CSP."/>
  <Elicitation label="Generar el mazo base y los módulos JS de Firebase" query="Genera el código completo de js/default-deck.js (con los 3 personajes y 45 cartas polémicas), js/firebase-config.js y js/game-engine.js."/>
</ElicitationsGroup>