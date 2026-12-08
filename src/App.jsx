import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorPage } from './pages/ErrorPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { OssPage } from './pages/OssPage';
import { ProjectPage } from './pages/ProjectPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { HOME_SECTION_PATH_REDIRECTS } from './utils/homeSectionNav';
import { ResumeRedirect } from './pages/ResumeRedirect';
import './style.css';
import './theme.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {HOME_SECTION_PATH_REDIRECTS.map((id) => (
          <Route
            key={id}
            path={`/${id}`}
            element={<Navigate to={`/?section=${id}`} replace />}
          />
        ))}
        <Route path="/opensource" element={<OssPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project" element={<Navigate to="/projects" replace />} />
        <Route path="/project/:slug" element={<ProjectPage />} />
        <Route path="/resume" element={<ResumeRedirect />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
}
