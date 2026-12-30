// 2026-12-30: 「焼き鳥・鳥料理」を「焼き鳥」と「鳥料理」に分割
const fs=require('fs');const f=process.argv[2];let src=fs.readFileSync(f,'utf8');
const ctx={};new Function('ctx',src.replace(/const (\w)=/g,'ctx.$1=')+';')(ctx);
const TORI=['40005230','40003553','40045202','40024022','40048917','40041705','40061080','40020078','40037785','40065134','40025366','40069952','40065611'];
const G=ctx.G;if(G[5]!=='焼き鳥・鳥料理')throw 'G5';G[5]='焼き鳥';G.push('鳥料理');const ti=G.length-1;
let n=0;ctx.R.forEach(r=>{if(r[1]===5&&TORI.includes(r[5].split('/').pop())){r[1]=ti;n++}});
src=src.replace(/const G=\[[^\]]*\];/,'const G='+JSON.stringify(G)+';');
src=src.replace(/const R=\[[\s\S]*?\]\];/,()=>'const R=[\n'+ctx.R.map(r=>JSON.stringify(r)).join(',\n')+'];');
fs.writeFileSync(f,src);console.log({tori:n,yakitori:ctx.R.filter(r=>r[1]===5).length});
