/* Backup, restore and reset helpers. */
window.STAXSettings={
  backup(){const blob=new Blob([JSON.stringify(STAXStore.get(),null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="stax-backup-"+today()+".json";a.click();URL.revokeObjectURL(url);},
  async restore(file){const raw=await file.text();let parsed;try{parsed=JSON.parse(raw);}catch(e){throw new Error("The selected file is not valid JSON.");}const checked=STAXStore.validate(parsed);STAXStore.replace(checked);},
  recordCount(){const s=STAXStore.get();return s.staff.length+s.tasks.length+s.reminders.length+s.activities.length;}
};