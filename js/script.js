// Rohini P Portfolio - edit the details marked "CUSTOMIZE" before publishing.

const preloader = document.getElementById("preloader");
window.addEventListener("load", () => setTimeout(() => preloader.classList.add("hide"), 450));

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Dark / light theme
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const dark = document.body.classList.contains("dark-theme");
  themeToggle.textContent = dark ? "☀" : "☾";
  localStorage.setItem("rohini-theme", dark ? "dark" : "light");
});
if (localStorage.getItem("rohini-theme") !== "light") { // dark by default
  document.body.classList.add("dark-theme");
  themeToggle.textContent = "☀";
}

// Typing effect
const typingText = document.getElementById("typingText");
const titles = ["UI/UX Design", "Web Development", "Data Analytics", "Creative Thinking"];
let titleIndex = 0, charIndex = 0, deleting = false;
function typeTitle() {
  const current = titles[titleIndex];
  typingText.textContent = current.substring(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex++; setTimeout(typeTitle, 95);
  } else if (deleting && charIndex > 0) {
    charIndex--; setTimeout(typeTitle, 45);
  } else {
    deleting = !deleting;
    if (!deleting) titleIndex = (titleIndex + 1) % titles.length;
    setTimeout(typeTitle, deleting ? 1300 : 350);
  }
}
typeTitle();

// Scroll reveal
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Active navigation section
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Project information for popup
const projects = [
  {
    category: "WEB DEVELOPMENT",
    title: "Smart Electricity Bill Management System",
    description: "A system concept for simplifying electricity billing and customer account management.",
    features: ["Automatic electricity bill calculation", "Customer login using a unique ID", "Monthly unit usage and bill history", "200-unit free electricity allowance concept", "Payment status and Already Paid notification", "Excess-unit alert and admin dashboard"],
    tech: "HTML · CSS · JavaScript · Java · MongoDB"
  },
  {
    category: "JAVA · OOPS",
    title: "Online Examination System",
    description: "An online examination management and student assessment mini-project concept.",
    features: ["Online examination management", "Student assessment workflow", "Object-oriented programming concepts"],
    tech: "Java · OOPS"
  },
  {
    category: "DBMS · SQL",
    title: "Fraud Detection and Secure Transaction Monitoring",
    description: "A database-focused concept for monitoring transactions and identifying potentially fraudulent activity.",
    features: ["Fraudulent transaction detection concept", "Secure transaction monitoring", "Database management"],
    tech: "DBMS · SQL · Database concepts"
  },
  {
    category: "UI/UX · FIGMA",
    title: "Bakery Shop Website",
    description: "A bakery website interface design focused on product presentation and easy navigation, developed as part of UI/UX internship practice.",
    features: ["Bakery website interface", "Attractive product presentation", "User-friendly navigation", "Figma prototype and final review"],
    tech: "Figma · UI/UX Design"
  },
  {
    category: "HACKATHON · CYBERSECURITY",
    title: "Quantum Guard",
    description: "A cybersecurity hackathon project concept: a quantum entanglement-based intrusion detection visualizer.",
    features: ["Intrusion detection visualization concept", "Quantum entanglement-based security approach", "24-hour hackathon", "Team Strawhats · Team No. 19 · Problem ID WO-021"],
    tech: "Quantum Computing Concepts · Cybersecurity · Data Visualization"
  },
  {
    category: "DATA ANALYTICS",
    title: "Customer Churn Analysis Dashboard",
    description: "A dashboard project focused on customer churn analysis, retention insights and data visualization.",
    features: ["Customer churn analysis", "Customer retention insights", "Dashboard and data visualization", "Netflix dataset was discussed during project planning"],
    tech: "Power BI · Data Analytics · Excel"
  },
  {
    category: "MACHINE LEARNING",
    title: "Movie Ticket Pricing Prediction",
    description: "A machine-learning project exploring movie ticket price prediction using a linear regression approach.",
    features: ["Movie ticket price prediction", "Dataset: tamilnadu_movie_ticket_pricing_250", "Linear regression approach"],
    tech: "Python · Machine Learning · Linear Regression · Jupyter Notebook"
  },
  {
    category: "REAL ESTATE · DIGITAL MARKETING",
    title: "Real Estate Digital Marketing – Lead Generation Website",
    description: "A real-estate focused digital marketing website concept designed to showcase properties and collect enquiries from interested buyers.",
    features: ["Property showcase with image-led sections", "Lead generation enquiry form", "Call-to-action buttons for buyer enquiries", "Responsive landing page concept", "Digital marketing campaign destination"],
    tech: "HTML · CSS · JavaScript · Digital Marketing · Lead Generation",
    link: ""
  }
];

Object.entries((window.SITE_DATA||{}).links||{}).forEach(([i, l]) => { if (projects[i]) projects[i].link = l; });

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalFeatures = document.getElementById("modalFeatures");
const modalTech = document.getElementById("modalTech");
const modalProjectLink = document.getElementById("modalProjectLink");
const projectLinkInput = document.getElementById("projectLinkInput");
const saveProjectLink = document.getElementById("saveProjectLink");
let activeProjectIndex = null;

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const project = projects[Number(card.dataset.project)];
    activeProjectIndex = Number(card.dataset.project);
    const savedLinks = JSON.parse(localStorage.getItem("rohini-project-links") || "{}");
    projectLinkInput.value = savedLinks[activeProjectIndex] || project.link || "";
    updateProjectLinkButton(projectLinkInput.value);
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalFeatures.innerHTML = "";
    project.features.forEach(feature => {
      const li = document.createElement("li");
      li.textContent = feature;
      modalFeatures.appendChild(li);
    });
    modalTech.textContent = "TOOLS & TECHNOLOGIES: " + project.tech;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});
function updateProjectLinkButton(value) {
  const valid = /^https?:\/\//i.test(value.trim());
  modalProjectLink.hidden = !valid;
  if (valid) modalProjectLink.href = value.trim();
}
projectLinkInput.addEventListener("input", () => updateProjectLinkButton(projectLinkInput.value));
saveProjectLink.addEventListener("click", () => {
  const value = projectLinkInput.value.trim();
  if (value && !/^https?:\/\//i.test(value)) {
    projectLinkInput.setCustomValidity("Enter a complete link starting with https:// or http://");
    projectLinkInput.reportValidity();
    return;
  }
  projectLinkInput.setCustomValidity("");
  const savedLinks = JSON.parse(localStorage.getItem("rohini-project-links") || "{}");
  savedLinks[activeProjectIndex] = value;
  localStorage.setItem("rohini-project-links", JSON.stringify(savedLinks));
  updateProjectLinkButton(value);
  saveProjectLink.textContent = "Saved ✓";
  setTimeout(() => saveProjectLink.textContent = "Save Link", 1400);
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Contact form: opens the visitor's email app. CUSTOMIZE this email address.
const PORTFOLIO_EMAIL = "your-email@example.com";
const contactFormEl = document.getElementById("contactForm");
if (contactFormEl) contactFormEl.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) return;
  if (PORTFOLIO_EMAIL === "your-email@example.com") {
    document.getElementById("formStatus").textContent = "Please add your real email address in js/script.js before using the contact form.";
    return;
  }
  const subject = encodeURIComponent("Portfolio contact from " + name);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
});

// Certificate uploader: previews selected files in this browser session.
const certificateUpload = document.getElementById("certificateUpload");
const certificateGallery = document.getElementById("certificateGallery");
const certificateObjectUrls = [];
certificateUpload.addEventListener("change", () => {
  const files = Array.from(certificateUpload.files || []);
  if (!files.length) return;
  const empty = certificateGallery.querySelector(".certificate-empty");
  if (empty) empty.remove();
  files.forEach(file => {
    const card = document.createElement("article");
    card.className = "certificate-preview-card";
    const name = document.createElement("p");
    name.textContent = file.name;
    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      certificateObjectUrls.push(url);
      const img = document.createElement("img");
      img.src = url;
      img.alt = file.name;
      card.appendChild(img);
    } else {
      const pdf = document.createElement("div");
      pdf.className = "certificate-pdf-preview";
      pdf.textContent = "PDF";
      card.appendChild(pdf);
    }
    card.appendChild(name);
    certificateGallery.appendChild(card);
  });
  certificateUpload.value = "";
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Custom cursor position
const cursor = document.querySelector(".cursor-dot");
if (window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("mousemove", event => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
  });
}
