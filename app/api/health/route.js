import {neon} from '@neondatabase/serverless';
export const dynamic='force-dynamic';
export async function GET(){
 try{if(!process.env.DATABASE_URL) throw Error('unconfigured');const sql=neon(process.env.DATABASE_URL);const rows=await sql`SELECT count(*)::int AS count FROM stream_titles WHERE published=true`;return Response.json({status:'ok',database:'connected',published:rows[0].count});}
 catch{return Response.json({status:'degraded',database:'unavailable'},{status:503});}
}