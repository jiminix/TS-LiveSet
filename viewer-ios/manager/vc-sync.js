/* Private metadata-only bridge. Does not publish lyrics, notes, or MIDI settings. */
(()=>{"use strict";
const FIELDS=["title","bpm","durationSeconds","mediaUrl"],CODE="Y6";
let root=null,enabled=false,running=false,publishedSignature=new Map(),publisher="",started=false,polling=false;
const LISTS=[{key:"main",name:"TS 2026",snapshot:"snapshot",requests:"requests"},{key:"fred",name:"WITH FRED",snapshot:"snapshotFred",requests:"requestsFred"}];
const pending=new Map(),status=t=>{document.getElementById("vcSyncStatus").textContent=t;};
const yt=v=>{try{const u=new URL(v);return u.protocol==="https:"&&["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtu.be","www.youtube-nocookie.com"].includes(u.hostname)?u.href:"";}catch{return "";}};
function projectRows(list=LISTS[0]){
 if(!currentPayload||currentCached||!catalogPlaylist(list.key,currentPayload)?.available)return null;
 const rows=playlistSongs(list.key,currentPayload).map(song=>{
  const id=String(song.id),local=readLocalSongRecord(keyForSong(song)),medley=Boolean(isWebMedley(song)||isRemoteMedley(song,currentPayload));
  const duration=effectiveDuration(song,currentPayload);
  return {id,title:String(song.title||"Morceau").slice(0,160),bpm:medley?"":normalizeTempo(local?.bpm??managerStage(song,currentPayload).bpm),durationSeconds:validDuration(duration)?duration:0,mediaUrl:yt(effectiveMediaUrl(song)),vcPc:currentVcPc187(id)??-1,medley,disabled:Boolean(song.disabled)};
 });
 if(rows.length>500||new Set(rows.map(r=>r.id)).size!==rows.length)throw Error("Liste non valide, synchronisation suspendue");
 return rows;
}
function buildRecord(previous,legacy,field,value){
 if(!previous||typeof previous!=="object"||Array.isArray(previous))throw Error("Enregistrement local invalide");
 const next={...previous};if(legacy&&!("lyrics" in next))Object.assign(next,legacy);
 next[field]=value;
 if(field==="durationSeconds")delete next.studioDuration212;
 return next;
}
function validChange(q){
 if(!q||!FIELDS.includes(q.field)||typeof q.id!=="string"||q.id.length>200)return false;
 const v=q.value;
 return q.field==="title"?typeof v==="string"&&v.trim()&&v.length<=160:q.field==="bpm"?typeof v==="string"&&/^([1-9][0-9]{0,2})?$/.test(v):q.field==="durationSeconds"?validDuration(v):typeof v==="string"&&v.length<=1000&&(v===""||yt(v)!=="");
}
function apply(q,row,list){
 if(!validChange(q))throw Error("Modification invalide");
 if(q.field!=="title"&&row.medley)throw Error("Médley : modifier les parties dans le Manager");
 if(row[q.field]===q.value)return;
 if(row[q.field]!==q.before)throw Error("Conflit : le titre a changé dans le Manager");
 const song=playlistSongs(list.key,currentPayload).find(s=>String(s.id)===q.id);if(!song)throw Error("Titre supprimé ou déplacé");
 const previousStage=currentVcStageMetadata();
 if(q.field==="title"){
  const state=catalogState(CODE,true);state.songTitles193={...state.songTitles193,[q.id]:q.value.trim()};
  localStorage.setItem(catalogKey(CODE),JSON.stringify(state));
 }else{
  const k=keyForSong(song),raw=localStorage.getItem(k+":record"),s=songTextState(song,currentPayload);
  const old=raw===null?{}:JSON.parse(raw);
  const legacy=raw===null&&s.localText!==null?{lyrics:s.localText,formats:s.formats,chorusAutoVersion:AUTO_CHORUS_VERSION}:null;
  const next=buildRecord(old,legacy,q.field,q.field==="mediaUrl"?yt(q.value):q.value);
  localStorage.setItem(k+":record",JSON.stringify(next));
  if(q.field==="bpm")holdVcRemoteTempo(q.id,row.bpm);
 }
 scheduleAutoBackup();refreshVcMetadataQuietly(previousStage);
}
async function publish(list,force=false){
 const rows=projectRows(list);if(!rows)return false;
 const sig=JSON.stringify(rows);
 if(!force&&sig===publishedSignature.get(list.key))return true;
 await root.child(list.snapshot).set({version:1,playlist:list.name,count:rows.length,updatedAt:firebase.database.ServerValue.TIMESTAMP,...(rows.length?{rows}: {})});
 publishedSignature.set(list.key,sig);return true;
}
async function tick(){
 if(polling||!enabled||!stageConnected||backupCode()!==CODE||publisher!==stageUid||editingLyrics)return;
 polling=true;
 try{
  if(!projectRows()){status("En attente de la vraie playlist TS 2026.");return;}
  for(const [key,{q,list,requestKey}] of pending){
   // Fred may be temporarily unavailable while the reference Manager loads.
   // Do not reject or alter its queued changes in that case.
   if(!projectRows(list))continue;
   try{
    const row=projectRows(list).find(x=>x.id===q.id);if(!row)throw Error("Titre introuvable");
    apply(q,row,list);
   }catch(e){try{await root.child(list.requests+"/"+requestKey).update({status:"conflict",message:String(e.message||e).slice(0,150)});}catch{break;}pending.delete(key);continue;}
   try{
    // Song metadata is shared by ID across lists. Refresh both projections, never the active stage.
    for(const l of LISTS)await publish(l,true);
    await root.child(list.requests+"/"+requestKey).update({status:"applied",message:"Enregistré dans le Manager"});
   }catch(e){status("Modification locale enregistrée · confirmation réseau en attente");break;}
   pending.delete(key);
  }
  for(const l of LISTS)await publish(l);
  status("VC : synchronisation TS 2026"+(projectRows(LISTS[1])?" / WITH FRED":" · WITH FRED en attente")+" active.");
 }catch(e){status("Synchronisation VC en attente : "+String(e.message||e).slice(0,100));}
 finally{polling=false;}
}
async function activate(){
 if(!stageDb||!stageUid||backupCode()!==CODE){status("Connecte le Manager avec son code habituel.");return;}
 if(!projectRows()){status("Attends le chargement de TS 2026.");return;}
 root=stageDb.ref("vcPlaylistSync/"+CODE);
 try{
  const claim=await root.child("publisher").transaction(v=>v===null||v===stageUid?stageUid:undefined);
  if(!claim.committed){status("Un autre Manager est déjà la source de référence.");return;}
  publisher=stageUid;enabled=true;localStorage.setItem("ts_vc_sync_enabled:"+CODE,"1");
  document.getElementById("vcSyncToggle").textContent="Suspendre synchro VC";
  if(!started){started=true;for(const list of LISTS){const receive=s=>{const q=s.val(),key=list.key+":"+s.key;if(q?.status==="pending")pending.set(key,{q,list,requestKey:s.key});else pending.delete(key);};root.child(list.requests).on("child_added",receive);root.child(list.requests).on("child_changed",receive);root.child(list.requests).on("child_removed",s=>pending.delete(list.key+":"+s.key));}}
  await tick();
 }catch(e){status("Autorisation Firebase du Manager requise.");}
}
document.getElementById("vcSyncToggle").onclick=()=>{if(enabled){enabled=false;localStorage.removeItem("ts_vc_sync_enabled:"+CODE);document.getElementById("vcSyncToggle").textContent="Activer synchro VC";status("Synchronisation suspendue sur cet appareil.");}else activate();};
setInterval(()=>{if(!enabled&&!running&&localStorage.getItem("ts_vc_sync_enabled:"+CODE)==="1"&&stageConnected&&stageUid&&backupCode()===CODE&&currentPayload&&!currentCached){running=true;activate().finally(()=>running=false);}else tick();},1500);
})();
