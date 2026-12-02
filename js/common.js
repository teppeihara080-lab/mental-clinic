'use strict';

// ==========================================================================
// 初期化処理（機能ごとに上から順に呼び出す）
// ==========================================================================
initPageTop();
initMobileMenu();
initHeaderScroll();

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

/**
 * スクロール方向に応じたヘッダーの自動表示・非表示
 * 下スクロール時は隠して表示領域を広げ、上スクロール時に再表示する
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  const globalNav = document.querySelector('.global-nav');
  const HIDE_THRESHOLD = 100; // ページ最上部付近では隠さないためのしきい値(px)
  const SCROLL_DELTA = 8;     // 数pxの揺れでチラつかないようにする遊び幅(px)
  let lastScrollY = window.scrollY;

  window.addEventListener(
    'scroll',
    () => {
      const currentScrollY = window.scrollY;

      // スマホのドロワーメニュー展開中は、閉じるボタンが消えないよう常に表示する
      if (globalNav && globalNav.classList.contains('is-open')) {
        header.classList.remove('is-hidden');
        lastScrollY = currentScrollY;
        return;
      }

      // ページ最上部付近（iOSのバウンスによる負の値を含む）では常に表示する
      if (currentScrollY <= HIDE_THRESHOLD) {
        header.classList.remove('is-hidden');
        lastScrollY = currentScrollY;
        return;
      }

      // わずかなスクロール量では切り替えず、チラつきを防ぐ
      if (Math.abs(currentScrollY - lastScrollY) < SCROLL_DELTA) return;

      if (currentScrollY > lastScrollY) {
        // 下方向へスクロール → ヘッダーを隠す
        header.classList.add('is-hidden');
      } else {
        // 上方向へスクロール → ヘッダーを再表示する
        header.classList.remove('is-hidden');
      }

      lastScrollY = currentScrollY;
    },
    { passive: true }
  );
}