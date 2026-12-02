import { timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
export const runtime='nodejs';
export async function POST(request:Request) {
 const secret=process.env.SANITY_REVALIDATE_SECRET;
 if(!secret)return Response.json({error:'Webhook not configured'},{status:503});
 const provided=request.headers.get('authorization') || '';
 const expected=Buffer.from(`Bearer ${secret}`); const actual=Buffer.from(provided);
 if(actual.length!==expected.length || !timingSafeEqual(actual,expected))return Response.json({error:'Unauthorized'},{status:401});
 revalidateTag('content','max'); revalidateTag('settings','max');
 revalidatePath('/', 'layout'); revalidatePath('/sitemap.xml'); revalidatePath('/rss.xml');
 return Response.json({revalidated:true});
}
