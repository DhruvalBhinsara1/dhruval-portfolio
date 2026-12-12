import { useEffect } from 'react';
import Navbar from './components/Navbar';
import { useRoute } from './lib/router';
import HeroSection from './components/HeroSection';
import { Suspense, lazy } from 'react';
import {
  AboutSkeleton,
  ContactSkeleton,
  ExperienceSkeleton,
  FooterSkeleton,
  ProjectsSkeleton,
} from './components/Skeleton';

const ProjectsGrid = lazy(() => import('./components/ProjectsGrid'));
const AboutCard = lazy(() => import('./components/AboutCard'));
const ExperienceSection = lazy(() => import('./components/ExperienceSection'));
const ProjectsPage = lazy(() => import('./components/ProjectsPage'));
const ResumePage = lazy(() => import('./components/ResumePage'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const Footer = lazy(() => import('./components/Footer'));
const BackToTopButton = lazy(() => import('./components/BackToTopButton'));

function App() {
  const route = useRoute();

  // Scroll to top on initial load and when switching top-level routes
  useEffect(() => {
    if (route !== '/') {
      window.scrollTo(0, 0);
    }
  }, [route]);

  return (
    <div className="relative min-h-[100dvh] bg-paper text-ink">
      <Navbar />
      <main className="relative z-10">
        {route === '/projects' ? (
          <Suspense fallback={null}>
            <ProjectsPage />
          </Suspense>
        ) : route === '/resume' ? (
          <Suspense fallback={null}>
            <ResumePage />
          </Suspense>
        ) : (
          <>
            <HeroSection />
            <Suspense fallback={<AboutSkeleton />}>
              <AboutCard />
            </Suspense>
            <Suspense fallback={<ExperienceSkeleton />}>
              <ExperienceSection />
            </Suspense>
            <Suspense fallback={<ProjectsSkeleton />}>
              <ProjectsGrid />
            </Suspense>
            <Suspense fallback={<ContactSkeleton />}>
              <ContactForm />
            </Suspense>
          </>
        )}
        <Suspense fallback={<FooterSkeleton />}>
          <Footer />
        </Suspense>
        <Suspense fallback={null}>
          <BackToTopButton />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
