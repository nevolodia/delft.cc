import { Link } from 'react-router';
import { schedulePath } from '../curriculum';
import type { ProgrammeId } from '../curriculum';

type BackToScheduleProps = {
  programmeId: ProgrammeId;
  className?: string;
};

export function BackToSchedule({ programmeId, className }: BackToScheduleProps) {
  return (
    <Link to={schedulePath(programmeId)} className={className ? `back-link ${className}` : 'back-link'}>
      <span className="back-link-icon">‹</span>
      <span className="back-link-label">Back to schedule</span>
    </Link>
  );
}
