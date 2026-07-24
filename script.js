const canvas = document.getElementById("patternCanvas");
const ctx = canvas.getContext("2d");

const controls = {
  shape: document.getElementById("shape"),
  grid: document.getElementById("grid"),
  scale: document.getElementById("scale"),
  spacing: document.getElementById("spacing"),
  rotation: document.getElementById("rotation"),
  randomness: document.getElementById("randomness"),
  ink: document.getElementById("ink"),
  ground: document.getElementById("ground"),
};

let seed = Math.random() * 10000;

function pseudoRandom(x, y) {
  const v = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453;
  return v - Math.floor(v);
}

function drawMotif(x, y, size, angle, shape) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = controls.ink.value;
  ctx.strokeStyle = controls.ink.value;
  ctx.lineWidth = Math.max(2, size * 0.08);

  if (shape === "circle") {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (shape === "diamond") {
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.55);
    ctx.lineTo(size * 0.45, 0);
    ctx.lineTo(0, size * 0.55);
    ctx.lineTo(-size * 0.45, 0);
    ctx.closePath();
    ctx.fill();
  }

  if (shape === "line") {
    ctx.beginPath();
    ctx.moveTo(-size * 0.55, 0);
    ctx.lineTo(size * 0.55, 0);
    ctx.stroke();
  }

  if (shape === "petal") {
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.62);
    ctx.bezierCurveTo(size * 0.5, -size * 0.2, size * 0.38, size * 0.5, 0, size * 0.62);
    ctx.bezierCurveTo(-size * 0.38, size * 0.5, -size * 0.5, -size * 0.2, 0, -size * 0.62);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function render() {
  const shape = controls.shape.value;
  const grid = controls.grid.value;
  const scale = Number(controls.scale.value);
  const spacing = Number(controls.spacing.value);
  const rotation = Number(controls.rotation.value) * Math.PI / 180;
  const randomness = Number(controls.randomness.value);

  ctx.fillStyle = controls.ground.value;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let row = 0;

  for (let y = -spacing; y <= canvas.height + spacing; y += spacing) {
    let col = 0;

    for (let x = -spacing; x <= canvas.width + spacing; x += spacing) {
      let drawX = x;
      let drawY = y;

      if (grid === "offset" && row % 2 !== 0) {
        drawX += spacing / 2;
      }

      if (grid === "diagonal") {
        drawX += (row % 2) * spacing * 0.35;
        drawY += col * spacing * 0.08;
      }

      const rx = (pseudoRandom(row, col) - 0.5) * randomness;
      const ry = (pseudoRandom(col, row + 99) - 0.5) * randomness;
      const rr = (pseudoRandom(row + 33, col + 77) - 0.5) * (randomness / 25);

      drawMotif(drawX + rx, drawY + ry, scale, rotation + rr, shape);
      col++;
    }

    row++;
  }
}

function randomize() {
  const shapes = ["circle", "diamond", "line", "petal"];
  const grids = ["regular", "offset", "diagonal"];

  controls.shape.value = shapes[Math.floor(Math.random() * shapes.length)];
  controls.grid.value = grids[Math.floor(Math.random() * grids.length)];
  controls.scale.value = Math.floor(16 + Math.random() * 55);
  controls.spacing.value = Math.floor(36 + Math.random() * 75);
  controls.rotation.value = Math.floor(Math.random() * 180);
  controls.randomness.value = Math.floor(Math.random() * 24);
  seed = Math.random() * 10000;

  render();
}

function downloadPattern() {
  const link = document.createElement("a");
  link.download = "pattern-lab-export.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

Object.values(controls).forEach((control) => {
  control.addEventListener("input", render);
  control.addEventListener("change", render);
});

document.getElementById("generate").addEventListener("click", () => {
  seed = Math.random() * 10000;
  render();
});

document.getElementById("randomize").addEventListener("click", randomize);
document.getElementById("download").addEventListener("click", downloadPattern);

render();
