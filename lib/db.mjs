import { neon } from '@neondatabase/serverless';
import { demoFilms } from './catalog.mjs';
export async function getCatalog(){
 if(!process.env.DATABASE_URL) return { films:demoFilms, connected:false };
 try{
   const sql=neon(process.env.DATABASE_URL);
   const films=await sql`SELECT slug,title,year,duration,genre,type,description,image_url,video_url,mux_playback_id,credit,source_url,featured FROM stream_titles WHERE published=true ORDER BY featured DESC, sort_order, title LIMIT 150`;
   return {films,connected:true};
 }catch(e){console.error('Catalogue query failed:',e.code || e.name); return {films:demoFilms,connected:false};}
}