import {defineField,defineType} from 'sanity';
import PartnerReferenceInput from '../components/PartnerReferenceInput';
import {jakartaDay} from '@/lib/highlight-utils.mjs';
import {normalizeSlug} from '@/lib/slug-utils.mjs';
import {partnerCategories,safePartnerUrl,validPartnerSlug} from '@/lib/partner-policy.mjs';
const externalUrl=(name:string,title:string,required=false)=>defineField({name,title,type:'url',group:'extra',validation:R=>{const rule=R.custom(v=>!v||safePartnerUrl(v)?true:'Gunakan URL HTTP(S) tanpa kredensial.');return required?rule.required():rule;}});
const image=(name:string,title:string)=>defineField({name,title,type:'image',group:'media',options:{hotspot:true},fields:[defineField({name:'alt',type:'string',title:'Alt text (opsional)'})]});
const groups=[{name:'main',title:'Utama',default:true},{name:'media',title:'Media'},{name:'extra',title:'Tambahan'},{name:'seo',title:'SEO'}];
const initialValue=()=>({duplicate:false,indexApproved:false,publishedAt:new Date(jakartaDay(Date.now())*86400000).toISOString().slice(0,10)});
export const partnerOrganization=defineType({name:'partnerOrganization',title:'Data Organisasi Mitra',type:'document',groups,fields:[defineField({name:'name',group:'main',title:'Nama Organisasi',type:'string',validation:R=>R.required()}),image('logo','Logo'),externalUrl('website','Website resmi')]});
const common=[
 defineField({name:'title',group:'main',title:'Judul publikasi',type:'string',validation:R=>R.required()}),
 defineField({name:'slug',group:'main',title:'Slug',type:'slug',options:{source:'title',slugify:normalizeSlug,maxLength:200},validation:R=>R.required().custom(v=>!v||(typeof v==='object'&&'current' in v&&validPartnerSlug(v.current))?true:'Gunakan Generate untuk slug yang valid.')}),
 defineField({name:'partner',group:'main',title:'Organisasi Mitra',type:'reference',to:[{type:'partnerOrganization'}],components:{input:PartnerReferenceInput},description:'Cari organisasi yang sudah ada, atau ketik nama dan gunakan langsung dari postingan.',validation:R=>R.required()}),
 defineField({name:'publishedAt',group:'main',title:'Tanggal publikasi (WIB)',type:'date',validation:R=>R.required()}),
 defineField({name:'excerpt',group:'extra',title:'Ringkasan',type:'text',rows:3,validation:R=>R.max(320).warning()}),
 defineField({name:'body',group:'main',title:'Isi lengkap (teks)',type:'text',rows:12,description:'Gunakan paragraf terpisah. Jangan menyalin materi tanpa izin. Link resmi diisi pada kolom khusus.'}),
 defineField({name:'sourceName',group:'extra',title:'Nama sumber (opsional)',type:'string'}),
 externalUrl('sourceUrl','Sumber resmi (opsional)'),
 defineField({name:'seoTitle',group:'seo',title:'SEO title',type:'string',validation:R=>R.max(70).warning()}),
 defineField({name:'seoDescription',group:'seo',title:'SEO description',type:'text',validation:R=>R.max(160).warning()}),
 defineField({name:'duplicate',group:'seo',title:'Salinan penuh / materi duplikat',type:'boolean',initialValue:false}),
 defineField({name:'indexApproved',group:'seo',title:'Izinkan Google mengindeks (setelah review editorial)',type:'boolean',initialValue:false,description:'Default noindex. Aktifkan hanya untuk konten relevan, original/bernilai tambah, isi minimal 300 karakter, ringkasan minimal 60 karakter, sumber resmi valid, dan bukan duplikat. Ambang ini aturan internal, bukan syarat Google.'})
];
export const partnerEvent=defineType({name:'partnerEvent',title:'Info Lomba & Kegiatan',type:'document',groups,initialValue,fields:[...common.slice(0,4),image('image','Poster acara'),...common.slice(4),
 defineField({name:'category',group:'main',title:'Kategori',type:'string',options:{list:partnerCategories.map(v=>({title:v,value:v}))},validation:R=>R.required()}),
 defineField({name:'deadline',group:'extra',title:'Deadline pendaftaran (WIB)',type:'date'}),
 defineField({name:'eventDate',group:'extra',title:'Tanggal pelaksanaan',type:'date'}),
 defineField({name:'eventEnd',group:'extra',title:'Tanggal selesai (opsional)',type:'date',validation:R=>R.custom((v,ctx)=>!v||typeof ctx.document?.eventDate!=='string'||(typeof v==='string'&&v>=ctx.document.eventDate)?true:'Tanggal selesai harus setelah tanggal mulai.')}),
 defineField({name:'fee',group:'extra',title:'Biaya pendaftaran',type:'string'}),externalUrl('registrationUrl','Link pendaftaran'),defineField({name:'contact',group:'extra',title:'Kontak panitia (publik)',type:'string'})
],orderings:[{title:'Publikasi terbaru',name:'recent',by:[{field:'publishedAt',direction:'desc'}]}]});
export const partnerRelease=defineType({name:'partnerRelease',title:'Rilis Berita Mitra',type:'document',groups,initialValue,fields:[...common.slice(0,4),image('image','Foto utama kegiatan'),defineField({name:'gallery',group:'media',title:'Galeri foto kegiatan (opsional)',type:'array',of:[{type:'image',options:{hotspot:true},fields:[defineField({name:'alt',title:'Alt text (opsional)',type:'string'}),defineField({name:'caption',title:'Keterangan foto',type:'string'})]}],validation:R=>R.max(12)}),...common.slice(4).filter(field=>field.name!=='body'),defineField({name:'body',group:'main',title:'Isi lengkap (teks)',type:'text',rows:12,validation:R=>R.required().custom(v=>typeof v==='string'&&v.trim().length>0?true:'Isi berita tidak boleh kosong.')}),defineField({name:'author',group:'extra',title:'Penulis asli / tim media mitra',type:'string'})],orderings:[{title:'Publikasi terbaru',name:'recent',by:[{field:'publishedAt',direction:'desc'}]}]});
