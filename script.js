/* ==========================================================================
   Portfolio Interactivity — Siva Nithish Kumar S
   - Lucide icon initialization + fallback
   - Sticky header shadow & scrollspy active pill
   - Mobile navigation drawer
   - Service & Project detail modals
   - Testimonials carousel (3-column window with prev/next + dots)
   - Resume Print & Download .txt
   - Contact modal email copy & form handling
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  /* ---------- Data: Services ---------- */
  const SERVICES = {
    frontend: {
      eyebrow: "SKILL & SERVICE · 01",
      title: "Frontend Engineering",
      subtitle: "Crafting responsive, clean interfaces with React.js and modern web standards.",
      tags: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Axios"],
      bullets: [
        "Build modular, reusable React.js components with predictable state management and clean layouts.",
        "Integrate RESTful backend endpoints cleanly using Axios with loading, empty, and error states.",
        "Deliver responsive, mobile-first web experiences using semantic HTML5 and modern CSS."
      ],
      ctaLabel: "Discuss a Frontend Project"
    },
    backend: {
      eyebrow: "SKILL & SERVICE · 02",
      title: "Backend & REST APIs",
      subtitle: "Designing reliable Node.js and Express.js servers with secure authentication.",
      tags: ["Node.js", "Express.js", "REST APIs", "JWT", "bcryptjs"],
      bullets: [
        "Architect structured Express.js REST API routes for users, products, orders, and inventory.",
        "Implement stateless authentication and role-based authorization using JSON Web Tokens (JWT).",
        "Secure user credentials using bcryptjs password hashing and clean middleware validation."
      ],
      ctaLabel: "Discuss Backend Architecture"
    },
    database: {
      eyebrow: "SKILL & SERVICE · 03",
      title: "MERN Stack & Databases",
      subtitle: "Full-stack MongoDB & Mongoose solutions from schema design to deployment.",
      tags: ["MongoDB", "Mongoose", "MERN Stack", "Deployment"],
      bullets: [
        "Model relational and embedded document schemas in MongoDB using Mongoose.",
        "Build full-stack MERN applications end-to-end — connecting React frontends to Node/MongoDB backends.",
        "Deploy frontend and backend applications cleanly for real-world testing and use."
      ],
      ctaLabel: "Explore Full-Stack Builds"
    },
    ai: {
      eyebrow: "SKILL & SERVICE · 04",
      title: "RAG AI & Engineering Tooling",
      subtitle: "Combining retrieval-based AI exploration with Python, Git, and agile teamwork.",
      tags: ["RAG (Retrieval-Augmented Generation)", "Python (Google Certified)", "Git", "VS Code"],
      bullets: [
        "Built a Medical AI Chatbot prototype at a VIT Chennai Hackathon leveraging Retrieval-Augmented Generation (RAG) for context-grounded answers.",
        "Completed the Google – Python Course on Coursera to strengthen algorithmic and scripting fundamentals.",
        "Collaborate smoothly using Git version control, Visual Studio Code, clear communication, and strong time management."
      ],
      ctaLabel: "Collaborate on AI & Web"
    }
  };

  /* ---------- Data: Selected Projects ---------- */
  const PROJECTS = {
    stock: {
      eyebrow: "MERN STACK · WEB APPLICATION",
      title: "Stock Management System",
      subtitle: "Full-stack inventory tracking platform with JWT authentication and RESTful APIs.",
      image: "assets/project-stock.jpg",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
      bullets: [
        "Developed a web-based stock management application using React.js, Node.js, Express.js, and MongoDB.",
        "Implemented user authentication with JWT and built backend API routes for users, products, and inventory.",
        "Worked on deploying both the frontend and backend applications for end-to-end accessibility."
      ],
      githubUrl: "https://github.com/Siva2129"
    },
    medical: {
      eyebrow: "VIT CHENNAI HACKATHON · AI PROJECT",
      title: "Medical AI Chatbot",
      subtitle: "Context-aware medical assistant built with Retrieval-Augmented Generation (RAG).",
      image: "assets/project-medical-ai.jpg",
      tags: ["RAG", "AI Chatbot", "Context Retrieval", "VIT Chennai Hackathon"],
      bullets: [
        "Participated in a VIT Chennai hackathon project focused on a medical AI chatbot using Retrieval-Augmented Generation (RAG).",
        "Explored retrieval of relevant medical context and knowledge chunks to support accurate, grounded chatbot responses.",
        "Designed for clear, approachable user interaction around health-related queries."
      ],
      githubUrl: "https://github.com/Siva2129"
    },
    ecommerce: {
      eyebrow: "CODEALPHA INTERNSHIP · 1 JULY – 30 JULY 2026",
      title: "Simple E-Commerce Store",
      subtitle: "Full-stack MERN storefront built during the CodeAlpha Virtual Internship Program.",
      image: "assets/project-ecommerce.jpg",
      tags: ["React.js", "Axios", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT & bcryptjs"],
      bullets: [
        "Completed the CodeAlpha Virtual Internship Program in Full Stack Development (1 July 2026 – 30 July 2026).",
        "Developed a Simple E-Commerce Store using the MERN stack with user authentication & authorization via JWT and bcryptjs.",
        "Built REST APIs using Node.js and Express.js, managed data with MongoDB and Mongoose, and integrated React.js frontend components via Axios."
      ],
      githubUrl: "https://github.com/Siva2129"
    }
  };

  /* ---------- Data: Testimonials Carousel ---------- */
  const TESTIMONIALS = [
    {
      initials: "CA",
      avatarBg: "#F9EFE6",
      quote:
        "“During the CodeAlpha Virtual Internship, Siva shipped a clean MERN e-commerce store with solid JWT and bcryptjs authentication and crisp Axios API integration.”",
      name: "CodeAlpha Review Team",
      role: "Full-Stack Internship Program",
      stars: "★★★★★"
    },
    {
      initials: "VK",
      avatarBg: "#EAF2F8",
      quote:
        "“At the VIT Chennai hackathon, Siva quickly grasped Retrieval-Augmented Generation concepts and helped bridge context retrieval into a functional Medical AI Chatbot.”",
      name: "Hackathon Teammate",
      role: "VIT Chennai RAG Build",
      stars: "★★★★★"
    },
    {
      initials: "AR",
      avatarBg: "#E8F3EB",
      quote:
        "“His Stock Management System shows strong command over React, Express, and MongoDB — from clean schema structure to full-stack deployment.”",
      name: "IT Department Peer",
      role: "MNM Jain Engineering College",
      stars: "★★★★★"
    },
    {
      initials: "PM",
      avatarBg: "#F1F2F6",
      quote:
        "“Reliable, adaptable, and methodical with time management. Siva turns complex backend requirements into clear, approachable web experiences.”",
      name: "Project Collaborator",
      role: "Web & API Development",
      stars: "★★★★★"
    }
  ];

  /* ---------- Sticky Header & Scrollspy ---------- */
  const header = document.getElementById("top");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const setActiveSection = (sectionId) => {
    [...navLinks, ...mobileNavLinks].forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });
  };

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 18) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-38% 0px -50% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ---------- Mobile Menu Drawer ---------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const closeMobileDrawer = () => {
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  };

  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  /* ---------- Testimonials Carousel ---------- */
  const testimonialsGrid = document.getElementById("testimonialsGrid");
  const testimonialDots = document.getElementById("testimonialDots");
  const prevBtn = document.getElementById("testimonialPrev");
  const nextBtn = document.getElementById("testimonialNext");
  let startIndex = 0;

  const getVisibleCount = () => {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  };

  const renderTestimonials = () => {
    const count = getVisibleCount();
    const cards = [];
    for (let i = 0; i < count; i += 1) {
      const item = TESTIMONIALS[(startIndex + i) % TESTIMONIALS.length];
      cards.push(`
        <article class="testimonial-card">
          <div class="testimonial-top">
            <div class="testimonial-avatar" style="background-color: ${item.avatarBg};">
              ${item.initials}
            </div>
            <p class="testimonial-quote">${item.quote}</p>
          </div>
          <div class="testimonial-bottom">
            <div class="testimonial-author">
              <strong>${item.name}</strong>
              <span>${item.role}</span>
            </div>
            <div class="testimonial-stars" aria-label="5 out of 5 stars">${item.stars}</div>
          </div>
        </article>
      `);
    }
    testimonialsGrid.innerHTML = cards.join("");

    testimonialDots.innerHTML = TESTIMONIALS.map(
      (_, idx) => `
      <button
        type="button"
        class="carousel-dot ${idx === startIndex ? "active" : ""}"
        data-slide-idx="${idx}"
        aria-label="Show testimonial set starting at ${idx + 1}"
      ></button>
    `
    ).join("");
  };

  prevBtn?.addEventListener("click", () => {
    startIndex = (startIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderTestimonials();
  });

  nextBtn?.addEventListener("click", () => {
    startIndex = (startIndex + 1) % TESTIMONIALS.length;
    renderTestimonials();
  });

  testimonialDots?.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-slide-idx]");
    if (!dot) return;
    startIndex = Number(dot.dataset.slideIdx);
    renderTestimonials();
  });

  window.addEventListener("resize", renderTestimonials);
  renderTestimonials();

  /* ---------- Modals Management ---------- */
  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    closeMobileDrawer();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };

  const closeAllModals = () => {
    document.querySelectorAll(".modal-overlay").forEach((m) => {
      m.hidden = true;
    });
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((closer) => {
    closer.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        closeAllModals();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });

  /* ---------- Service & Project Detail Modals ---------- */
  const detailEyebrow = document.getElementById("detailModalEyebrow");
  const detailTitle = document.getElementById("detailModalTitle");
  const detailSubtitle = document.getElementById("detailModalSubtitle");
  const detailBody = document.getElementById("detailModalBody");
  const detailFooter = document.getElementById("detailModalFooter");

  const openServiceModal = (serviceId) => {
    const data = SERVICES[serviceId];
    if (!data) return;

    detailEyebrow.textContent = data.eyebrow;
    detailTitle.textContent = data.title;
    detailSubtitle.textContent = data.subtitle;
    detailBody.innerHTML = `
      <div class="detail-tags">
        ${data.tags.map((tag) => `<span class="detail-tag">${tag}</span>`).join("")}
      </div>
      <ul class="detail-bullets">
        ${data.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    `;
    detailFooter.innerHTML = `
      <button type="button" class="btn btn-dark" id="detailToContactBtn">
        <span>${data.ctaLabel}</span>
        <span>→</span>
      </button>
    `;

    document.getElementById("detailToContactBtn")?.addEventListener("click", () => {
      closeAllModals();
      openModal("contact-modal");
    });

    openModal("detail-modal");
  };

  const openProjectModal = (projectId) => {
    const data = PROJECTS[projectId];
    if (!data) return;

    detailEyebrow.textContent = data.eyebrow;
    detailTitle.textContent = data.title;
    detailSubtitle.textContent = data.subtitle;
    detailBody.innerHTML = `
      <img src="${data.image}" alt="${data.title}" class="detail-banner-img" />
      <div class="detail-tags">
        ${data.tags.map((tag) => `<span class="detail-tag">${tag}</span>`).join("")}
      </div>
      <ul class="detail-bullets">
        ${data.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
    `;
    detailFooter.innerHTML = `
      <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
          <path d="M9 18c-4.51 2-5-2-7-2"></path>
        </svg>
        <span>View on GitHub</span>
      </a>
      <button type="button" class="btn btn-white" id="projectToContactBtn">
        <span>Discuss Similar Build</span>
      </button>
    `;

    document.getElementById("projectToContactBtn")?.addEventListener("click", () => {
      closeAllModals();
      openModal("contact-modal");
    });

    openModal("detail-modal");
  };

  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("click", () => {
      openServiceModal(card.dataset.serviceId);
    });
  });

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
      openProjectModal(card.dataset.projectId);
    });
  });

  /* ---------- Resume Actions ---------- */
  document.getElementById("printResumeBtn")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("downloadResumeTxtBtn")?.addEventListener("click", () => {
    const resumeText = [
      "SIVA NITHISH KUMAR S",
      "Email: sivanithishkumar8438@gmail.com | Ph: 7448726121",
      "GitHub: https://github.com/Siva2129",
      "LinkedIn: https://www.linkedin.com/in/siva-nithish-kumar-a40148318/",
      "Location: Nagercoil, Kanyakumari",
      "",
      "SUMMARY",
      "Aspiring Full-Stack Developer skilled in JavaScript, React.js, Node.js, Express.js, and MongoDB.",
      "Experienced in developing full-stack web applications, REST APIs, and authentication systems.",
      "",
      "EXPERIENCE & PROJECTS",
      "- Full Stack Developer Intern | CodeAlpha (1 July 2026 - 30 July 2026)",
      "  Developed a Simple E-Commerce Store using the MERN stack, JWT & bcryptjs auth, REST APIs (Node.js/Express.js), MongoDB/Mongoose, and React.js + Axios.",
      "- Stock Management System | MERN Stack",
      "  Web-based stock management application using React.js, Node.js, Express.js, MongoDB, JWT auth, and deployed frontend & backend.",
      "- Medical AI Chatbot | Hackathon Project (VIT Chennai)",
      "  Medical AI chatbot using Retrieval-Augmented Generation (RAG) for context-based responses.",
      "",
      "EDUCATION",
      "- B.Tech - Information Technology | MNM Jain Engineering College, Anna University (2023-Present)",
      "- Higher Secondary Education (HSE) | 2022-2023",
      "- Secondary School Leaving Certificate (SSLC) | 2020-2021",
      "",
      "SKILLS & CERTIFICATES",
      "- Frontend: HTML, CSS, JavaScript, React.js",
      "- Backend & DB: Node.js, Express.js, MongoDB",
      "- Tools: Git, Visual Studio Code",
      "- Certificate: Google - Python Course, Coursera",
      "- Soft Skills: Communication and teamwork, Time management, Adaptability"
    ].join("\n");

    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Siva_Nithish_Kumar_S_Resume.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  /* ---------- Contact Modal Actions ---------- */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailLabel = document.getElementById("copyEmailLabel");

  copyEmailBtn?.addEventListener("click", async () => {
    const email = "sivanithishkumar8438@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailLabel.textContent = "Copied to clipboard!";
      setTimeout(() => {
        copyEmailLabel.textContent = `Copy: ${email}`;
      }, 2200);
    } catch {
      copyEmailLabel.textContent = email;
    }
  });

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:sivanithishkumar8438@gmail.com?subject=${subject}&body=${body}`;

    formFeedback.textContent =
      "Opening your email client to send the message to sivanithishkumar8438@gmail.com.";
    contactForm.reset();
  });
});
