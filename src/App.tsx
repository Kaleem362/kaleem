import { Navbar } from './components/layout/Navbar.js';
import { Footer } from './components/layout/Footer.js';
import { Hero } from './components/sections/Hero/Hero.js';
import { About } from './components/sections/About/About.js';
import { TechStack } from './components/sections/Skills/TechStack.js';
import { FeaturedProjects } from './components/sections/Projects/FeaturedProjects.js';
import { DevelopmentJourney } from './components/sections/Journey/DevelopmentJourney.js';
import { TechnicalExpertise } from './components/sections/Expertise/TechnicalExpertise.js';
import { Experience } from './components/sections/Experience/Experience.js';
import { Education } from './components/sections/Education/Education.js';
import { GithubActivity } from './components/sections/Github/GithubActivity.js';
import { Contact } from './components/sections/Contact/Contact.js';
import { useScrollReveal } from './hooks/useScrollReveal.js';

export function App() {
  const mainRef = useScrollReveal();

  return (
    <div className="min-h-screen">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} ref={mainRef}>
        <Hero />
        <FeaturedProjects />
        <About />
        <TechStack />
        <TechnicalExpertise />
        <Experience />
        <DevelopmentJourney />
        <Education />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
