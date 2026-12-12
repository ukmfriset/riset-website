export type PartnerKind='partnerEvent'|'partnerRelease';
export type PartnerRow={kind:PartnerKind;slug:string;title:string;partner:string;publishedAt:string;category?:string;body?:string;excerpt?:string;image?:string;imageAlt?:string;gallery?:{key:string;url:string;alt?:string;caption?:string}[];logo?:string;sourceName?:string;sourceUrl?:string;registrationUrl?:string;deadline?:string;eventDate?:string;eventEnd?:string;fee?:string;contact?:string;author?:string;seoTitle?:string;seoDescription?:string;indexApproved?:boolean;duplicate?:boolean;preview?:boolean;updated?:string};
export const partnerCategories: readonly string[];
export function partnerPath(kind:PartnerKind,slug:string):string;
export function validPartnerSlug(slug:unknown):boolean;
export function safePartnerUrl(value:unknown):string|null;
export function isPartnerVisible(row:PartnerRow,now?:number):boolean;
export function canIndexPartner(row:PartnerRow,now?:number):boolean;
export function partnerEventStatus(row:PartnerRow,now?:number):string;
