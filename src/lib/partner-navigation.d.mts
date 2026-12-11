import type {PartnerRow} from './partner-policy.mjs';
export function partnerPageNumbers(page:number,pages:number):(number|'...')[];
export function relatedPartners(current:PartnerRow,rows:PartnerRow[],now?:number):PartnerRow[];
