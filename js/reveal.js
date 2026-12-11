// スクロールで「ふわっと」表示する係（見張り番）
const targets = document.querySelectorAll('.reveal');
targets.forEach((el) => el.classList.add('reveal-init'));

const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      watcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.35, rootMargin: '0px 0px -15% 0px' });


requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    targets.forEach((el) => watcher.observe(el));
  });
});