import { useEffect } from 'react';
import Navbar from './components/Navbar';
import { useIsMore } from './components/ui';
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
const MorePage = lazy(() => import('./components/MorePage'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const Footer = lazy(() => import('./components/Footer'));
const BackToTopButton = lazy(() => import('./components/BackToTopButton'));

function App() {
  const isMore = useIsMore();

  // Scroll to top on load and when switching between the home and More pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isMore]);

  return (
    <div className="relative min-h-[100dvh] bg-paper text-ink">
      <Navbar />
      <main className="relative z-10">
        {isMore ? (
          <Suspense fallback={null}>
            <MorePage />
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
