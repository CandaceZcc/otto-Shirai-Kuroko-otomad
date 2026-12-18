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
