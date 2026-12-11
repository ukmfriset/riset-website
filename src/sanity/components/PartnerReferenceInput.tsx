'use client';

import {useState} from 'react';
import {set, useClient, type ReferenceInputProps} from 'sanity';
import {normalizePartnerName, partnerNameKey} from '@/lib/partner-name.mjs';

// Retain Studio's reference search, preview and existing organization editor.
export default function PartnerReferenceInput(props: ReferenceInputProps) {
  const client = useClient({apiVersion: '2026-01-01'});
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const cleanName = normalizePartnerName(name);

  async function handleUseName() {
    if (busy || props.readOnly || !cleanName || cleanName.length > 120) return;
    setBusy(true);
    setMessage('');
    try {
      const key = partnerNameKey(cleanName);
      const organizations = await client.withConfig({useCdn:false,perspective:'published'}).fetch<{_id:string;name:string}[]>(
        '*[_type == "partnerOrganization" && defined(name)]{_id,name}'
      );
      const matches = organizations.filter(org => partnerNameKey(org.name) === key);
      if (matches.length > 1) {
        setMessage('Ada beberapa organisasi dengan nama yang sama. Pilih salah satu dari pencarian di atas.');
        return;
      }
      let id = matches[0]?._id;
      if (!id) {
        const hash = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
        id = 'partner-org-' + Array.from(new Uint8Array(hash), b=>b.toString(16).padStart(2,'0')).join('');
        const org = await client.createIfNotExists({_id:id,_type:'partnerOrganization',name:cleanName});
        if (org._type !== 'partnerOrganization' || partnerNameKey(org.name) !== key) throw new Error('Invalid organization');
        id = org._id;
      }
      props.onChange(set({_type:'reference',_ref:id}));
      setName('');
      setMessage(matches.length ? 'Organisasi dari riwayat dipilih.' : 'Organisasi baru tersimpan dan dipilih.');
    } catch {
      setMessage('Organisasi belum dapat disimpan. Periksa koneksi dan izin Sanity, lalu coba lagi.');
    } finally {
      setBusy(false);
    }
  }

  return <div style={{display:'grid',gap:12}}>
    {props.renderDefault(props)}
    {!props.readOnly && <div style={{display:'grid',gap:8,padding:12,border:'1px solid var(--card-border-color, #aaa)',borderRadius:8}}>
      <label style={{display:'grid',gap:6,fontSize:13}}>
        Nama organisasi baru atau dari riwayat
        <input type="text" value={name} maxLength={120} disabled={busy} onChange={e=>{setName(e.target.value);setMessage('');}} placeholder="Ketik nama organisasi..." style={{padding:8,borderRadius:4,border:'1px solid #aaa',background:'transparent',color:'inherit',font:'inherit'}}/>
      </label>
      <button type="button" disabled={busy||!cleanName} onClick={()=>void handleUseName()} style={{padding:10,borderRadius:5,border:'1px solid #aaa',background:'transparent',color:'inherit',font:'inherit',cursor:busy?'wait':'pointer'}}>{busy?'Menyimpan...':'Gunakan nama ini'}</button>
      <small>Nama baru langsung disimpan ke Data Organisasi Mitra pada dataset Studio yang aktif. Nama lama digunakan kembali. Logo dan website dapat dilengkapi melalui editor referensi di atas.</small>
      <span role="status" aria-live="polite" style={{fontSize:13}}>{message}</span>
    </div>}
  </div>;
}
