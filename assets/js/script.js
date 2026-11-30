'use strict';

document.addEventListener('DOMContentLoaded', function() {
  const toggleActive = (element) => element.classList.toggle('active');
  const setActive = (element, isActive) => element.classList.toggle('active', isActive);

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
      const targetPage = this.textContent.toLowerCase();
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
    #CERTIFICATION TABS (with ARIA)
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
      // Re-apply search filter to current tab
      const searchInput = document.querySelector('[data-cert-search]');
      if (searchInput && searchInput.value.trim()) {
        filterCertificates(searchInput.value.trim());
      }
    });
  });

  /*-----------------------------------*\
    #ARCHIVE TOGGLE (supports multiple)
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
    #CERTIFICATE SEARCH / FILTER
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

      // Auto-expand archive if a match is hidden inside it
      if (match) {
        const archivedContent = item.closest('[data-archive-content]');
        if (archivedContent && !archivedContent.classList.contains('expanded')) {
          const toggleBtn = archivedContent.previousElementSibling;
          archivedContent.classList.add('expanded');
          if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
        }
        // Count only visible in active tab
        if (item.closest('.tab-content.active')) visibleInActiveTab++;
      }
    });

    // Hide empty cert sections (recent/archived) if no children visible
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

    // No results message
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
  initArchiveToggle();
  initScrollAnimations();
});