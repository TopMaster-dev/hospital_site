/* =========================================================================
   河北病院サイト — UI スクリプト
   ・スマートフォン/タブレット用オフキャンバスメニューの開閉
   ・ページ先頭へ戻るボタンの表示制御
   ========================================================================= */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    /* ---- オフキャンバスメニュー ---- */
    var toggle = document.getElementById('menu-toggle');
    var closeBtn = document.getElementById('menu-close');
    var menu = document.getElementById('mobile-menu');
    var overlay = document.getElementById('menu-overlay');

    function openMenu() {
      if (!menu || !overlay) return;
      menu.classList.remove('hidden', 'translate-x-full');
      overlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // 背面スクロールを固定
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      if (!menu || !overlay) return;
      menu.classList.add('translate-x-full');
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
      // スライドアウトのアニメーション後に非表示化
      window.setTimeout(function () {
        menu.classList.add('hidden');
      }, 300);
    }

    if (toggle) toggle.addEventListener('click', openMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // メニュー内リンクをタップしたら閉じる
    if (menu) {
      menu.addEventListener('click', function (e) {
        var link = e.target.closest('a');
        if (link) closeMenu();
      });
    }

    // Esc キーで閉じる
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu && !menu.classList.contains('hidden')) {
        closeMenu();
      }
    });

    // 画面幅がPCサイズに戻ったらメニューを確実に閉じる
    var mql = window.matchMedia('(min-width: 1024px)');
    var onChange = function (ev) {
      if (ev.matches) closeMenu();
    };
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
    } else if (mql.addListener) {
      mql.addListener(onChange); // 旧Safari等のフォールバック
    }

    /* ---- ページ先頭へ戻る ---- */
    var toTop = document.getElementById('to-top');
    if (toTop) {
      var updateToTop = function () {
        if (window.scrollY > 400) {
          toTop.classList.remove('hidden');
          toTop.classList.add('flex');
        } else {
          toTop.classList.add('hidden');
          toTop.classList.remove('flex');
        }
      };
      window.addEventListener('scroll', updateToTop, { passive: true });
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      updateToTop();
    }
  });
})();
