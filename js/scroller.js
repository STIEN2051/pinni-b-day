/* ==========================================================================
   GSAP & ScrollTrigger Physics Engine for Pinni's Website
   ========================================================================== */

const Scroller = {
  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.setupAlternatingPhotoFlyIn();
    this.setupTimelineVine();
  },

  /* --------------------------------------------------------------------------
     1. Alternating Photo Fly-In (Left & Right Entrance on Scroll Down)
     -------------------------------------------------------------------------- */
  setupAlternatingPhotoFlyIn() {
    const photoRows = document.querySelectorAll('.photo-row');
    
    photoRows.forEach((row, index) => {
      const isEven = index % 2 === 0;
      const flyX = isEven ? -120 : 120;
      const rotationDeg = isEven ? -4 : 4;

      gsap.fromTo(
        row,
        {
          opacity: 0,
          x: flyX,
          rotation: rotationDeg
        },
        {
          opacity: 1,
          x: 0,
          rotation: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  },

  /* --------------------------------------------------------------------------
     2. Scrapbook Vine Stem Growth on Scroll
     -------------------------------------------------------------------------- */
  setupTimelineVine() {
    const vineStem = document.getElementById('vine-stem');
    if (!vineStem) return;

    gsap.fromTo(
      '#vine-stem',
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '#timeline',
          start: 'top 60%',
          end: 'bottom 80%',
          scrub: true
        }
      }
    );

    // Animate Timeline nodes individually
    const nodes = document.querySelectorAll('.timeline-card');
    nodes.forEach(node => {
      gsap.from(node, {
        opacity: 0,
        y: 40,
        scale: 0.95,
        duration: 0.8,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: node,
          start: 'top 85%'
        }
      });
    });
  }
};

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => Scroller.init(), 300);
});
