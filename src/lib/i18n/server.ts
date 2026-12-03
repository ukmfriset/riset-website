import {cookies} from 'next/headers';
import {normalizeLanguage} from './dictionary.mjs';
export async function getLanguage(){return normalizeLanguage((await cookies()).get('riset-language')?.value);}
