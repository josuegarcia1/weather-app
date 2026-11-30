import type {Value,Preferences} from '../types/weather';
export const number=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v);
export const temp=(v:Value,p:Preferences)=>v===null?'—':Math.round(p.temperature==='F'?v*9/5+32:v)+'°'+p.temperature;
export const wind=(v:Value,p:Preferences)=>v===null?'—':(p.wind==='m/s'?(v/3.6).toFixed(1):Math.round(v))+' '+p.wind;
export const metric=(v:Value,suffix:string)=>v===null?'—':new Intl.NumberFormat('es-CL',{maximumFractionDigits:1}).format(v)+suffix;
export const dateKey=(seconds:number,timezone:string)=>new Intl.DateTimeFormat('sv-SE',{timeZone:timezone,year:'numeric',month:'2-digit',day:'2-digit'}).format(seconds*1000);
export const hourLabel=(seconds:number,timezone:string)=>new Intl.DateTimeFormat('es-CL',{timeZone:timezone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(seconds*1000);
export const dayLabel=(date:string)=>new Intl.DateTimeFormat('es-CL',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(new Date(date+'T12:00:00Z'));
export function condition(code:Value,day:Value=1){if(code===0)return {label:'Despejado',icon:day===0?'moon':'sun'};if(code===1||code===2)return {label:'Parcialmente nublado',icon:day===0?'nightcloud':'partly'};if(code===3)return {label:'Nublado',icon:'cloud'};if(code===45||code===48)return {label:'Niebla',icon:'fog'};if(code!==null&&[51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return {label:'Lluvia',icon:'rain'};if(code!==null&&[71,73,75,77,85,86].includes(code))return {label:'Nieve',icon:'snow'};if(code!==null&&[95,96,99].includes(code))return {label:'Tormenta',icon:'storm'};return {label:'No disponible',icon:'unknown'}}
export function compass(v:Value){return v===null?'—':['N','NE','E','SE','S','SO','O','NO'][Math.round(v/45)%8]}
