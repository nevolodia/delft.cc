import { useEffect } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { programmeLinks, schedulePath } from '../curriculum';
import { CourseRoute } from '../features/course/CoursePage';
import { SchedulePage } from '../features/schedule/SchedulePage';
import { LegalPage } from '../pages/LegalPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function App() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <Routes>
        {programmeLinks.map(({ id }) => (
          <Route key={id} path={schedulePath(id)} element={<SchedulePage programmeId={id} />} />
        ))}
        <Route path="/course/:programmeId/:courseId" element={<CourseRoute />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <SiteFooter />
    </div>
  );
}
