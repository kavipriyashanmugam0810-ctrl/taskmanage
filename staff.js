/* Staff directory and workload helpers. */
window.STAXStaff={
  byId(id){return STAXStore.get().staff.find(s=>s.id===id);},
  workload(id){const tasks=STAXStore.get().tasks;const a=tasks.flatMap(t=>t.assignments.map(x=>({...x,task:t}))).filter(x=>x.staffId===id);return {total:a.length,pending:a.filter(x=>x.status==="Pending").length,progress:a.filter(x=>x.status==="In Progress").length,completed:a.filter(x=>x.status==="Completed").length,overdue:a.filter(x=>x.status!=="Completed"&&x.task.dueDate&&x.task.dueDate<today()) .length};}
};