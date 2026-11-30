export interface City {id:number;name:string;country:string;admin1?:string;latitude:number;longitude:number;timezone?:string}
export interface Preferences {temperature:'C'|'F';wind:'km/h'|'m/s'}
export type Value=number|null;
export interface Hour {time:number;temperature:Value;probability:Value;code:Value;day:Value;uv:Value}
export interface Day {date:string;max:Value;min:Value;probability:Value;code:Value;sunrise:Value;sunset:Value}
export interface Snapshot {cityId:number;timezone:string;fetchedAt:number;current:{time:number;temperature:Value;feels:Value;humidity:Value;wind:Value;direction:Value;pressure:Value;rain:Value;code:Value;day:Value};hourly:Hour[];daily:Day[]}
export const SANTIAGO:City={id:3871336,name:'Santiago',admin1:'Región Metropolitana',country:'Chile',latitude:-33.45,longitude:-70.67,timezone:'America/Santiago'};
export const DEFAULT_PREFS:Preferences={temperature:'C',wind:'km/h'};
