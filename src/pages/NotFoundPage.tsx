import { BackToSchedule } from '../components/BackToSchedule';
import { Page } from '../components/Page';
import type { ProgrammeId } from '../curriculum';
import { usePageTitle } from '../hooks/usePageTitle';

export function NotFoundPage({ course = false, programmeId = 'cs' }: { course?: boolean; programmeId?: ProgrammeId }) {
  const title = course ? 'Course not found' : 'Page not found';

  usePageTitle(title);

  return (
    <Page>
      <h1 className="heading-2">{title}</h1>
      <BackToSchedule programmeId={programmeId} className="mt-5" />
    </Page>
  );
}
