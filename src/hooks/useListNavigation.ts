"use client";
import {useEffect,useRef,useState,useTransition} from 'react';
import {useRouter} from 'next/navigation';
import {listUrl} from '@/lib/list-utils.mjs';
export function useListNavigation(path:string,q:string,category:string) {
 const router=useRouter(); const [rawQuery,setRaw]=useState(q); const [pending,startTransition]=useTransition();
 const [previousRoute,setPreviousRoute]=useState({q,category,path});
 if (previousRoute.q!==q || previousRoute.category!==category || previousRoute.path!==path) {
   setPreviousRoute({q,category,path});
   setRaw(q);
 }
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[q,category,path]);
 const setRawQuery=(value:string)=>{setRaw(value);if(timer.current)clearTimeout(timer.current);if(value.trim()!==q)timer.current=setTimeout(()=>startTransition(()=>router.replace(listUrl(path,value,1,category),{scroll:false})),300);};
 const navigate=(page:number,nextCategory=category)=>{if(timer.current)clearTimeout(timer.current);startTransition(()=>router.push(listUrl(path,rawQuery,rawQuery.trim()===q?page:1,nextCategory),{scroll:false}));};
 return {rawQuery,setRawQuery,pending,navigate};
}
