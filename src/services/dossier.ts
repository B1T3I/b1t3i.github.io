import { cache } from 'react'
import maps from '@/data/map-art.json'
import { gallery } from './majors'
const database=()=>process.env.CS_DATA_SOURCE==='database'
const local=cache(async(id:string)=>(await import('../../prisma/records')).localRecord(id))
export const competition=cache(async(id:string)=>database()?(await import('@/repositories/record-db')).databaseCompetition(id):(await local(id)).competition)
export const statistics=cache(async(id:string)=>database()?(await import('@/repositories/record-db')).databaseScores(id):(await local(id)).scores)
export const mapArt=(name:string,game:string)=>{
 const views:Record<string,string>=maps
 return views[name+'-'+game]??views[name]
}
export async function related(id:string){
 const all=await gallery(),i=all.findIndex(t=>t.id===id)
 const e=all[i]
 return [all[i+1],all[i-1],all.find((a,j)=>Math.abs(j-i)>1&&(a.champion===e.champion||a.brazil&&e.brazil))??all.find((a,j)=>Math.abs(j-i)>1&&a.gameId===e.gameId)]
}
