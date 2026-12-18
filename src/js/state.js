
const $=s=>document.getElementById(s),S=D.s,V=$('video'),A=$('audio'),esc=x=>String(x??'').replace(/[&<>"']/g,y=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[y])),time=t=>(String(Math.floor(t/60)).padStart(2,'0')+':'+(t%60).toFixed(2).padStart(5,'0')),num=n=>n.toLocaleString('zh-CN'),name=i=>S[i].name.replace(/^电棍：/,'');
const songs=Object.values(S).filter(s=>s.id!==143),allrows=Object.entries(D.rows).flatMap(([i,r])=>r.map((v,j)=>[+i,j,v]));
let mode='case',which=51,bounds=new Map(),loop=false,active=V,sel=0,playing='',recall=0;
const options=xs=>xs.map(x=>{let [id,t]=Array.isArray(x)?x:[x,x];return '<option value="'+esc(id)+'">'+esc(t)+'</option>'}).join('');
const ids=js=>js.map(j=>'<button class="source" data-raw="'+j+'" title="'+esc(D.ref[j][3])+'">♪ '+j+'　'+esc(D.ref[j][0])+'</button>').join('');
const item=(i,j)=>D.rows[i]?.[j];
