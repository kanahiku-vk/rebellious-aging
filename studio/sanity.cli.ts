import { defineCliConfig } from 'sanity/cli';

import { rebelliousAgingSanityProjectId } from './lib/project';

export default defineCliConfig({
  api: {
    projectId: rebelliousAgingSanityProjectId(process.env.SANITY_STUDIO_PROJECT_ID),
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  studioHost: process.env.SANITY_STUDIO_HOSTNAME ?? 'rebellious-aging-massic-test',
});
