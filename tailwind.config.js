/** @type {import('tailwindcss').Config} */
module.exports = {
  // 元サイトの構造・要素を引き継ぎつつ、レスポンシブ化したテンプレートを走査
  content: ['./index.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // 元サイトの配色をそのまま継承（サーモンピンク基調）
        kahoku: {
          pink: '#f0baab',        // ナビ見出し・ボーダーのアクセント色
          'pink-dark': '#e39c89', // ホバー/濃いアクセント
          bg: '#fdf3f1',          // ページ背景の淡いピンク
          hover: '#ff9999',       // リンクホバー色
          text: '#333333',        // 基本テキスト色
          green: '#7ac143',       // お知らせ見出しのグリーン
          'green-dark': '#5a9e2f',
        },
      },
      fontFamily: {
        // 日本語の可読性を優先したゴシック体スタック
        sans: [
          '"Hiragino Kaku Gothic ProN"',
          '"Hiragino Sans"',
          'Meiryo',
          '"Yu Gothic"',
          '"YuGothic"',
          '"MS PGothic"',
          'system-ui',
          'sans-serif',
        ],
      },
      maxWidth: {
        site: '1080px', // 元サイト(762px)を踏襲しつつPC向けに拡張
      },
    },
  },
  plugins: [],
};
