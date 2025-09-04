// === CARGA DE SONIDOS ===
const audioPrincipal = new Audio("sonido_principal.mp3");
audioPrincipal.loop = true;

const sonidoClick = new Audio("sonido_click.mp3");
const musicaMinijuegos = new Audio("musica_minijuegos.mp3");
musicaMinijuegos.loop = true;

const sonidoAtrapa = new Audio("atrapar_celula.mp3");
const sonidoVictoria = new Audio("sonido_victoria.mp3");

// Reproduce música principal tras primer clic del usuario
let audioIniciado = false;
document.addEventListener("click", () => {
  if (!audioIniciado) {
    audioPrincipal.play().catch(() => {});
    audioIniciado = true;
  }

  // Sonido de clic en botones
  if (event.target.tagName === "BUTTON") {
    sonidoClick.currentTime = 0;
    sonidoClick.play();
  }
});

let acabaDeGanar = false;

window.addEventListener("load", () => {
  const welcomeScreen = document.getElementById("welcome-screen");
  const mainMenu = document.getElementById("main-menu");

  // Ocultamos el menú al cargar
  mainMenu.classList.remove("show");
  mainMenu.style.display = "none";

  // Mostrar bienvenida y luego el menú
  setTimeout(() => {
    welcomeScreen.classList.add("fade-out");

    setTimeout(() => {
      welcomeScreen.style.display = "none";
      mainMenu.style.display = "flex";
      mainMenu.classList.add("show");
    }, 1500); // Espera a que termine la animación de salida
  }, 2500); // Espera inicial
});

function showSection(sectionId) {
  const mainMenu = document.getElementById("main-menu");

  // Oculta el menú con animación
  mainMenu.classList.remove("show");

  setTimeout(() => {
    mainMenu.style.display = "none";

    // Oculta todas las secciones
    document.querySelectorAll(".section").forEach((sec) => {
      sec.classList.remove("show");
      sec.classList.add("hidden");
    });

    // Muestra la sección seleccionada
    const selected = document.getElementById(sectionId);
    selected.classList.remove("hidden");
    selected.classList.add("show");

    activarAcordeones();
  }, 500); // Tiempo suficiente para que se oculte el menú
}

function returnToMenu() {
  // Oculta todas las secciones
  document.querySelectorAll(".section").forEach((sec) => {
    sec.classList.remove("show");
    sec.classList.add("hidden");
  });

  // Oculta también cualquier sub-juego abierto (importante)
  document.getElementById("juego-sopa")?.classList.add("hidden");
  document.getElementById("juego-crucigrama")?.classList.add("hidden");
  document.getElementById("submenu-juegos")?.classList.remove("hidden");

  // Muestra el menú con animación
  const mainMenu = document.getElementById("main-menu");
  mainMenu.style.display = "flex";

  setTimeout(() => {
    mainMenu.classList.add("show");
  }, 50);
}

function exitApp() {
  window.location.href = "about:blank";
  setTimeout(() => {
    while (true) {} // bucle infinito que fuerza el cierre
  }, 100);
}

// Función para activar acordeones sin duplicar eventos
function activarAcordeones() {
  document.querySelectorAll(".accordion-button").forEach((button) => {
    button.removeEventListener("click", toggleAcordeon);
    button.addEventListener("click", toggleAcordeon);
  });
}

// Función del acordeón con animación fluida
function toggleAcordeon() {
  const content = this.nextElementSibling;
  this.classList.toggle("active");

  if (content.style.maxHeight) {
    content.style.maxHeight = null;
    content.style.paddingBottom = "0";
  } else {
    content.style.maxHeight = content.scrollHeight + "px";
    content.style.paddingBottom = "15px";
  }
}

// Partículas de fondo
particlesJS("particles-js", {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.4, random: true },
    size: { value: 4, random: true },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      out_mode: "out",
    },
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
    },
  },
  retina_detect: true,
});

const palabrasClave = [
  "NUCLEO",
  "MITOCONDRIA",
  "CITOPLASMA",
  "RIBOSOMA",
  "GOLGI",
  "CLOROPLASTO",
  "VACUOLA",
  "PARED",
  "LISOSOMA",
  "RETICULO",
  "PEROXISOMA",
  "MEMBRANA",
];

let seleccionadas = [],
  encontrada = [],
  gridData = [];
let maxLetras = Math.max(...palabrasClave.map((p) => p.length));

function crearSopa() {
  const filas = Math.max(3, palabrasClave.length);
  const columnas = Math.max(3, maxLetras + 2);
  const container = document.getElementById("wordsearch-container");
  const lista = document.getElementById("lista-palabras");
  container.innerHTML = "";
  lista.innerHTML = "";
  encontrada = [];
  seleccionadas = [];
  gridData = [];

  container.style.gridTemplateColumns = `repeat(${columnas}, 24px)`;

  // Crear grilla vacía
  for (let i = 0; i < filas; i++) {
    gridData[i] = [];
    for (let j = 0; j < columnas; j++) {
      gridData[i][j] = "";
    }
  }

  // Colocar palabras horizontal o vertical
  palabrasClave.forEach((palabra) => {
    let colocada = false;
    while (!colocada) {
      const horizontal = Math.random() < 0.5;
      const fila = Math.floor(
        Math.random() * (horizontal ? filas : filas - palabra.length)
      );
      const col = Math.floor(
        Math.random() * (horizontal ? columnas - palabra.length : columnas)
      );
      let puede = true;

      for (let i = 0; i < palabra.length; i++) {
        const f = horizontal ? fila : fila + i;
        const c = horizontal ? col + i : col;
        if (gridData[f][c] !== "" && gridData[f][c] !== palabra[i]) {
          puede = false;
          break;
        }
      }

      if (puede) {
        for (let i = 0; i < palabra.length; i++) {
          const f = horizontal ? fila : fila + i;
          const c = horizontal ? col + i : col;
          gridData[f][c] = palabra[i];
        }
        colocada = true;
      }
    }
  });

  // Rellenar letras faltantes y crear celdas visuales
  for (let i = 0; i < filas; i++) {
    for (let j = 0; j < columnas; j++) {
      if (gridData[i][j] === "") {
        gridData[i][j] = String.fromCharCode(
          65 + Math.floor(Math.random() * 26)
        );
      }
      const cell = document.createElement("div");
      cell.textContent = gridData[i][j];
      cell.className = "letra";
      cell.dataset.fila = i;
      cell.dataset.col = j;
      cell.addEventListener("click", () => seleccionarLetra(cell));
      container.appendChild(cell);
    }
  }

  palabrasClave.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p;
    lista.appendChild(li);
  });
}

function seleccionarLetra(cell) {
  const fila = parseInt(cell.dataset.fila);
  const col = parseInt(cell.dataset.col);
  const yaSeleccionada = seleccionadas.includes(cell);

  if (yaSeleccionada || seleccionadas.length >= maxLetras) return;

  if (seleccionadas.length === 0) {
    cell.classList.add("seleccionada");
    seleccionadas.push(cell);
    return;
  }

  const ultima = seleccionadas[seleccionadas.length - 1];
  const filaAnt = parseInt(ultima.dataset.fila);
  const colAnt = parseInt(ultima.dataset.col);
  const difFila = Math.abs(fila - filaAnt);
  const difCol = Math.abs(col - colAnt);

  const conectado = difFila <= 1 && difCol <= 1; // estilo "rey de ajedrez"

  if (conectado) {
    cell.classList.add("seleccionada");
    seleccionadas.push(cell);

    const palabra = seleccionadas.map((c) => c.textContent).join("");
    const inversa = palabra.split("").reverse().join("");
    const match = palabrasClave.find((p) => p === palabra || p === inversa);

    if (match && !encontrada.includes(match)) {
      seleccionadas.forEach((c) => c.classList.remove("seleccionada"));
      seleccionadas.forEach((c) => c.classList.add("correcta"));
      document.querySelectorAll("#lista-palabras li").forEach((li) => {
        if (li.textContent === match) li.classList.add("encontrada");
      });
      encontrada.push(match);
      seleccionadas = [];

      // Mostrar mensaje si completó todas las palabras
      if (encontrada.length === palabrasClave.length) {
        sonidoVictoria.currentTime = 0;
sonidoVictoria.play();
        const container = document.getElementById("wordsearch-container");
        container.innerHTML = '';

        const mensaje = document.createElement('h2');
        mensaje.innerHTML = '¡Excelente! Has encontrado todas las palabras <br> ';
        mensaje.style.textAlign = 'center';
        mensaje.style.color = '#00ff99';
        mensaje.style.fontSize = '1.8em';
        mensaje.style.marginTop = '20px';
        mensaje.style.textShadow = '0 0 10px #00ff99';

        container.appendChild(mensaje);

        for (let i = 0; i < 40; i++) {
          const part = document.createElement('span');
          part.textContent = ['🧬', '📘', '🧪', '🧠'][Math.floor(Math.random() * 4)];
          part.className = 'confeti';
          part.style.left = Math.random() * 100 + '%';
          part.style.animationDelay = Math.random() * 2 + 's';
          container.appendChild(part);
        }
      }
    } else if (seleccionadas.length >= maxLetras) {
      setTimeout(() => {
        seleccionadas.forEach((c) => c.classList.remove("seleccionada"));
        seleccionadas = [];
      }, 600);
    }
  }
} 

document.addEventListener("DOMContentLoaded", () => {
  const juegos = document.getElementById("juegos");
  if (juegos) {
    const observer = new MutationObserver(() => {
      if (juegos.classList.contains("show")) {
        crearSopa();
      }
    });
    observer.observe(juegos, { attributes: true, attributeFilter: ["class"] });
  }
});


function mostrarJuego(nombre) {
  const sopa = document.getElementById("juego-sopa");
  const atrapa = document.getElementById("juego-atrapa");
  const memoria = document.getElementById("juego-memoria");
  const submenu = document.getElementById("submenu-juegos");
  const juegosTitulo = document.getElementById("juegos-subcontenedor");
  
  audioPrincipal.pause();
musicaMinijuegos.currentTime = 0;
musicaMinijuegos.play();

  // Ocultar todo
  if (submenu) submenu.classList.add("hidden");
  if (juegosTitulo) juegosTitulo.classList.add("hidden");
  if (sopa) sopa.classList.add("hidden");
  if (atrapa) atrapa.classList.add("hidden");
  if (memoria) memoria.classList.add("hidden");

  // Mostrar el juego que se seleccionó
  if (nombre === "sopa") {
    sopa.classList.remove("hidden");
    crearSopa();
  } else if (nombre === "atrapa") {
    atrapa.classList.remove("hidden");
    crearAtrapa();
  } else if (nombre === "memoria") {
    memoria.classList.remove("hidden");
    crearMemoria();
  }
}

musicaMinijuegos.pause();
audioPrincipal.play();

function volverAlSubmenu() {
  document.getElementById('juego-sopa')?.classList.add('hidden');
  document.getElementById('juego-atrapa')?.classList.add('hidden');
  document.getElementById('juego-memoria')?.classList.add('hidden');
  document.getElementById('submenu-juegos')?.classList.remove('hidden');
  document.getElementById('juegos-subcontenedor')?.classList.remove('hidden');

// Detener sonido de victoria
sonidoVictoria.pause();
sonidoVictoria.currentTime = 0;

// Volver a la música del menú
musicaMinijuegos.pause();
musicaMinijuegos.currentTime = 0;
audioPrincipal.currentTime = 0;
audioPrincipal.play();



  // limpiar atrapa
  const atrapador = document.getElementById('atrapa-container');
  if (atrapador) atrapador.innerHTML = '';
}

if (cont.dataset.intervalId) {
  clearInterval(parseInt(cont.dataset.intervalId));
}

function crearAtrapa() {
  const cont = document.getElementById('atrapa-container');
  cont.innerHTML = '';

  let score = 0;
  let velocidad = 1500;
  let celula = null;
  let moveInterval = null;
  let juegoTerminado = false;

  const marcador = document.createElement('div');
  marcador.id = 'atrapa-score';
  marcador.textContent = 'Puntos: 0';
  cont.appendChild(marcador);

  function crearExplosion(x, y) {
    for (let i = 0; i < 10; i++) {
      const part = document.createElement('span');
      part.className = 'explosion-particle';
      part.textContent = '🧬';
      part.style.left = x + 'px';
      part.style.top = y + 'px';
      cont.appendChild(part);

      const angle = Math.random() * 2 * Math.PI;
      const radius = Math.random() * 40 + 20;

      part.animate([
        { transform: 'translate(0, 0)', opacity: 1 },
        { transform: `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`, opacity: 0 }
      ], {
        duration: 500,
        easing: 'ease-out'
      });

      setTimeout(() => part.remove(), 500);
    }
  }

  function moverAleatorio() {
    if (!celula || juegoTerminado) return;

    const contRect = cont.getBoundingClientRect();
    const maxX = contRect.width - celula.offsetWidth;
    const maxY = contRect.height - celula.offsetHeight;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    celula.style.left = newX + 'px';
    celula.style.top = newY + 'px';
  }

  function crearCelula() {
    if (juegoTerminado) return;
    if (celula) celula.remove();
    if (moveInterval) clearInterval(moveInterval);

    celula = document.createElement('span');
    celula.textContent = '🦠';
    celula.className = 'atrapa-emoji';

    const contRect = cont.getBoundingClientRect();
    const maxX = contRect.width - 50;
    const maxY = contRect.height - 50;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    celula.style.left = newX + 'px';
    celula.style.top = newY + 'px';

    cont.appendChild(celula);

    celula.addEventListener('click', () => {
      if (juegoTerminado) return;

      const rect = celula.getBoundingClientRect();
      const contRect = cont.getBoundingClientRect();
      const x = rect.left - contRect.left + celula.offsetWidth / 2;
      const y = rect.top - contRect.top + celula.offsetHeight / 2;

      crearExplosion(x, y);
      sonidoAtrapa.currentTime = 0;
      sonidoAtrapa.play();

      celula.remove();
      clearInterval(moveInterval);
      moveInterval = null;

      score++;
      marcador.textContent = 'Puntos: ' + score;

      if (score % 5 === 0 && velocidad > 400) {
        velocidad -= 150;
      }

      if (score >= 50) {
  juegoTerminado = true;
  mostrarVictoria(); 
  sonidoVictoria.currentTime = 0;
  sonidoVictoria.play();
  acabaDeGanar = true;
  return;
}

      setTimeout(() => {
        crearCelula();
      }, 300);
    });

    moverAleatorio();
    moveInterval = setInterval(moverAleatorio, velocidad);
  }

  crearCelula();
}

function crearMemoria() {
  const cont = document.getElementById('memoria-container');
  cont.innerHTML = '';

  const intentosContador = document.createElement('div');
  intentosContador.id = 'memoria-intentos';
  intentosContador.textContent = 'Intentos: 0';
  cont.appendChild(intentosContador);

  const grid = document.createElement('div');
  grid.className = 'memory-grid';
  cont.appendChild(grid);

  const emojis = ['🧬', '🧪', '🧫', '🔬', '🧠', '⚗️', '📘', '🧹'];
  const cartas = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

  let seleccionadas = [];
  let intentos = 0;
  let completadas = 0;

  cartas.forEach((emoji) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.valor = emoji;
    card.textContent = '❓';

    card.addEventListener('click', () => {
      if (card.classList.contains('revealed') || seleccionadas.includes(card)) return;

      card.textContent = emoji;
      card.classList.add('revealed');
      seleccionadas.push(card);

      if (seleccionadas.length === 2) {
        intentos++;
        intentosContador.textContent = 'Intentos: ' + intentos;

        if (seleccionadas[0].dataset.valor === seleccionadas[1].dataset.valor) {
          completadas += 2;
          seleccionadas = [];

          if (completadas === cartas.length) {
            sonidoVictoria.currentTime = 0;
sonidoVictoria.play();
            setTimeout(() => {
              cont.innerHTML = '';

              const mensaje = document.createElement('h2');
              mensaje.className = 'memoria-victoria';
              mensaje.textContent = '¡Memoria completada!';
              cont.appendChild(mensaje);

              for (let i = 0; i < 40; i++) {
                const part = document.createElement('span');
                part.textContent = ['🎉', '✨', '🎊', '💫'][Math.floor(Math.random() * 4)];
                part.className = 'confeti';
                part.style.left = Math.random() * 100 + '%';
                part.style.animationDelay = Math.random() * 2 + 's';
                cont.appendChild(part);
              }
            }, 500);
          }

        } else {
          seleccionadas.forEach(card => card.classList.add('incorrect'));

          setTimeout(() => {
            seleccionadas.forEach(card => {
              card.textContent = '❓';
              card.classList.remove('revealed');
              card.classList.remove('incorrect');
            });
            seleccionadas = [];
          }, 500);
        }
      }
    });

    grid.appendChild(card);
  });
}

function mostrarVictoria(mensajeTexto = "¡Victoria!") {
  const cont = document.getElementById('atrapa-container') || document.getElementById('memoria-container') || document.getElementById('wordsearch-container');
  if (!cont) return;

  cont.innerHTML = '';

  const mensaje = document.createElement('h2');
  mensaje.innerHTML = mensajeTexto;
  mensaje.style.textAlign = 'center';
  mensaje.style.color = '#00ff99';
  mensaje.style.fontSize = '1.8em';
  mensaje.style.marginTop = '20px';
  mensaje.style.textShadow = '0 0 10px #00ff99';
  cont.appendChild(mensaje);

  for (let i = 0; i < 40; i++) {
    const part = document.createElement('span');
    part.textContent = ['🎉', '✨', '🎊', '💫'];[Math.floor(Math.random() * 4)];
    part.className = 'confeti';
    part.style.left = Math.random() * 100 + '%';
    part.style.animationDelay = Math.random() * 2 + 's';
    cont.appendChild(part);
  }
}

function showSection(sectionId) {
  const mainMenu = document.getElementById("main-menu");

  // Oculta el menú con animación
  mainMenu.classList.remove("show");

  setTimeout(() => {
    mainMenu.style.display = "none";

    // Oculta todas las secciones
    document.querySelectorAll(".section").forEach((sec) => {
      sec.classList.remove("show");
      sec.classList.add("hidden");
    });

    // Muestra la sección seleccionada
    const selected = document.getElementById(sectionId);
    selected.classList.remove("hidden");
    selected.classList.add("show");

    // Si se entra a la sección de créditos, reproduce el sonido
    if (sectionId === "creditos") {
      const audio = document.getElementById("sonido_creditos");
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch((err) => console.warn("Error al reproducir el audio:", err));
      }
    }

    activarAcordeones(); // si usas acordeones
  }, 500);
}