/* ==========================================================================
   Ambient Canvas Graphics Engine for Pinni's Birthday Website
   ========================================================================== */

const ThreeEngine = {
  ambientCanvas: null,
  ambientCtx: null,
  particles: [],
  fireflies: [],
  mousePos: { x: window.innerWidth / 2, y: window.innerHeight / 2 },

  init() {
    this.initAmbientCanvas();
    this.setupEventListeners();
  },

  /* --------------------------------------------------------------------------
     1. Ambient Particles & Fireflies (Cursor & Background)
     -------------------------------------------------------------------------- */
  initAmbientCanvas() {
    this.ambientCanvas = document.getElementById('ambient-canvas');
    if (!this.ambientCanvas) return;
    this.ambientCtx = this.ambientCanvas.getContext('2d');
    
    this.resizeCanvas(this.ambientCanvas);

    // Create 45 floating dust/sparkle particles
    for (let i = 0; i < 45; i++) {
      this.particles.push({
        x: Math.random() * this.ambientCanvas.width,
        y: Math.random() * this.ambientCanvas.height,
        radius: Math.random() * 2.5 + 1,
        color: ['#D8B45C', '#D67C97', '#A9B89A', '#7FB7E8'][Math.floor(Math.random() * 4)],
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.2,
        alpha: Math.random() * 0.7 + 0.3
      });
    }

    // Create 15 subtle fireflies
    for (let i = 0; i < 15; i++) {
      this.fireflies.push({
        x: Math.random() * this.ambientCanvas.width,
        y: Math.random() * this.ambientCanvas.height,
        radius: Math.random() * 2.5 + 1.5,
        pulse: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 1.0,
        vy: (Math.random() - 0.5) * 1.0
      });
    }

    const animateAmbient = () => {
      this.renderAmbient();
      requestAnimationFrame(animateAmbient);
    };
    animateAmbient();
  },

  renderAmbient() {
    if (!this.ambientCtx) return;
    const ctx = this.ambientCtx;
    const w = this.ambientCanvas.width;
    const h = this.ambientCanvas.height;

    ctx.clearRect(0, 0, w, h);

    // Draw background dust particles
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < 0) p.y = h;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });

    // Draw fireflies
    this.fireflies.forEach(f => {
      const dx = this.mousePos.x - f.x;
      const dy = this.mousePos.y - f.y;
      f.vx += dx * 0.00008;
      f.vy += dy * 0.00008;
      f.x += f.vx;
      f.y += f.vy;
      f.vx *= 0.96;
      f.vy *= 0.96;
      f.pulse += 0.04;

      const alpha = Math.abs(Math.sin(f.pulse)) * 0.6 + 0.2;
      
      const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 3.5);
      glow.addColorStop(0, 'rgba(216, 180, 92, 0.8)');
      glow.addColorStop(1, 'rgba(255, 235, 150, 0)');

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.globalAlpha = alpha;
      ctx.fill();
    });
    ctx.globalAlpha = 1.0;
  },

  resizeCanvas(canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  },

  setupEventListeners() {
    window.addEventListener('mousemove', (e) => {
      this.mousePos.x = e.clientX;
      this.mousePos.y = e.clientY;
    });

    window.addEventListener('resize', () => {
      if (this.ambientCanvas) this.resizeCanvas(this.ambientCanvas);
    });
  }
};

window.addEventListener('DOMContentLoaded', () => {
  ThreeEngine.init();
});
