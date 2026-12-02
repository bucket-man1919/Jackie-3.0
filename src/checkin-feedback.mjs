// Compare the submitted fields rather than timestamps or IDs.
const numberOrNull=value=>String(value??'').trim()===''?null:Number(value);
export function sameCheckin(row,fields){
 if(!row||row.measured_on!==fields.day)return false;
 return numberOrNull(row.sleep_hours)===numberOrNull(fields.sleep)&&numberOrNull(row.back_discomfort)===numberOrNull(fields.back)&&String(row.energy??'')===fields.energy&&String(row.notes??'')===fields.notes&&numberOrNull(row.sleep_quality)===numberOrNull(fields.sleepQuality)&&numberOrNull(row.soreness_score)===numberOrNull(fields.soreness)&&String(row.appetite??'')===String(fields.appetite??'')&&JSON.stringify([...(row.sore_muscles??[])].sort())===JSON.stringify([...(fields.soreMuscles??[])].sort());
}
