import { Page } from '../../components/Page';
import { programmes } from '../../curriculum';
import type { ProgrammeId } from '../../curriculum';
import { usePageTitle } from '../../hooks/usePageTitle';
import { ScheduleTable } from './ScheduleTable';

export function SchedulePage({ programmeId }: { programmeId: ProgrammeId }) {
  const programme = programmes[programmeId];

  usePageTitle(programme.name);

  return (
    <Page>
      <div className="space-y-9 sm:space-y-10">
        {programme.years.map((schedule, index) => {
          const year = index + 1;

          return (
            <section key={year}>
              <div className="mb-3.5 flex items-center gap-4">
                <h2 className="heading-2 year-heading">Year {year}</h2>
                <div className="h-px grow bg-divider" />
              </div>
              <ScheduleTable schedule={schedule} programmeId={programmeId} />
              {schedule.note && <p className="normal-text mt-3 text-ink">{schedule.note}</p>}
            </section>
          );
        })}
      </div>
    </Page>
  );
}
