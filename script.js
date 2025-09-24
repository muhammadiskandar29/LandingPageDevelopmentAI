document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const toggleBtn = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  toggleBtn.addEventListener('click', () => {
    // toggle class open
    mobileMenu.style.display = 
      mobileMenu.style.display === 'flex' ? 'none' : 'flex';
  });

  // --- Article Card Toggle ---
  const articleCards = document.querySelectorAll('.article-card');
  articleCards.forEach(card => {
    card.addEventListener('click', () => {

      card.classList.toggle('active'); 
    });
  });

  // --- Smooth Scroll for Anchors ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = anchor.getAttribute('href');
      if (target && target.startsWith('#')) {
        e.preventDefault();
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // close mobile menu on small screens
        if (window.innerWidth < 900) {
          mobileMenu.classList.remove('open');
          mobileToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // --- Accordion ---
const accButtons = document.querySelectorAll('.acc-button');

accButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement; // acc-item
    const isOpen = item.classList.contains('active');

    // Tutup semua item dulu
    document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('active'));

    // Toggle item yang diklik
    if (!isOpen) {
      item.classList.add('active');
    }
  });
});


  // --- Sticky Header Hide/Show on Scroll ---
  const header = document.querySelector('header');
  const headerHeight = header.offsetHeight;
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (currentScroll > lastScroll && currentScroll > headerHeight) {
      header.classList.add('hide');
    } else if (currentScroll < lastScroll) {
      header.classList.remove('hide');
    }

    lastScroll = Math.max(currentScroll, 0);
  });

  // --- Lucide Icons ---
  lucide.createIcons();
});
