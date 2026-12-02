"use client";
import {usePathname} from 'next/navigation';
import {Analytics} from '@vercel/analytics/next';
import {SpeedInsights} from '@vercel/speed-insights/next';
export default function PublicChrome({children,analytics=false}:{children:React.ReactNode;analytics?:boolean}){const path=usePathname();return path==='/admin'||path.startsWith('/admin/')?null:<>{children}{analytics&&<><Analytics/><SpeedInsights/></>}</>}
