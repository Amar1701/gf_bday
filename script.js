"use strict";

const IMAGE_BASE = "images/";

const chatMessages = [
  { from: "her", text: "Hey, do you know me?", reaction: "♡" }
];

const loveImages = [
  ["smile.jpeg", "Your smile became my favorite view"],
  ["comfort.jpg", "The first time comfort felt this easy"],
  ["tiny.jpeg", "A tiny moment I never forgot"],
  ["our.jpeg", "Laughing about nothing and everything"],
  ["warm.jpg", "The warmth that kept growing"],
  ["look.jpeg", "A look that said more than words"],
  ["ord.jpg", "When ordinary started feeling special"],
  ["little.jpg", "That little spark turning into love"]
];

const adventures = [
  {
    title: "The Sweetest Little Escape",
    place: "Our favorite wandering day",
    image: "wander.jpeg",
    summary: "We started with a simple failed plan to Kolli Hills and somehow turned it into a memory I still smile about.",
    details: "The best part was not where we went. It was the way you made every minute feel lighter, funnier, and completely ours."
  },
  {
    title: "The Food Adventure",
    place: "That place we still talk about",
    image: "food.jpeg",
    summary: "A table, too much laughter,photogenic and sapda mudiyatha dish lol and the serious business of deciding what tasted best.",
    details: "I loved watching your expressions change with every bite. I would go back there a hundred times just to see that smile again and ik very well u dont eat full."
  },
  {
    title: "The Almost Perfect Plan",
    place: "A funny wrong turn",
    image: "3.jpg",
    summary: "Not everything went exactly right, which made it even more unforgettable.",
    details: "Some memories like bike rides to madurai , college drops ,finest cafes and random stops are not about the place but about how we turned a little chaos into something that felt perfectly us."
  },
  {
    title: "The Quiet Beautiful Day",
    place: "A peaceful little corner",
    image: "plan.jpeg",
    summary: "No rush, no noise, just us and a day that felt softer than usual.",
    details: "Those quiet moments taught me something important: I do not need anything grand when I have you beside me."
  }
];

const thingsILove = [
  "Your smile", "Your kindness", "Your voice", "Your care", "Your laugh",
  "Your honesty", "Your soft heart", "Your courage", "Your silly moods", "Your patience",
  "Your eyes", "Your hugs", "Your little stories", "Your sleepy face", "Your confidence",
  "Your loyalty", "Your dreams", "Your warmth", "Your teasing", "Your calm",
  "Your excitement", "Your intelligence", "Your sweetness", "Your strength", "Your presence",
  "Your love", "Your comfort", "The way you are you"
];

const timelineItems = [
  {
    title: "First Meeting",
    date: "The beginning",
    image: "first_meet.jpeg",
    memory: "Two people met, and life quietly started rearranging itself into something more beautiful."
  },
  {
    title: "First Chat",
    date: "The first spark",
    image: "chat.jpeg",
    memory: "Ithulam random ah pongal tution mudinju 2 yr ku apro start aachu , enga kondu vanthu nippatiruku pathaya??"
  },
  // {
  //   title: "First Call",
  //   date: "The voice I wanted to hear again",
  //   image: "timeline3.jpg",
  //   memory: "Time moved differently. I wanted the conversation to keep going just a little longer."
  // },
  // {
  //   title: "First Photo",
  //   date: "A memory became visible",
  //   image: "timeline4.jpg",
  //   memory: "One picture suddenly held a whole feeling, and I knew I would keep coming back to it."
  // },
  {
    title: "First Date",
    date: "The day my heart was sure",
    image: "date.jpg",
    memory: "yeah , alagar koil ponatha nan date ah tha consider pannuvan, also intha pic la nee KFC chicken ah mokkitu pose kudutha lol"
  },
  {
    title: "Special Moments",
    date: "Every beautiful chapter",
    image: "flowers.jpeg",
    memory: "I gave u the first bouquet , I saw millions of smiles on your face."
  },
  {
    title: "Today",
    date: "Your birthday",
    image: "today.jpeg",
    memory: "Today I get to celebrate you, the person who turned my life into something warmer."
  }
];

const dreams = [
  { icon: "01", title: "Future Trips", text: "New cities, late-night walks, window seats, and a hundred photos where we both pretend to be serious." },
  { icon: "02", title: "A Peaceful Home", text: "A place that feels like us - warm lights, soft music, shared snacks, and your laugh filling the rooms." },
  { icon: "03", title: "Growing Together", text: "Cheering for each other, becoming better, and holding hands through every brave new step." },
  { icon: "04", title: "Tiny Traditions", text: "Birthday surprises, favorite meals, random dances, and little rituals only we understand." },
  { icon: "05", title: "Big Adventures", text: "The kind of dreams we whisper about now and will one day turn into real memories." }
];

let fireworksStarted = false;

document.addEventListener("DOMContentLoaded", () => {
  setPhotoBackgrounds();
  createAmbientParticles();
  renderSectionDots();
  renderChat();
  renderLoveMasonry();
  renderAdventureCards();
  renderLoveCards();
  renderTimeline();
  renderDreamCards();
  initJourneyControls();
  initRevealObservers();
  initTypewriters();
  initCounters();
  initMusicControls();
  initParallax();
  initFinalEffects();
  updateScrollProgress();
  restoreHashPosition();
});

function imageUrl(fileName) {
  return fileName.startsWith("images/") ? fileName : `${IMAGE_BASE}${fileName}`;
}

function setPhotoBackgrounds() {
  document.querySelectorAll("[data-image]").forEach((element) => {
    element.style.setProperty("--photo-url", `url("${element.dataset.image}")`);
  });
}

function createAmbientParticles() {
  const sparkleField = document.getElementById("sparkleField");
  const heartField = document.getElementById("floatingHearts");
  const petalField = document.getElementById("petalField");

  for (let index = 0; index < 90; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.setProperty("--duration", `${2.5 + Math.random() * 4}s`);
    sparkle.style.setProperty("--delay", `${Math.random() * -8}s`);
    sparkleField.appendChild(sparkle);
  }

  for (let index = 0; index < 28; index += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${16 + Math.random() * 26}px`);
    heart.style.setProperty("--duration", `${12 + Math.random() * 14}s`);
    heart.style.setProperty("--delay", `${Math.random() * -18}s`);
    heart.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    heartField.appendChild(heart);
  }

  for (let index = 0; index < 34; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--duration", `${13 + Math.random() * 15}s`);
    petal.style.setProperty("--delay", `${Math.random() * -20}s`);
    petal.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    petalField.appendChild(petal);
  }
}

function renderSectionDots() {
  const dots = document.getElementById("sectionDots");
  const sections = [...document.querySelectorAll(".story-section")];

  sections.forEach((section) => {
    const button = document.createElement("button");
    button.className = "section-dot";
    button.type = "button";
    button.setAttribute("aria-label", section.dataset.title);
    button.addEventListener("click", () => section.scrollIntoView({ behavior: "smooth" }));
    dots.appendChild(button);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const index = sections.indexOf(entry.target);
      dots.querySelectorAll(".section-dot").forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === index);
      });
    });
  }, { threshold: 0.54 });

  sections.forEach((section) => observer.observe(section));
}

function renderChat() {
  const stream = document.getElementById("chatStream");
  chatMessages.forEach((message) => {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${message.from}`;
    bubble.textContent = message.text;

    if (message.reaction) {
      const reaction = document.createElement("span");
      reaction.className = "reaction";
      reaction.textContent = message.reaction;
      bubble.appendChild(reaction);
    }

    stream.appendChild(bubble);
  });
}

function animateChat() {
  document.querySelectorAll(".chat-bubble").forEach((bubble, index) => {
    window.setTimeout(() => bubble.classList.add("is-visible"), 240 + index * 470);
  });
}

function renderLoveMasonry() {
  const grid = document.getElementById("loveMasonry");
  loveImages.forEach(([image, label]) => {
    const item = document.createElement("div");
    item.className = "masonry-item media-card";
    item.dataset.image = imageUrl(image);
    item.dataset.label = label;
    item.style.setProperty("--photo-url", `url("${item.dataset.image}")`);
    grid.appendChild(item);
  });
}

function renderAdventureCards() {
  const grid = document.getElementById("adventureCards");
  adventures.forEach((adventure, index) => {
    const article = document.createElement("article");
    article.className = "adventure-card";

    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", `Open memory: ${adventure.title}`);
    button.innerHTML = `
      <span class="adventure-photo media-card" data-image="${imageUrl(adventure.image)}" data-label="${adventure.place}"></span>
      <span class="adventure-content">
        <span class="kicker">Adventure ${String(index + 1).padStart(2, "0")}</span>
        <span class="adventure-title">${adventure.title}</span>
        <span class="adventure-summary">${adventure.summary}</span>
        <span class="adventure-details">${adventure.details}</span>
      </span>
    `;

    button.addEventListener("click", () => {
      const isOpen = article.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });

    article.appendChild(button);
    grid.appendChild(article);
  });

  setPhotoBackgrounds();
}

function renderLoveCards() {
  const cloud = document.getElementById("loveCards");
  thingsILove.forEach((thing, index) => {
    const card = document.createElement("article");
    card.className = "love-card";
    card.textContent = thing;
    card.style.setProperty("--float-duration", `${5.5 + (index % 7) * 0.45}s`);
    card.style.setProperty("--float-delay", `${(index % 6) * -0.3}s`);
    cloud.appendChild(card);
  });
}

function renderTimeline() {
  const timeline = document.getElementById("timelineEvents");
  timelineItems.forEach((item) => {
    const event = document.createElement("article");
    event.className = "timeline-event";
    event.innerHTML = `
      <div class="timeline-photo media-card" data-image="${imageUrl(item.image)}" data-label="${item.title}"></div>
      <div class="timeline-content">
        <time>${item.date}</time>
        <h3>${item.title}</h3>
        <p>${item.memory}</p>
      </div>
    `;
    timeline.appendChild(event);
  });
  setPhotoBackgrounds();
}

function renderDreamCards() {
  const grid = document.getElementById("dreamCards");
  dreams.forEach((dream) => {
    const card = document.createElement("article");
    card.className = "dream-card";
    card.innerHTML = `
      <span class="dream-icon">${dream.icon}</span>
      <h3>${dream.title}</h3>
      <p>${dream.text}</p>
    `;
    grid.appendChild(card);
  });
}

function initJourneyControls() {
  const beginButton = document.getElementById("beginJourney");
  beginButton.addEventListener("click", () => {
    document.getElementById("day-met").scrollIntoView({ behavior: "smooth" });
    tryStartMusic();
  });

  window.addEventListener("scroll", () => {
    window.requestAnimationFrame(updateScrollProgress);
  }, { passive: true });
}

function updateScrollProgress() {
  const progress = document.getElementById("scrollProgress");
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progress.style.width = `${percent}%`;
}

function restoreHashPosition() {
  if (!window.location.hash) return;

  const target = document.querySelector(window.location.hash);
  if (!target) return;

  // Dynamic sections are generated after the browser's first hash jump.
  window.setTimeout(() => target.scrollIntoView({ block: "start", behavior: "auto" }), 80);
  window.setTimeout(() => target.scrollIntoView({ block: "start", behavior: "auto" }), 420);
}

function initRevealObservers() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".reveal, .timeline-event").forEach((element) => revealObserver.observe(element));

  const chatSection = document.getElementById("first-conversations");
  const chatObserver = new IntersectionObserver((entries, observer) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      animateChat();
      observer.disconnect();
    }
  }, { threshold: 0.46 });
  chatObserver.observe(chatSection);
}

function initTypewriters() {
  const typeElements = document.querySelectorAll("[data-type], [data-message]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.typed) {
        entry.target.dataset.typed = "true";
        typeText(entry.target, entry.target.dataset.type || entry.target.dataset.message);
      }
    });
  }, { threshold: 0.38 });

  typeElements.forEach((element) => observer.observe(element));
}

function typeText(element, text) {
  element.textContent = "";
  let index = 0;
  const speed = element.id === "birthdayMessage" ? 34 : 22;

  function tick() {
    element.textContent = text.slice(0, index);
    index += 1;

    if (index <= text.length) {
      window.setTimeout(tick, speed);
    }
  }

  tick();
}

function initCounters() {
  const counters = document.querySelectorAll(".counter-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = "true";
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.45 });

  counters.forEach((counter) => observer.observe(counter));
}

function animateCounter(card) {
  const number = card.querySelector(".counter-number");
  const finalSymbol = card.dataset.final;

  if (finalSymbol) {
    let frame = 0;
    const symbols = ["7", "77", "777", "999", finalSymbol];
    const interval = window.setInterval(() => {
      number.innerHTML = symbols[Math.min(frame, symbols.length - 1)];
      frame += 1;
      if (frame >= symbols.length) window.clearInterval(interval);
    }, 180);
    return;
  }

  const target = Number(card.dataset.target);
  const suffix = card.dataset.suffix || "";
  const startTime = performance.now();
  const duration = 1600;

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    number.textContent = `${Math.floor(eased * target)}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

function initMusicControls() {
  const audio = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  const mute = document.getElementById("muteToggle");
  const volume = document.getElementById("volumeSlider");

  audio.volume = Number(volume.value);

  toggle.addEventListener("click", tryStartMusic);

  mute.addEventListener("click", () => {
    audio.muted = !audio.muted;
    mute.classList.toggle("is-active", audio.muted);
    mute.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
  });

  volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
    audio.muted = audio.volume === 0;
  });

  audio.addEventListener("play", () => {
    toggle.setAttribute("aria-label", "Pause romantic music");
    toggle.querySelector("span").textContent = "Ⅱ";
  });

  audio.addEventListener("pause", () => {
    toggle.setAttribute("aria-label", "Play romantic music");
    toggle.querySelector("span").textContent = "♪";
  });
}

function tryStartMusic() {
  const audio = document.getElementById("bgMusic");
  if (!audio.paused) {
    audio.pause();
    return;
  }

  audio.play().catch(() => {
    const toggle = document.getElementById("musicToggle");
    toggle.setAttribute("aria-label", "Add music/romantic-song.mp3 to enable music");
  });
}

function softenMusicForFinale() {
  const audio = document.getElementById("bgMusic");
  const volume = document.getElementById("volumeSlider");
  if (!audio.paused && audio.volume > 0.32) {
    audio.volume = 0.32;
    volume.value = "0.32";
  }
}

function initParallax() {
  const elements = [...document.querySelectorAll("[data-parallax]")];
  if (!elements.length) return;

  const update = () => {
    elements.forEach((element) => {
      const speed = Number(element.dataset.parallax);
      const rect = element.getBoundingClientRect();
      const offset = (rect.top - window.innerHeight / 2) * speed;
      element.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
  };

  update();
  window.addEventListener("scroll", () => window.requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update);
}

function initFinalEffects() {
  const finalSurprise = document.getElementById("final-surprise");
  const forever = document.getElementById("forever");
  const foreverButton = document.getElementById("foreverButton");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      if (entry.target === finalSurprise) softenMusicForFinale();
      if (entry.target === forever) startFinalCelebration();
    });
  }, { threshold: 0.42 });

  observer.observe(finalSurprise);
  observer.observe(forever);

  foreverButton.addEventListener("click", startFinalCelebration);
}

function startFinalCelebration() {
  launchConfetti();
  if (!fireworksStarted) {
    fireworksStarted = true;
    startFireworks();
  }
}

function launchConfetti() {
  const colors = ["#ff7fa8", "#d9a06f", "#b9a6ff", "#fff7ef", "#ffb36f"];
  const stage = document.getElementById("forever");

  for (let index = 0; index < 96; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.setProperty("--duration", `${2.2 + Math.random() * 2.8}s`);
    piece.style.setProperty("--drift", `${-180 + Math.random() * 360}px`);
    stage.appendChild(piece);
    window.setTimeout(() => piece.remove(), 5200);
  }
}

function startFireworks() {
  const canvas = document.getElementById("fireworksCanvas");
  const context = canvas.getContext("2d");
  const particles = [];
  const colors = ["#ff7fa8", "#ffd6e4", "#d9a06f", "#b9a6ff", "#fff7ef"];

  function resize() {
    canvas.width = canvas.offsetWidth * window.devicePixelRatio;
    canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    context.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  }

  function burst() {
    const x = 70 + Math.random() * (canvas.offsetWidth - 140);
    const y = 80 + Math.random() * (canvas.offsetHeight * 0.48);
    const count = 42;

    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * 2 * index) / count;
      const velocity = 1.5 + Math.random() * 3.6;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 80 + Math.random() * 32,
        age: 0,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function draw() {
    context.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

    if (Math.random() < 0.045) burst();

    particles.forEach((particle, index) => {
      particle.age += 1;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.018;

      const alpha = Math.max(1 - particle.age / particle.life, 0);
      context.globalAlpha = alpha;
      context.fillStyle = particle.color;
      context.beginPath();
      context.arc(particle.x, particle.y, 2.4, 0, Math.PI * 2);
      context.fill();

      if (particle.age > particle.life) particles.splice(index, 1);
    });

    context.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  burst();
  draw();
}
