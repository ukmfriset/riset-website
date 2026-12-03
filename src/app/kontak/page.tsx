import {getLanguage} from "@/lib/i18n/server";
import KontakClient from '@/components/KontakClient';
import {getSettings} from '@/lib/settings';
const metadata={title:'Kontak | UKM-F Riset',alternates:{canonical:'/kontak'}};
export default async function Page(){return <KontakClient settings={await getSettings()}/>}

export async function generateMetadata(){return (await getLanguage()) === "en" ? {...metadata,title:"Contact | UKM-F Riset"} : metadata;}
