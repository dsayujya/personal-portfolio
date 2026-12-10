import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { HeroSection } from '../components/home/HeroSection';
import { SelectedWorkSection } from '../components/home/SelectedWorkSection';
import { AboutSnippet } from '../components/home/AboutSnippet';

export function HomePage() {
  useDocumentTitle(
    `${profile.name} — ${profile.role}`,
    profile.subheadline
  );

  return (
    <>
      <HeroSection />
      <SelectedWorkSection />
      <AboutSnippet />
    </>
  );
}
