(function () {
  const topBar = document.getElementById('top-bar');
  const sections = document.querySelectorAll('.tab-section');
  const navLinks = document.querySelectorAll('.nav-hitbox');

  function updateScrollMargin() {
    const barHeight = topBar ? topBar.getBoundingClientRect().height : 0;
    sections.forEach((sec) => {
      sec.style.scrollMarginTop = barHeight + 'px';
    });
  }

  function scrollToTarget(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const barHeight = topBar ? topBar.getBoundingClientRect().height : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - barHeight;
    window.scrollTo({
      top: Math.max(0, Math.round(targetTop)),
      behavior: 'smooth',
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const targetId = href.slice(1);
      scrollToTarget(targetId);
      history.replaceState(null, '', href);
    });
  });

  window.addEventListener('resize', updateScrollMargin);
  window.addEventListener('load', updateScrollMargin);
  updateScrollMargin();
})();
