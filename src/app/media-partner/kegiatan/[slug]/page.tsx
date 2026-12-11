import PartnerDetail,{partnerMetadata} from '@/components/media-partner/PartnerDetail';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){return partnerMetadata('partnerEvent',(await params).slug);}
export default async function Page({params}:Props){return <PartnerDetail kind="partnerEvent" slug={(await params).slug}/>;}
