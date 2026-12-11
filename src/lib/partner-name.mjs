export function normalizePartnerName(value) {
 return typeof value==='string'?value.normalize('NFKC').trim().replace(/\s+/gu,' '):'';
}
export function partnerNameKey(value) {return normalizePartnerName(value).toLocaleLowerCase('id-ID');}
