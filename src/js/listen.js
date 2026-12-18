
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
