document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.splide');

  // スライダーがないページでは何もしない
  if (!slider) return;

  // Splideを初期化
  new Splide(slider, {
    type: 'fade',       // 横スライドじゃなくて、ふわっと切り替える
    rewind: true,       // 最後の写真のあと、最初に戻る
    autoplay: true,     // 自動再生
    interval: 4000,     // 4秒ごとに切り替え
    speed: 2000,        // 切り替えにかける時間（2秒）
    pauseOnHover: false,
    pauseOnFocus: false,
    arrows: false,      // 左右の矢印を表示しない
    pagination: false,  // ページ番号を表示しない
    drag: false         // スワイプ操作を無効にする
  }).mount();
});