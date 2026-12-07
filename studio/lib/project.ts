/**
 * Keep in sync with src/lib/sanity/project.ts.
 * Studio cannot import from the Astro app, so the lock lives in both places.
 */
export const REBELLIOUS_AGING_SANITY_PROJECT_ID = 'stu1c5ff';

export function rebelliousAgingSanityProjectId(fromEnv: string | undefined): string {
  const projectId = fromEnv?.trim() ?? '';
  if (projectId && projectId !== REBELLIOUS_AGING_SANITY_PROJECT_ID) {
    throw new Error(
      `Refusing Sanity project "${projectId}". Rebellious Aging Studio is locked to ${REBELLIOUS_AGING_SANITY_PROJECT_ID}. Do not deploy or log this Studio into another project.`
    );
  }
  return REBELLIOUS_AGING_SANITY_PROJECT_ID;
}
