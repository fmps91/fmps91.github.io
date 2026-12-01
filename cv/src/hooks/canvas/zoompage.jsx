function ajustarCanvas() {
  //const canvas = document.getElementById('miCanvas');
  const ratio = 800 / 600; // proporción original (ancho/alto)

  const anchoVentana = window.innerWidth;
  const altoVentana = window.innerHeight;

  let ancho = anchoVentana;
  let alto = ancho / ratio;

  // Si se pasa de alto, ajustar por alto
  if (alto > altoVentana) {
    alto = altoVentana;
    ancho = alto * ratio;
  }

  // Tamaño visual (CSS)
  canvas.style.width = ancho + 'px';
  canvas.style.height = alto + 'px';

  // Resolución interna (para que no se vea borroso en pantallas retina)
  const dpr = window.devicePixelRatio || 1;
  canvas.width = ancho * dpr;
  canvas.height = alto * dpr;

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // escala para DPR

  redibujar(); // vuelve a dibujar tu contenido
}

const canvas = document.getElementById('miCanvas');
const ctx = canvas.getContext('2d');

let escala = 1;
let offsetX = 0;
let offsetY = 0;
const MIN_ZOOM = 0.2;
const MAX_ZOOM = 5;

function redibujar() {
  ctx.save();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Aplicar transformación: primero mueve, luego escala
  ctx.translate(offsetX, offsetY);
  ctx.scale(escala, escala);

  // ---- dibuja aquí tu contenido ----
  ctx.fillStyle = 'steelblue';
  ctx.fillRect(50, 50, 300, 200);
  ctx.fillStyle = 'black';
  ctx.font = '20px Arial';
  ctx.fillText('Contenido del canvas', 60, 80);
  // ----------------------------------

  ctx.restore();
}