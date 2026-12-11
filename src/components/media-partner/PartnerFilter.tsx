'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {Check,ChevronDown} from 'lucide-react';
import styles from './Hub.module.css';
type Option={value:string;label:string};
export default function PartnerFilter({name,label,initialValue,options}:{name:string;label:string;initialValue:string;options:Option[]}){
 const [value,setValue]=useState(initialValue);
 const [open,setOpen]=useState(false);
 const root=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const id=useId();
 useEffect(()=>{
  if(!open)return;
  const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!root.current?.contains(event.target))setOpen(false);};
  document.addEventListener('pointerdown',outside);
  return ()=>document.removeEventListener('pointerdown',outside);
 },[open]);
 const selected=options.find(option=>option.value===value)||options[0];
 return <div className={styles.filterField} ref={root} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setOpen(false);}} onKeyDown={event=>{if(event.key==='Escape'&&open){event.preventDefault();setOpen(false);trigger.current?.focus();}}}>
  <span id={`${id}-label`} className={styles.filterLabel}>{label}</span>
  <input type="hidden" name={name} value={selected.value}/>
  <button type="button" ref={trigger} className={styles.filterTrigger} aria-labelledby={`${id}-label ${id}-value`} aria-expanded={open} aria-controls={`${id}-panel`} onClick={()=>setOpen(v=>!v)}><span id={`${id}-value`}>{selected.label}</span><ChevronDown size={16} aria-hidden="true"/></button>
  <div id={`${id}-panel`} className={styles.filterPanel} hidden={!open} role="group" aria-labelledby={`${id}-label`}>
   {options.map(option=><button key={option.value} type="button" className={styles.filterOption} aria-pressed={selected.value===option.value} onClick={()=>{setValue(option.value);setOpen(false);trigger.current?.focus();}}><span>{option.label}</span>{selected.value===option.value&&<Check size={16} aria-hidden="true"/>}</button>)}
  </div>
 </div>;
}
