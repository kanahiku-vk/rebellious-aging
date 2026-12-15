import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';

import { rebelliousAgingSanityProjectId } from './lib/project';
import { schemaTypes } from './schemas';
import { structure } from './structure';
import { withMassicSchema } from '@massic/sections/sanity';
import { massicPublishingPlugin } from '@massic/sections/sanity/publishing';

export default defineConfig({
  name: 'agency-site',
  title: 'Studio',

  // Project id is locked in ./lib/project.ts
  projectId: rebelliousAgingSanityProjectId(process.env.SANITY_STUDIO_PROJECT_ID),
  dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',

  plugins: [structureTool({ structure }), visionTool(), massicPublishingPlugin()],

  schema: {
    types: withMassicSchema(schemaTypes, { publishing: true }),
  },
});
