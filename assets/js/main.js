(function () {
  const STORAGE_KEY = 'eunsung-site-theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
  }

  // Initialize theme from localStorage or system preference
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Theme toggle
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem(STORAGE_KEY, next);
      });
    }

    // Toast helper
    const toastEl = document.getElementById('toast');
    let toastTimer = null;
    function showToast(message) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toastEl.classList.remove('show');
      }, 2000);
    }

    // Copy to clipboard helper
    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast(label || 'Copied to clipboard');
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(label || 'Copied to clipboard');
      }
    }

    // Copy buttons (email, BibTeX)
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const value = btn.getAttribute('data-copy');
        const label = btn.getAttribute('data-copy-label') || 'Copied to clipboard';
        if (value) copyText(value, label);
      });
    });

    document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-copy-target');
        const target = document.getElementById(id);
        if (target) {
          copyText(target.textContent.trim(), 'BibTeX copied');
        }
      });
    });

    // Publication Abstract / BibTeX drawers
    document.querySelectorAll('[data-drawer-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('data-drawer-target');
        const target = document.getElementById(targetId);
        if (!target) return;

        const card = btn.closest('.pub-card');
        const isOpen = target.classList.contains('open');

        // Close sibling drawers inside the same publication card
        if (card) {
          card.querySelectorAll('.pub-drawer.open').forEach(function (d) {
            d.classList.remove('open');
          });
          card.querySelectorAll('[data-drawer-target]').forEach(function (b) {
            b.setAttribute('aria-expanded', 'false');
          });
        }

        if (!isOpen) {
          target.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Track CV PDF download clicks in GoatCounter
    document.querySelectorAll('a[href$="Eunsung_Lim_CV.pdf"]').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.goatcounter && typeof window.goatcounter.count === 'function') {
          window.goatcounter.count({
            path: '/event/cv-pdf-download',
            title: 'CV PDF Download',
            event: true
          });
        }
      });
    });
  });
})();
