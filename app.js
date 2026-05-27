/* ==========================================================================
   Vishwa Priya's Mikrokosmos - Application Logic
   Fusing Sibling Love, HTML5 Canvas, SVG Physics, and BTS Magic
   ========================================================================== */

// --- 1. CENTRALIZED PERSONALIZATION CONFIGURATION ---
const CONFIG = {
  sisterName: "Vishwa Priya",
  sisterNickname: "Vishwa",
  sisterAge: 20,
  birthDate: "2026-05-27", // May 28th (Fires countdown on May 27th, and active banner on May 28th!)
  brotherName: "Adhithian",

  // Page 2: About Her
  aboutHer: {
    paragraph: "You have always been the shining star in our family, bringing warmth, laughter, and an energetic spark that lights up even the darkest days. Your kindness towards everyone and your unshakeable determination are qualities I admire daily. Your smile makes the hardest situations feel easy, and I'm incredibly proud to call myself your brother.",
    admireReason: "I admire you because you never give up, you chase your dreams with pure passion, and you always protect the ones you love.",
    specialMemory: "Remember when we spent the entire night streaming the BTS concert, crying, laughing, and singing along at 3 AM? That's when I realized how beautiful your passion is, and how lucky we are to share this special bond.",
  },

  // Page 4: BTS Connection
  btsJourneyDays: 1095, // e.g., 3 years as ARMY
  favBtsSongs: [
    {
      title: "Black Swan",
      album: "Map of the Soul: 7",
      duration: "3:18",
      quote: "Do your thang. Do your thang with me now. What's my thang? What's my thang tell me now...",
      story: "Vishwa's ultimate emotional masterpiece. A cinematic track exploring the deep artist's soul, which speaks directly to Priya's creative heart and resilience. Taehyung's artistic expressions in this era inspire her to dance through all life's storms.",
      lyrics: "If this no longer resonates, if this no longer makes my heart bounce... then this may be how I die my first death. But in the deep silence, I open my eyes. My black swan flies.",
      audioUrl: "assets/black_swan.mp3"
    },
    {
      title: "Life Goes On",
      album: "BE",
      duration: "3:27",
      quote: "Like an echo in the forest, the day will return as if nothing happened. Yeah, life goes on...",
      story: "Our shared comforting hug in song form. Whenever things felt dark, we played this on repeat. A beautiful reminder that seasons change, winter passes, and spring days always return.",
      lyrics: "One day the world stopped without any warning. Spring didn't know to wait, it showed up anyway. Like an echo in the forest, life goes on. Let me fly to my pillow, let me fly to your heart.",
      audioUrl: "assets/life_goes_on.mp3"
    },
    {
      title: "Mikrokosmos",
      album: "Map of the Soul: Persona",
      duration: "3:44",
      quote: "In the dark night, don't be lonely, like stars, we shine. Don't disappear, because you are a great existence.",
      story: "Dedicated to your beautiful light. We each have our own galaxy inside of us, and yours shines incredibly bright, Vishwa. You are the star of our home.",
      lyrics: "One light is ambitious, one light is wandering. Each of our lights, shine in our own room. 7 billion lives, 7 billion worlds, shining in the dark night. I purple you.",
      audioUrl: "assets/mikrokosmos.mp3"
    },
    {
      title: "Blue & Grey",
      album: "BE (Produced by V)",
      duration: "4:14",
      quote: "I just wanna be happier, to melt the coldness of my heart... My hands are cold, but I still reach for you.",
      story: "V's (Taehyung) beautiful, soulful acoustic ballad. Vishwa loves this track for V's deep breathy vocals and emotional honesty. A warm musical shelter for cozy nights.",
      lyrics: "Where is my angel? At the end of the day, casting its shadow. Someone come and save me, please. The sigh of a tiring day. I guess everyone is happy, can you look at me? Cause I am blue and grey.",
      audioUrl: "assets/blue_and_grey.mp3"
    }
  ],

  // Page 6: Letter from Brother
  letterParagraphs: [
    "To my wonderful little sister, Vishwa Priya,",
    "Today, we celebrate not just the day you were born, but the incredible impact you have made on all of us. Growing up with you has been a journey filled with goofy arguments, shared secrets, and unconditional support. You have bloomed into such an inspiring, kind, and beautiful individual.",
    "Watching your love for BTS and your alignment with their message of 'Love Yourself' has filled me with joy. You carry that ARMY energy so beautifully—spreading empathy, working hard for your dreams, and shining like a star in your own mikrokosmos. V's (Taehyung) artistry has a beautiful echo in your own creative soul.",
    "No matter how old you get, or where life takes us, I promise to always be there to cheer you on, protect you, and sing BTS songs off-key with you. I hope this year brings you infinite growth, endless laughter, and all the happiness you truly deserve.",
    "Happy Birthday, my amazing sister! I purple you. 💜"
  ],

  // Page 7: Default Wishes Wall
  defaultWishes: [
    { author: "Adhithian (Brother)", message: "Happy Birthday Priya! You are the best sister in the universe. I promise to support you forever. 💜", emoji: "💜", date: "May 28th" },
    { author: "Mom & Dad", message: "To our precious daughter, wishing you endless success, health, and joy in your 20th year! We are so proud of you.", emoji: "🎂", date: "May 28th" },
    { author: "Fellow ARMY Crew", message: "Happy Birthday Vishwa! May Taehyung inspire you forever. Shine bright like dynamite! Borahae! 💜", emoji: "🎵", date: "May 28th" }
  ]
};

// --- STATE MANAGEMENT ---
let currentLoveCount = 20;
let currentQuoteIdx = 0;
let currentSongIdx = -1;
let currentGalleryCategory = "all";
let letterTypewriterTriggered = false;
let candlesBlownOut = false;
let isAudioPlaying = false;

// --- INITIALIZER ---
document.addEventListener("DOMContentLoaded", () => {
  initCosmicParticles();
  initCelebrationTriggers();
  initNavigation();
  initScrollReveal();
  initLoveCounter();
  initQuotesSlider();
  initPlaylist();
  initTimeline();
  initGallery();
  initLetterActions();
  initCountdown();
  initCakeInteraction();
  initWishesWall();
  initAudio();
});

// ==========================================================================
// 1. COSMIC PARTICLES BACKGROUND ENGINE (CANVAS)
// ==========================================================================
function initCosmicParticles() {
  const canvas = document.getElementById("cosmic-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  const particleCount = 75;
  const colors = [
    "rgba(139, 92, 246, 0.45)", // Light Purple
    "rgba(236, 72, 153, 0.4)",  // Accent Pink
    "rgba(251, 191, 36, 0.35)",  // Gold Stars
    "rgba(167, 139, 250, 0.2)"  // Soft lavender
  ];

  let mouse = { x: null, y: null, radius: 120 };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener("mouseout", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 3 + 1;
      this.speedY = -(Math.random() * 0.5 + 0.1);
      this.speedX = Math.random() * 0.4 - 0.2;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alphaChange = Math.random() * 0.02 + 0.005;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.glow = Math.random() > 0.7;
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;

      // Mouse repulsion/attraction effect
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= dx * force * 0.03;
          this.y -= dy * force * 0.03;
        }
      }

      // Constrain inside bounds or reset
      if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      
      if (this.glow) {
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = this.color;
      } else {
        ctx.shadowBlur = 0;
      }
      
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // Populate
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Render Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ==========================================================================
// 2. STICKY HEADER NAVIGATION & SCROLL OBSERVERS
// ==========================================================================
function initNavigation() {
  const sections = document.querySelectorAll(".section");
  const navLinks = document.querySelectorAll(".nav-link");
  const dots = document.querySelectorAll(".dot");
  const navProgress = document.getElementById("navProgress");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");

  // Mobile Hamburger Toggle
  hamburgerBtn.addEventListener("click", () => {
    hamburgerBtn.classList.toggle("open");
    navMenu.classList.toggle("open");
  });

  // Close nav on link click (mobile)
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      hamburgerBtn.classList.remove("open");
      navMenu.classList.remove("open");
    });
  });

  // Track scrolling to update navigation items
  window.addEventListener("scroll", () => {
    // 1. Progress line calculation
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;
    if (totalScroll > 0) {
      navProgress.style.width = `${(currentScroll / totalScroll) * 100}%`;
    }

    // 2. Show/Hide Back to top button
    if (currentScroll > window.innerHeight * 0.5) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  // Dynamic active navigation observer
  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -40% 0px",
    threshold: 0.15
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        
        // Highlight active link
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });

        // Highlight active dot
        dots.forEach(dot => {
          dot.classList.remove("active");
          if (dot.getAttribute("href") === `#${id}`) {
            dot.classList.add("active");
          }
        });

        // Add class active to current page section
        sections.forEach(s => s.classList.remove("active-section"));
        entry.target.classList.add("active-section");
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // Back to top click logic
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Smooth ripple buttons initializer
  document.querySelectorAll(".ripple-btn, .btn").forEach(button => {
    button.addEventListener("click", function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      let ripple = document.createElement("span");
      ripple.classList.add("ripple");
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

// ==========================================================================
// 3. SCROLL REVEAL (INTERSECTION OBSERVER) & CHECKBOXES / TYPEWRITER
// ==========================================================================
function initScrollReveal() {
  const elements = document.querySelectorAll(".scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-fade");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        
        // Trigger typewriter when letter is revealed
        if (entry.target.classList.contains("letter-card") && !letterTypewriterTriggered) {
          triggerLetterTypewriter();
        }

        // Trigger promises checking sequentially
        if (entry.target.classList.contains("promises-card")) {
          triggerPromisesCheck();
        }

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => revealObserver.observe(el));
}

// Sibling letter typewriter
function triggerLetterTypewriter() {
  letterTypewriterTriggered = true;
  const container = document.getElementById("typewriterLetter");
  container.innerHTML = "";
  
  let fullText = "";
  CONFIG.letterParagraphs.forEach(p => {
    fullText += `<p>${p}</p>`;
  });

  // Simplified typewriter using quick HTML rendering to avoid breaking tags
  let currentIdx = 0;
  let textBuffer = "";
  
  function type() {
    if (currentIdx < fullText.length) {
      const char = fullText[currentIdx];
      if (char === '<') {
        // Skip tags so they render instantly
        const closingIdx = fullText.indexOf('>', currentIdx);
        textBuffer += fullText.substring(currentIdx, closingIdx + 1);
        currentIdx = closingIdx + 1;
      } else {
        textBuffer += char;
        currentIdx++;
      }
      container.innerHTML = textBuffer;
      // Faster scroll letters
      setTimeout(type, 15);
    }
  }
  type();
}

// Sibling promises check
function triggerPromisesCheck() {
  const promiseItems = document.querySelectorAll(".promise-item");
  promiseItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add("checked");
    }, (index + 1) * 350); // Stagger check animation
  });
}

// ==========================================================================
// 4. ABOUT HER: HEART CLICK COUNTER & MICRO EMITTERS
// ==========================================================================
function initLoveCounter() {
  const heartBtn = document.getElementById("heartCounterBtn");
  const counterVal = document.getElementById("loveCount");

  heartBtn.addEventListener("click", () => {
    currentLoveCount++;
    counterVal.innerText = currentLoveCount;
    showToast("Love spark sent to Vishwa Priya! 💖");

    // Micro Hearts Spawn
    for (let i = 0; i < 6; i++) {
      spawnFloatingHeart(heartBtn);
    }
  });
}

function spawnFloatingHeart(parentEl) {
  const heart = document.createElement("span");
  heart.innerText = "💜";
  heart.style.position = "absolute";
  
  const rect = parentEl.getBoundingClientRect();
  heart.style.left = `${rect.left + rect.width/2 + (Math.random() * 40 - 20)}px`;
  heart.style.top = `${rect.top - 20}px`;
  heart.style.fontSize = `${Math.random() * 1.5 + 0.8}rem`;
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "1000";
  heart.style.transition = "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
  
  document.body.appendChild(heart);

  // Force Reflow
  heart.offsetHeight;

  // Move
  heart.style.transform = `translateY(-${Math.random() * 150 + 100}px) translateX(${Math.random() * 80 - 40}px) scale(0)`;
  heart.style.opacity = "0";

  setTimeout(() => heart.remove(), 1200);
}

// ==========================================================================
// 5. WISDOM QUOTES SLIDER (PAGE 4)
// ==========================================================================
function initQuotesSlider() {
  const slides = document.querySelectorAll(".quote-slide");
  const prevBtn = document.getElementById("prevQuote");
  const nextBtn = document.getElementById("nextQuote");
  const slideCount = slides.length;

  function showSlide(idx) {
    slides.forEach(s => s.classList.remove("active"));
    slides[idx].classList.add("active");
  }

  prevBtn.addEventListener("click", () => {
    currentQuoteIdx = (currentQuoteIdx - 1 + slideCount) % slideCount;
    showSlide(currentQuoteIdx);
  });

  nextBtn.addEventListener("click", () => {
    currentQuoteIdx = (currentQuoteIdx + 1) % slideCount;
    showSlide(currentQuoteIdx);
  });

  // Auto Rotation
  setInterval(() => {
    currentQuoteIdx = (currentQuoteIdx + 1) % slideCount;
    showSlide(currentQuoteIdx);
  }, 7000);
}

// ==========================================================================
// 6. PLAYLIST SONG CONCEPT & CUSTOM MODAL SYSTEM
// ==========================================================================
function initPlaylist() {
  const songItems = document.querySelectorAll(".song-item");
  const songModal = document.getElementById("songModal");
  const songClose = document.getElementById("songModalClose");
  const songDismiss = document.getElementById("songDismissBtn");
  const modalPlayBtn = document.getElementById("modalPlayBtn");

  const playerTitle = document.getElementById("playerTitle");
  const playerAlbum = document.getElementById("playerAlbum");
  const songStory = document.getElementById("songStory");
  const songLyrics = document.getElementById("songLyrics");

  // Playlist items click
  songItems.forEach(item => {
    item.addEventListener("click", (e) => {
      const idx = parseInt(item.getAttribute("data-song-idx"));
      
      // If clicking heart icon, ignore row audio play trigger
      if (e.target.closest("button") || e.target.closest("i")) {
        return;
      }

      const songData = CONFIG.favBtsSongs[idx];
      playerTitle.innerText = songData.title;
      playerAlbum.innerText = songData.album;
      songStory.innerText = songData.story;
      songLyrics.innerText = `"${songData.lyrics}"`;

      // Load and Play Audio
      if (currentSongIdx === idx) {
        // Toggle play/pause if clicking same active song row
        toggleAudio();
      } else {
        // Play new song
        playAudioTrack(idx);
      }

      // Open Modal
      songModal.classList.add("open");
    });
  });

  // Modal play/pause button click
  if (modalPlayBtn) {
    modalPlayBtn.addEventListener("click", () => {
      toggleAudio();
    });
  }

  function closeSongModal() {
    songModal.classList.remove("open");
    // We let the song keep playing in the background just like a real music player!
  }

  songClose.addEventListener("click", closeSongModal);
  songDismiss.addEventListener("click", closeSongModal);
}

// ==========================================================================
// UNIFIED AUDIO PLAYER CONTROLLERS (GLOBAL ACTIONS)
// ==========================================================================
const music = document.getElementById("bgMusic");

function playAudioTrack(trackIdx) {
  // If changing audio source
  if (currentSongIdx !== trackIdx) {
    music.pause();
    
    // Determine target URL
    let sourceUrl = "assets/birthday_melody.mp3"; // Default calming melody
    if (trackIdx !== -1) {
      sourceUrl = CONFIG.favBtsSongs[trackIdx].audioUrl;
    }
    
    music.src = sourceUrl;
    currentSongIdx = trackIdx;
  }

  music.play()
    .then(() => {
      isAudioPlaying = true;
      syncAudioUI();
    })
    .catch(err => {
      console.log("Audio play blocked/failed: ", err);
      showToast("Ensure your MP3 file is placed in the assets folder! 💜");
      isAudioPlaying = false;
      syncAudioUI();
    });
}

function pauseAudioTrack() {
  music.pause();
  isAudioPlaying = false;
  syncAudioUI();
}

function toggleAudio() {
  if (isAudioPlaying) {
    pauseAudioTrack();
  } else {
    // If no song index loaded, play default calming melody (-1)
    playAudioTrack(currentSongIdx);
  }
}

function syncAudioUI() {
  // 1. Bottom Left global player toggle status text & icon spin
  const globalBtn = document.getElementById("audioToggle");
  if (globalBtn) {
    const statusText = globalBtn.querySelector(".audio-status-text");
    const icon = globalBtn.querySelector("i");
    if (isAudioPlaying) {
      statusText.innerText = currentSongIdx === -1 ? "Melody Playing 💜" : `${CONFIG.favBtsSongs[currentSongIdx].title} Playing 💜`;
      icon.className = "fa-solid fa-volume-high icon-spin";
      globalBtn.style.borderColor = "var(--accent-pink)";
      globalBtn.style.boxShadow = "0 4px 20px var(--pink-glow)";
    } else {
      statusText.innerText = "Play BTS Melody 💜";
      icon.className = "fa-solid fa-music";
      globalBtn.style.borderColor = "var(--glass-border)";
      globalBtn.style.boxShadow = "none";
    }
  }

  // 2. Playlist song items indicator change
  const songItems = document.querySelectorAll(".song-item");
  songItems.forEach(item => {
    const idx = parseInt(item.getAttribute("data-song-idx"));
    const playIcon = item.querySelector(".song-play-icon i");
    
    if (idx === currentSongIdx && isAudioPlaying) {
      item.classList.add("playing-row");
      playIcon.className = "fa-solid fa-pause liked-purple animate-pulse";
    } else {
      item.classList.remove("playing-row");
      playIcon.className = "fa-solid fa-play";
    }
  });

  // 3. Modal details (Vinyl and equalizers)
  const vinylRecord = document.getElementById("vinylRecord");
  const modalPlayBtnIcon = document.querySelector("#modalPlayBtn i");

  if (vinylRecord) {
    if (isAudioPlaying && currentSongIdx !== -1) {
      vinylRecord.classList.add("playing");
    } else {
      vinylRecord.classList.remove("playing");
    }
  }

  if (modalPlayBtnIcon) {
    if (isAudioPlaying) {
      modalPlayBtnIcon.className = "fa-solid fa-circle-pause";
    } else {
      modalPlayBtnIcon.className = "fa-solid fa-circle-play";
    }
  }
}

// ==========================================================================
// 7. ARMY & SIBLING MILESTONES TIMELINE
// ==========================================================================
function initTimeline() {
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach(item => {
    item.addEventListener("click", () => {
      timelineItems.forEach(i => i.classList.remove("active-timeline-item"));
      item.classList.add("active-timeline-item");
    });
  });
}

// ==========================================================================
// 8. BIRTHDAY PHOTO GALLERY FILTERS & LIGHTBOX
// ==========================================================================
function initGallery() {
  const filters = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");

  const lightbox = document.getElementById("galleryLightbox");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxIndex = document.getElementById("lightboxIndex");
  const lightboxCaption = document.getElementById("lightboxCaption");
  
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  let filteredImages = [...items];
  let lightboxCurrentIdx = 0;

  // Category Filtering
  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(f => f.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");
      currentGalleryCategory = category;
      filteredImages = [];

      items.forEach(item => {
        const itemCat = item.getAttribute("data-category");
        if (category === "all" || itemCat === category) {
          item.style.display = "block";
          filteredImages.push(item);
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  // Lightbox Opening
  items.forEach(item => {
    item.addEventListener("click", () => {
      const src = item.getAttribute("data-img-src");
      const caption = item.getAttribute("data-caption");
      
      // Find current index inside currently active category images list
      lightboxCurrentIdx = filteredImages.indexOf(item);
      if (lightboxCurrentIdx === -1) lightboxCurrentIdx = 0;

      updateLightbox(src, caption);
      lightbox.classList.add("open");
    });
  });

  function updateLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.innerText = caption;
    lightboxIndex.innerText = `${lightboxCurrentIdx + 1} of ${filteredImages.length}`;
  }

  function slideLightbox(direction) {
    const total = filteredImages.length;
    if (total === 0) return;

    if (direction === "next") {
      lightboxCurrentIdx = (lightboxCurrentIdx + 1) % total;
    } else {
      lightboxCurrentIdx = (lightboxCurrentIdx - 1 + total) % total;
    }

    const item = filteredImages[lightboxCurrentIdx];
    const src = item.getAttribute("data-img-src");
    const caption = item.getAttribute("data-caption");
    updateLightbox(src, caption);
  }

  nextBtn.addEventListener("click", () => slideLightbox("next"));
  prevBtn.addEventListener("click", () => slideLightbox("prev"));

  lightboxClose.addEventListener("click", () => {
    lightbox.classList.remove("open");
  });

  // Photo actions mocks
  document.getElementById("btnDownloadImg").addEventListener("click", (e) => {
    e.stopPropagation();
    showToast("Downloading beautiful frame... 📸");
  });
  document.getElementById("btnShareImg").addEventListener("click", (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: "Vishwa Priya Birthday Photo",
        text: "Sharing precious moments with Vishwa Priya",
        url: window.location.href
      }).catch(err => console.log(err));
    } else {
      showToast("Link copied to share frame! 💜");
    }
  });
}

// ==========================================================================
// 9. SIBLING LETTER EXTRA ACTION FUNCTIONS
// ==========================================================================
function initLetterActions() {
  document.getElementById("copyMsgBtn").addEventListener("click", () => {
    const textToCopy = CONFIG.letterParagraphs.join("\n\n") + `\n\n— Your Loving Brother, ${CONFIG.brotherName} 💜`;
    navigator.clipboard.writeText(textToCopy)
      .then(() => showToast("Letter copied to clipboard with love! 💜"))
      .catch(() => showToast("Failed to copy letter."));
  });

  document.getElementById("printMsgBtn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("emailMsgBtn").addEventListener("click", () => {
    const subject = encodeURIComponent(`Happy Birthday Sister! 💜`);
    const body = encodeURIComponent(CONFIG.letterParagraphs.join("\n\n"));
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });
}

// ==========================================================================
// 10. ACTIVE COUNTDOWN / LIVE S-DAY BANNER
// ==========================================================================
function initCountdown() {
  const countdownGrid = document.getElementById("countdownGrid");
  const countdownHeader = document.getElementById("countdownHeader");
  const countdownWrapper = document.getElementById("countdownWrapper");
  const liveBdayAnnouncement = document.getElementById("liveBdayAnnouncement");

  const cDays = document.getElementById("cDays");
  const cHours = document.getElementById("cHours");
  const cMinutes = document.getElementById("cMinutes");
  const cSeconds = document.getElementById("cSeconds");

  // Format to standard date May 28th, 2026
  const targetDate = new Date(`${CONFIG.birthDate}T00:00:00`).getTime();

  function updateClock() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Is birthday today or already past?
    if (distance <= 0) {
      countdownWrapper.classList.add("hidden");
      liveBdayAnnouncement.classList.remove("hidden");
      
      // Auto trigger continuous sparkles
      triggerBackgroundConfetti();
      return;
    }

    // Still in the future, tick down
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    cDays.innerText = days < 10 ? `0${days}` : days;
    cHours.innerText = hours < 10 ? `0${hours}` : hours;
    cMinutes.innerText = minutes < 10 ? `0${minutes}` : minutes;
    cSeconds.innerText = seconds < 10 ? `0${seconds}` : seconds;

    countdownHeader.innerText = `S-Day Odometer Ticking... ⏰`;
  }

  // Run immediately and then on interval
  updateClock();
  setInterval(updateClock, 1000);
}

// Static confetti triggers if birthday is live
let bConfettiInterval;
function triggerBackgroundConfetti() {
  if (bConfettiInterval) return;
  const duration = 15 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 25, spread: 360, ticks: 60, zIndex: 0 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  bConfettiInterval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(bConfettiInterval);
    }

    const particleCount = 50 * (timeLeft / duration);
    // since particles fall down, animate a bit higher than random
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
  }, 250);
}

// ==========================================================================
// 11. DYNAMIC WISHES SUBMISSION & LIVE WALL (PAGE 3 & 7)
// ==========================================================================
function initWishesWall() {
  const wall = document.getElementById("wishesWall");
  const localWishes = JSON.parse(localStorage.getItem("vishwa_bday_wishes")) || [];
  
  // Combine defaults and custom submissions
  const combined = [...CONFIG.defaultWishes, ...localWishes];
  wall.innerHTML = "";

  combined.forEach(w => {
    const card = document.createElement("div");
    card.classList.add("wishes-wall-card", "glass-panel");
    card.innerHTML = `
      <div class="wall-card-header">
        <span class="wall-author">${w.author}</span>
        <span class="wall-emblem">${w.emoji}</span>
      </div>
      <p class="wall-message">"${w.message}"</p>
      <span class="wall-date">${w.date}</span>
    `;
    wall.appendChild(card);
  });
}

// Add Wish form popup trigger
const makeWishBtn = document.getElementById("makeWishBtn");
const wishFormModal = document.getElementById("wishFormModal");
const wishFormClose = document.getElementById("wishFormClose");
const submitWishForm = document.getElementById("submitWishForm");

makeWishBtn.addEventListener("click", () => {
  wishFormModal.classList.add("open");
});

wishFormClose.addEventListener("click", () => {
  wishFormModal.classList.remove("open");
});

submitWishForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const author = document.getElementById("wishAuthor").value;
  const message = document.getElementById("wishText").value;
  const emoji = document.getElementById("wishEmoji").value;

  const newWish = {
    author: author,
    message: message,
    emoji: emoji,
    date: "Just Now"
  };

  // Save to LocalStorage
  const localWishes = JSON.parse(localStorage.getItem("vishwa_bday_wishes")) || [];
  localWishes.push(newWish);
  localStorage.setItem("vishwa_bday_wishes", JSON.stringify(localWishes));

  // Reset form and close
  submitWishForm.reset();
  wishFormModal.classList.remove("open");
  showToast("Your wish was beautifully written to the wall! 🎂💜");

  // Re-populate walls
  initWishesWall();
});

// Dynamic wishes cards popup trigger (Page 3 Grid cards)
const wishesCards = document.querySelectorAll(".wish-card");
const wishDetailModal = document.getElementById("wishModal");
const wishModalClose = document.getElementById("wishModalClose");
const wishDismiss = document.getElementById("wishDismissBtn");
const wishModalIcon = document.getElementById("wishModalIcon");
const wishModalTitle = document.getElementById("wishModalTitle");
const wishModalText = document.getElementById("wishModalText");

const WISHES_DETAILS = {
  1: { title: "Health & Happiness", text: "May your health be robust like a shielding fortress and your days be painted with pure, absolute smiles. I hope this milestone age brings you an incredible physical glow, boundless strength, and a tranquil mind that stays completely steady through any of life's seasons.", iconClass: "fa-heart-pulse" },
  2: { title: "Dreams Come True", text: "You chase your dreams with such beautiful determination, Vishwa. May every door of opportunity slide open for you, and may your hard work bear the most stunning flowers. Walk forward bravely and turn all your deep creative thoughts into glorious realities.", iconClass: "fa-star" },
  3: { title: "Love & Family", text: "No matter how old you grow, or how far your wings take you, you will always be our precious little star. May our family's deep affection remain your comforting anchor, and may you be surrounded by extremely loyal friends who value your gorgeous heart.", iconClass: "fa-gifts" },
  4: { title: "Peace & Joy", text: "May you find pockets of complete calmness and laughter even on busy days. Just like the message of 'Life Goes On', trust that winter is temporary, and spring days filled with warm sunshine and sweet melodies are always on the horizon.", iconClass: "fa-rainbow" },
  5: { title: "Success & Growth", text: "Wishing you monumental levels of success in your academic and personal journeys. Develop beautiful new skills, conquer all challenges with ease, and remember that you have the talent and stamina to achieve whatever you set your beautiful mind to.", iconClass: "fa-trophy" },
  6: { title: "Endless Smiles", text: "May that gorgeous smile V (Taehyung) inspires, and that lights up our entire home, remain completely unbroken. You bring so much energy to our lives, Priya. We love you infinitely and wish you absolute happiness in this chapter of 20!", iconClass: "fa-face-smile-beam" }
};

wishesCards.forEach(card => {
  card.addEventListener("click", () => {
    const id = parseInt(card.getAttribute("data-wish-id"));
    const data = WISHES_DETAILS[id];
    
    wishModalIcon.innerHTML = `<i class="fa-solid ${data.iconClass}"></i>`;
    wishModalTitle.innerText = data.title;
    wishModalText.innerText = data.text;

    wishDetailModal.classList.add("open");
  });
});

function closeWishModal() {
  wishDetailModal.classList.remove("open");
}
wishModalClose.addEventListener("click", closeWishModal);
wishDismiss.addEventListener("click", closeWishModal);

// ==========================================================================
// 12. INTERACTIVE SVG BIRTHDAY CAKE
// ==========================================================================
function initCakeInteraction() {
  const cake = document.getElementById("bdayCake");
  const flames = document.querySelectorAll(".candle-flame");
  const prompt = document.getElementById("cakePrompt");

  cake.addEventListener("click", () => {
    if (!candlesBlownOut) {
      candlesBlownOut = true;
      flames.forEach(f => f.classList.remove("active-flame"));
      prompt.innerText = "Make a Wish! The candles are blown with love! 💜✨";
      
      // Massive Confetti Explosion!
      fireConfettiExplosion();
      showToast("Make your wish Priya! 🎂✨");
    } else {
      // Relight candles
      candlesBlownOut = false;
      flames.forEach(f => f.classList.add("active-flame"));
      prompt.innerText = "Click to Blow the Candles & Make a Wish! 🕯️";
    }
  });
}

function fireConfettiExplosion() {
  // Blast left
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: 0.3, y: 0.6 },
    colors: ['#8b5cf6', '#ec4899', '#fbbf24', '#ffffff']
  });
  // Blast right
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: 0.7, y: 0.6 },
    colors: ['#8b5cf6', '#ec4899', '#fbbf24', '#ffffff']
  });
}

// ==========================================================================
// 13. ARMY CELEBRATION CONSOLE (PAGE 7 EFFECTS)
// ==========================================================================
function initCelebrationTriggers() {
  const btnConfetti = document.getElementById("btnConfetti");
  const btnHearts = document.getElementById("btnHearts");
  const btnFireworks = document.getElementById("btnFireworks");
  const btnBts = document.getElementById("btnBts");
  const btnAllEffects = document.getElementById("btnAllEffects");

  btnConfetti.addEventListener("click", () => {
    fireConfettiExplosion();
    showToast("Confetti shower ignited! 🎉");
  });

  btnHearts.addEventListener("click", () => {
    triggerFloatingHeartsStream();
    showToast("Sending a stream of purple hearts! 💜");
  });

  btnFireworks.addEventListener("click", () => {
    triggerCanvasFireworks();
    showToast("Igniting colorful sky fireworks! 🎆");
  });

  btnBts.addEventListener("click", () => {
    triggerMusicalNotesStream();
    showToast("Playing starry BTS notes! 🎵");
  });

  btnAllEffects.addEventListener("click", () => {
    fireConfettiExplosion();
    triggerFloatingHeartsStream();
    triggerCanvasFireworks();
    triggerMusicalNotesStream();
    showToast("BORAHAE! Vishwa Priya we love you! 💜🎂✨");
  });
}

// Emits stream of purple hearts rising
function triggerFloatingHeartsStream() {
  let count = 0;
  const interval = setInterval(() => {
    const heart = document.createElement("span");
    heart.innerText = Math.random() > 0.5 ? "💜" : "💖";
    heart.style.position = "fixed";
    heart.style.left = `${Math.random() * 80 + 10}vw`;
    heart.style.bottom = `-50px`;
    heart.style.fontSize = `${Math.random() * 2 + 1}rem`;
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "1500";
    heart.style.opacity = "0.9";
    heart.style.transition = "all 4s linear";
    
    document.body.appendChild(heart);

    // Reflow
    heart.offsetHeight;

    heart.style.transform = `translateY(-${window.innerHeight + 100}px) translateX(${Math.random() * 100 - 50}px) rotate(${Math.random() * 360}deg)`;
    heart.style.opacity = "0";

    setTimeout(() => heart.remove(), 4100);

    count++;
    if (count > 30) clearInterval(interval);
  }, 100);
}

// Emits rising musical notes
function triggerMusicalNotesStream() {
  const notes = ["🎵", "🎶", "💜", "⭐", "🎹"];
  let count = 0;
  const interval = setInterval(() => {
    const note = document.createElement("span");
    note.innerText = notes[Math.floor(Math.random() * notes.length)];
    note.style.position = "fixed";
    note.style.left = `${Math.random() * 80 + 10}vw`;
    note.style.bottom = `-50px`;
    note.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
    note.style.color = "var(--primary-purple)";
    note.style.pointerEvents = "none";
    note.style.zIndex = "1500";
    note.style.opacity = "0.9";
    note.style.transition = "all 3.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    
    document.body.appendChild(note);
    note.offsetHeight;

    note.style.transform = `translateY(-${window.innerHeight + 100}px) translateX(${Math.sin(count) * 80}px)`;
    note.style.opacity = "0";

    setTimeout(() => note.remove(), 3600);

    count++;
    if (count > 25) clearInterval(interval);
  }, 120);
}

// Trigger fireworks bursts
function triggerCanvasFireworks() {
  // Use canvas-confetti with custom firework style presets
  const duration = 5 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#8b5cf6', '#ec4899', '#fbbf24']
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#8b5cf6', '#ec4899', '#fbbf24']
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  }());
}

// ==========================================================================
// 14. TOAST NOTIFICATION UTILITY
// ==========================================================================
function showToast(msg) {
  const toast = document.getElementById("toastNotification");
  const toastMsg = toast.querySelector(".toast-msg");
  
  toastMsg.innerText = msg;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// ==========================================================================
// 15. PEACFUL PIANO SOUND PLAYER CONTROLS
// ==========================================================================
function initAudio() {
  const btn = document.getElementById("audioToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      toggleAudio();
    });
  }
}
