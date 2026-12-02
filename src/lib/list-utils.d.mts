export type ListParams = Record<string, string | string[] | undefined>;
export function parseList(params?: ListParams, size?: number): {q:string;page:number;category:string;size:number};
export function pageBounds(page:number,total:number,size:number): {page:number;pages:number;start:number;end:number};
export function listUrl(path:string,q:string,page:number,category?:string):string;
export function xmlEscape(value:unknown):string;
export function safeHttps(value:unknown,fallback:string):string;
