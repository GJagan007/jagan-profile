'use strict';

document.addEventListener('DOMContentLoaded', function() {
  const toggleActive = (element) => element.classList.toggle('active');
  const setActive = (element, isActive) => element.classList.toggle('active', isActive);

  // Certificate Preview System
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

  // Sidebar toggle
  const sidebar = document.querySelector("[data-sidebar]");
  const sidebarBtn = document.querySelector("[data-sidebar-btn]");
  if (sidebar && sidebarBtn) {
    sidebarBtn.addEventListener("click", () => toggleActive(sidebar));
  }

  // Page navigation
  const navLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");
  navLinks.forEach(link => {
    link.addEventListener("click", function() {
      const targetPage = this.textContent.toLowerCase();
      pages.forEach(page => setActive(page, page.dataset.page === targetPage));
      navLinks.forEach(navLink => setActive(navLink, navLink === this));
      window.scrollTo(0, 0);
    });
  });

  // Certification tabs
  const tabBtns = document.querySelectorAll("[data-tab-btn]");
  const tabContents = document.querySelectorAll("[data-tab-content]");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tabBtn;
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      tabContents.forEach(content => {
        setActive(content, content.dataset.tabContent === tabId);
      });
    });
  });

  // Archive Toggle Functionality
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

  initCertificatePreview();
  initArchiveToggle();
});