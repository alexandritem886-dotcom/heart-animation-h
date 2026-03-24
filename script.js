const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

// Resize canvas
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const particleCount = 200;

// Heart math
function getHeartPoint(t) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = 13 * Math.cos(t)
          - 5 * Math.cos(2 * t)
          - 2 * Math.cos(3 * t)
          - Math.cos(4 * t);

    return {
        x: x * 15,
        y: -y * 15
    };
}

// Particle class
class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.t = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 0.02 + 0.01;
        this.size = Math.random() * 2 + 1;
        this.opacity = Math.random();
    }

    update() {
        this.t += this.speed;

        if (this.t > Math.PI * 2) {
            this.reset();
        }

        const point = getHeartPoint(this.t);

        this.x = canvas.width / 2 + point.x + (Math.random() - 0.5) * 4;
        this.y = canvas.height / 2 + point.y + (Math.random() - 0.5) * 4;

        if (this.opacity < 1) {
            this.opacity += 0.01;
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255, 91, 127, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Init particles
function init() {
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

// Animation loop
function animate() {
    ctx.fillStyle = 'rgba(43, 2, 26, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

init();
animate();