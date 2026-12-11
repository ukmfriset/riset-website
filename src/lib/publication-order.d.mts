import type { PublicationRow } from "./highlight-utils.mjs";
export type PublicationIndexRow = PublicationRow & {documentId:string};
export function orderedPublicationPage(rows:PublicationIndexRow[],start:number,end:number):string[];
