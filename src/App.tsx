import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesAndAbout from './components/ServicesAndAbout';
import ExperienceAndEducation from './components/ExperienceAndEducation';
import WorkSamples from './components/WorkSamples';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#18181B]">
      <Navbar />
      <main>
        <Hero />
        <ServicesAndAbout />
        <ExperienceAndEducation />
        <WorkSamples />
      </main>
      <ContactFooter />
    </div>
  );
}
