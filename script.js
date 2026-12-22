// Capturas de cada proyecto
const visor = document.getElementById('visor');
const visorFoto = new Image();
visor.querySelector('.visor-lienzo').append(visorFoto);
const visorTexto = visor.querySelector('p');
const visorNav = visor.querySelector('.visor-nav');
const visorPasos = [...visor.querySelectorAll('[data-paso]')];
let abierta = null; // { fotos, indice } de la galería que se está ampliando

function marcarPasos(botones, n, total) {
  for (const boton of botones) {
    const destino = n + Number(boton.dataset.paso);
    boton.disabled = destino < 0 || destino >= total;
  }
}

function ampliar(indice) {
  const { fotos } = abierta;
  if (!fotos[indice]) return;
  abierta.indice = indice;
  visorFoto.src = fotos[indice].parentElement.href;
  visorFoto.alt = fotos[indice].alt;
  const [w, h] = ['width', 'height'].map((lado) => fotos[indice].getAttribute(lado));
  visorFoto.setAttribute('width', w);
  visorFoto.setAttribute('height', h);
  visor.style.setProperty('--proporcion', w / h);
  visorTexto.textContent = fotos[indice].dataset.titulo;
  visorNav.querySelector('span').textContent = `${indice + 1} / ${fotos.length}`;
  visorNav.hidden = fotos.length === 1;
  marcarPasos(visorPasos, indice, fotos.length);
  visorFoto.parentElement.scrollTo(0, 0);
}

for (const boton of visorPasos) {
  boton.addEventListener('click', () => ampliar(abierta.indice + Number(boton.dataset.paso)));
}
visor.querySelector('[data-cerrar]').addEventListener('click', () => visor.close());
// Un clic en el fondo oscuro llega con el propio dialog como destino
visor.addEventListener('click', (e) => {
  if (e.target === visor) visor.close();
});
visor.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') ampliar(abierta.indice - 1);
  if (e.key === 'ArrowRight') ampliar(abierta.indice + 1);
});

// La tarjeta muestra solo la primera captura; las demás se recorren en la vista grande
for (const galeria of document.querySelectorAll('.galeria')) {
  const fotos = [...galeria.querySelectorAll('.tira img')];
  const botonAmpliar = galeria.querySelector('[data-ampliar]');
  const abrir = () => {
    abierta = { fotos, indice: 0 };
    ampliar(0);
    visor.showModal();
  };

  botonAmpliar.addEventListener('click', abrir);
  fotos[0].parentElement.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return; // abrir en otra pestaña sigue funcionando
    e.preventDefault();
    abrir();
  });
  botonAmpliar.hidden = false;
}

// El dock marca la sección que se está viendo
const secciones = [...document.querySelectorAll('[data-seccion]')];

let elegida = null; // la que se tocó en el dock, hasta que la persona vuelva a moverse

function marcarSeccion() {
  const linea = Math.min(innerHeight * 0.4, 64 + scrollY);
  const alFinal = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const actual = elegida ?? (alFinal
    ? secciones.at(-1)
    : secciones.findLast((s) => s.getBoundingClientRect().top <= linea) ?? secciones[0]);

  for (const enlace of document.querySelectorAll('.dock a[href^="#"]')) {
    if (enlace.hash === `#${actual.id}`) enlace.setAttribute('aria-current', 'true');
    else enlace.removeAttribute('aria-current');
  }
}

let pendiente = false;
function alMoverse() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    marcarSeccion();
  });
}
addEventListener('scroll', alMoverse, { passive: true });
addEventListener('resize', alMoverse);
for (const gesto of ['wheel', 'touchmove', 'keydown', 'pointerdown']) {
  addEventListener(gesto, () => { elegida = null; }, { passive: true });
}
for (const enlace of document.querySelectorAll('.dock a[href^="#"]')) {
  enlace.addEventListener('click', () => {
    elegida = document.querySelector(enlace.hash);
    marcarSeccion();
  });
}
marcarSeccion();
