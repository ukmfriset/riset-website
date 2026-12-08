export const DEFAULT_PERIOD: '2026';
export const DEPARTMENTS: readonly string[];
export type TeamMember = { _id?: string; nama:string; jabatan:string; prodi:string; isCo?:boolean; divisi?:string; periode?:string };
export type Chairperson = { _id?:string; tahun:string; nama:string; prodi:string };
export function validPeriod(value:unknown): value is string;
export function normalizePeriod(value:unknown):string;
export function selectTeam(staticTeam:Record<string,TeamMember[]>,rows:TeamMember[],period:unknown):Record<string,TeamMember[]>;
export function mergeChairpersons(history:Chairperson[],rows:Chairperson[]):Chairperson[];
