/* Graba cada tema de TEMAS en juego/sfx/mus_<tema>.mp3 (bucle continuo, volumen igualado). Uso: node tools/mus_graba.js parte partes */
const {open}=require('./lib.js'),fs=require('fs'),{execFileSync:x,spawnSync}=require('child_process');const SR=44100,PRE=.1,POS=.3;
(async()=>{const {b,p}=await open('http://localhost:8123/prueba.html');await p.goto('about:blank').catch(()=>0);await b.close();
const c=await require('playwright').chromium.launch(),q=await c.newPage();await q.goto('http://localhost:8123/sfx/zas.mp3').catch(()=>0);await q.goto('http://localhost:8123/en.js');
const src=fs.readFileSync('juego/prueba.html','utf8').split('\n'),i0=src.findIndex(l=>l.startsWith('const ESCL=')),i1=src.findIndex((l,i)=>i>i0&&l.startsWith('Object.assign(Snd,{bus:null')),fin=src.findIndex((l,i)=>i>i1&&/\}\}\}\);$/.test(l));
const code='const mf=n=>440*Math.pow(2,(n-69)/12);const Snd={};let S={},CUR;'+src.slice(i0,fin+1).join('\n')+'\n'+src.filter(l=>/^TEMAS\.\w+=/.test(l)).join('\n')+'\nwindow.Snd=Snd;window.TEMAS=TEMAS;';
await q.addScriptTag({content:code});const K=(await q.evaluate(()=>Object.keys(TEMAS))).filter((_,i)=>i%(+process.argv[3]||1)===(+process.argv[2]||0));
for(const k of K){const [T,b64]=await q.evaluate(async([k,SR])=>{const L=TEMAS[k].ms/1000,T=192*L,a=new OfflineAudioContext(1,Math.ceil((T+4)*SR),SR);Snd.ac=a;Snd.bus=null;Snd.nb=null;Snd.kind=k;Snd.m=a.destination;Snd.prep();for(let s=0;s<192;s++)Snd.paso(s,.02+s*L);const d=(await a.startRendering()).getChannelData(0),N=Math.round(T*SR),o=d.slice(Math.round(.02*SR),Math.round(.02*SR)+N);
 for(let i=0;i<d.length-N-.02*SR-1;i++)o[i]+=d[Math.round(.02*SR)+N+i]; /* la cola final entra en el principio */
 let s='';const u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return[T,btoa(s)]},[k,SR]);
 const r=Buffer.from(b64,'base64'),B=t=>Math.round(t*SR)*4,f='falta/mus/'+k+'.f32';fs.writeFileSync(f,Buffer.concat([r.subarray(r.length-B(PRE)),r,r.subarray(0,B(POS))]));
 const IN=['-f','f32le','-ar',''+SR,'-ac','1','-i',f],e=spawnSync('ffmpeg',['-hide_banner',...IN,'-af','ebur128=peak=sample','-f','null','-']).stderr.toString(),R=e.slice(e.lastIndexOf('Summary')),I=+R.match(/I:\s+(-?[\d.]+)/)[1],P=+R.match(/Peak:\s+(-?[\d.]+)/)[1];
 const g=-18-I;x('ffmpeg',['-v','error','-y',...IN,'-af',`volume=${g}dB,alimiter=limit=.85:attack=4:release=90:level=false`,'-c:a','libmp3lame','-b:a','64k','juego/sfx/mus_'+k+'.mp3']);fs.unlinkSync(f);console.log(k,T.toFixed(3)+'s',I+' LUFS pico',P,'ajuste',g.toFixed(1))}
await c.close()})()
