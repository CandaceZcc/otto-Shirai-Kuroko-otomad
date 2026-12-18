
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
