import aerospace from '../data/aerospace';
import cs from '../data/cs';
import nano from '../data/nano';

type Quarter = 1 | 2 | 3 | 4;

export type CourseOptions = {
  quarters?: Quarter[];
  note?: string;
  details?: string;
  // Section titles are keys. Use null to remove a section for this course.
  sections?: Record<string, string | null>;
};

export type Course = [code: string | null, title: string, credits: number | string | null, options?: CourseOptions];

export type Period = {
  quarters: Quarter[];
  courses?: Course[];
  choices?: Course[];
  choiceLabel?: string;
  choiceInfo?: string;
  fullHeight?: boolean;
};

export type Year = {
  periods: Period[];
  sharedPeriods?: Period[];
  sharedChoice?: { label: string; info?: string };
  note?: string;
};

export type Programme = {
  name: string;
  academicYear: string;
  source: { label: string; url: string };
  years: [Year, Year, Year];
};

export type ProgrammeId = 'cs' | 'aerospace' | 'nano';

export type CourseMatch = {
  course: Course;
  year: number;
  quarters: Quarter[];
};

export const programmes: Record<ProgrammeId, Programme> = { cs, aerospace, nano };

export const programmeLinks: { id: ProgrammeId; label: string }[] = [
  { id: 'cs', label: 'CS' },
  { id: 'aerospace', label: 'Aerospace' },
  { id: 'nano', label: 'Nanobiology' },
];

export function isProgrammeId(id: string | undefined): id is ProgrammeId {
  return id !== undefined && Object.hasOwn(programmes, id);
}

export function schedulePath(id: ProgrammeId) {
  return id === 'cs' ? '/' : `/${id}`;
}

export function courseId([code, title]: Course) {
  return (code ?? title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function quarterRange(quarters: Quarter[]) {
  return quarters.length === 1 ? `${quarters[0]}` : `${quarters[0]}–${quarters.at(-1)}`;
}

export function quarterLabel(quarters: Quarter[]) {
  return `Q${quarterRange(quarters)}`;
}

export function findCourse(programme: Programme, id: string): CourseMatch | undefined {
  const years = programme.years.entries();

  for (const [index, year] of years) {
    for (const period of [...year.periods, ...(year.sharedPeriods ?? [])]) {
      const courses = [...(period.courses ?? []), ...(period.choices ?? [])];
      const course = courses.find((entry) => courseId(entry) === id);

      if (course) {
        return { course, year: index + 1, quarters: course[3]?.quarters ?? period.quarters };
      }
    }
  }
}
