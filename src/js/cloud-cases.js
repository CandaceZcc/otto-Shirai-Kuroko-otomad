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
