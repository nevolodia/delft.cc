import { useParams } from 'react-router';
import { BackToSchedule } from '../../components/BackToSchedule';
import { Page } from '../../components/Page';
import { findCourse, isProgrammeId, programmes } from '../../curriculum';
import type { ProgrammeId } from '../../curriculum';
import { usePageTitle } from '../../hooks/usePageTitle';
import { NotFoundPage } from '../../pages/NotFoundPage';
import { AgentInstructionsButton } from './AgentInstructionsButton';
import { CourseInformation } from './CourseInformation';
import { getCourseSections } from './courseSections';

function CoursePage({ programmeId, id }: { programmeId: ProgrammeId; id: string }) {
  const match = findCourse(programmes[programmeId], id);

  usePageTitle(match?.course[1]);

  if (!match) return <NotFoundPage course programmeId={programmeId} />;

  const [, title, , options] = match.course;
  const sections = getCourseSections(options);

  return (
    <Page>
      <BackToSchedule programmeId={programmeId} />
      <article className="mt-2">
        <h1 className="heading-2 border-b border-divider pb-2">{title}</h1>

        <div className="wiki-layout mt-6">
          <CourseInformation match={match} />

          <div className="wiki-content min-w-0">
            {options?.note && <p className="normal-text mb-6 text-ink">{options.note}</p>}
            <div className="space-y-8">
              {sections.map((section) => (
                <section key={section.title}>
                  {section.title !== 'Short' && (
                    <h3 className="heading-3 mb-4 border-b border-divider pb-2">{section.title}</h3>
                  )}
                  <p className="normal-text whitespace-pre-line text-ink">{section.content}</p>
                </section>
              ))}
            </div>
            <div className="mt-6">
              <AgentInstructionsButton />
            </div>
          </div>
        </div>
      </article>
    </Page>
  );
}

export function CourseRoute() {
  const { programmeId, courseId: id } = useParams();

  return isProgrammeId(programmeId) && id
    ? <CoursePage programmeId={programmeId} id={id} />
    : <NotFoundPage course />;
}
