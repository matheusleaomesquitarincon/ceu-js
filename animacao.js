const readline = require('readline');


const clearScreen = () => {
  process.stdout.write('\x1B[2J');
};

const moveCursorTo = (x, y) => {
  process.stdout.write(`\x1B[${y + 1};${x + 1}H`);
};

const width = 80;
const height = 25;
const numStars = 100;
const stars = [];


class Star {
  constructor() {
    this.x = Math.floor(Math.random() * width);
    this.y = Math.floor(Math.random() * height);
    this.speed = Math.random() * 0.4 + 0.1; 
    this.char = Math.random() > 0.9 ? '*' : '.';
  }

  update() {
    this.x += this.speed;
    if (this.x >= width) {
      this.reset();
    }
  }

  reset() {
    this.x = 0;
    this.y = Math.floor(Math.random() * height);
    this.speed = Math.random() * 0.4 + 0.1; 
    this.char = Math.random() > 0.9 ? '*' : '.';
  }
}


function init() {
  for (let i = 0; i < numStars; i++) {
    const star = new Star();
    star.x = Math.random() * width;
    stars.push(star);
  }
}


function draw() {
  let grid = Array.from({ length: height }, () => Array(width).fill(' '));

  stars.forEach(star => {
    const x = Math.floor(star.x);
    const y = Math.floor(star.y);
    if (x >= 0 && x < width && y >= 0 && y < height) {
      grid[y][x] = star.char;
    }
  });

  clearScreen();
  moveCursorTo(0, 0);

  console.log("--------------------------------------------------------------------------------");
  grid.forEach(row => {
    console.log(row.join(''));
  });
  console.log("--------------------------------------------------------------------------------");
}


function animate() {
  stars.forEach(star => star.update());
  draw();

  setTimeout(() => {
    animate();
  }, 200); 
}


init();
animate();