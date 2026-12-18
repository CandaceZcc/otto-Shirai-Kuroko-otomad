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
