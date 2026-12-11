import {defineField,defineType} from 'sanity';
import PartnerReferenceInput from '../components/PartnerReferenceInput';
import {normalizeSlug} from '@/lib/slug-utils.mjs';
import {partnerCategories,safePartnerUrl,validPartnerSlug} from '@/lib/partner-policy.mjs';
const externalUrl=(name:string,title:string,required=false)=>defineField({name,title,type:'url',validation:R=>{const rule=R.custom(v=>!v||safePartnerUrl(v)?true:'Gunakan URL HTTP(S) tanpa kredensial.');return required?rule.required():rule;}});
const image=(name:string,title:string)=>defineField({name,title,type:'image',options:{hotspot:true},fields:[defineField({name:'alt',type:'string',title:'Alt text',validation:R=>R.required()})]});
export const partnerOrganization=defineType({name:'partnerOrganization',title:'Data Organisasi Mitra',type:'document',fields:[defineField({name:'name',title:'Nama Organisasi',type:'string',validation:R=>R.required()}),image('logo','Logo'),externalUrl('website','Website resmi')]});
const common=[
 defineField({name:'title',title:'Judul publikasi',type:'string',validation:R=>R.required()}),
 defineField({name:'slug',title:'Slug',type:'slug',options:{source:'title',slugify:normalizeSlug,maxLength:200},validation:R=>R.required().custom(v=>!v||(typeof v==='object'&&'current' in v&&validPartnerSlug(v.current))?true:'Gunakan Generate untuk slug yang valid.')}),
 defineField({name:'partner',title:'Organisasi Mitra',type:'reference',to:[{type:'partnerOrganization'}],components:{input:PartnerReferenceInput},description:'Cari organisasi yang sudah ada, atau ketik nama dan gunakan langsung dari postingan.',validation:R=>R.required()}),
 defineField({name:'publishedAt',title:'Tanggal publikasi (WIB)',type:'date',validation:R=>R.required()}),
 defineField({name:'excerpt',title:'Ringkasan',type:'text',rows:3,validation:R=>R.required().max(320)}),
 defineField({name:'body',title:'Isi lengkap (teks)',type:'text',rows:12,description:'Gunakan paragraf terpisah. Jangan menyalin materi tanpa izin. Link resmi diisi pada kolom khusus.'}),
 externalUrl('sourceUrl','Sumber resmi',true),
 defineField({name:'seoTitle',title:'SEO title',type:'string',validation:R=>R.max(70).warning()}),
 defineField({name:'seoDescription',title:'SEO description',type:'text',validation:R=>R.max(160).warning()}),
 defineField({name:'duplicate',title:'Salinan penuh / materi duplikat',type:'boolean',initialValue:false}),
 defineField({name:'indexApproved',title:'Izinkan Google mengindeks (setelah review editorial)',type:'boolean',initialValue:false,description:'Default noindex. Aktifkan hanya untuk konten relevan, original/bernilai tambah, isi minimal 300 karakter, ringkasan minimal 60 karakter, sumber resmi valid, dan bukan duplikat. Ambang ini aturan internal, bukan syarat Google.'})
];
export const partnerEvent=defineType({name:'partnerEvent',title:'Info Lomba & Kegiatan',type:'document',fields:[...common.slice(0,4),image('image','Poster acara'),...common.slice(4),
 defineField({name:'category',title:'Kategori',type:'string',options:{list:partnerCategories.map(v=>({title:v,value:v}))},validation:R=>R.required()}),
 defineField({name:'deadline',title:'Deadline pendaftaran (WIB)',type:'date'}),
 defineField({name:'eventDate',title:'Tanggal pelaksanaan',type:'date',validation:R=>R.required()}),
 defineField({name:'eventEnd',title:'Tanggal selesai (opsional)',type:'date',validation:R=>R.custom((v,ctx)=>!v||typeof ctx.document?.eventDate!=='string'||(typeof v==='string'&&v>=ctx.document.eventDate)?true:'Tanggal selesai harus setelah tanggal mulai.')}),
 defineField({name:'fee',title:'Biaya pendaftaran',type:'string'}),externalUrl('registrationUrl','Link pendaftaran'),defineField({name:'contact',title:'Kontak panitia (publik)',type:'string'})
],orderings:[{title:'Publikasi terbaru',name:'recent',by:[{field:'publishedAt',direction:'desc'}]}]});
export const partnerRelease=defineType({name:'partnerRelease',title:'Rilis Berita Mitra',type:'document',fields:[...common.slice(0,4),image('image','Foto utama kegiatan'),defineField({name:'gallery',title:'Galeri foto kegiatan (opsional)',type:'array',of:[{type:'image',options:{hotspot:true},fields:[defineField({name:'alt',title:'Alt text',type:'string',validation:R=>R.required()}),defineField({name:'caption',title:'Keterangan foto',type:'string'})]}],validation:R=>R.max(12)}),...common.slice(4),defineField({name:'author',title:'Penulis asli / tim media mitra',type:'string',validation:R=>R.required()})],orderings:[{title:'Publikasi terbaru',name:'recent',by:[{field:'publishedAt',direction:'desc'}]}]});
