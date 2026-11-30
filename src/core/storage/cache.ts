import type {City,Snapshot} from '../../shared/types/weather';
import {dateKey,number} from '../../shared/utils/weather';
export const TTL=600000;
export const MAX_AGE=86400000;
const KEY='weather-cache:v1',LIMIT=12;
type Entry={key:string;data:Snapshot};
type StoragePort=Pick<Storage,'getItem'|'setItem'>;
export const cityKey=(c:City)=>[c.id,c.latitude,c.longitude].join(':');
const object=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const valid=(v:unknown,min=-Infinity,max=Infinity)=>v===null||(number(v)&&v>=min&&v<=max);
const timestamp=(v:unknown):v is number=>number(v)&&Number.isInteger(v)&&v>=0&&v<=4102444800;
export function validateSnapshot(v:unknown,c:City,now=Date.now()):v is Snapshot{
 if(!object(v)||v.cityId!==c.id||!number(v.fetchedAt)||v.fetchedAt>now+60000||now-v.fetchedAt>=MAX_AGE||typeof v.timezone!=='string'||!object(v.current)||!Array.isArray(v.hourly)||v.hourly.length!==24||!Array.isArray(v.daily)||v.daily.length!==7)return false;
 const x=v.current;if(!timestamp(x.time)||!valid(x.temperature)||!valid(x.feels)||!valid(x.humidity,0,100)||!valid(x.wind,0)||!valid(x.direction,0,360)||!valid(x.pressure,0)||!valid(x.rain,0)||!valid(x.code)||!valid(x.day,0,1))return false;
 const hs=v.hourly,ds=v.daily;
 if(!hs.every((h,i)=>object(h)&&timestamp(h.time)&&h.time>=Number(x.time)&&(i===0||h.time>hs[i-1].time)&&valid(h.temperature)&&valid(h.probability,0,100)&&valid(h.code)&&valid(h.day,0,1)&&valid(h.uv,0)))return false;
 try{const first=dateKey(x.time,v.timezone);return ds.every((d,i)=>object(d)&&typeof d.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&dateKey(Date.parse(d.date+'T12:00:00Z')/1000,'UTC')===d.date&&(i===0?d.date===first:d.date>ds[i-1].date)&&valid(d.max)&&valid(d.min)&&valid(d.probability,0,100)&&valid(d.code)&&valid(d.sunrise,0,4102444800)&&valid(d.sunset,0,4102444800))}catch{return false}
}
const mem=new Map<string,Snapshot>();
function disk(storage?:StoragePort):Entry[]{try{const raw=JSON.parse((storage??localStorage).getItem(KEY)??'null');return raw?.version===1&&Array.isArray(raw.entries)?raw.entries.filter((v:unknown)=>object(v)&&typeof v.key==='string'&&object(v.data)&&number(v.data.fetchedAt)).slice(0,LIMIT):[]}catch{return []}}
export function readCache(city:City,storage?:StoragePort,now=Date.now()){const key=cityKey(city);const m=mem.get(key);if(validateSnapshot(m,city,now))return m;mem.delete(key);const d=disk(storage).find(e=>e.key===key)?.data;if(validateSnapshot(d,city,now)){mem.set(key,d);return d}return null}
export function writeCache(city:City,data:Snapshot,storage?:StoragePort,now=Date.now()){if(!validateSnapshot(data,city,now))return false;const key=cityKey(city);mem.delete(key);mem.set(key,data);while(mem.size>LIMIT)mem.delete(mem.keys().next().value!);try{const entries=[{key,data},...disk(storage).filter(e=>e.key!==key&&now-e.data.fetchedAt<=MAX_AGE)].slice(0,LIMIT);(storage??localStorage).setItem(KEY,JSON.stringify({version:1,entries}));return true}catch{return false}}
export function clearMemoryCache(){mem.clear()}
