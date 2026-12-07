/**
 * Rebellious Aging's Sanity project. The id is public; tokens stay in env.
 * Scripts refuse any other id so a copied .env cannot export or write another client's project.
 */
export const REBELLIOUS_AGING_SANITY_PROJECT_ID = 'stu1c5ff';
export const REBELLIOUS_AGING_SITE_FOLDER = 'rebellious-aging';

export function rebelliousAgingSanityProjectId(fromEnv: string | undefined): string {
  const projectId = fromEnv?.trim() ?? '';
  if (projectId && projectId !== REBELLIOUS_AGING_SANITY_PROJECT_ID) {
    throw new Error(
      `Refusing Sanity project "${projectId}". Rebellious Aging is locked to ${REBELLIOUS_AGING_SANITY_PROJECT_ID}.`
    );
  }
  return REBELLIOUS_AGING_SANITY_PROJECT_ID;
}
