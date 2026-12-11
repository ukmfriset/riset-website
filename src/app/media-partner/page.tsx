import {HubHome} from '@/components/media-partner/Hub';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Media Partner | UKM-F RISET',description:'Pusat informasi lomba, kegiatan, rilis mitra, dan pengajuan kerja sama UKM-F RISET.',alternates:{canonical:'/media-partner'}};
// Header follows existing compact layout: clamp(40px, 4vw, 64px) 20px 32px.
export default function Page(){return <HubHome/>;}
