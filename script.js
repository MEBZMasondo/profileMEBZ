const profile = {
  name: "Mondli Eddie Masondo",
  role: "Software Developer",
  email: "mondlime8@gmail.com",
  github: "https://github.com/MEBZMasondo",
  linkedin: "https://www.linkedin.com/in/mondli-masondo-96b71b230/",
  location: "South Africa",
  summary:
    "Software Developer experienced in enterprise Java and Angular systems, Spring Framework, REST APIs, Oracle databases, and maintaining national-scale production systems.",
  yearsExperience: "2+",
  projectsShipped: "5+",
  skills: [
    {
      title: "Frontend Development",
      description: "Builds enterprise web interfaces with Angular2+, plus mobile-focused work using Flutter and NativeScript.",
    },
    {
      title: "Backend Engineering",
      description: "Develops secure Java services with Spring Framework, Spring Boot, REST APIs, Maven, Gradle, and JBoss.",
    },
    {
      title: "Databases",
      description: "Works with Oracle SQL and MySQL across enterprise systems, production fixes, and backend integrations.",
    },
    {
      title: "Production Support",
      description: "Investigates defects, modernises legacy systems, collaborates with business analysts, and follows SDLC practices.",
    },
  ],
  work: [
    {
      company: "Road Traffic Management Corporation (RTMC)",
      title: "Junior Software Developer",
      period: "January 2025 - Present",
      description:
        "Develops and maintains enterprise Java and Angular applications used nationally, builds secure Spring Boot REST services with Oracle, collaborates with business analysts, modernises legacy systems, and resolves production defects across live platforms.",
      tags: ["Java", "Angular2+", "Spring Boot", "REST APIs", "Oracle"],
    },
    {
      company: "Road Traffic Management Corporation (RTMC)",
      title: "Intern Software Developer",
      period: "June 2023 - December 2024",
      description:
        "Investigated and fixed production defects in enterprise systems, contributed to web development using Spring Framework and Angular, and worked within SDLC and government IT processes.",
      tags: ["Spring Framework", "Angular", "SDLC", "Jira", "Git"],
    },
  ],
  education: [
    {
      school: "University of KwaZulu-Natal (UKZN)",
      qualification: "Bachelor of Science in Computer Science and Information Technology",
      period: "Completed",
      description:
        "Formal computer science and information technology training, supporting strong foundations in software development, systems, databases, and problem solving.",
    },
  ],
  projects: [
    {
      name: "National Enterprise Systems",
      description:
        "Maintained and enhanced Java and Angular applications used in a national state-owned enterprise environment.",
      stack: ["Java", "Angular2+", "JBoss"],
    },
    {
      name: "Secure Backend Services",
      description:
        "Built and supported REST API services using Spring Boot, Oracle databases, and enterprise development practices.",
      stack: ["Spring Boot", "REST APIs", "Oracle SQL"],
    },
    {
      name: "Legacy System Modernisation",
      description:
        "Improved existing systems by investigating production issues, applying fixes, and supporting modernisation work.",
      stack: ["Spring Framework", "Jira", "Git"],
    },
  ],
};

const $ = (selector) => document.querySelector(selector);

function setProfileText() {
  document.title = `${profile.name} | ${profile.role}`;
  $("#profile-name").textContent = profile.name.toUpperCase();
  $("#profile-summary").textContent = profile.summary;
  $("#years-stat").textContent = profile.yearsExperience;
  $("#projects-stat").textContent = profile.projectsShipped;
  $("#footer-name").textContent = profile.name;
  $("#footer-year").textContent = `© ${new Date().getFullYear()}`;

  const subject = encodeURIComponent(`Project enquiry for ${profile.name}`);
  const mailLink = `mailto:${profile.email}?subject=${subject}`;
  $("#email-link").href = mailLink;
  $("#github-link").href = profile.github;
  $("#hero-github-link").href = profile.github;
  $("#hero-linkedin-link").href = profile.linkedin;
}

function renderSkills() {
  $("#skills-list").innerHTML = profile.skills
    .map(
      (skill, index) => `
        <article class="skill-card">
          <span>0${index + 1}</span>
          <h3>${skill.title}</h3>
          <p>${skill.description}</p>
        </article>
      `
    )
    .join("");
}

function renderWorkHistory() {
  $("#work-history").innerHTML = profile.work
    .map(
      (job) => `
        <article class="timeline-item">
          <div class="item-meta">
            <span>${job.period}</span>
            <span>${job.company}</span>
          </div>
          <h3>${job.title}</h3>
          <p>${job.description}</p>
          <div class="tag-list">${job.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        </article>
      `
    )
    .join("");
}

function renderEducation() {
  $("#education-list").innerHTML = profile.education
    .map(
      (item) => `
        <article class="education-item">
          <div class="item-meta">
            <span>${item.period}</span>
            <span>${item.school}</span>
          </div>
          <h3>${item.qualification}</h3>
          <p>${item.description}</p>
        </article>
      `
    )
    .join("");
}

function renderProjects() {
  $("#project-list").innerHTML = profile.projects
    .map(
      (project, index) => `
        <article class="project-card">
          <div>
            <span class="project-number">0${index + 1}</span>
            <h3>${project.name}</h3>
            <p>${project.description}</p>
          </div>
          <div class="tag-list">${project.stack.map((tag) => `<span>${tag}</span>`).join("")}</div>
        </article>
      `
    )
    .join("");
}

function setupNavigation() {
  const toggle = $(".nav-toggle");
  const nav = $(".site-nav");
  const navLinks = [...document.querySelectorAll(".site-nav a")];

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-45% 0px -45% 0px" }
  );

  document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
}

function setupEmailFallback() {
  const emailLink = $("#email-link");
  const popup = $("#email-popup");
  const closeButton = $("#close-email-popup");

  emailLink.addEventListener("click", () => {
    window.setTimeout(() => {
      if (!document.hidden && document.hasFocus()) {
        popup.hidden = false;
      }
    }, 1000);
  });

  closeButton.addEventListener("click", () => {
    popup.hidden = true;
  });

  popup.addEventListener("click", (event) => {
    if (event.target === popup) {
      popup.hidden = true;
    }
  });
}

function init() {
  setProfileText();
  renderSkills();
  renderWorkHistory();
  renderEducation();
  renderProjects();
  setupNavigation();
  setupEmailFallback();
}

init();
