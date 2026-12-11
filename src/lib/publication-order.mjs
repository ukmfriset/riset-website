import { publicationDay } from "./highlight-utils.mjs";

// Normalize before slicing; invalid dates follow valid dates, with stable document-ID ties.
export function orderedPublicationPage(rows, start, end) {
  return rows.map(row => ({ id: row.documentId, day: publicationDay(row) }))
    .sort((a,b) => (b.day ?? -Infinity) - (a.day ?? -Infinity) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .slice(start,end).map(row => row.id);
}
