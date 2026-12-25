import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');
const template = fs.readFileSync(path.join(root, 'scripts/template.html'), 'utf8');
const source = ['privacy-content.js', 'map-url.js', 'site.js', 'redesign.js'].map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
const routes = [
  '/', '/事業案内/service1/', '/事業案内/service2/', '/事業案内/service3/',
  '/company/', '/access/', '/recruit/', '/contact/', '/info/', '/contact/info/',
  '/privacy-policy/', '/contact/privacy-policy/', '/2026/04/20/gw休業のお知らせ/', '/news/2026-gw/',
  '/2022/12/28/テスト投稿⑥/', '/news/renewal/'
];

const redirects = [
  ['事業案内', '/#services', '事業内容'],
  ['services', '/#services', '事業内容'],
  ['contact/question', '/#faq', 'よくある質問']
];

for (const [directory, destination, label] of redirects) {
  const redirect = `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <title>${label} | 有限会社丸富</title>
  <meta http-equiv="refresh" content="0;url=${destination}">
  <link rel="canonical" href="https://marutomi-t.co.jp/">
</head>
<body><a href="${destination}">${label}を見る</a></body>
</html>
`;
  fs.writeFileSync(path.join(root, directory, 'index.html'), redirect);
}

for (const route of routes) {
  const app = { innerHTML: '' };
  const document = {
    title: '',
    getElementById: () => app,
    querySelector: selector => selector === 'h1'
      ? { textContent: app.innerHTML.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '') ?? '' }
      : { addEventListener: () => {} }
  };
  vm.runInNewContext(source, { document, location: { pathname: route } }, { filename: 'site.js' });
  if (!app.innerHTML || app.innerHTML.includes('ページが見つかりません')) throw new Error(`Route missing: ${route}`);
  // An extra closing div moves the rest of the page outside the shared layout.
  const openingDivs = app.innerHTML.match(/<div\b/gi) ?? [];
  const closingDivs = app.innerHTML.match(/<\/div>/gi) ?? [];
  if (openingDivs.length !== closingDivs.length) {
    throw new Error(`Unbalanced div tags: ${route}`);
  }
  const html = template
    .replace('<div id="app"></div>', `<div id="app">${app.innerHTML}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${document.title}</title>`);
  const target = path.join(root, decodeURI(route), 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}
console.log(`Rendered ${routes.length} public routes.`);
