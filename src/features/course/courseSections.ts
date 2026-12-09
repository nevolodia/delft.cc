import type { CourseOptions } from '../../curriculum';

export type CourseSection = {
  title: string;
  content: string;
};

export function getCourseSections(options?: CourseOptions): CourseSection[] {
  const sections = new Map<string, string | null>([
    ['Short', options?.details ?? ''],
    ['Studying', ''],
    ['Exam', ''],
    ['Materials', ''],
  ]);

  for (const [title, content] of Object.entries(options?.sections ?? {})) {
    sections.set(title, content);
  }

  return [...sections].flatMap(([title, content]) => {
    if (content === null) return [];

    return [{ title, content: content.trim() ? content : 'Under construction' }];
  });
}
