// On first visit, start the selected media while the full stream tables are in flight.
const cacheName='shirai-clips-__CACHE_ID__'
const homeEntry=__ENTRY_MODE__
const leadTracks=__LEAD_TRACKS__
const params=new URLSearchParams(location.search)
const lessons=__LESSON_TIMES__
const shareLesson=lessons[Number(params.get('case'))-1]?Number(params.get('case'))-1:-1
function linkTarget(){
 if(shareLesson>=0){
  const options=lessons[shareLesson]
  return options[Number(params.get('part'))]||options[0]
 }
 const i=Number(params.get('i')),a=Number(params.get('a')),b=Number(params.get('b')),s=leadTracks[i]
 if(!s||!Number.isFinite(a+b)||a<s[0]||b<=a||a>=s[1]||b>s[1]+.05)return null
 return [i,a,Math.min(s[1],b)]
}
const sharedClip=linkTarget()
const firstReads=new Map()
if(sharedClip&&params.get('view')!=='video'){
 const [id,a,b]=sharedClip,[start,,groups,paths]=leadTracks[id]
 const t=a-start,end=b-start
 const cuts=groups.flatMap((times,j)=>times.map((ms,k)=>[ms/1000,paths?paths[j]:'quick/'+id+'/'+j+'-'+k+'.mp4']))
 let n=cuts.length-1
 while(n&&cuts[n][0]>t-.065)n--
 const cold=(async()=>{try{return !window.caches||!await caches.has(cacheName)}catch{return true}})()
 for(let j=n;j<cuts.length&&(j===n||cuts[j][0]<Math.min(t+1.9,end+.15));j++){
  const key=cuts[j][1]
  if(homeEntry&&key==='opening.mp4')continue
  const abort=new AbortController()
  const request=cold.then(fresh=>fresh?fetch(key,{priority:'high',signal:abort.signal}):null).catch(()=>null)
  firstReads.set(key,{abort,request})
 }
}
