'use strict';

document.addEventListener('DOMContentLoaded', function() {
  const toggleActive = (element) => element.classList.toggle('active');
  const setActive = (element, isActive) => element.classList.toggle('active', isActive);

  /*-----------------------------------*\
    #README CONTENT
    Add / edit projects here — the cards stay tiny,
    all the detail lives in this object.
  \*-----------------------------------*/
  const README_CONTENT = {
    weathersphere: {
      title: 'WeatherSphere',
      body: `
        <p>A real-time weather dashboard that shows location-based forecasts with a clean, responsive interface.</p>

        <h4>Features</h4>
        <ul>
          <li>Live weather data fetched from a public weather API</li>
          <li>Auto-detects the user's location</li>
          <li>Multi-day forecast view</li>
          <li>Mobile-first, responsive layout</li>
        </ul>

        <h4>Tech Stack</h4>
        <p><code>JavaScript</code> <code>Weather API</code> <code>HTML5</code> <code>CSS3</code></p>
      `
    },
    marinedetection: {
      title: 'AI Marine Detection',
      body: `
        <p>A computer vision model that detects marine debris in images to support ocean cleanup efforts.</p>

        <h4>Features</h4>
        <ul>
          <li>CNN-based image classification and detection</li>
          <li>Identifies multiple types of marine debris</li>
          <li>Simple web interface for uploading images</li>
          <li>Built as part of the Cognitive Knights hackathon team</li>
        </ul>

        <h4>Tech Stack</h4>
        <p><code>Python</code> <code>TensorFlow</code> <code>OpenCV</code></p>
      `
    },
    identityframework: {
      title: 'AI Identity Copyright Framework',
      body: `
        <p>A research-driven framework aimed at protecting digital identity in the age of generative AI.</p>

        <h4>Goals</h4>
        <ul>
          <li>Detect unauthorized identity replication by AI models</li>
          <li>Provide attribution mechanisms for synthetic media</li>
          <li>Document ethical guidelines for AI-generated identity use</li>
          <li>Propose a practical licensing model for personal identity data</li>
        </ul>

        <h4>Tech Stack</h4>
        <p><code>Python</code> <code>AI Ethics</code> <code>Research</code></p>
      `
    }
  };

  /*-----------------------------------*\
    #CERTIFICATE PREVIEW SYSTEM
  \*-----------------------------------*/
  const initCertificatePreview = () => {
    const overlay = document.createElement('div');
    overlay.className = 'preview-overlay';
    document.body.appendChild(overlay);

    const preview = document.createElement('div');
    preview.className = 'certificate-preview';
    preview.innerHTML = `
      <button class="preview-close-btn" aria-label="Close preview">
        <ion-icon name="close-outline"></ion-icon>
      </button>
      <img alt="Certificate preview" loading="lazy">
    `;
    document.body.appendChild(preview);

    let currentPreview = null;
    const showPreview = (imgSrc) => {
      if (currentPreview !== imgSrc) {
        preview.querySelector('img').src = imgSrc;
        currentPreview = imgSrc;
      }
      preview.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const hidePreview = () => {
      preview.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      currentPreview = null;
    };

    overlay.addEventListener('click', hidePreview);
    preview.querySelector('.preview-close-btn').addEventListener('click', hidePreview);

    document.querySelectorAll('.certificate-item').forEach(item => {
      const imgSrc = item.querySelector('img').src;
      const eyeIcon = item.querySelector('.certificate-hover');
      const viewBtn = item.querySelector('.cert-link');

      if (eyeIcon) {
        eyeIcon.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          showPreview(imgSrc);
        });
      }

      if (viewBtn) {
        viewBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.open(imgSrc, '_blank', 'noopener noreferrer');
        });
      }

      item.addEventListener('click', (e) => {
        if (!e.target.closest('.certificate-hover') && !e.target.closest('.cert-link')) {
          e.preventDefault();
          e.stopPropagation();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hidePreview();
    });
  };

  /*-----------------------------------*\
    #README MODAL SYSTEM
  \*-----------------------------------*/
  const initReadmeModal = () => {
    const overlay = document.createElement('div');
    overlay.className = 'readme-overlay';
    document.body.appendChild(overlay);

    const modal = document.createElement('div');
    modal.className = 'readme-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="readme-modal-header">
        <h3 class="readme-modal-title"></h3>
        <button class="readme-modal-close" aria-label="Close README">
          <ion-icon name="close-outline"></ion-icon>
        </button>
      </div>
      <div class="readme-modal-body"></div>
    `;
    document.body.appendChild(modal);

    const titleEl = modal.querySelector('.readme-modal-title');
    const bodyEl = modal.querySelector('.readme-modal-body');

    const openReadme = (key) => {
      const data = README_CONTENT[key];
      if (!data) return;
      titleEl.textContent = data.title + ' — README';
      bodyEl.innerHTML = data.body;
      modal.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeReadme = () => {
      modal.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-readme-btn]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        openReadme(btn.dataset.project);
      });
    });

    overlay.addEventListener('click', closeReadme);
    modal.querySelector('.readme-modal-close').addEventListener('click', closeReadme);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeReadme();
    });
  };

  /*-----------------------------------*\
    #SIDEBAR TOGGLE
  \*-----------------------------------*/
  const sidebar = document.querySelector("[data-sidebar]");
  const sidebarBtn = document.querySelector("[data-sidebar-btn]");
  if (sidebar && sidebarBtn) {
    sidebarBtn.addEventListener("click", () => toggleActive(sidebar));
  }

  /*-----------------------------------*\
    #PAGE NAVIGATION
  \*-----------------------------------*/
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");
  navLinks.forEach(link => {
    link.addEventListener("click", function() {
      const targetPage = this.textContent.trim().toLowerCase();
      pages.forEach(page => setActive(page, page.dataset.page === targetPage));
      navLinks.forEach(navLink => {
        setActive(navLink, navLink === this);
        if (navLink === this) {
          navLink.setAttribute('aria-current', 'page');
        } else {
          navLink.removeAttribute('aria-current');
        }
      });
      window.scrollTo(0, 0);
    });
  });

  /*-----------------------------------*\
    #CERTIFICATION TABS
  \*-----------------------------------*/
  const tabBtns = document.querySelectorAll("[data-tab-btn]");
  const tabContents = document.querySelectorAll("[data-tab-content]");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tabBtn;
      tabBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add("active");
      btn.setAttribute('aria-selected', 'true');
      tabContents.forEach(content => {
        setActive(content, content.dataset.tabContent === tabId);
      });
      const searchInput = document.querySelector('[data-cert-search]');
      if (searchInput && searchInput.value.trim()) {
        filterCertificates(searchInput.value.trim());
      }
    });
  });

  /*-----------------------------------*\
    #ARCHIVE TOGGLE
  \*-----------------------------------*/
  const initArchiveToggle = () => {
    const archiveToggleBtns = document.querySelectorAll('[data-archive-toggle]');

    archiveToggleBtns.forEach(btn => {
      const archiveContent = btn.nextElementSibling;
      const isExpanded = archiveContent && archiveContent.classList.contains('expanded');

      btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');

      btn.addEventListener('click', () => {
        if (archiveContent) {
          const isNowExpanded = !archiveContent.classList.contains('expanded');

          if (isNowExpanded) {
            archiveContent.classList.add('expanded');
            btn.setAttribute('aria-expanded', 'true');
          } else {
            archiveContent.classList.remove('expanded');
            btn.setAttribute('aria-expanded', 'false');
          }
        }
      });
    });
  };

  /*-----------------------------------*\
    #CREDENTIAL SEARCH / FILTER
  \*-----------------------------------*/
  const filterCertificates = (query) => {
    const q = query.toLowerCase();
    const items = document.querySelectorAll('.certificate-item');
    let visibleInActiveTab = 0;

    items.forEach(item => {
      const name = (item.dataset.certName || '').toLowerCase();
      const issuer = (item.dataset.certIssuer || '').toLowerCase();
      const match = name.includes(q) || issuer.includes(q);
      item.style.display = match ? '' : 'none';

      if (match) {
        const archivedContent = item.closest('[data-archive-content]');
        if (archivedContent && !archivedContent.classList.contains('expanded')) {
          const toggleBtn = archivedContent.previousElementSibling;
          archivedContent.classList.add('expanded');
          if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
        }
        if (item.closest('.tab-content.active')) visibleInActiveTab++;
      }
    });

    document.querySelectorAll('.cert-section').forEach(section => {
      const hasVisible = Array.from(section.querySelectorAll('.certificate-item'))
        .some(i => i.style.display !== 'none');
      const grid = section.querySelector('.certificate-grid');
      if (grid && !hasVisible) {
        section.style.display = 'none';
      } else {
        section.style.display = '';
      }
    });

    const noResults = document.querySelector('[data-no-results]');
    if (noResults) {
      noResults.hidden = visibleInActiveTab > 0;
    }
  };

  const searchInput = document.querySelector('[data-cert-search]');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        filterCertificates(e.target.value.trim());
      }, 200);
    });
  }

  /*-----------------------------------*\
    #SCROLL ANIMATIONS (IntersectionObserver)
  \*-----------------------------------*/
  const initScrollAnimations = () => {
    const animatedEls = document.querySelectorAll('[data-animate]');
    if (!('IntersectionObserver' in window) || animatedEls.length === 0) {
      animatedEls.forEach(el => el.classList.add('animated'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    animatedEls.forEach(el => observer.observe(el));
  };

  /*-----------------------------------*\
    #INIT ALL
  \*-----------------------------------*/
  initCertificatePreview();
  initReadmeModal();
  initArchiveToggle();
  initScrollAnimations();
});