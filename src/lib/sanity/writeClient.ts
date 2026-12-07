import { createClient } from '@sanity/client';

import { rebelliousAgingSanityProjectId } from './project';

export const sanityWriteClient = createClient({
  projectId: rebelliousAgingSanityProjectId(import.meta.env.SANITY_PROJECT_ID),
  dataset: import.meta.env.SANITY_DATASET ?? 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
  token: import.meta.env.SANITY_WRITE_TOKEN || import.meta.env.SANITY_API_TOKEN,
});
