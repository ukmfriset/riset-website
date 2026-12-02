import { createClient } from 'next-sanity';
import { projectId, dataset, apiVersion } from './env';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // ISR menggunakan API origin agar revalidasi tidak membaca cache CDN lama.
  perspective: "published",
});