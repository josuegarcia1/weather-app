import type {City,Snapshot,Value,Hour,Day} from '../../shared/types/weather';
import {number,dateKey} from '../../shared/utils/weather';
type Obj=Record<string,unknown>;
function object(v:unknown):Obj{if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Respuesta meteorológica no válida.');return v as Obj}
function val(v:unknown,min=-Infinity,max=Infinity):Value{if(v===null||v===undefined)return null;if(!number(v)||v<min||v>max)throw Error('Valor meteorológico no válido.');return v}
function timestamp(v:unknown){if(!number(v)||!Number.isInteger(v)||v<0||v>4102444800)throw Error('Hora no válida.');return v}
export function parseCity(v:unknown):City{const o=object(v);if(!number(o.id)||!Number.isInteger(o.id)||typeof o.name!=='string'||!o.name.trim()||typeof o.country!=='string'||!number(o.latitude)||Math.abs(o.latitude)>90||!number(o.longitude)||Math.abs(o.longitude)>180)throw Error('Ciudad no válida.');return {id:o.id,name:o.name,country:o.country,admin1:typeof o.admin1==='string'?o.admin1:undefined,latitude:o.latitude,longitude:o.longitude,timezone:typeof o.timezone==='string'?o.timezone:undefined}}
async function json(url:URL,signal:AbortSignal){const timeout=AbortSignal.timeout(12000);const r=await fetch(url,{signal:AbortSignal.any([signal,timeout])});if(r.status===429)throw Error('El servicio está temporalmente limitado. Intenta más tarde.');if(!r.ok)throw Error('No se pudo consultar el servicio meteorológico.');return await r.json() as unknown}
export async function searchCities(q:string,signal:AbortSignal){const url=new URL('https://geocoding-api.open-meteo.com/v1/search');url.search=new URLSearchParams({name:q,count:'8',language:'es',format:'json'}).toString();const o=object(await json(url,signal));if(o.results===undefined)return [];if(!Array.isArray(o.results))throw Error('Resultados de búsqueda no válidos.');return o.results.flatMap(v=>{try{return [parseCity(v)]}catch{return []}})}
const currentKeys='temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m';
const hourlyKeys='temperature_2m,precipitation_probability,weather_code,is_day,uv_index';
const dailyKeys='weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset';
export function parseForecast(raw:unknown,city:City,fetchedAt=Date.now()):Snapshot{
 const o=object(raw),c=object(o.current),h=object(o.hourly),d=object(o.daily);
 if(typeof o.timezone!=='string')throw Error('Zona horaria no disponible.');const timezone=o.timezone;dateKey(0,timezone);
 const time=timestamp(c.time);
 function series(section:Obj,keys:string){if(!Array.isArray(section.time))throw Error('Serie temporal inválida.');const times=section.time.map(timestamp);if(times.some((t,i)=>i>0&&t<=times[i-1]))throw Error('Serie temporal desordenada.');for(const k of keys.split(',')){if(!Array.isArray(section[k])||(section[k] as unknown[]).length!==times.length)throw Error('Serie meteorológica incompleta.');}return times}
 const at=(s:Obj,k:string,i:number,min=-Infinity,max=Infinity)=>val((s[k] as unknown[])[i],min,max);
 const hourly:Hour[]=series(h,hourlyKeys).map((t,i)=>({time:t,temperature:at(h,'temperature_2m',i),probability:at(h,'precipitation_probability',i,0,100),code:at(h,'weather_code',i),day:at(h,'is_day',i,0,1),uv:at(h,'uv_index',i,0)}));
 // Daily Unix values denote local calendar-day boundaries, interpreted in the returned zone.
 const daily:Day[]=series(d,dailyKeys).map((t,i)=>({date:dateKey(t,timezone),max:at(d,'temperature_2m_max',i),min:at(d,'temperature_2m_min',i),probability:at(d,'precipitation_probability_max',i,0,100),code:at(d,'weather_code',i),sunrise:at(d,'sunrise',i,0,4102444800),sunset:at(d,'sunset',i,0,4102444800)}));
 const next=hourly.filter(x=>x.time>=time).slice(0,24);const days=daily.filter(x=>x.date>=dateKey(time,timezone)).slice(0,7);
 if(next.length!==24||days.length!==7)throw Error('Pronóstico incompleto.');
 return {cityId:city.id,timezone,fetchedAt,current:{time,temperature:val(c.temperature_2m),feels:val(c.apparent_temperature),humidity:val(c.relative_humidity_2m,0,100),wind:val(c.wind_speed_10m,0),direction:val(c.wind_direction_10m,0,360),pressure:val(c.pressure_msl,0),rain:val(c.precipitation,0),code:val(c.weather_code),day:val(c.is_day,0,1)},hourly:next,daily:days};
}
export function forecastUrl(city:City){const url=new URL('https://api.open-meteo.com/v1/forecast');url.search=new URLSearchParams({latitude:String(city.latitude),longitude:String(city.longitude),current:currentKeys,hourly:hourlyKeys,daily:dailyKeys,timezone:'auto',timeformat:'unixtime',forecast_days:'8',temperature_unit:'celsius',wind_speed_unit:'kmh',precipitation_unit:'mm'}).toString();return url}
export async function fetchWeather(city:City,signal:AbortSignal){return parseForecast(await json(forecastUrl(city),signal),city)}
