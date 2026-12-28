const fs=require('fs'),ac=require('acorn'),wk=require('acorn-walk');
const html=fs.readFileSync('../juego/index.html','utf8');const S=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.length>50);
const out=new Map();let n=0;
// arma texto con huecos {} a partir de literales, plantillas y sumas
const arma=x=>x.type==='Literal'?String(x.value):x.type==='TemplateLiteral'?x.quasis.map((q,i)=>q.value.cooked+(i<x.expressions.length?'\u0001':'')).join(''):x.type==='BinaryExpression'&&x.operator==='+'?arma(x.left)+arma(x.right):'\u0001';
const esTxt=x=>x.type==='TemplateLiteral'||(x.type==='Literal'&&typeof x.value==='string')||(x.type==='BinaryExpression'&&x.operator==='+'&&(esTxt(x.left)||esTxt(x.right)));
const add=(s,pos)=>{for(let q of s.split(/<[^>]*>/)){q=q.replace(/\s+/g,' ').trim();if(!/[A-Za-zÁÉÍÓÚÑáéíóúñ]{2}/.test(q.replace(/\u0001/g,'')))continue;if(!out.has(q))out.set(q,pos)}
 for(const m of s.matchAll(/(?:aria-label|title|alt|placeholder)="([^"]+)"/g))if(/[a-z]{2}/i.test(m[1])&&!out.has(m[1]))out.set(m[1],pos)};
for(const s of S){const t=ac.parse(s,{ecmaVersion:2023});const visto=new Set();wk.fullAncestor(t,(x,_,anc)=>{if(!esTxt(x))return;const p=anc[anc.length-2];if(p&&p.type==='BinaryExpression'&&p.operator==='+'&&esTxt(p))return;if(p&&p.type==='Property'&&p.key===x&&!p.computed)return;if(p&&p.type==='MemberExpression')return;if(p&&p.type==='TaggedTemplateExpression')return;add(arma(x),x.start)})}
add(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,''),-1);
const L=[...out].sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
const cod=q=>/^[#.\w\-:\/\[\]=",>()*%+\u0001 ]*$/.test(q)&&!/^[A-ZÁÉÍÓÚ][a-záéíóúñ]+( |$)/.test(q)&&!/ (de|la|el|que|y|a|en|un|con|por|al|se|tu|no|del|los|las) /.test(' '+q+' ')||/\b(var|rgba?|gl_|vec[234]|uniform|linear-gradient|px|function|atl:\d|img\/)\b|[{};]|https?:/.test(q);
const A=L.filter(q=>!cod(q)),B=L.filter(cod);fs.writeFileSync('es.json',JSON.stringify(A,null,0));fs.writeFileSync('descartado.txt',B.map(x=>x.slice(0,120).replace(/\u0001/g,'{}')).join('\n'));
console.log(A.length,'textos',A.join(' ').split(' ').length,'palabras',A.join('').length,'car;',B.length,'descartados');
