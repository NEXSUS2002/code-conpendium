'use-strict';

const modalData = {
  html: {
    title: 'HTML — The Skeleton of the Web',
    img: 'html-icon.svg',
    paragraphs: [
      'HTML (Hypertext Markup Language) is the structural foundation of the web. It uses tags and attributes to define elements like headings, paragraphs, images, links, and forms. With HTML5, developers gained semantic elements (header, article, footer), native multimedia support, and APIs for offline storage and geolocation. This makes HTML not just a markup tool, but a platform for building accessible, SEO‑friendly, and device‑agnostic websites.',
      'It’s the blueprint that CSS and JavaScript bring to life. Proper HTML structure improves accessibility for assistive technologies and boosts search engine rankings. Whether you’re creating a simple landing page or a complex web app, HTML ensures your content is organized logically and ready for styling and interactivity.',
    ],
  },

  css: {
    title: 'CSS — The Stylist and Brand Voice of the Web',
    img: 'css-icon.svg',
    paragraphs: [
      'CSS (Cascading Style Sheets) is the design language of the web, transforming raw HTML into visually engaging layouts. It controls colors, typography, spacing, and responsive design through tools like Flexbox, CSS Grid, and media queries. Modern CSS also supports animations and transitions, enabling subtle motion that enhances user experience.',
      'For brands, CSS is where visual identity comes alive. Consistent styling across devices builds trust and recognition. From minimalist portfolios to vibrant e‑commerce stores, CSS ensures that a site’s look matches its purpose and audience.'
    ],
  },

  js: {
    title: 'JavaScript — The Engine of Interactivity',
    img: 'js-icon.svg',
    paragraphs: [
      'JavaScript is the programming language of the web, enabling interactivity and dynamic content. It manipulates the DOM (Document Object Model) in real time, responds to user actions, and fetches data without reloading pages. Features like ES6 modules, arrow functions, and async/await have made it more powerful and developer‑friendly.',
      'Its reach extends beyond browsers — with Node.js, JavaScript runs on servers too. This makes it possible to build full‑stack applications using a single language, streamlining development and reducing context switching.',
    ],
  },

  node: {
    title: 'Node.js — JavaScript on the Server',
    img: 'node-icon.svg',
    paragraphs: [
      'Node.js is a JavaScript runtime that runs on the server, powered by Google’s V8 engine. Its non‑blocking, event‑driven architecture makes it ideal for real‑time applications like chat apps and live dashboards.',
      'With NPM, the largest package ecosystem in the world, Node.js allows developers to quickly integrate libraries for authentication, databases, and more. It’s a cornerstone of modern full‑stack JavaScript development.'
    ],
  },

  php: {
    title: 'PHP — The Veteran of the Web',
    img: 'php-icon.svg',
    paragraphs: [
      'PHP (Hypertext Preprocessor) is a server‑side scripting language designed for web development. It powers a huge portion of the internet, including WordPress, Drupal, and Magento, and integrates easily with databases like MySQL.',
      'While older versions had quirks, modern PHP — especially with frameworks like Laravel — offers clean syntax, security features, and robust performance for dynamic websites and applications.'
    ],
  },

  python: {
    title: 'Python — The Swiss Army Knife of Programming',
    img: 'python-icon.svg',
    paragraphs: [
      'Python is a high‑level, versatile programming language known for its readability and broad ecosystem. It’s used in web development (Django, Flask), data science, machine learning, and automation.',
      'Its clean syntax makes it beginner‑friendly, while its power makes it suitable for enterprise‑grade projects. Python’s community and library support are among the strongest in the programming world.'
    ],
  },

  react: {
    title: 'React — Component-Driven UIs',
    img: 'react-icon.svg',
    paragraphs: [
      'React is a JavaScript library for building user interfaces, developed by Meta. It uses a component‑based architecture, allowing developers to create reusable UI elements that can be combined to form complex applications.',
      'Its Virtual DOM ensures fast updates, and hooks like useState and useEffect simplify state management. React is also the foundation for React Native, enabling cross‑platform mobile app development with the same concepts.'
    ],
  },

  tailwind: {
    title: 'Tailwind CSS — Utility-First Design at Speed',
    img: 'tailwind-icon.svg',
    paragraphs: [
      'Tailwind CSS is a utility‑first CSS framework that lets you style elements directly in your HTML using predefined classes like <code>bg-blue-500</code> or <code>p-4</code>. This approach speeds up development, ensures design consistency, and reduces the need for writing custom CSS from scratch.',
      'It’s highly customizable, allowing teams to define brand colors, spacing, and typography in a central config file. For startups and agile teams, Tailwind is ideal for rapid prototyping and scaling designs without sacrificing quality.'
    ],
  },

  sass: {
    title: 'SASS — Supercharging CSS',
    img: 'sass-icon.svg',
    paragraphs: [
      'SASS (Syntactically Awesome Style Sheet) is a CSS preprocessor that adds programming‑like features to stylesheets. With variables, nesting, mixins, and functions, it makes large stylesheets more maintainable and reusable.',
      'It compiles down to standard CSS, so it works in all browsers. For projects with complex design systems or multiple developers, Sass keeps styles organized and scalable, reducing duplication and errors.'
    ],
  },

  express: {
    title: 'Express.js — Minimalist Web Framework for Node',
    img: 'express-icon.svg',
    paragraphs: [
      'Express.js is a minimalist web framework for Node.js that simplifies building servers and APIs. It’s unopinionated, giving developers flexibility in structuring their applications.',
      'With features like middleware and routing, Express is perfect for REST APIs, microservices, and server‑side rendering. It’s a go‑to choice for many backend JavaScript developers.'
    ],
  },

  laravel: {
    title: 'Laravel — PHP with Elegance',
    img: 'laravel-icon.svg',
    paragraphs: [
      'Laravel is a PHP framework that emphasizes elegance and developer productivity. It includes Eloquent ORM for database management, Blade templating for clean views, and Artisan CLI for automation.',
      'Its ecosystem supports queues, real‑time events, and API development, making it ideal for large‑scale web apps and SaaS platforms.'
    ],
  },

  django: {
    title: 'Django — Python’s Web Framework with Batteries Included',
    img: 'django-icon.svg',
    paragraphs: [
      'Django is a high‑level Python framework that follows the “batteries included” philosophy. It ships with authentication, admin dashboards, ORM, and security features out of the box.',
      'Its MVT architecture promotes clean, maintainable code, making it perfect for data‑driven applications, secure platforms, and projects that need to launch quickly.'
    ]
  },
};

const modal = document.getElementById("modal");
const overlay = document.getElementById("overlay");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalContent = document.getElementById("modal-content");
const closeBtn = document.getElementById("close-btn");

document.querySelectorAll('.language-card').forEach(card => {
    card.addEventListener('click', () => {
        const lang = card.dataset.language;
        const data = modalData[lang];

        modalImg.src = `./assets/${data.img}`;
        modalTitle.textContent = data.title;
        modalContent.innerHTML = data.paragraphs.map(p => `<p>${p}</p>`).join("");

        modal.classList.add("show");
        overlay.classList.add("show");
    });
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
  overlay.classList.remove("show");
});

overlay.addEventListener("click", () => {
  modal.classList.remove("show");
  overlay.classList.remove("show");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    modal.classList.remove("show");
    overlay.classList.remove("show");
  }
});

// Service-worker.js register
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(reg => {
        // Optional: Listen for updates and prompt users
        if (reg.waiting) promptRefresh(reg.waiting);
        reg.addEventListener("updatefound", () => {
          const newWorker = reg.installing;
          newWorker?.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              promptRefresh(newWorker);
            }
          });
        });
      })
      .catch(err => console.error("Service Worker registration failed:", err));
  });
}

function promptRefresh(worker) {
  // Minimal approach: immediately activate the new SW
  worker.postMessage({type: "SKIP_WAITING"});
}

navigator.serviceWorker?.addEventListener("controllerchange", () => {
  // Page will refresh to use the new SW and updated cache
  window.location.reload();
});