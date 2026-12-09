import { Link } from 'react-router';
import { courseId, quarterLabel, quarterRange } from '../../curriculum';
import type { Course, ProgrammeId, Year } from '../../curriculum';
import { buildScheduleRows } from './buildScheduleRows';

function CourseLink({ course, programmeId }: { course: Course; programmeId: ProgrammeId }) {
  const [code, title, , options] = course;
  const metadata = [code, options?.quarters && `Q${quarterRange(options.quarters)}`].filter(Boolean).join(' · ');

  return (
    <Link to={`/course/${programmeId}/${courseId(course)}`} className="course-link block px-4 py-3.5 transition-colors">
      <span className="course-title block font-semibold">{title}</span>
      {options?.note && <span className="mt-1 block text-muted">{options.note}</span>}
      {metadata && <span className="mt-1.5 block text-muted">{metadata}</span>}
    </Link>
  );
}

function ChoiceHeading({ label, info, variant }: { label: string; info?: string; variant?: boolean }) {
  return (
    <div className={`choice-heading${variant ? ' variant-heading' : ''}`}>
      <h3 className="font-semibold">{label}</h3>
      {info && (
        <span className="group -my-2 flex shrink-0 self-stretch items-center py-2">
          <button
            type="button"
            className="grid size-6 shrink-0 place-items-center rounded-sm text-accent group-hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span className="info-symbol">i</span>
          </button>
          <span
            className="info-notice invisible absolute top-full left-4 z-10 w-[min(28rem,calc(100vw-4rem))] max-w-[calc(100%-2rem)] rounded-md border border-line bg-white p-3 shadow-sm group-hover:visible group-has-[:focus-visible]:visible"
          >
            {info}
          </span>
        </span>
      )}
    </div>
  );
}

export function ScheduleTable({ schedule, programmeId }: {
  schedule: Year;
  programmeId: ProgrammeId;
}) {
  const rows = buildScheduleRows(schedule);

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="schedule-table table-text w-full min-w-[48rem] table-fixed border-collapse text-left">
        <thead className="bg-accent-soft text-accent">
          <tr>
            {schedule.periods.map(({ quarters }) => (
              <th key={quarterRange(quarters)} colSpan={quarters.length} className="border-r border-b border-line px-4 py-3 font-bold last:border-r-0">
                {quarterLabel(quarters)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, row) => (
            <tr key={row}>
              {cells.map(({ quarter, colSpan, fullHeight, course, label, info, variant }) => (
                <td key={quarter} colSpan={colSpan} rowSpan={fullHeight ? 0 : undefined} className={label && !course ? 'bg-surface' : undefined}>
                  {label && <ChoiceHeading label={label} info={info} variant={variant} />}
                  {course && <CourseLink course={course} programmeId={programmeId} />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
