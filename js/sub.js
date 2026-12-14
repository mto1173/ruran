// ランチ・ディナーページ用のJS（defer で読み込む）

// ① コピーライトの年を、今の年に自動で書き換える
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ② 上に戻るボタン：少しスクロールしたら、ふわっと出す
const toTop = document.querySelector('.to-top');
if (toTop) {
  const toggleToTop = () => {
    toTop.classList.toggle('is-show', window.scrollY > 400);
  };
  window.addEventListener('scroll', toggleToTop, { passive: true });
  toggleToTop();
}

// ③ フッター：画面に入ったら、写真のゆっくり拡大を始める
const siteFooter = document.querySelector('.site-footer');
if (siteFooter && 'IntersectionObserver' in window) {
  const footerWatcher = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      siteFooter.classList.add('is-visible');
      footerWatcher.disconnect();
    }
  }, { threshold: 0.3 });
  footerWatcher.observe(siteFooter);
}