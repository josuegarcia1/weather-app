import {useEffect,useState,useRef,useCallback} from 'react';
import {fetchWeather} from '../../core/api/weather';
import type {City,Snapshot} from '../types/weather';
const cache=new Map<number,Snapshot>(),TTL=600000;
export function useWeather(city:City){const [state,setState]=useState<{id:number;data:Snapshot|null;loading:boolean;error:string|null}>(()=>({id:city.id,data:null,loading:true,error:null}));const [refresh,setRefresh]=useState(0);const sequence=useRef(0);const forced=useRef(false);
 const reload=useCallback(()=>{forced.current=true;setRefresh(n=>n+1)},[]);
 useEffect(()=>{const id=++sequence.current,controller=new AbortController(),prior=cache.get(city.id)??null;const force=forced.current;forced.current=false;
 if(prior&&!force&&Date.now()-prior.fetchedAt<TTL){setState({id:city.id,data:prior,loading:false,error:null});return}
 setState({id:city.id,data:prior,loading:true,error:null});
 fetchWeather(city,controller.signal).then(data=>{if(controller.signal.aborted||id!==sequence.current)return;cache.set(city.id,data);if(cache.size>30)cache.delete(cache.keys().next().value!);setState({id:city.id,data,loading:false,error:null})}).catch(e=>{if(controller.signal.aborted||id!==sequence.current)return;setState({id:city.id,data:prior,loading:false,error:e instanceof Error&&e.name!=='TimeoutError'?e.message:'La consulta tardó demasiado. Intenta nuevamente.'})});
 return ()=>controller.abort();
 },[city.id,city.latitude,city.longitude,refresh]);
 return {...(state.id===city.id?state:{id:city.id,data:null,loading:true,error:null}),reload};
}
