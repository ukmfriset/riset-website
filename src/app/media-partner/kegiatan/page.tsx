import PartnerList from '@/components/media-partner/PartnerList';
import type {ListParams} from '@/lib/list-utils.mjs';
import type {Metadata} from 'next';
export async function generateMetadata({searchParams}:{searchParams:Promise<ListParams>}):Promise<Metadata>{const p=await searchParams;return {title:'Info Lomba dan Kegiatan | Media Partner UKM-F RISET',description:'Info Lomba dan Kegiatan dari organisasi mitra UKM-F RISET.',alternates:{canonical:'/media-partner/kegiatan'},robots:{index:!Object.keys(p).length,follow:true}};}
export default async function Page({searchParams}:{searchParams:Promise<ListParams>}){return <PartnerList kind="partnerEvent" params={await searchParams}/>;}
