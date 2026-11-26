"use strict";

// ページトップへ戻るボタンのスムーススクロール
const pageTopBtn = document.getElementById('js-pagetop');

if (pageTopBtn) {
  pageTopBtn.addEventListener('click', (e) => {
    e.preventDefault(); // 瞬時にジャンプするデフォルトの挙動を止める

    window.scrollTo({
      top: 0,
      behavior: 'smooth' // クリック時にスムーズにスクロールさせる
    });
  });
}

// ハンバーガーメニューの開閉
const menuBtn = document.querySelector('.menu-btn');
const globalNav = document.querySelector('.global-nav');
const navLinks = document.querySelectorAll('.global-nav-list a');

if (menuBtn && globalNav) {
  menuBtn.addEventListener('click', function() {
    // ボタンとナビに「is-open」クラスを付け外しする
    menuBtn.classList.toggle('is-open');
    globalNav.classList.toggle('is-open');
  });

  // スマホメニュー内のリンクをクリックした際、自動でメニューを閉じる
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('is-open');
      globalNav.classList.remove('is-open');
    });
  });
}