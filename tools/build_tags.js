// シーンタグ T を data.js に書き込む（各地域の点数上位15店のみ・食べログ店舗ページから取得）
// 入力: "Rの添字(36進):タグ文字列|夜予算コード|昼予算コード" を ";" 区切り
//   予算コード: BANDS の添字を 'a'+i で表す（'-' は情報なし）。タグの意味は index.html の TL
// 使い方: node tools/build_tags.js tags.txt
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..');
const BANDS = [0.5, 1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 40, 50, 60];
const src = fs.readFileSync(path.join(dir, 'data.js'), 'utf8').replace(/\nconst T=.*$/s, '');
const ctx = {};
new Function('ctx', src.replace(/const (\w+)=/g, 'ctx.$1='))(ctx);
const R = ctx.R;
// 上位15店の検証用
const by = {};
R.forEach((r, i) => (by[r[2]] = by[r[2]] || []).push(i));
const sel = new Set();
Object.values(by).forEach(a => a.sort((x, y) => R[y][4] - R[x][4]).slice(0, 15).forEach(i => sel.add(i)));
const dec = c => (c === '-' || !c) ? -1 : BANDS[c.charCodeAt(0) - 97];
const T = {};
for (const s of fs.readFileSync(process.argv[2], 'utf8').trim().split(';')) {
  const [k, rest] = s.split(/:(.*)/s);
  const [t, b, l] = rest.split('|');
  T[parseInt(k, 36)] = [t, dec(b), dec(l)];
}
const keys = Object.keys(T).map(Number);
const notSel = keys.filter(i => !sel.has(i));
console.log('tags', keys.length, 'top15 set', sel.size, 'mismatch', notSel.length);
fs.writeFileSync(path.join(dir, 'data.js'), src.replace(/\s*$/, '') + '\nconst T=' + JSON.stringify(T) + ';\n');
