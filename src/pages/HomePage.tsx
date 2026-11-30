import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { FeaturedProjectsSection } from '../components/sections/FeaturedProjectsSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { ProfilesSection } from '../components/sections/ProfilesSection';
import { ContactSection } from '../components/sections/ContactSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <AchievementsSection />
      <ProfilesSection />
      <ContactSection />
    </>
  );
}
