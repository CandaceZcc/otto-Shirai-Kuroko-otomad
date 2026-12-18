
const $=s=>document.getElementById(s),S=D.s,V=$('video'),A=$('audio'),esc=x=>String(x??'').replace(/[&<>"']/g,y=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[y])),time=t=>(String(Math.floor(t/60)).padStart(2,'0')+':'+(t%60).toFixed(2).padStart(5,'0')),num=n=>n.toLocaleString('zh-CN'),name=i=>S[i].name.replace(/^电棍：/,'');
const songs=Object.values(S).filter(s=>s.id!==143),allrows=Object.entries(D.rows).flatMap(([i,r])=>r.map((v,j)=>[+i,j,v]));
let mode='case',which=51,bounds=new Map(),loop=false,active=V,sel=0,playing='',recall=0;
const options=xs=>xs.map(x=>{let [id,t]=Array.isArray(x)?x:[x,x];return '<option value="'+esc(id)+'">'+esc(t)+'</option>'}).join('');
const ids=js=>js.map(j=>'<button class="source" data-raw="'+j+'" title="'+esc(D.ref[j][3])+'">♪ '+j+'　'+esc(D.ref[j][0])+'</button>').join('');
const item=(i,j)=>D.rows[i]?.[j];
$('stats').innerHTML=[[D.l.length,'技法对照'],['69','音乐投稿'], [num(D.n),'听辨选段'],[num(Object.keys(D.ref).length),'原声试听']].map(([x,y])=>'<div><b>'+x+'</b><span>'+y+'</span></div>').join('');
V.volume=.52;A.volume=.52;
let rawId=0,peaks=null,signature=0,painted='',miniAway=false,focusClip=null,continuous=false,playingRange=null;
const tick=$('seek'),canvas=$('wave'),ctx=canvas.getContext('2d');
const clock=t=>time(Math.max(0,Math.round(t*100)/100));
const mediaState=m=>!m.paused&&!m.ended;
const label=(m)=>mediaState(m)?'暂停':m===V?'听 A':'听 B';
function updateMini(){
 $('mini').hidden=!(miniAway&&window.matchMedia('(max-width:950px)').matches)
 $('miniLoop').hidden=videoMode;$('miniA').textContent=videoMode?'看 A':label(V);$('miniB').textContent=label(A);$('miniB').disabled=!rawId
 $('up').textContent=(active===A&&rawId?'B · '+D.ref[rawId][0]:'A · '+name(which))
 $('miniLoop').classList.toggle('on',loop)
 $('play').textContent=pending.get(V)?.play?'…':mediaState(V)?'Ⅱ':'▶';$('play').setAttribute('aria-label',mediaState(V)?'暂停投稿片段':'播放投稿片段')
}
new IntersectionObserver(([x])=>{miniAway=x.boundingClientRect.bottom<1;updateMini()},{threshold:[0,.01]}).observe(document.querySelector('.monitor'))
$('up').onclick=()=>document.querySelector('.monitor').scrollIntoView({behavior:'smooth',block:'start'})
window.addEventListener('resize',()=>{painted='';updateMini();paint()})
function paint(){
 if(!bounds.has(V)||videoMode)return
 const [a,b]=bounds.get(V),span=b-a,t=Math.min(b,Math.max(a,pending.get(V)?.pos??(V.currentTime||a))),v=Math.max(0,Math.min(1,(t-a)/(span||1)));
 const w=canvas.clientWidth,h=canvas.clientHeight,key=w+':'+h+':'+Math.round(w*v)
 if(key===painted&&!mediaState(V))return
 tick.value=Math.round(10000*v)
 $('counter').textContent=clock(t+S[which].a)
 if(key===painted||!w||!h)return
 painted=key
 const dpr=Math.min(2,window.devicePixelRatio||1)
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
 const s=S[which],center=h/2,n=Math.floor(w/4),length=peaks?.length||0
 const step=length/(s.b-s.a)
 for(let x=0;x<n;x++){
  const p=(x+.5)/n,l=Math.floor((a+span*x/n)*step),r=Math.ceil((a+span*(x+1)/n)*step)
  let vol=1
  for(let k=l;k<r&&k<length;k++)vol=Math.max(vol,peaks[k]||1)
  const height=Math.max(3,vol/255*(h-10))
  ctx.fillStyle=p<=v?'#00A1D6':'#9EDFF6'
  ctx.fillRect(x*4+1,center-height/2,2.5,height)
 }
 ctx.fillStyle='#FB7299';ctx.fillRect(Math.min(w-2,w*v),1,2,h-2)
}
tick.oninput=()=>{const [a,b]=bounds.get(V);const pos=a+Number(tick.value)/1e4*(b-a)
 if(pending.has(V)&&reel)cue(which,a,b,pending.get(V).play,pos)
 else V.currentTime=pos
 paint()}
function setSpeed(m){m.playbackRate=Number($('rate').value)}
function playNow(m){
 if(!bounds.has(m))return
 if(pending.has(m)){pending.get(m).play=true;if(m===V&&reel?.deferred)wholeMovie(reel);updateMini();return}
 if(m===V&&reel?.failed){selectVideo(...focusClip);return}
 if(!m.hasAttribute('src')){if(m===V)selectVideo(...focusClip);else selectMedia(m,m.dataset.path,...bounds.get(m),true);return}
 const [a,b]=bounds.get(m)
 if(m.currentTime>=b-.012||m.currentTime<a-.015)m.currentTime=a
 setSpeed(m)
 m.play().catch(e=>{if(e.name!=='AbortError')$('msg').textContent='请再点一次播放。若浏览器无法解码，可从上方打开 B 站原片或单独听原声。'})
}
let videoMode=false
const pending=new WeakMap(),assets=new Map()
function clearFrame(){
 $('bili').replaceChildren()
 $('restartFilm').textContent='从选段看'
}
function openFilm(autoplay=true){
 if(!focusClip)return
 const [i,a,b]=focusClip,s=S[i]
 pending.delete(V);V.pause();stopAudio(A)
 const p=new URL(s.web).searchParams.get('p')||'1'
 const frame=document.createElement('iframe')
 frame.title=s.name+' · B 站原片'
 frame.allow='autoplay; fullscreen; picture-in-picture'
 frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src='https://player.bilibili.com/player.html?'+new URLSearchParams({bvid:s.bv,...(s.cid?{aid:s.aid,cid:s.cid}:{p}),t:Math.floor(a),autoplay:autoplay?1:0,danmaku:0,muted:0})
 $('bili').replaceChildren(frame)
 $('restartFilm').textContent='从头看此段'
 $('filmAt').textContent='定位 '+clock(a)+' · 视频将继续播放'
 $('monitor').scrollIntoView({block:'nearest'})
 updateMini()
}
function viewMode(video,play=true){
 videoMode=video
 $('audioOpt').setAttribute('aria-pressed',String(!video))
 $('filmOpt').setAttribute('aria-pressed',String(video))
 $('film').hidden=!video;$('sound').hidden=video
 if(video)openFilm(play)
 else{clearFrame();if(focusClip)selectVideo(...focusClip,play)}
}
$('audioOpt').onclick=()=>{if(videoMode)viewMode(false,false)}
$('filmOpt').onclick=()=>{if(!videoMode||!$('bili').childElementCount)viewMode(true)}
$('restartFilm').onclick=()=>openFilm()
async function getBytes(path){
 const r=await fetch(path,{priority:'low'})
 if(!r.ok)throw Error(r.status)
 return r.arrayBuffer()
}
async function clipAsset(path){
 return new Blob([await getBytes(path)],{type:'audio/mpeg'})
}
function assetURL(path){
 let p=assets.get(path)
 if(p)assets.delete(path)
 else p=clipAsset(path).then(blob=>URL.createObjectURL(blob)).catch(err=>{assets.delete(path);throw err})
 assets.set(path,p)
 if(assets.size>12){
  const key=[...assets.keys()].find(k=>k!==V.dataset.path&&k!==A.dataset.path)
  if(key){assets.get(key).then(u=>URL.revokeObjectURL(u)).catch(()=>{});assets.delete(key)}
 }
 return p
}
function stopAudio(m){
 const job=pending.get(m)
 if(job)job.play=false
 m.pause()
}
function selectMedia(m,url,a,b,play){
 if(m===V||play){stopAudio(m===V?A:V);active=m}
 if(m===A&&play&&videoMode)clearFrame()
 m.pause();bounds.set(m,[a,b]);if(m===V)painted=""
 const job={play};pending.set(m,job)
 if(m.dataset.path!==url||m.error){
  if(m===V){$('loading').hidden=false;$('loading').textContent='正在载入选段…'}
  m.removeAttribute('src');m.load();m.dataset.path=url
 }
 const apply=src=>{
  if(pending.get(m)!==job)return
  pending.delete(m)
  if(m.getAttribute('src')!==src)m.src=src
  m.currentTime=a;setSpeed(m)
  if(job.play)playNow(m)
  updateMini()
 }
 if(m.hasAttribute('src'))apply(m.getAttribute('src'))
 else (play?Promise.resolve():afterPicture).then(()=>{
  if(pending.get(m)===job)return assetURL(url).then(apply)
 }).catch(()=>{
  if(pending.get(m)!==job)return
  pending.delete(m);if(m===V)$('loading').textContent='载入失败，点重听重试';$('msg').textContent='试听未载入，请重试或打开 B 站原片。';updateMini()
 })
 updateMini()
}

function selectVideo(i,a,b,play=true,keep=false,external=false){
 const s=S[i]
 if(!s)return
 if(!s.audio){if(play)window.open(s.web+'&t='+Math.floor(a),'_blank','noopener');return}
 a=Math.max(a,s.a);b=Math.min(b,s.b)
 if(!Number.isFinite(a+b)||b<=a)return
 if(play&&matchMedia('(min-width:951px)').matches)document.querySelector('aside').scrollTop=0
 const change=which!==i||!peaks
 if(!keep){focusClip=[i,a,b];continuous=false}
 $('cont').classList.toggle('on',continuous)
 $('cont').textContent=continuous?'回片段':'连续听'
 which=i;$('head').textContent=s.name;$('head').title=s.name
 $('web').href=s.web+'&t='+Math.floor(a)
 $('now').textContent=clock(a)+' – '+clock(b)+'　·　'+(b-a).toFixed(2)+' 秒'
 if(external){viewMode(true,false);return}
 if(videoMode){
  videoMode=false;clearFrame();$('audioOpt').setAttribute('aria-pressed','true');$('filmOpt').setAttribute('aria-pressed','false')
  $('film').hidden=true;$('sound').hidden=false
 }
 cue(i,a-s.a,b-s.a,play,keep?Math.max(a-s.a,Math.min(V.currentTime,b-s.a)):a-s.a)
 if(change){
  const id=++signature;peaks=null
  afterPicture.then(()=>id===signature?fetch('peaks/'+i+'.txt',{priority:'low'}).then(r=>r.text()):null).then(t=>{if(t&&id===signature){peaks=Uint8Array.from(atob(t.trim()),ch=>ch.charCodeAt(0));painted='';paint()}}).catch(()=>{})
 }
 painted='';paint()
}
function source(j,a=0,b=0,play=true){
 if(!D.ref[j])return
 const [n,url,d,path]=D.ref[j]
 b=Math.min(d,b||d)
 if(a>=b||a<0)return
 rawId=j;$('sample').textContent=j+'　'+n;$('path').href=url;$('sample').title=path;$('audio').hidden=false
 $('msg').textContent=j===6012?'两处原话摘录，先听「塔姆必死」，再听「剑魔有闪」。':'原声 '+clock(a)+' – '+clock(b)+'　·　'+(b<d||a?'限定片段':'完整素材')+'　·　点重听回到 A'
 selectMedia(A,url,a,b,play)
}
function clearSource(){
 rawId=0;pending.delete(A);A.pause();A.removeAttribute('src');A.load();bounds.delete(A);$('path').removeAttribute('href');$('audio').hidden=true;$('sample').textContent='未指定原声';$('msg').textContent='点选素材编号即可对照。';updateMini()
}
function watch(m){
 if(!mediaState(m)||!bounds.has(m))return
 const [a,b]=bounds.get(m)
 if(m.currentTime>=b-.005){if(loop){m.currentTime=a}else{m.pause();if(b<m.duration&&Math.abs(m.currentTime-b)>.001)m.currentTime=b}}
}
function frame(){
 if(mediaState(V)){watch(V);paint()}
 if(mediaState(A))watch(A)
 if(mediaState(A)||mediaState(V))playingRange=requestAnimationFrame(frame);else playingRange=null
}
for(const m of [V,A]){
 m.onplay=()=>{if(m===A&&videoMode)clearFrame();active=m;stopAudio(m===V?A:V)
  let [a,b]=bounds.get(m)||[0,Infinity]
  if(m.currentTime>=b-.008||m.currentTime<a-.03)m.currentTime=a
  setSpeed(m);updateMini();if(!playingRange)playingRange=requestAnimationFrame(frame)
 }
 m.onpause=updateMini
 m.ontimeupdate=()=>{watch(m);if(m===V)paint()}
 m.onended=()=>{if(loop&&bounds.has(m)){m.currentTime=bounds.get(m)[0];playNow(m)}}
 m.onerror=()=>{if(m===A&&m.hasAttribute('src'))$('msg').textContent='音频未载入。请重试，或点上方链接打开原片。'}
}
V.onloadedmetadata=()=>{painted='';paint()}
V.onloadeddata=()=>{$('loading').hidden=V.videoWidth>0;if(!V.videoWidth)$('loading').textContent='画面暂不可用，正在使用音频'}
V.onwaiting=()=>{if(V.readyState<2&&!V.videoWidth)$('loading').hidden=false}
V.onplaying=()=>{if(V.videoWidth)$('loading').hidden=true}
V.onseeked=paint
$('play').onclick=$('miniA').onclick=()=>{
 if(videoMode){openFilm();return}
 if(pending.get(V)?.play){pending.get(V).play=false;updateMini();return}
 V.paused?playNow(V):V.pause()
}
$('miniB').onclick=()=>{if(videoMode)clearFrame();A.paused?playNow(A):A.pause()}
$('again').onclick=()=>{if(focusClip)selectVideo(...focusClip)}
$('loop').onclick=$('miniLoop').onclick=()=>{loop=!loop;$('loop').classList.toggle('on',loop);$('loop').setAttribute('aria-pressed',String(loop));$('loop').textContent=loop?'循环中':'循环';updateMini()}
$('cont').onclick=()=>{if(!focusClip||pending.has(V))return;if(continuous){selectVideo(...focusClip);return}
 continuous=true
 selectVideo(which,focusClip[1],S[which].b,true,true)
}
$('rate').onchange=()=>{setSpeed(V);setSpeed(A)}
$('toSong').onclick=()=>page('line',which)
const syncBtn=$('share')
syncBtn.onclick=async()=>{
 const [i,a,b]=focusClip
 const u=new URL(shareURL(''))
 const p=new URLSearchParams({i,a,b})
 if(rawId&&bounds.has(A)){p.set('ref',rawId);p.set('x',bounds.get(A)[0]);p.set('y',bounds.get(A)[1])}
 if(videoMode)p.set('view','video');if(mode==='freq')p.set('tab','freq');u.search=p.toString()
 try{await navigator.clipboard.writeText(u.href);syncBtn.textContent='链接已复制';setTimeout(()=>syncBtn.textContent='复制片段链接',1800)}
 catch{window.prompt('复制片段链接',u.href)}
}
function files(){
 heading('下载研究资料','整包包含 4 份笔记和 32 份 CSV，含技法对照、原声编号索引和逐句听辨。也可单独下载下方文件。表中时间从投稿起点算起，素材编号沿用原库编号。')
 $('filters').innerHTML='<div class="tools"><a href="files/research.zip" download="白井嘿子调音研究资料.zip" class="download">下载全部文档与数据</a>'+search('查找表格或笔记')+'</div>'
 const draw=()=>{
  const q=$('search').value.toLowerCase().trim()
  $('list').innerHTML=D.downloads.filter(([n])=>n.toLowerCase().includes(q)).map(([n,url,c])=>'<div class="file"><a href="'+url+'" download="'+esc(n)+'">'+esc(n)+'</a><small>'+(c?num(c)+' 行':'Markdown')+'</small></div>').join('')||'<p>未找到该文件。</p>'
 }
 $('search').oninput=draw;draw()
}

function note(s,h,n,refs=[],orig=''){
 $('meta').innerHTML='<p><b>屏幕</b>'+esc(s)+'</p><p><b>实听</b>'+esc(h||'尚未逐字核音')+'</p>'+(orig?'<p class="note">'+esc(orig)+'</p>':'')+'<div class="tags">'+ids(refs)+'</div><p class="note">'+esc(n)+'</p>';
}
function marked(el){document.querySelectorAll('.jump.on,.entry.selected').forEach(b=>b.classList.remove('on','selected'));if(!el)return;if(el.classList.contains('jump'))el.classList.add('on');el.closest('.entry')?.classList.add('selected')}
function listen(i,k,focus){
 let [a,b,s,h,refs,n,orig]=item(i,k);selectVideo(i,a,b);note(s,h,n,refs,orig);if(refs.length)source(refs.includes(focus)?focus:refs[0],0,0,false);else clearSource()
}
function lecture(p,k,play=true){
 let [topic,title,txt,links]=D.l[p],[i,a,b,caption]=links[k];
 if(i<0){if(sel!==p||!links.some(v=>v[0]===which&&v[1]===focusClip?.[1])){const start=D.l[p][3].findIndex(v=>v[0]>0);if(start>=0)lecture(p,start,false)}source(-i,a,b)}else{sel=p;selectVideo(i,a,b,play);$('meta').innerHTML='<div class="kicker">'+esc(topic)+'</div><h3>'+esc(title)+'</h3><p class="note">'+esc(caption)+'　·　'+a.toFixed(2)+'–'+b.toFixed(2)+' 秒</p><div class="tags">'+links.map(([q,x,y,z],l)=>q<0?'<button class="source" data-case="'+p+','+l+'">♪ '+esc(z)+'</button>':'').join('')+'<button data-open="'+i+'">逐句查看</button></div>';let ref=links.find(l=>l[0]<0);if(p===1&&k===4)ref=links[1];if(p===1&&k===5)ref=links[3];if(p===2&&i===16)ref=links[4];if(p===6)ref=links[1];if(p===13&&i===50)ref=links[4];if(p===13&&i===75)ref=links[6];if(ref)source(-ref[0],ref[1],ref[2],false);else if(p===0&&k<=2){let r=[[7474,.66,2.86],[7900,0,0],[6433,8,14.18]][k];source(...r,false)}else clearSource()}
}
function heading(t,d){$('title').textContent=t;$('desc').textContent=d;$('count').textContent='';$('filters').innerHTML=''}
const yfilter=()=>'<select id="year" aria-label="年份">'+options([['','所有年份'],2022,2023,2024,2025,2026,2021])+'</select>';
const search=hint=>'<input type="search" id="search" placeholder="'+hint+'" aria-label="'+hint+'">';
const groups=[['all','全部投稿'],['current','2022–26 音乐'],['主榜','去重主榜'],['rep','评论 16 首'],['long','长投稿正片'],['mel','合集 1'],['对白对照','手调对白'],['去重复用','合辑与重投'],['其他','其他类型']];
const group=(s,g)=>g==='all'||g==='current'&&['主榜','去重复用'].includes(s.group)||g==='rep'&&s.rep||g==='long'&&[3,50,55,61,72,75].includes(s.id)||g==='mel'&&s.kind==='合集 1'||g===s.group;
const lessonIndex=D.l.map(([tag,title,txt,links,tip],i)=>({
 i,tag,words:[tag,title,txt,tip,...links.flatMap(([id,a,b,c])=>[c,id<0?-id:S[id].bv,id<0?D.ref[-id][0]:name(id)])].join(' ').toLowerCase()
}))
let lastLessonJump='0,0'
function cases(t='全部',pin=-1){
 const keep=$('filters').querySelector('#lessonQuery')?.value||''
 const topics=['全部','三曲合辑','核对来源','整句移调','字头与尾音','人声器乐','声部与节奏','拼词与留白','谐音填词']
 $('filters').innerHTML='<div class="casefind"><input id="lessonQuery" type="search" aria-label="搜索技法" placeholder="搜曲名、唱词、素材号或剪法"><a href="files/techniques.csv" download="技法对照.csv">下载对照表</a></div><div class="tabs lessons">'+topics.map(l=>'<button class="'+(t===l?'on':'')+'" data-topic="'+l+'">'+l+' <small>'+(l==='全部'?D.l.length:D.l.filter(r=>r[0]===l).length)+'</small></button>').join('')+'</div>'
 const input=$('lessonQuery')
 input.value=keep
 const draw=()=>{
  const terms=input.value.toLowerCase().trim().split(/\s+/)
  const show=lessonIndex.filter(x=>(t==='全部'||t===x.tag)&&terms.every(q=>x.words.includes(q)))
  const ids=show.map(x=>x.i)
  const front=pin>=0?[pin]:t==='全部'&&!input.value?[0,23,1,26,10]:[]
  const order=[...new Set([...front.filter(i=>ids.includes(i)),...ids])]
  const pieces=show.flatMap(({i})=>D.l[i][3])
  const hits=new Set(pieces.map(r=>r[0]).filter(j=>D.primary.includes(j)))
  $('count').textContent=ids.length+' 组对照　·　'+pieces.length+' 个选段　·　覆盖主榜 '+hits.size+' / '+D.primary.length+' 首'
  $('list').innerHTML=order.map(i=>{
   const [tag,title,txt,links,tip]=D.l[i]
   return '<article class="card lesson" id="lesson-'+(i+1)+'"><div class="lessonbar"><div class="eyebrow">'+esc(tag)+'</div><button class="copycase" data-copy="'+(i+1)+'" title="复制这组对照的分享链接">分享本组</button></div><h3>'+esc(title)+'</h3><p>'+esc(txt)+'</p><div class="flex">'+links.map(([id,a,b,c],k)=>'<button class="jump '+(id<0?'source ':'')+(lastLessonJump===i+','+k?'on':'')+'" data-case="'+i+','+k+'"><span class="times">'+(id<0?'♪ '+(-id):time(a))+'</span>　'+esc(c)+'</button>').join('')+'</div><details class="recipe" '+(pin===i?'open':'')+'><summary>在 VEGAS 里试剪</summary><p>'+esc(tip)+'</p></details></article>'
  }).join('')||'<p class="banner">没有匹配的对照。可清空关键词或切到「全部」。</p>'
 }
 input.oninput=draw;draw()
}
async function copyCase(el){
 const u=new URL(shareURL('case='+el.dataset.copy))
 try{await navigator.clipboard.writeText(u.href);el.textContent='已复制';setTimeout(()=>el.textContent='分享本组',1400)}
 catch{window.prompt('复制这组对照的链接',u.href)}
}
function openCase(n,k){
 page('case')
 const links=D.l[n][3]
 if(!links[k])k=links.findIndex(r=>r[0]>0)
 const a=links[k][0]>0?k:links.findIndex(r=>r[0]>0)
 lecture(n,a,false)
 if(a!==k){const [id,x,y]=links[k];source(-id,x,y,false)}
 lastLessonJump=n+','+k;cases('全部',n)
}


function showIndex(){
 const g=$('grp').value,y=$('year').value,q=$('search').value.trim().toLowerCase(),sort=$('sort').value;
 let s=songs.filter(x=>group(x,g)&&x.date.startsWith(y)&&[x.name,x.num,x.bv,x.note,x.kind].join(' ').toLowerCase().includes(q));
 s.sort((a,b)=>sort==='date'?b.date.localeCompare(a.date):b[sort]-a[sort]);
 $('count').textContent=s.length+' 条投稿　·　封面标注投稿总时长，点封面从正片播放，点标题查看逐句听辨';
 $('list').innerHTML=s.map((m,k)=>'<div class="song"><span class="times">'+String(k+1).padStart(2,'0')+'</span><button class="thumb" data-full="'+m.id+'" aria-label="播放 '+esc(m.name)+'"><img width="160" height="90" loading="lazy" src="covers/'+m.id+'.webp" alt=""><span>'+time(m.total).split('.')[0]+'</span></button><div><button class="bare" data-open="'+m.id+'">'+esc(m.name)+'</button> '+(m.rep?'<span class="badge">代表作</span>':'')+'<small>'+m.date+'　'+num(m.play)+' 播放　'+m.kind+'　'+m.status+' · '+m.num+'</small>'+(m.note?'<small>'+esc(m.note)+'</small>':'')+(m.id===43?'<button class="bare" data-open="143">↳ P2 万圣节 dlc</button>':'')+'</div><button class="action" data-full="'+m.id+'">▶ '+(m.audio?(m.a?time(m.a).slice(0,5):m.id===79?'00:42':'听正片'):'B 站')+'</button></div>').join('');
}
function lines(i=0,q=''){
 heading('屏幕字和唱词，逐句对照','时间按投稿起点。点时间听成片，素材号是原声候选。无字处按听感分段，静音和不确定的音节保留原标记。');
 let opts=Object.values(S).sort((a,b)=>a.rank-b.rank);
 $('filters').innerHTML='<div class="tools"><select aria-label="查看曲目" id="pick">'+options([[0,'跨作品搜索'],...opts.map(m=>[m.id,m.num+' '+m.name])])+'</select>'+search('搜字幕、唱词、素材号')+'</div>';
 $('pick').value=i;$('search').value=q;
 const draw=()=>{
 let pick=+$('pick').value,t=$('search').value.trim().toLowerCase();
 let rows=allrows.filter(([z,j,r])=>(!pick||z===pick)&&(!t||[...r.slice(2),name(z),...r[4].map(n=>D.ref[n][0])].join(' ').toLowerCase().includes(t)));
 $('count').textContent=rows.length+' 段　'+(pick?S[pick].note:'跨作品结果包含合辑和 2021 年补充读屏，主榜另行去重。');
 let out=pick?'<div class="flex"><button data-full="'+pick+'">'+(S[pick].audio?'▶ 从正片听':'B 站看原片')+'</button><a href="'+S[pick].web+'&t='+Math.floor(S[pick].a)+'" target="_blank">原投稿</a><small>'+S[pick].date+'　'+S[pick].kind+'　'+S[pick].status+'</small></div>':'';
 if(pick===51||pick===11)out+='<p class="intro">字幕及听辨取自相应单投，已按录音位置映射到本片。</p>';if(pick===51)out+='<div class="banner tags"><button data-ch="0">女王</button><button data-ch="83.832">我的费脊背</button><button data-ch="252.634">乱舞春秋</button></div>';
 if(!rows.length)out+='<div class="banner">'+(pick&&!t?'此条仅收录原投稿，可到 B 站观看。':'没有匹配的听辨段，请换个关键词。')+'</div>';const add=(from)=>{let end=Math.min(from+100,rows.length);let html=rows.slice(from,end).map(([z,j,[a,b,s,h,refs,n,orig]])=>'<div class="entry"><button class="peek times" data-line="'+z+','+j+'">'+time(a)+'<br><small>'+(b-a).toFixed(2)+' s</small></button><div>'+(!pick?'<button class="badge" data-open="'+z+'">'+esc(name(z))+'</button>':'')+'<p class="soft">屏幕　'+esc(s)+'</p><p class="maintext">'+esc(h||'自动读屏，未核音')+'</p>'+(orig&&z===80&&a===59.52?'<p class="long">'+esc(orig)+'</p>':'')+'<p class="soft">'+esc(n)+'</p><div class="tags">'+ids(refs)+'</div></div></div>').join('');$('list').insertAdjacentHTML('beforeend',html);if(end<rows.length){let el=document.createElement('button');el.textContent='继续显示 · 还有 '+(rows.length-end)+' 段';el.onclick=()=>{el.remove();add(end)};$('list').appendChild(el)}};
 $('list').innerHTML=out;add(0);
 };
 $('pick').onchange=()=>{$('search').value='';draw()};$('search').oninput=draw;draw()
}
function stats(){
 const q=$('search').value.trim().toLowerCase(),y=$('year').value;
 const a=D.rk.map((k,id)=>{let songs=Object.entries(D.f[k]).filter(([i])=>S[i].date.startsWith(y)),js=[...new Set(songs.flatMap(([i,r])=>r.flatMap(v=>v[2])))];return {k,id,songs,js,n:songs.reduce((n,[i,r])=>n+r.length,0)}}).filter(({k,js,songs})=>songs.length&&[k,...js,...js.map(n=>D.ref[n][0])].join(' ').toLowerCase().includes(q)).sort((a,b)=>b.songs.length-a.songs.length||b.n-a.n);
 let den=D.primary.filter(i=>S[i].date.startsWith(y)).length;$('count').textContent=den+' 条去重样本　/　'+a.length+' 组。点曲名查看听辨，点时间播放片段，点粉色编号听原声。';
 $('list').innerHTML=a.map(({k,songs,js,n},j)=>'<article class="card"><div class="eyebrow">'+(j+1)+'　/　'+songs.length+' 条　·　'+n+' 段</div><h3>'+esc(k)+'</h3><div class="meter"><i style="display:block;width:'+100*songs.length/den+'%"></i></div><div class="tags">'+ids(js)+'</div><details '+(j<2?'open':'')+'><summary>查看 '+songs.length+' 条中的所有落点</summary>'+songs.map(([i,r])=>'<div class="flex" style="margin:6px 0"><button class="jump" data-open="'+i+'">'+esc(name(i))+'</button>'+r.map(([t,b,hit])=>'<button class="times jump" data-ref="'+hit[0]+'" data-line="'+i+','+D.rows[i].findIndex(v=>v[0]===t)+'">'+time(t)+'</button>').join('')+'</div>').join('')+'</details></article>').join('')
}
function compare(){
 const v=$('relation').value,q=$('search').value.toLowerCase().trim()
 const rev=v!=='长短切片'
 const entry=(j,k,a,b,score,label)=>{
   const hit=Object.values(D.f).flatMap(g=>Object.entries(g).flatMap(([i,rows])=>rows.filter(r=>r[2].includes(j)).map(r=>[i,D.rows[i].findIndex(y=>y[0]===r[0]),r[0]])))
   const links=hit.map(([i,n,t])=>'<button class="jump" data-line="'+i+','+n+'">'+esc(name(i))+' '+time(t)+'</button>').join('')
   return '<article class="card"><div class="eyebrow">'+j+'　/　'+(k===30?'正唱位置':'长版 '+k)+'　'+time(a)+' — '+time(b)+'　·　波形相关 '+score.toFixed(3)+'</div><h3>'+esc(label)+'</h3><div class="intro">'+esc(D.ref[j][0])+'　←　'+esc(D.ref[k][0])+'</div><div class="flex"><button class="source" data-window="'+k+','+a+','+b+'">♪ '+k+'　'+(k===30?'正向原唱':'长版中的这一截')+'</button><button class="source" data-raw="'+j+'">♪ '+j+'　'+(rev?'对应文件':'短版')+'</button></div>'+(hit.length?'<details open style="margin-top:8px"><summary>查到 '+hit.length+' 处候选用法</summary><div class="tags" style="padding-top:6px">'+links+'</div></details>':'')+'</article>'
 }
 const order=[9047,9051,9044,9049,7900,9043,9045,9048,9050,9046,8789,9753,6104,7883]
 const rank=j=>{let z=order.indexOf(j);return z>=0?z:100}
 let entries=rev?[...D.cross].sort((a,b)=>rank(a[0])-rank(b[0])).filter(e=>v==='all'||v===e[2]).map(([j,label,d,a,b,r])=>[j,30,a,b,r,d+'　'+label]):D.coll.map(([j,k,a,len,r])=>[j,k,a,a+len,r,D.ref[j][0]])
 entries=entries.filter(([j,k,a,b,r,t])=>[j,k,D.ref[j][0],D.ref[k][0],t].join(' ').toLowerCase().includes(q))
 $('count').textContent=entries.length+' 组　·　' + (rev?'先听 30 号文件里的原唱，再听对应文件。正反两种方向共用同一条时间轴。':'先在长录音里听一截，再对比另存的短版。')
 $('list').innerHTML=entries.map(o=>entry(...o)).join('')
}

function page(k,i=0){
 if(!hasIndex){
  delayedPage=null
  if(['freq','line','guide','cross'].includes(k)){delayedPage=[k,i];$('count').textContent='正在载入听辨索引…';if(!waitingForPicture)loadIndex();return}
 }
 if(k==='files')files();
 if(k==='guide'){
   heading('白井嘿子的调音，从一口原声到一首歌','选择章节阅读。点击蓝色文字听投稿，点击粉色文字听素材原声。')
   $('filters').innerHTML='<div class="tools"><select aria-label="笔记章节" id="chap">'+options(D.guide.map(([n,t],j)=>[j,n]))+'</select><a href="files/note-04.md" download="白井嘿子调音笔记.md" style="padding:6px">Markdown</a></div>'
   $('chap').onchange=()=>{$('list').innerHTML='<div class="book">'+D.guide[+$('chap').value][1]+'</div>'};$('chap').onchange()
 }
 if(k==='cross'){
  heading('从《浮夸》倒放到「说的道理」','比较的是素材录音。相关值来自 48 kHz 单声道波形，倒放文件先翻回正向。下面列出的投稿按逐段听辨关联，含候选。')
  $('filters').innerHTML='<div class="tools"><select id="relation" aria-label="原声种类">'+options([['all','浮夸 · 全部方向'],['倒放','浮夸 · 倒放'],['正唱','浮夸 · 正唱'],['长短切片','其他长短切片']])+'</select>'+search('搜黑狗、HOMO、三狼、编号…')+'</div>'
  $('relation').oninput=()=>{$('search').value='';$('title').textContent=$('relation').value==='长短切片'?'从长录音里找短切片':'从《浮夸》倒放到「说的道理」';compare()};$('search').oninput=compare;compare()
 }
 mode=k;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.page===k));
 if(k==='case'){heading('从同一句原声听起','点蓝色时间播放选段，点粉色编号听原声。每组附 VEGAS 试剪建议，参数来自听辨和测量，供复现实验。');cases()}
 if(k==='index'){heading('投稿目录','播放量与投稿总时长可分别排序。长投稿先核对正片，合投只看白井负责的段落。全部目录保留其他类型和 2021 年投稿。');$('filters').innerHTML='<div class="tools"><select id="sort" aria-label="排序">'+options([['play','播放量从高到低'],['total','时长从长到短'],['date','最新发布']])+'</select><select id="grp" aria-label="范围">'+options(groups)+'</select>'+yfilter()+search('曲名 / BV / 编号')+'</div>';$('grp').value='current';for(let id of ['grp','year','sort','search'])$(id).oninput=showIndex;showIndex()}
 if(k==='line')lines(i);
 if(k==='freq'){heading('高频素材 · 按作品覆盖排序','只统计 2022–2026 年的音乐主榜。可到「原声溯源」查看长短录音的对应关系。相关原句与同词候选合组，同一投稿同一组只计一次。段数含副歌重复。合辑、重投、对白与 2021 作品不增加主榜次数。');$('filters').innerHTML='<div class="tools">'+yfilter()+search('如 浮夸、说的道理、低分狗、9047')+'</div>';$('year').lastElementChild.remove();$('search').oninput=$('year').oninput=stats;stats()}
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{let el=e.target.closest('button');if(!el)return;let d=el.dataset;
 if(d.page){page(d.page);if(matchMedia('(max-width:950px)').matches)document.querySelector('nav').scrollIntoView()}if(d.topic)cases(d.topic);if(d.copy)copyCase(el);if(d.case){lastLessonJump=d.case;marked(el);lecture(...d.case.split(',').map(Number))}
 if(d.clip){const [i,a,b]=d.clip.split(',').map(Number);selectVideo(i,a,b);clearSource();$('meta').textContent=el.textContent}
 if(d.window)source(...d.window.split(',').map(Number));if(d.raw){const entry=el.closest('.entry');if(entry&&!entry.classList.contains('selected')){let [i,k]=entry.querySelector('[data-line]').dataset.line.split(',').map(Number);let [a,b,s,h,refs,n,o]=item(i,k);selectVideo(i,a,b,false);note(s,h,n,refs,o);marked(el)}source(+d.raw)}if(d.line){marked(el);listen(...d.line.split(',').map(Number),Number(d.ref))}
 if(d.open){page('line',+d.open);if(matchMedia('(max-width:950px)').matches)document.querySelector('nav').scrollIntoView()}if(d.full){let i=+d.full,m=S[i];if(!m.audio){window.open(m.web+'&t='+Math.floor(m.a),'_blank','noopener');return}clearSource();selectVideo(i,i===79?42.24:m.a,m.b);$('meta').innerHTML='<p>'+esc(m.note||m.kind)+'</p><button data-open="'+i+'">逐句查看</button>'}
 if(d.ch){clearSource();selectVideo(51,+d.ch,S[51].b);$('meta').textContent='从《'+el.textContent+'》连续听完合辑'}
});


// Keep each cue in original player seconds. Every network block begins with a keyframe.
let reel=null
function stopReel(){
 const prior=reel
 reel=null
 if(!prior)return
 V.pause()
 V.removeAttribute('src');V.load()
 if(prior.url)URL.revokeObjectURL(prior.url)
}
function quality(id){
 const spec=streams[id]
 $('quality').textContent=spec?Math.min(spec.w,spec.h)+'P · '+Math.round(spec.fps)+' 帧':''
}
function beginCue(r){
 if(r!==reel)return
 const job=pending.get(V)
 if(!job)return
 pending.delete(V)
 V.currentTime=job.pos
 setSpeed(V)
 if(job.play)playNow(V)
 else if(waitingForPicture&&!homeEntry&&document.visibilityState==='visible'&&!V.muted&&active===V&&A.paused&&!pending.get(A)?.play){
  // Respect the browser's sound policy. Leave the selected frame ready if a tap is required.
  V.play().catch(()=>{})
 }
 updateMini()
}
async function wholeMovie(r){
 if(r!==reel||r.fallback)return
 if(!pending.get(V)?.play&&V.paused&&!r.init){
  r.deferred=true;releasePicture();$('loading').hidden=false;$('loading').textContent='点击播放载入视频';return
 }
 r.deferred=false;r.fallback=true
 const spec=streams[r.id]
 try{
  if(!pending.has(V))pending.set(V,{pos:Math.max(bounds.get(V)[0],V.currentTime),play:!V.paused})
  V.pause()
  const pieces=[]
  for(let i=0;i<spec.blocks.length;i+=4){
   if(r!==reel)return
   const batch=await Promise.all(spec.blocks.slice(i,i+4).map((_,j)=>blockBytes(r.id,i+j)))
   for(const data of batch)pieces.push(new Uint8Array(data,pieces.length?spec.init:0))
  }
  if(r!==reel)return
  if(r.url)URL.revokeObjectURL(r.url)
  r.url=URL.createObjectURL(new Blob(pieces,{type:'video/mp4'}))
  r.blob=true;V.src=r.url;beginCue(r)
 }catch(e){if(r===reel)retryHint()}
}
function retryHint(){
 releasePicture()
 pending.delete(V);$('loading').hidden=false;$('loading').textContent='载入失败，点重听重试';updateMini()
 if(reel)reel.failed=true
}
function appendBlock(r,buf){
 return new Promise((resolve,reject)=>{
  const sb=r.sb
  const finish=()=>{
   sb.removeEventListener('updateend',finish);sb.removeEventListener('error',bad)
   resolve()
  }
  const bad=()=>{reject(Error('decode'));finish()}
  sb.addEventListener('updateend',finish);sb.addEventListener('error',bad)
  try{sb.appendBuffer(buf)}catch(e){bad()}
 })
}
function appendAt(r,n){
 if(r.fallback||r!==reel||n>=r.spec.blocks.length||r.added.has(n))return
 if(r.loading.has(n))return r.loading.get(n)
 let consumed=r.spec.init
 const queue=(piece,through,final=false)=>{
  const from=consumed
  if(through<=from)return r.pipe
  consumed=through
  const write=async()=>{
   if(r!==reel||r.fallback)return
   if(!r.init){
    await appendBlock(r,new Uint8Array(piece,0,r.spec.init))
    if(r!==reel||r.fallback)return
    r.ms.duration=r.duration;r.init=true
   }
   await appendBlock(r,new Uint8Array(piece,from,through-from))
   if(r!==reel||r.fallback)return
   if(!final){
    const job=pending.get(V)
    if(job){
     const goal=Math.min(job.pos+(job.play?1.1*Number($('rate').value):.15),bounds.get(V)[1]+.1)
     for(let j=0;j<V.buffered.length;j++){
      if(V.buffered.start(j)<=job.pos&&V.buffered.end(j)>=goal){beginCue(r);break}
     }
    }
    return
   }
   r.added.add(n)
   if(r.added.has(r.spec.blocks.length-1)&&r.ms.readyState==='open')r.ms.endOfStream()
  }
  r.pipe=r.pipe.then(write)
  r.pipe.catch(()=>{if(r===reel&&!r.fallback)wholeMovie(r)})
  return r.pipe
 }
 const fetchAndAppend=async()=>{
  let piece
  for(let attempt=0;attempt<2;attempt++){
   try{
    const promise=blockBytes(r.id,n)
    const read=pendingReads.get(blockURL(r.id,n))
    if(read){
     read.part=(buf,end)=>{if(r===reel&&r.sb&&!r.fallback)queue(buf,end)}
     r.open.then(()=>{if(read.prefix)read.part(...read.prefix)})
    }
    piece=await promise
    break
   }catch{
    if(r!==reel||r.fallback)return
    if(attempt&&primaryBlocks(r.id,pending.get(V)?.pos??V.currentTime,bounds.get(V)[1]).includes(n)){
     retryHint();V.pause()
    }
   }
  }
  if(!piece||r!==reel||r.fallback)return
  await r.open
  if(r===reel&&!r.fallback)await queue(piece,piece.byteLength,true)
 }
 const load=fetchAndAppend().catch(()=>{if(r===reel&&!r.fallback)wholeMovie(r)}).finally(()=>r.loading.delete(n))
 r.loading.set(n,load);return load
}

function fillReel(t,seek=false){
 const r=reel
 if(!r||r.fallback||videoMode||!bounds.has(V)||!Number.isFinite(t))return
 const n=blockAt(r.id,t),end=bounds.get(V)[1],next=r.spec.blocks[n+1]
 if(seek&&r.added.has(n)&&!r.sb?.updating){
  const ranges=V.buffered
  let ok=false
  for(let j=0;j<ranges.length;j++)if(t>=ranges.start(j)-.04&&t<=ranges.end(j)+.04)ok=true
  if(!ok)r.added.delete(n)
 }
 appendAt(r,n)
 if(next&&next[0]<Math.min(t+6*V.playbackRate+.5,end+.20)&&(!V.paused||next[0]-t<2.6))appendAt(r,n+1)
}
function initReel(i,spec){
 stopReel()
 let r=reel={id:i,spec,duration:S[i].b-S[i].a,loading:new Map(),added:new Set(),pipe:Promise.resolve()}
 const MSC=window.MediaSource||window.ManagedMediaSource
 const mime='video/mp4; codecs="'+spec.code+', mp4a.40.2"'
 if(!MSC?.isTypeSupported(mime)){wholeMovie(r);return r}
 try{
  const ms=r.ms=new MSC()
  if(!window.MediaSource)V.disableRemotePlayback=true
  r.open=new Promise(resolve=>ms.addEventListener('sourceopen',()=>{
   if(r!==reel||r.fallback){resolve();return}
   try{r.sb=ms.addSourceBuffer(mime)}catch(e){wholeMovie(r)}
   resolve()
  },{once:true}))
  V.src=r.url=URL.createObjectURL(ms)
 }catch(e){wholeMovie(r)}
 return r
}
function cue(i,a,b,play,pos=a){
 stopAudio(A);active=V;V.pause()
 bounds.set(V,[a,b]);painted='';V.dataset.path=S[i].audio;quality(i)
 if(waitingForPicture&&sharedClip&&(i!==sharedClip[0]||Math.abs(pos+S[i].a-sharedClip[1])>.1))releasePicture()
 const job={play,pos}
 pending.set(V,job)
 const r=(!reel||reel.id!==i||reel.failed||V.error)?initReel(i,streams[i]):reel
 if(r.blob){beginCue(r);return}
 if(r.deferred){if(play)wholeMovie(r);return}
 if(r.fallback)return
 onSelection(i,pos,b)
 const n=blockAt(i,pos)
 if(!r.added.has(n)){
  $('loading').hidden=false;$('loading').textContent='正在载入选段…'
 }
 const needed=[appendAt(r,n)]
 const next=r.spec.blocks[n+1]
 if(next&&next[0]<Math.min(b+.16,pos+2.6)){
  const step=appendAt(r,n+1)
  if(next[0]-pos<.4)needed.push(step)
 }
 const ready=()=>{
  if(reel!==r||pending.get(V)!==job||r.fallback||r.deferred||r.failed)return
  beginCue(r)
 }
 if(needed.every(v=>!v))ready()
 else Promise.all(needed).then(ready)
 updateMini()
}
V.addEventListener('seeking',()=>{if(!pending.has(V))fillReel(V.currentTime,true)})
V.addEventListener('seeked',()=>{if(V.videoWidth&&!pending.has(V))$('loading').hidden=true})
V.addEventListener('waiting',()=>{if(!pending.has(V))fillReel(V.currentTime,true)})
V.addEventListener('timeupdate',()=>{if(!V.paused&&!pending.has(V))fillReel(V.currentTime)})
V.addEventListener('error',()=>{if(reel&&V.hasAttribute('src')){if(reel.blob)retryHint();else wholeMovie(reel)}})



// Only a few visible, distinct destinations are warmed. Hover and playback always take priority.
function targetCue(button){
 const d=button.dataset
 if(d.line){const [i,k]=d.line.split(',').map(Number);const r=D.rows[i]?.[k];if(r)return [i,r[0],r[1]]}
 if(d.case){const [p,k]=d.case.split(',');return D.l[p][3][k]}
 if(d.clip)return d.clip.split(',').map(Number)
 if(d.ch!==undefined)return [51,+d.ch,S[51].b]
 if(d.full){const i=+d.full,s=S[i];if(s?.audio)return [i,i===79?42.24:s.a,s.b]}
 if(d.raw)return [-Number(d.raw)]
 if(d.window)return [-Number(d.window.split(',')[0])]
}
let hoverTimer,warmTimer,visibleQueue=[],lastIntent=0
function priorityCue(e){
 const btn=e.target.closest('button')
 if(!btn||saveData()||e.relatedTarget instanceof Node&&btn.contains(e.relatedTarget))return
 clearTimeout(hoverTimer)
 const target=targetCue(btn)
 if(!target)return
 const [id,a,b]=target
 const run=()=>{
  if(id>0&&streams[id])warmWindow(id,a-S[id].a,b-S[id].a,'low')
  else if(id<0&&D.ref[-id])assetURL(D.ref[-id][1]).catch(()=>{})
 }
 if(e.type==='pointerdown')run()
 else hoverTimer=setTimeout(()=>{if(btn.matches(':hover,:focus'))run()},60)
}
for(const event of ['pointerover','pointerdown','focusin'])document.addEventListener(event,priorityCue,{passive:true})
function backgroundBusy(){
 return waitingForPicture||document.hidden||videoMode||(pending.has(V)&&!reel?.deferred)||Date.now()-lastIntent<220||Array.from(pendingReads.values()).some(x=>x.needed)
}
function queueVisible(){
 clearTimeout(warmTimer)
 if(waitingForPicture||saveData()||document.hidden||videoMode)return
 warmTimer=setTimeout(scanVisible,320)
}
function scanVisible(){
 if(waitingForPicture||saveData()||document.hidden||videoMode)return
 if(backgroundBusy()){warmTimer=setTimeout(scanVisible,400);return}
 const candidates=[],seen=new Set(),extra=[]
 const panel=$('list')
 for(const btn of panel.querySelectorAll('[data-line],[data-case],[data-clip],[data-full],[data-ch]')){
  const rect=btn.getBoundingClientRect()
  if(rect.top>innerHeight)break
  if(!rect.width||rect.bottom<100||btn.matches('.on,.selected *'))continue
  const target=targetCue(btn);if(!target)continue
  const [id,a,b]=target
  if(!streams[id])continue
  const t=a-S[id].a
  const keys=primaryBlocks(id,t,b-S[id].a)
  const arr=seen.has(id)?extra:candidates
  seen.add(id);arr.push([id,keys])
  if(candidates.length>=5||extra.length>=14)break
 }
 const budget=matchMedia('(max-width:950px)').matches?3:5
 const queue=new Map()
 for(const [id,keys] of candidates.concat(extra).slice(0,budget)){
  for(const k of keys)queue.set(blockURL(id,k),[id,k])
 }
 visibleQueue=Array.from(queue.values()).slice(0,budget)
 pumpVisible()
}
let warming=0
function pumpVisible(){
 if(!visibleQueue.length||document.hidden||saveData())return
 if(backgroundBusy()){queueVisible();return}
 while(warming<2&&visibleQueue.length){
  const [i,n]=visibleQueue.shift()
  if(quickMedia.has(blockURL(i,n)))continue
  warming++
  cachedRead(i,n,'low').catch(()=>{}).finally(()=>{warming--;pumpVisible()})
 }
}
function onSelection(id,t,end){
 lastIntent=Date.now();visibleQueue=[]
 const current=new Set(primaryBlocks(id,t,end).map(k=>blockURL(id,k)))
 for(const [path,job] of pendingReads)if(!current.has(path)&&(!job.needed||job.id!==Number(id))&&!allLoading)job.abort.abort()
 queueVisible()
}
new MutationObserver(queueVisible).observe($('list'),{childList:true,subtree:true})
window.addEventListener('scroll',queueVisible,{passive:true})
window.addEventListener('resize',queueVisible)
document.addEventListener('visibilitychange',queueVisible)
$('list').addEventListener('toggle',queueVisible,true)
V.addEventListener('loadeddata',queueVisible)
const storePanel=$('cachePanel'),cacheAction=$('cacheAll'),cacheStatus=$('cacheStatus')
let allLoading=false,stopAll=false
const inventory=Object.entries(streams).flatMap(([i,s])=>s.blocks.map((row,n)=>[+i,n,blockURL(i,n),row[2]])).filter(x=>x[2]!=='start')
async function inspectCache(){
 const cache=await browserCache
 if(!cache)throw Error('cache unavailable')
 const saved=new Set((await cache.keys()).map(r=>new URL(r.url).pathname.replace(/^\//,'')))
 const missing=inventory.filter(x=>!saved.has(x[2])&&!saved.has(originalKey(x[0],x[1])))
 const mb=Math.ceil(missing.reduce((n,r)=>n+r[3],0)/1e6)
 cacheStatus.textContent=missing.length?'已缓存 '+(inventory.length-missing.length)+' / '+inventory.length+' 段，全部缓存还需约 '+mb+' MB。':'所有站内视频选段都已缓存在这台设备上。'
 cacheAction.disabled=!missing.length
 cacheAction.textContent='缓存全部视频'
 return missing
}
function cacheError(){
 cacheStatus.textContent='浏览器未提供可用的缓存空间。仍可在线回听。'
 cacheAction.disabled=true
}
storePanel.ontoggle=()=>{if(storePanel.open&&!allLoading)inspectCache().catch(cacheError)}
cacheAction.onclick=async()=>{
 if(allLoading){stopAll=true;cacheAction.textContent='正在暂停…';return}
 allLoading=true;stopAll=false
 try{
  const todo=await inspectCache()
  if(!todo.length)return
  cacheAction.textContent='暂停缓存'
  let done=inventory.length-todo.length,failed=0
  async function next(){
   while(todo.length&&!stopAll&&failed<4){
    if(!document.hidden&&!videoMode&&backgroundBusy()){await new Promise(r=>setTimeout(r,400));continue}
    const [i,n,key]=todo.shift()
    try{
     const data=await cachedRead(i,n,'low')
     const cache=await browserCache
     if(!await cache.match(key))await cache.put(key,new Response(data,{headers:{'Content-Type':'video/mp4'}}))
     done++
    }catch{failed++}
    cacheStatus.textContent='已缓存 '+done+' / '+inventory.length+' 段，可继续浏览和试听。'
   }
  }
  await Promise.all([next(),next(),next()])
  await inspectCache()
  if(failed)cacheStatus.textContent+=' 部分请求失败，可稍后继续。'
 }catch{cacheError()}finally{allLoading=false}
}


if(waitingForPicture){
 const playbackTarget=()=>waitingForPicture&&sharedClip&&which===sharedClip[0]&&!V.seeking&&!pending.has(V)&&V.videoWidth&&V.readyState>=2
 const painted=()=>{
  if(!playbackTarget())return
  releasePicture()
 }
 if(V.requestVideoFrameCallback)V.requestVideoFrameCallback(function first(t,f){
  if(!waitingForPicture)return
  if(playbackTarget()&&Math.abs(f.mediaTime+S[which].a-sharedClip[1])<.12)painted()
  else V.requestVideoFrameCallback(first)
 })
 for(const event of ['seeked','loadeddata','canplay'])V.addEventListener(event,()=>{
  if(playbackTarget())setTimeout(painted,90)
 })
}

let hasIndex=false,delayedPage=null,initialSelection=null,indexJob=null
function renderSelection(){
 const link=initialSelection
 if(!link||focusClip!==link.clip)return
 const {i,a,b,ref}=link
 const k=D.rows[i].findIndex(r=>r[0]<=a&&r[1]>a)
 if(k<0)return
 const [x,y,txt,h,refs,n,orig]=item(i,k)
 note(txt,h,n,refs,orig)
 if(!rawId&&refs.length)source(refs[0],0,0,false)
 const selector='[data-line="'+i+','+k+'"]'
 if(mode==='line'&&k>=100){
  const more=$('list').lastElementChild
  if(more?.tagName==='BUTTON')more.click()
 }
 const el=$('list').querySelector(selector+'[data-ref="'+ref+'"]')||$('list').querySelector(selector)
 if(el){const det=el.closest('details');if(det)det.open=true;marked(el)}
}
function completeIndex(rest){
 if(hasIndex)return
 Object.assign(D,rest)
 for(const [id,rows] of Object.entries(D.rows))rows.forEach((row,k)=>allrows.push([+id,k,row]))
 hasIndex=true
 if(!delayedPage)return
 const [tab,song]=delayedPage,restore=delayedPage===initialSelection?.page
 delayedPage=null
 const scroll=window.scrollY
 page(tab,song)
 if(restore)renderSelection()
 if(scroll)window.scrollTo(0,scroll)
}
async function loadIndex(){
 if(hasIndex||indexJob)return indexJob
 const request=async()=>{
  for(let attempt=0;attempt<2;attempt++){
   const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),attempt?20000:9000)
   try{
    const r=await fetch('__DETAIL_PATH__',{priority:attempt?'auto':'low',signal:abort.signal})
    if(!r.ok)throw Error('index')
    const data=await r.json()
    completeIndex(data)
    return
   }catch(e){if(attempt)throw e}
   finally{clearTimeout(timer)}
  }
 }
 indexJob=request().catch(()=>{
  indexJob=null
  if(!delayedPage)return
  $('count').innerHTML='听辨数据未能载入。 <button id="retryData">重试</button>'
  $('retryData').onclick=()=>{$('count').textContent='正在载入听辨索引…';loadIndex()}
 })
 return indexJob
}
function showSharedItem(i,a,b,ref,tab){
 const s=S[i]
 $('title').textContent=name(i)
 $('desc').textContent='分享选段　'+clock(a)+' – '+clock(b)
 $('filters').innerHTML=''
 $('list').innerHTML='<article class="card lesson"><div class="eyebrow">投稿片段</div><h3>'+esc(s.name)+'</h3><button class="times jump on" id="sharedReplay">▶　'+clock(a)+' – '+clock(b)+'</button></article>'
 $('sharedReplay').onclick=()=>$('again').click()
 const wanted=tab==='freq'?'freq':'line'
 mode=wanted
 document.querySelectorAll('nav button').forEach(btn=>btn.classList.toggle('on',btn.dataset.page===wanted))
 page(wanted,wanted==='line'?i:0)
 initialSelection={i,a,b,ref,clip:focusClip,page:delayedPage}
}
function boot(){
 const q=params,tab=q.get('tab')
 if(shareLesson>=0){
  openCase(shareLesson,Number(q.get('part'))-1)
 }else if(sharedClip){
  const [i,a,b]=sharedClip
  const ref=Number(q.get('ref')),x=Number(q.get('x')),y=Number(q.get('y'))
  selectVideo(i,a,b,false,false,q.get('view')==='video')
  if(D.ref[ref]&&Number.isFinite(x+y)&&x>=0&&y>x)source(ref,x,y,false)
  else clearSource()
  showSharedItem(i,a,b,ref,tab)
 }else{
  page(['index','line','freq','cross','guide','files'].includes(tab)?tab:'case')
  lecture(0,0,false)
  marked(document.querySelector('[data-case="0,0"]'))
 }
 afterPicture.then(()=>{
  $('avatarImage').src='avatar.jpg'
  const icon=document.createElement('link')
  icon.rel='icon';icon.href='avatar.jpg';document.head.appendChild(icon)
  loadIndex()
  queueVisible()
 })
}
boot()
