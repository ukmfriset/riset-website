import {defineType,defineField} from 'sanity';
export default defineType({name:'siteSettings',title:'Pengaturan Website',type:'document',fields:[
 defineField({name:'organization',title:'Nama organisasi',type:'string',validation:r=>r.required().max(120)}),
 defineField({name:'email',title:'Email',type:'string',validation:r=>r.email()}),
 defineField({name:'whatsapp',title:'WhatsApp (62...)',type:'string',validation:r=>r.regex(/^62[0-9]{8,14}$/)}),
 defineField({name:'address',title:'Alamat sekretariat',type:'text'}),
 defineField({name:'instagram',title:'URL Instagram',type:'url',validation:r=>r.uri({scheme:['https']})}),
 defineField({name:'registration',title:'URL Pendaftaran / TONGSIS',type:'url',validation:r=>r.uri({scheme:['https']})}),
 defineField({name:'activePeriod',title:'Periode kepengurusan aktif',type:'string',initialValue:'2026',description:'Siapkan dan Publish seluruh pengurus periode baru terlebih dahulu. Ubah tahun ini hanya setelah data lengkap. Jika kosong, website memakai 2026.',validation:r=>r.regex(/^[1-9][0-9]{3}$/).error('Gunakan tahun empat digit, misalnya 2027.')}),
 defineField({name:'highlight',title:'Smart Content Highlight',type:'object',fields:[
  defineField({name:'enabled',title:'Aktifkan Announcement Bar',type:'boolean',initialValue:true}),
  defineField({name:'announcementDays',title:'Rentang publikasi (hari)',type:'number',initialValue:30,validation:r=>r.integer().min(1).max(90)}),
  defineField({name:'badgeDays',title:'Durasi badge BARU dan indikator (hari)',type:'number',initialValue:7,validation:r=>r.integer().min(1).max(30)}),
  defineField({name:'limit',title:'Maksimal publikasi pada bar',type:'number',initialValue:5,validation:r=>r.integer().min(1).max(10)}),
  defineField({name:'intervalSeconds',title:'Interval pergantian (detik)',type:'number',initialValue:5,validation:r=>r.integer().min(3).max(30)}),
 ]}),
]});
