// Keep every raw reading. Use the latest saved reading on each date for the daily trend.
export function weighInHistory(rows){
 return rows.filter(r=>Number.isFinite(Number(r.weight_lb))&&Number(r.weight_lb)>0&&Number.isFinite(Date.parse(String(r.measured_on)))).slice().sort((a,b)=>String(b.measured_on).localeCompare(String(a.measured_on))||Date.parse(String(b.updated_at))-Date.parse(String(a.updated_at))||String(b.id).localeCompare(String(a.id)));
}
export function dailyWeighIns(rows){
 const dates=new Set();return weighInHistory(rows).filter(r=>{const d=String(r.measured_on);if(dates.has(d))return false;dates.add(d);return true}).reverse().map(r=>({date:String(r.measured_on),lb:Number(r.weight_lb)}));
}
