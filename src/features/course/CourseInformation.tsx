import { quarterLabel } from '../../curriculum';
import type { CourseMatch } from '../../curriculum';

export function CourseInformation({ match }: { match: CourseMatch }) {
  const { course: [code, title, credits], year, quarters } = match;

  return (
    <aside className="wiki-infobox overflow-hidden border border-line bg-white">
      <h3 className="table-text border-b border-line bg-accent-soft px-4 py-3 font-bold text-accent">{title}</h3>
      <dl className="course-information table-text">
        {code && <div><dt>Code</dt><dd>{code}</dd></div>}
        <div><dt>Term</dt><dd>Year {year}, {quarterLabel(quarters)}</dd></div>
        {credits !== null && <div><dt>Credits</dt><dd>{credits} EC</dd></div>}
      </dl>
    </aside>
  );
}
