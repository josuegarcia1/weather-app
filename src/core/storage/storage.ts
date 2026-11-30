import {parseCity} from '../api/weather';
import {DEFAULT_PREFS,SANTIAGO,type City,type Preferences} from '../../shared/types/weather';
const key='weather-app:v1';
export function readSaved():{city:City;favorites:City[];prefs:Preferences}{try{const r=JSON.parse(localStorage.getItem(key)??'null');if(!r||r.version!==1)throw Error();return {city:parseCity(r.city),favorites:[...new Map<number,City>((Array.isArray(r.favorites)?r.favorites:[]).slice(0,30).map((v:unknown)=>{const c=parseCity(v);return [c.id,c]})).values()],prefs:{temperature:r.prefs?.temperature==='F'?'F':'C',wind:r.prefs?.wind==='m/s'?'m/s':'km/h'}}}catch{return {city:SANTIAGO,favorites:[],prefs:DEFAULT_PREFS}}}
export function writeSaved(city:City,favorites:City[],prefs:Preferences){try{localStorage.setItem(key,JSON.stringify({version:1,city,favorites,prefs}));return true}catch{return false}}
