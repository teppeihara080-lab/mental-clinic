'use strict';

// ==========================================================================
// 初期化処理（機能ごとに上から順に呼び出す）
// ==========================================================================
initPageTop();
initMobileMenu();

/**
 * ページトップへ戻るボタンのスムーススクロール
 */
function initPageTop() {
  const pageTopBtn = document.getElementById('js-pagetop');
  // 対象ボタンが存在しないページでエラーが出ないよう早期リターン
  if (!pageTopBtn) return;

  pageTopBtn.addEventListener('click', (e) => {
    // aタグ本来の瞬時ジャンプやURL末尾の「#top」付与を防ぐ
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}

/**
 * スマホ用ハンバーガーメニューの開閉制御
 */
function initMobileMenu() {
  const menuBtn = document.querySelector('.menu-btn');
  const globalNav = document.querySelector('.global-nav');
  // ヘッダー構造が異なるページでも安全に動かせるよう早期リターン
  if (!menuBtn || !globalNav) return;

  const navLinks = document.querySelectorAll('.global-nav-list a');

  menuBtn.addEventListener('click', () => {
    // 状態を表す is-open クラスを付け外しし、見た目と表示制御はCSS側に任せる
    menuBtn.classList.toggle('is-open');
    globalNav.classList.toggle('is-open');
  });

  // ページ内リンク等で遷移した際にメニューが開きっぱなしにならないよう閉じる
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('is-open');
      globalNav.classList.remove('is-open');
    });
  });
}