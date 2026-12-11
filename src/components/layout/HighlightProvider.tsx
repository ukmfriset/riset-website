'use client';
import {createContext,useContext,useEffect,useMemo,useState, type ReactNode} from 'react';
import {highlightDefaults,isRecent,type HighlightItem,type HighlightSettings} from '@/lib/highlight-utils.mjs';

type HighlightContextValue = {settings:HighlightSettings; announcements:HighlightItem[]; recentLinks:Set<string>; recentKinds:Set<string>};
const HighlightContext=createContext<HighlightContextValue>({settings:highlightDefaults,announcements:[],recentLinks:new Set(),recentKinds:new Set()});
export function useHighlights(){return useContext(HighlightContext);}
export default function HighlightProvider({settings,items,generatedAt,children}:{settings:HighlightSettings;items:HighlightItem[];generatedAt:number;children:ReactNode}){
  const [now,setNow]=useState(generatedAt);
  useEffect(()=>{
    const sync=()=>setNow(Date.now());
    const id=window.setInterval(sync,60000);
    window.addEventListener('focus',sync);
    sync();
    return ()=>{window.clearInterval(id);window.removeEventListener('focus',sync);};
  },[]);
  const value=useMemo(()=>{
    const recent=items.filter(item=>isRecent(item.day,now,settings.badgeDays));
    return {settings, announcements:settings.enabled?items.filter(item=>item.kind!=="partnerEvent"&&item.kind!=="partnerRelease"&&isRecent(item.day,now,settings.announcementDays)).slice(0,settings.limit):[],recentLinks:new Set(recent.map(item=>item.link)),recentKinds:new Set(recent.map(item=>item.kind))};
  },[items,now,settings]);
  return <HighlightContext.Provider value={value}>{children}</HighlightContext.Provider>;
}
