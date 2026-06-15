document.addEventListener("DOMContentLoaded", () => {
  setupAIIntro();
  setupPageIntro();
  setupScrollReveal();
  setupParallax();
  updateDate();
  setupContactForm();
  setupAIChat();
});

/* ---------------- AI INTRO POPUP (FIXED CLEAN VERSION) ---------------- */
function setupAIIntro() {
  const intro = document.getElementById("aiIntro");
  if (!intro) return;

  document.body.classList.add("is-loading");

  window.addEventListener("load", () => {
    setTimeout(() => {
      intro.classList.add("hidden");
      document.body.classList.remove("is-loading");
    }, 2200);
  });
}

/* ---------------- PREMIUM PAGE INTRO ---------------- */
function setupPageIntro() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const intro = document.getElementById("pageIntro");
  const introType = document.getElementById("introType");
  const introBrain = document.getElementById("introBrain");

  const brand = "MainCrafts AI";

  if (!intro || !introType || prefersReducedMotion) {
    document.body.classList.add("hero-ready");
    document.body.classList.remove("is-loading");
    return;
  }

  let index = 0;
  const typeSpeed = 80;

  const type = () => {
    introType.textContent = brand.slice(0, index + 1);
    index++;

    if (index < brand.length) {
      setTimeout(type, typeSpeed);
    } else {
      finish();
    }
  };

  const finish = () => {
    introType.classList.add("is-complete");
    introBrain?.classList.add("is-visible");

    setTimeout(() => {
      document.body.classList.add("hero-ready");
    }, 500);

    setTimeout(() => {
      intro.classList.add("is-finished");
      document.body.classList.remove("is-loading");
    }, 1400);
  };

  setTimeout(type, 300);
}

/* ---------------- SCROLL REVEAL ---------------- */
function setupScrollReveal() {
  const sections = document.querySelectorAll(".reveal-section");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  sections.forEach(section => {
    section.querySelectorAll(".reveal-item").forEach((item, i) => {
      item.style.setProperty("--stagger-delay", `${i * 100}ms`);
    });
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    sections.forEach(s => s.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  }, { threshold: 0.15 });

  sections.forEach(s => observer.observe(s));
}

/* ---------------- PARALLAX ---------------- */
function setupParallax() {
  const layers = document.querySelectorAll("[data-parallax]");
  if (!layers.length) return;

  let ticking = false;

  const update = () => {
    const y = window.scrollY;

    layers.forEach(layer => {
      const speed = Number(layer.dataset.parallax || 0);
      layer.style.transform =
        `translate3d(-50%, calc(-50% + ${y * speed}px), 0)`;
    });

    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  });
}

/* ---------------- DATE ---------------- */
function updateDate() {
  const el = document.getElementById("dateText");
  if (!el) return;

  el.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

/* ---------------- CONTACT FORM ---------------- */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const res = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    const data = await res.json();
    alert(data.msg);
    form.reset();
  });
}

/* ---------------- AI CHAT ---------------- */
function setupAIChat() {
  const toggle = document.getElementById("aiToggle");
  const panel = document.getElementById("aiPanel");
  const close = document.getElementById("closeAI");
  const send = document.getElementById("sendBtn");
  const input = document.getElementById("userInput");

  if (!toggle || !panel) return;

  toggle.onclick = () => panel.classList.remove("hidden");
  close.onclick = () => panel.classList.add("hidden");

  send.onclick = sendMessage;

  input?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

/* ---------------- CHAT MESSAGE ---------------- */
function addMessage(type, text) {
  const box = document.getElementById("chatBox");
  if (!box) return;

  const msg = document.createElement("p");
  msg.className = `chat-message ${type}`;
  msg.textContent = text;

  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

/* ---------------- SEND MESSAGE ---------------- */
async function sendMessage() {
  const input = document.getElementById("userInput");
  const msg = input?.value.trim();
  if (!msg) return;

  addMessage("user", msg);
  input.value = "";

  const box = document.getElementById("chatBox");

  const thinking = document.createElement("p");
  thinking.className = "thinking";
  thinking.innerHTML = `
    <div class="dots">
      <span></span><span></span><span></span>
    </div>
  `;

  box.appendChild(thinking);
  box.scrollTop = box.scrollHeight;

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: msg })
    });

    const data = await res.json();

    thinking.remove();
    addMessage("ai", data.reply);

  } catch (err) {
    thinking.remove();
    addMessage("ai", "AI error");
  }
}
function toggleAI() {
  const panel = document.getElementById("aiPanel");
  panel.classList.toggle("hidden");
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  const message = input.value.trim();
  if (!message) return;

  // user message
  chatBox.innerHTML += `
    <div class="chat-message user">${message}</div>
  `;

  input.value = "";

  // fake AI reply
  setTimeout(() => {
    chatBox.innerHTML += `
      <div class="chat-message ai">I received: ${message}</div>
    `;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 600);
}