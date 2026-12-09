import { Link, useLocation, useMatch } from 'react-router';
import { programmeLinks, schedulePath } from '../curriculum';

export function SiteHeader() {
  const { pathname } = useLocation();
  const currentPath = pathname.replace(/\/+$/, '') || '/';
  const courseRoute = useMatch('/course/:programmeId/:courseId');

  return (
    <header className="shell flex flex-col items-center gap-4 pt-7 sm:pt-9">
      <Link to="/" className="wordmark rounded-md">delft.cc</Link>
      <nav className="flex items-center gap-0.5 rounded-lg border border-line p-1">
        {programmeLinks.map(({ id, label }) => (
          <Link
            key={id}
            to={schedulePath(id)}
            data-active={currentPath === schedulePath(id) || courseRoute?.params.programmeId === id ? true : undefined}
            className="programme-link rounded-md px-1.5 py-0.75 text-center transition-colors sm:px-2"
          >
            {label}
          </Link>
        ))}
      </nav>
      {currentPath === '/' && (
        <p className="normal-text text-center text-ink">
          The ultimate guide to studying at TU Delft, covering the time and effort each course requires, exam preparation, cheat sheets, materials, tips and tricks, and more... Compiled by high-achieving students, including those who don’t like studying :) Advice you won’t find anywhere else to make your life easier!
        </p>
      )}
    </header>
  );
}
