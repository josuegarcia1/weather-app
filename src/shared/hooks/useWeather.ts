import {useEffect,useState,useRef,useCallback} from 'react';
import {fetchWeather} from '../../core/api/weather';
import {cityKey,readCache,writeCache,TTL,MAX_AGE} from '../../core/storage/cache';
import type {City,Snapshot} from '../types/weather';
type State={key:string;data:Snapshot|null;loading:boolean;error:string|null};
export function useWeather(city:City){
 const key=cityKey(city);
 const [state,setState]=useState<State>(()=>({key,data:null,loading:true,error:null}));
 const [refresh,setRefresh]=useState(0);const seq=useRef(0),forced=useRef(false),busy=useRef(false);
 const reload=useCallback(()=>{if(busy.current)return;forced.current=true;setRefresh(n=>n+1)},[]);
 useEffect(()=>{const id=++seq.current,controller=new AbortController(),prior=readCache(city),force=forced.current;forced.current=false;
 let timer:ReturnType<typeof setTimeout>|undefined,expiry:ReturnType<typeof setTimeout>|undefined;
 const expire=()=>setState(s=>s.key===key&&s.data&&Date.now()-s.data.fetchedAt>=MAX_AGE?{...s,data:null,error:s.error??'El último pronóstico ha caducado. Actualiza para obtener información reciente.'}:s);
 const scheduleExpiry=(data:Snapshot)=>{clearTimeout(expiry);expiry=setTimeout(expire,Math.max(0,MAX_AGE-(Date.now()-data.fetchedAt)))};
 if(prior)scheduleExpiry(prior);
 const schedule=(data:Snapshot)=>{timer=setTimeout(()=>{if(document.visibilityState==='visible')reload()},Math.max(1000,TTL-(Date.now()-data.fetchedAt)))};
 const resume=()=>{expire();if(document.visibilityState==='visible'&&!busy.current){const cached=readCache(city);if(!cached||Date.now()-cached.fetchedAt>=TTL)reload()}};
 document.addEventListener('visibilitychange',resume);
 if(prior&&!force&&Date.now()-prior.fetchedAt<TTL){busy.current=false;setState({key,data:prior,loading:false,error:null});schedule(prior)}
 else{busy.current=true;setState({key,data:prior,loading:true,error:null});
 fetchWeather(city,controller.signal).then(data=>{if(controller.signal.aborted||id!==seq.current)return;writeCache(city,data);busy.current=false;setState({key,data,loading:false,error:null});schedule(data);scheduleExpiry(data)}).catch(e=>{if(controller.signal.aborted||id!==seq.current)return;busy.current=false;setState({key,data:prior&&Date.now()-prior.fetchedAt<MAX_AGE?prior:null,loading:false,error:e instanceof Error&&e.name!=='TimeoutError'&&e.name!=='TypeError'?e.message:'No se pudo conectar al servicio meteorológico. Intenta nuevamente.'})})}
 return()=>{controller.abort();busy.current=false;clearTimeout(timer);clearTimeout(expiry);document.removeEventListener('visibilitychange',resume)};
 },[key,refresh,reload]);
 const active=state.key===key?state:{key,data:null,loading:true,error:null};
 return {...active,stale:!!active.data&&Date.now()-active.data.fetchedAt>=TTL,reload};
}
