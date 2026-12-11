import PartnerList from '@/components/media-partner/PartnerList';
import type {ListParams} from '@/lib/list-utils.mjs';
import type {Metadata} from 'next';
export async function generateMetadata({searchParams}:{searchParams:Promise<ListParams>}):Promise<Metadata>{const p=await searchParams;return {title:'Rilis Berita Mitra | Media Partner UKM-F RISET',description:'Rilis Berita Mitra dari organisasi mitra UKM-F RISET.',alternates:{canonical:'/media-partner/rilis'},robots:{index:!Object.keys(p).length,follow:true}};}
export default async function Page({searchParams}:{searchParams:Promise<ListParams>}){return <PartnerList kind="partnerRelease" params={await searchParams}/>;}
