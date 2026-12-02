import KontakClient from '@/components/KontakClient';
import {getSettings} from '@/lib/settings';
export const metadata={title:'Kontak | UKM-F Riset',alternates:{canonical:'/kontak'}};
export default async function Page(){return <KontakClient settings={await getSettings()}/>}
