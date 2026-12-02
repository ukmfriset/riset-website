export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'pk9ax0m4';

if (!/^[a-z0-9]+$/.test(projectId)) throw new Error("Invalid Sanity project ID");
if (!/^[a-z0-9_-]+$/.test(dataset)) throw new Error("Invalid Sanity dataset");
if (!/^\d{4}-\d{2}-\d{2}$/.test(apiVersion) || !Number.isFinite(Date.parse(apiVersion))) throw new Error("Invalid Sanity API version");
