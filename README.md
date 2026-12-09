# 🍻 ¿Quién sale vivo del bar?

Juego web multijugador en tiempo real de debate ácido, humor negro y argumentación moral extrema para **3 jugadores**, construido con **HTML5, CSS3, Vanilla JavaScript (ES6+ Modules)** y **Firebase (Cloud Firestore + Anonymous Auth)**.

## Características Principales

- **Cero Frameworks:** Carga instantánea sin bundlers ni dependencias npm.
- **3 Personajes Históricos Polémicos:**
  - **Papa Juan Pablo II** (Dogma y poder vaticano)
  - **Osama bin Laden** (Fanatismo y doble discurso)
  - **Nelson Mandela** (Reconciliación y pasado oculto)
- **Ciclo de Ronda Sincronizado en 5 Fases:** Reparto 3D (`dealing`), Premisa (`premise`), Debate con temporizador SVG (`debate`), Votación Secreta sin auto-voto (`voting`) y Veredicto secuencial (`verdict`).
- **Gestor de Mazos Portables:** Incluye 45 premisas base, edición/eliminación en vivo, y exportación/importación segura en formato `.json`.
- **Seguridad End-to-End:** Prevención de XSS (`textContent` estricto), validación de esquema JSON anti-Prototype Pollution, CSP en `index.html`, transacciones Firestore (`runTransaction`) y `firestore.rules`.
- **Audio Procedural & Háptica:** Síntesis de efectos de sonido con Web Audio API (sin archivos MP3 externos) y vibración en móviles.

## Estructura del Proyecto

```text
├── index.html
├── firestore.rules
├── README.md
├── css/
│   ├── variables.css
│   ├── animations.css
│   └── main.css
└── js/
    ├── firebase-config.js
    ├── security.js
    ├── default-deck.js
    ├── audio-fx.js
    ├── deck-manager.js
    ├── game-engine.js
    └── ui-controller.js
```

## Despliegue Rápido (Firebase + GitHub Pages)

1. **Crear Proyecto en Firebase Console** (Plan Spark gratuito).
2. **Authentication:** Habilitar el método de inicio de sesión **Anónimo (Anonymous)**.
3. **Cloud Firestore:** Crear la base de datos en modo producción y pegar el contenido de `firestore.rules` en la pestaña **Reglas**.
4. **Configurar Credenciales:** Registrar una Web App (`</>`) en Firebase y copiar el objeto `firebaseConfig` dentro de `js/firebase-config.js`.
5. **Dominios Autorizados:** En *Authentication -> Configuración -> Dominios autorizados*, agregar tu dominio de GitHub Pages (`tu-usuario.github.io`).
6. **Publicar en GitHub Pages:** Subir el repositorio a GitHub y activar Pages desde la rama `main` en `/ (root)`.
