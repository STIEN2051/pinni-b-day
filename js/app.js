/* ==========================================================================
   Main Application Controller for Pinni's Birthday Website
   ========================================================================== */

const App = {

  // Captions & Memory quotes for Pinni's 29 photos
  photoData: [
    { title: "Warm Family Smiles", quote: "A smile that warms every heart in our family.", desc: "Cherished moments gathered together filled with boundless warmth and peace." },
    { title: "Golden Celebrations", quote: "Every milestone shines brighter with your love.", desc: "Celebrating beautiful milestones surrounded by laughter and happiness." },
    { title: "Peaceful Journeys", quote: "Life is a journey best traveled with kindness.", desc: "Creating timeless memories along scenic paths and new adventures." },
    { title: "Sweet Shared Laughter", quote: "Joy is found in the simplest family moments.", desc: "Unfiltered laughter and joyful stories that light up every room." },
    { title: "Strength & Grace", quote: "Your grace inspires everyone around you.", desc: "An anchor of strength, elegance, and unwavering family love." },
    { title: "Precious Gathering", quote: "Together is our favorite place to be.", desc: "Family reunions made special by your thoughtful touch and hugs." },
    { title: "Sunlit Smiles", quote: "Brightening our lives simply by being in it.", desc: "Capturing the radiant warmth of a sunny day spent together." },
    { title: "Unforgettable Trips", quote: "Exploring new horizons with loved ones.", desc: "Adventures and travels that left unforgettable marks on our hearts." },
    { title: "Kindness & Warmth", quote: "Your kindness knows no bounds.", desc: "Always giving, caring, and holding our family together." },
    { title: "Treasured Memories", quote: "Every photo tells a story of love.", desc: "A snapshot of pure happiness preserved forever in time." },
    { title: "Festive Joy", quote: "Lighting up every festival with cheer.", desc: "Celebrations filled with traditional warmth, sweets, and laughter." },
    { title: "Heartfelt Hugs", quote: "The warmest place in the world.", desc: "Hugs that heal every worry and bring immediate comfort." },
    { title: "Nature Walks", quote: "Peaceful moments surrounded by nature.", desc: "Strolling through green gardens and enjoying serene afternoons." },
    { title: "Family Blessings", quote: "Grateful for every single day with you.", desc: "Blessings that flow through generations because of your presence." },
    { title: "Candid Happiness", quote: "Pure, genuine happiness captured.", desc: "Spontaneous moments of fun that remain closest to our hearts." },
    { title: "Elegance in Motion", quote: "Graceful in every path you walk.", desc: "Standing tall with beauty, poise, and gentle strength." },
    { title: "Joyful Mornings", quote: "Starting every day with a joyful smile.", desc: "Waking up to sunny mornings and warm cups of family tea." },
    { title: "Cherished Tradition", quote: "Keeping our traditions alive and beautiful.", desc: "Passing down recipes, stories, and sacred family bonds." },
    { title: "Laughter & Stories", quote: "Stories that spark continuous joy.", desc: "Gathered around the table sharing hilarious stories and memories." },
    { title: "Forever Loved", quote: "Loved yesterday, loved today, loved forever.", desc: "Our family's love for you continues to grow with every passing year." },
    { title: "Sparkling Eyes", quote: "Eyes filled with love and pride.", desc: "Looking at the family with pride, love, and immense care." },
    { title: "Serene Afternoons", quote: "Tranquil moments of relaxation.", desc: "Enjoying peaceful breezes and quiet moments of reflection." },
    { title: "Vibrant Spirits", quote: "A heart that stays forever young.", desc: "Bringing youthful energy, joy, and enthusiasm into every event." },
    { title: "Golden Sunshine", quote: "Shining bright through every season.", desc: "Your presence brings warmth even on the cloudiest days." },
    { title: "Generations of Love", quote: "Connecting the past, present, and future.", desc: "The loving pillar that bridges every generation in our family." },
    { title: "Pure Elegance", quote: "Beauty that radiates from within.", desc: "A soul as beautiful and kind as a blooming spring flower." },
    { title: "Sweet Celebrations", quote: "Making every birthday unforgettable.", desc: "Surrounded by colorful decorations, warm wishes, and family." },
    { title: "Endless Gratitude", quote: "Thank you for all that you do.", desc: "Forever grateful for your unconditional support and boundless care." },
    { title: "Happy Birthday Pinni!", quote: "Here is to endless joy and happiness!", desc: "May your year ahead be blessed with health, peace, and eternal joy!" }
  ],

  init() {
    this.runLoader();
    this.populateAlternatingGallery();
    this.populateTimelineScrapbook();
    this.setupLightbox();
    this.setupBackgroundMusic();
  },

  /* --------------------------------------------------------------------------
     0. Background Music Setup
     -------------------------------------------------------------------------- */
  setupBackgroundMusic() {
    const audio = document.getElementById('bg-music');
    const toggleBtn = document.getElementById('audio-toggle-btn');
    const label = document.getElementById('audio-btn-label');
    const loaderOverlay = document.getElementById('loader-overlay');

    if (!audio) return;
    audio.volume = 0.6;
    audio.loop = true;

    let scrolledToLetter = false;

    // Sync button label directly with actual Audio play/pause state
    audio.addEventListener('play', () => {
      if (label) label.textContent = 'Pause Music';
    });

    audio.addEventListener('pause', () => {
      if (label) label.textContent = 'Play Music';
    });

    // Listen to timeupdate for exactly 1:40 (100 seconds) mark
    audio.addEventListener('timeupdate', () => {
      if (audio.currentTime >= 100 && !scrolledToLetter) {
        scrolledToLetter = true;
        const letterSection = document.getElementById('final-letter');
        if (letterSection) {
          letterSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });

    const tryPlayAudio = () => {
      if (audio.paused) {
        audio.play().catch(err => {
          console.log('Autoplay deferred until user gesture:', err);
        });
      }
    };

    // 1. Attempt play immediately
    tryPlayAudio();

    // 2. Attempt play on window load
    window.addEventListener('load', tryPlayAudio);

    // 3. Attempt play when clicking loader overlay
    if (loaderOverlay) {
      loaderOverlay.addEventListener('click', tryPlayAudio);
    }

    // 4. Attempt play on ANY user interaction anywhere on the document
    const gestureEvents = ['click', 'pointerdown', 'touchstart', 'touchend', 'scroll', 'keydown'];
    gestureEvents.forEach(evt => {
      window.addEventListener(evt, tryPlayAudio, { passive: true });
    });

    // Toggle button handler
    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });
    }
  },

  /* --------------------------------------------------------------------------
     1. Loader Progress & Transition
     -------------------------------------------------------------------------- */
  runLoader() {
    const progressEl = document.getElementById('loader-progress');
    const loaderOverlay = document.getElementById('loader-overlay');
    let width = 0;

    const interval = setInterval(() => {
      width += Math.random() * 20 + 10;
      if (width >= 100) {
        width = 100;
        clearInterval(interval);
        setTimeout(() => {
          if (loaderOverlay) {
            loaderOverlay.style.opacity = '0';
            loaderOverlay.style.visibility = 'hidden';
          }
        }, 500);
      }
      if (progressEl) progressEl.style.width = width + '%';
    }, 120);

    const btn = document.getElementById('begin-journey-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        // Force audio play on journey start
        const audio = document.getElementById('bg-music');
        if (audio && audio.paused) {
          audio.play().catch(() => {});
        }

        const target = document.getElementById('alternating-gallery-section');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    }
  },

  /* --------------------------------------------------------------------------
     2. Populate Alternating Photo Gallery
     -------------------------------------------------------------------------- */
  populateAlternatingGallery() {
    const container = document.getElementById('alternating-gallery');
    if (!container) return;

    this.photoData.forEach((item, index) => {
      const photoNum = index + 1;
      const isEven = index % 2 === 0;
      const flyClass = isEven ? 'fly-left' : 'fly-right';

      const row = document.createElement('div');
      row.className = `photo-row ${flyClass}`;

      row.innerHTML = `
        <div class="photo-card-frame" onclick="App.openLightbox('images/photo${photoNum}.jpg', '${item.title}')">
          <img src="images/photo${photoNum}.jpg" alt="${item.title}" class="photo-img" loading="lazy">
          <div class="photo-caption">${item.title}</div>
        </div>
        <div class="photo-text-content">
          <div class="photo-quote">"${item.quote}"</div>
          <p class="photo-description">${item.desc}</p>
        </div>
      `;

      container.appendChild(row);
    });
  },

  /* --------------------------------------------------------------------------
     3. Timeline & Scrapbook Nodes
     -------------------------------------------------------------------------- */
  populateTimelineScrapbook() {
    const container = document.getElementById('timeline-nodes-container');
    if (!container) return;

    const milestones = [
      { title: "Beautiful Moments", note: "Every shared laughter becomes an everlasting memory.", imgIndex: 3 },
      { title: "Family Adventures", note: "Journeys made extraordinary by your presence.", imgIndex: 8 },
      { title: "Smiles We Treasure", note: "Your warm smile is our favorite sight.", imgIndex: 12 }
    ];

    milestones.forEach((m) => {
      const node = document.createElement('div');
      node.className = 'timeline-node';
      node.innerHTML = `
        <div class="timeline-flower-badge">🌸</div>
        <div class="timeline-card" onclick="App.openLightbox('images/photo${m.imgIndex}.jpg', '${m.title}')">
          <img src="images/photo${m.imgIndex}.jpg" class="scrapbook-polaroid" alt="${m.title}" loading="lazy">
          <h3 class="scrapbook-heading">${m.title}</h3>
          <p class="scrapbook-note">"${m.note}"</p>
        </div>
      `;
      container.appendChild(node);
    });
  },

  /* --------------------------------------------------------------------------
     4. Lightbox Modal
     -------------------------------------------------------------------------- */
  setupLightbox() {
    const modal = document.getElementById('lightbox-modal');
    const closeBtn = document.getElementById('lightbox-close');

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
      });
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
      });
    }
    window.openLightbox = (url, caption) => this.openLightbox(url, caption);
  },

  openLightbox(url, caption) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');

    if (modal && img) {
      img.src = url;
      if (cap) cap.textContent = caption || 'Pinni\'s Special Memory';
      modal.classList.add('active');
    }
  }
};

window.addEventListener('DOMContentLoaded', () => {
  App.init();
});
