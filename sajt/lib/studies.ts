// Studije slučaja koje postoje na sajtu (/radovi/<slug>). Link „Sljedeći rad“ se prikazuje samo ka studiji sa ovog spiska.
export const STUDY_SLUGS = ["stara-varos", "frizeraj", "dental-studio", "ognjiste", "okucnica", "taman", "fitness-coaching"] as const;
export type StudySlug = (typeof STUDY_SLUGS)[number];
export const hasStudy = (slug: string): slug is StudySlug => (STUDY_SLUGS as readonly string[]).includes(slug);
