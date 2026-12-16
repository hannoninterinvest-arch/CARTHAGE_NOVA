import {getCatalog} from '../lib/db.mjs';
import Cinema from './cinema';
export const dynamic = 'force-dynamic';
export default async function Page(){const {films,connected}=await getCatalog();return <Cinema films={films} connected={connected}/>;}