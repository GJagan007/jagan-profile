'use strict';

document.addEventListener('DOMContentLoaded', function() {
  // Helper functions
  const toggleActive = (element) => element.classList.toggle('active');
  const setActive = (element, isActive) => element.classList.toggle('active', isActive);

  // Certificate Preview System
  const initCertificatePreview = () => {
    // Create overlay and preview elements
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

    // Show/hide preview functions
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

    // Event listeners
    overlay.addEventListener('click', hidePreview);
    preview.querySelector('.preview-close-btn').addEventListener('click', hidePreview);

    // Setup certificate items - only show preview when clicking eye icon
    document.querySelectorAll('.certificate-item').forEach(item => {
      const imgSrc = item.querySelector('img').src;
      const eyeIcon = item.querySelector('.certificate-hover');
      const viewBtn = item.querySelector('.cert-link:not(.disabled)');

      // Show preview when clicking on the eye icon
      eyeIcon.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        showPreview(imgSrc);
      });

      // Handle view button click
      if (viewBtn) {
        viewBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.open(imgSrc, '_blank', 'noopener noreferrer');
        });
      }

      // Prevent default behavior for other clicks on the item
      item.addEventListener('click', (e) => {
        if (!e.target.closest('.certificate-hover') && !e.target.closest('.cert-link')) {
          e.preventDefault();
          e.stopPropagation();
        }
      });
    });

    // Close preview when pressing Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        hidePreview();
      }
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
      tabBtns.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      tabContents.forEach(content => {
        const isActive = content.dataset.tabContent === tabId;
        setActive(content, isActive);
        content.setAttribute("aria-hidden", !isActive);
      });
    });
  });

  // External links
  document.querySelectorAll('a[href^="http"]:not(.cert-link), a[href^="mailto:"], a[href^="tel:"]').forEach(link => {
    if (!link.classList.contains('disabled')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Footer year
  const yearElement = document.querySelector('[data-current-year]');
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Enhanced visitor counter functionality
  const initVisitorCounter = () => {
    const counterElement = document.getElementById('visitorCount');
    if (!counterElement) return;
    
    // Check both localStorage and sessionStorage to avoid multiple counts
    const hasVisitedThisSession = sessionStorage.getItem('hasVisitedSession');
    const hasVisitedEver = localStorage.getItem('hasVisited');
    
    if (!hasVisitedThisSession) {
      // New visit in this session
      let currentCount = parseInt(localStorage.getItem('visitorCount')) || 0;
      
      if (!hasVisitedEver) {
        // First time ever visiting - increment count
        currentCount = currentCount + 1;
        localStorage.setItem('visitorCount', currentCount.toString());
        localStorage.setItem('hasVisited', 'true');
      }
      
      // Mark this session as visited
      sessionStorage.setItem('hasVisitedSession', 'true');
      
      // Update display
      counterElement.textContent = currentCount.toLocaleString();
    } else {
      // Already visited in this session - just show count
      const currentCount = parseInt(localStorage.getItem('visitorCount')) || 0;
      counterElement.textContent = currentCount.toLocaleString();
    }
  };

  // Initialize systems
  initCertificatePreview();
  initVisitorCounter();
});