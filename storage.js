/* STAX storage layer: versioned, validated LocalStorage persistence. */
(function(){
  const KEY="stax_workspace_v1", VERSION=1;
  const empty=()=>({version:VERSION,staff:[],tasks:[],reminders:[],activities:[]});
  function validId(v){return typeof v==="string"&&v.length>0&&v.length<80}
  function validate(data){
    if(!data||typeof data!=="object"||Array.isArray(data))throw new Error("Backup must contain a JSON object.");
    if(data.version!==VERSION)throw new Error("Unsupported backup version. Expected STAX version "+VERSION+".");
    for(const k of ["staff","tasks","reminders","activities"])if(!Array.isArray(data[k]))throw new Error("Backup is missing a valid "+k+" list.");
    const staffIds=new Set();
    data.staff.forEach(s=>{if(!validId(s.id)||!s.staffId||!s.name)throw new Error("Invalid staff record in backup.");if(staffIds.has(String(s.staffId).toLowerCase()))throw new Error("Duplicate staff ID in backup.");staffIds.add(String(s.staffId).toLowerCase());});
    const ids=new Set();
    data.tasks.forEach(t=>{if(!validId(t.id)||!t.title||!Array.isArray(t.assignments))throw new Error("Invalid task record in backup.");if(ids.has(t.id))throw new Error("Duplicate task record in backup.");ids.add(t.id);});
    data.reminders.forEach(r=>{if(!validId(r.id)||!r.title)throw new Error("Invalid reminder record in backup.");});
    return {version:VERSION,staff:data.staff,tasks:data.tasks,reminders:data.reminders,activities:data.activities};
  }
  function load(){
    try{const raw=localStorage.getItem(KEY);if(!raw)return empty();const parsed=JSON.parse(raw);if(parsed.version!==VERSION)throw new Error("Stored data version is not supported.");return validate(parsed);}
    catch(e){console.error("STAX storage read:",e);return empty();}
  }
  let state=load();
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(e){console.error("STAX storage write:",e);if(window.STAX)STAX.toast("Unable to save. Browser storage may be full or unavailable.","error");return false;}}
  window.STAXStore={KEY,VERSION,empty,validate,get:()=>state,save,replace(data){state=validate(data);return save();},reset(){state=empty();return save();},record(type,message,taskId){state.activities.unshift({id:uid("ACT"),type,message,taskId:taskId||"",createdAt:new Date().toISOString()});state.activities=state.activities.slice(0,500);save();}};
  window.uid=function(prefix){return (prefix||"ID")+"-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();};
})();