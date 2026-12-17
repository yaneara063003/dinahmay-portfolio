
/* =========================================================
   1. MOBILE NAVIGATION
========================================================= */

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navLinks.classList.toggle('open');

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );

    });

    // Close navigation after clicking a link
    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('open');

            menuToggle.setAttribute('aria-expanded', 'false');

            menuToggle.setAttribute(
                'aria-label',
                'Open navigation'
            );

        });

    });

}


/* =========================================================
   2. PROJECT FILTERING
========================================================= */

const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        const filter = button.dataset.filter;

        // Update active filter button
        filterButtons.forEach(item => {
            item.classList.toggle('active', item === button);
        });

        // Show or hide project cards
        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldShow =
                filter === 'all' || category === filter;

            card.hidden = !shouldShow;

        });

    });

});


/* =========================================================
   3. DARK MODE / LIGHT MODE
========================================================= */

const themeToggle = document.getElementById('themeToggle');

const themeIcon = themeToggle?.querySelector('.theme-icon');

const themeText = themeToggle?.querySelector('.theme-text');

const themeColorMeta = document.getElementById('themeColorMeta');


/* Lazy-load gameplay video previews */

const gameVideos = document.querySelectorAll(
    "video[data-game-preview]"
);

if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const video = entry.target;

            if (entry.isIntersecting) {
                if (!video.dataset.loaded) {
                    video.querySelectorAll("source[data-src]")
                        .forEach((source) => {
                            source.src = source.dataset.src;
                            source.removeAttribute("data-src");
                        });

                    video.load();
                    video.dataset.loaded = "true";
                }

                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    }, {
        rootMargin: "250px 0px",
        threshold: 0.15
    });

    gameVideos.forEach((video) => {
        videoObserver.observe(video);
    });
} else {
    gameVideos.forEach((video) => {
        video.querySelectorAll("source[data-src]").forEach((source) => {
            source.src = source.dataset.src;
        });

        video.load();
        video.play().catch(() => {});
    });
}

/* Apply selected theme */

function applyTheme(theme) {

    document.body.dataset.theme = theme;

    const isDark = theme === 'dark';

    // Update theme icon
    if (themeIcon) {
        themeIcon.textContent = isDark ? '☀' : '☾';
    }

    // Update button text
    if (themeText) {
        themeText.textContent = isDark ? 'Light mode' : 'Dark mode';
    }

    // Update accessibility label
    if (themeToggle) {

        themeToggle.setAttribute(
            'aria-label',
            isDark
                ? 'Switch to light mode'
                : 'Switch to dark mode'
        );

    }

    // Update browser theme color
    if (themeColorMeta) {

        themeColorMeta.setAttribute(
            'content',
            isDark ? '#0b0d12' : '#f7f8fc'
        );

    }

}


/* =========================================================
   4. REMEMBER USER THEME PREFERENCE
========================================================= */

// Dark mode is the default theme.
let savedTheme = 'dark';

try {

    const storedTheme = localStorage.getItem('portfolio-theme');

    if (storedTheme === 'light' || storedTheme === 'dark') {
        savedTheme = storedTheme;
    }

} catch (error) {

    console.warn('Theme preference storage is unavailable.');

}

// Apply saved theme on page load
applyTheme(savedTheme);


// Toggle theme when clicked
if (themeToggle) {

    themeToggle.addEventListener('click', () => {

        const currentTheme = document.body.dataset.theme;

        const nextTheme =
            currentTheme === 'dark' ? 'light' : 'dark';

        applyTheme(nextTheme);

        // Save visitor preference
        try {

            localStorage.setItem(
                'portfolio-theme',
                nextTheme
            );

        } catch (error) {

            console.warn('Unable to save theme preference.');

        }

    });

}


/* =========================================================
   5. AUTOMATIC COPYRIGHT YEAR
========================================================= */

const yearElement = document.getElementById('year');

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================================
   6. IMAGE ERROR HANDLING
========================================================= */

document
    .querySelectorAll('.project-visual img[data-fallback-label]')
    .forEach(image => {

        function showFallback() {

            const visual = image.closest('.project-visual');

            if (!visual) return;

            visual.classList.add('image-missing');

            visual.dataset.fallbackLabel =
                image.dataset.fallbackLabel ||
                'Project screenshot not found';

        }

        // Detect image loading errors
        image.addEventListener('error', showFallback);

        // Detect images that already failed to load
        if (image.complete && image.naturalWidth === 0) {

            showFallback();

        }

    });

// Certificate and badge preview modal
const certModal = document.getElementById('certModal');
const certModalImg = document.getElementById('certModalImg');
const certModalTitle = document.getElementById('certModalTitle');
const certClose = document.getElementById('certClose');

document.querySelectorAll('[data-cert]').forEach(button => {
  button.addEventListener('click', () => {
    certModalImg.src = button.dataset.cert;
    certModalImg.alt = button.dataset.title;
    certModalTitle.textContent = button.dataset.title;

    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

function closeCertModal() {
  certModal.hidden = true;
  certModalImg.src = '';
  document.body.style.overflow = '';
}

certClose.addEventListener('click', closeCertModal);

certModal.addEventListener('click', event => {
  if (event.target === certModal) {
    closeCertModal();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !certModal.hidden) {
    closeCertModal();
  }
});

// PROJECT FILTER FUNCTIONALITY
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      // Update active button
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      // Filter project cards
      projectCards.forEach((card) => {
        const category = card.dataset.category;

        const shouldShow =
          selectedFilter === "all" ||
          category === selectedFilter;

        card.hidden = !shouldShow;
      });
    });
  });
});

