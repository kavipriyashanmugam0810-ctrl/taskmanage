/* Monthly calendar renderer. */
window.STAXCalendar={
  cursor:new Date(new Date().getFullYear(),new Date().getMonth(),1),
  render(){
    const c=this.cursor,y=c.getFullYear(),m=c.getMonth();$("#calendarMonth").textContent=c.toLocaleDateString(undefined,{month:"long",year:"numeric"});
    const first=new Date(y,m,1),start=new Date(y,m,1-first.getDay()),days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    let html=days.map(d=>`<div class="calendar-day-name">${d}</div>`).join("");
    const todayStr=today(),events=[...STAXStore.get().tasks.filter(t=>t.dueDate).map(t=>({date:t.dueDate,title:t.title,type:"task",id:t.id,status:STAXTasks.overall(t),overdue:STAXTasks.overdue(t)})),...STAXStore.get().reminders.filter(r=>r.dueDate).map(r=>({date:r.dueDate,title:r.title,type:"reminder",id:r.id,status:r.status}))];
    for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const ds=localDate(d),list=events.filter(e=>e.date===ds);html+=`<div class="calendar-cell ${d.getMonth()!==m?"muted":""} ${ds===todayStr?"today":""}"><div class="day-number">${d.getDate()}</div>${list.slice(0,3).map(e=>`<button class="calendar-event ${e.type==="reminder"?"reminder":e.status==="In Progress"?"progress":e.status==="Completed"?"completed":""} ${e.overdue?"overdue":""}" data-calendar-id="${e.id}" data-calendar-type="${e.type}" title="${esc(e.title)}">${esc(e.title)}</button>`).join("")}${list.length>3?`<small class="mini-meta">+${list.length-3} more</small>`:""}</div>`}
    $("#calendarGrid").innerHTML=html;
    const upcoming=events.filter(e=>e.date>=todayStr).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,8);
    $("#calendarUpcoming").innerHTML=upcoming.length?upcoming.map(e=>`<div class="mini-item"><div><div class="mini-title">${esc(e.title)}</div><div class="mini-meta">${e.type==="reminder"?"Personal reminder":"Department task"}</div></div><div class="mini-date">${fmtDate(e.date)}</div></div>`).join(""):`<div class="empty-inline">No upcoming items.</div>`;
  }
};