import { About } from './components/About';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ScrollToTop } from './components/ScrollToTop';
import { Skills } from './components/Skills';
import { TechMarquee } from './components/TechMarquee';

export function App() {
  return (
    <div className="relative min-h-screen bg-obsidian-950 bg-tech-grid text-slate-200">
      <AnimatedBackground />
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
