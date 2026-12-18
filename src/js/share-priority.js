let releasePicture,waitingForPicture=!!sharedClip&&params.get('view')!=='video'
const afterPicture=new Promise(resolve=>{
 let timeout
 releasePicture=()=>{clearTimeout(timeout);waitingForPicture=false;resolve()}
 if(waitingForPicture)timeout=setTimeout(releasePicture,12000)
 else releasePicture()
})
if(waitingForPicture){
 const [id,a,b]=sharedClip
 warmWindow(id,a-streams[id].a,b-streams[id].a,'high')
}
function shareURL(query){
 const url=new URL('/play/',location.origin)
 url.search=query
 return url.href
}
