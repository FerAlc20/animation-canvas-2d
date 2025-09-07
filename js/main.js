// 🔹 Obtenemos el canvas del HTML
const canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

// 🔹 Definimos dimensiones más pequeñas del canvas
canvas.width = 600;
canvas.height = 500;
canvas.style.background = "rgba(220, 211, 226, 1)"; // amarillo claro

// Función para generar un color aleatorio
function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r},${g},${b})`;
}

// Clase Circle para crear círculos que rebotan dentro del canvas
class Circle {
  constructor(x, y, radius, color, text, speedX, speedY) {
    this.posX = x;         // posición en X
    this.posY = y;         // posición en Y
    this.radius = radius;  // radio
    this.color = color;    // color del círculo
    this.text = text;      // texto dentro del círculo

    // velocidades en cada eje
    this.dx = speedX;  
    this.dy = speedY;
  }

  // Método para dibujar el círculo
  draw(context) {
    context.beginPath();

    // texto
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "14px Arial";
    context.fillText(this.text, this.posX, this.posY);

    // círculo
    context.strokeStyle = this.color;
    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  // Método para actualizar posición y rebotar
  update(context) {
    // mover círculo
    this.posX += this.dx;
    this.posY += this.dy;

    // 🔹 Rebote en el borde derecho
    if (this.posX + this.radius >= canvas.width) {
      this.posX = canvas.width - this.radius;
      this.dx = -this.dx;
      this.color = randomColor(); // cambia de color
    }

    // 🔹 Rebote en el borde izquierdo
    if (this.posX - this.radius <= 0) {
      this.posX = this.radius;
      this.dx = -this.dx;
      this.color = randomColor();
    }

    // 🔹 Rebote en el borde inferior
    if (this.posY + this.radius >= canvas.height) {
      this.posY = canvas.height - this.radius;
      this.dy = -this.dy;
      this.color = randomColor();
    }

    // 🔹 Rebote en el borde superior
    if (this.posY - this.radius <= 0) {
      this.posY = this.radius;
      this.dy = -this.dy;
      this.color = randomColor();
    }

    // dibujar
    this.draw(context);
  }
}

// 🔹 Creamos 10 círculos aleatorios
let circles = [];

for (let i = 0; i < 10; i++) {
  let radius = Math.floor(Math.random() * 20 + 20); // radio entre 20 y 40
  let x = Math.random() * (canvas.width - radius * 2) + radius;
  let y = Math.random() * (canvas.height - radius * 2) + radius;
  let speedX = (Math.random() * 4 + 1) * (Math.random() < 0.5 ? -1 : 1);
  let speedY = (Math.random() * 4 + 1) * (Math.random() < 0.5 ? -1 : 1);

  let circle = new Circle(x, y, radius, randomColor(), `C${i + 1}`, speedX, speedY);
  circles.push(circle);
}

// 🔹 Función de animación
function animate() {
  requestAnimationFrame(animate);

  // limpia el canvas en cada frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // actualiza cada círculo
  for (let circle of circles) {
    circle.update(ctx);
  }
}

// 🔹 Inicia animación
animate();
