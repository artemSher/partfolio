
import { useEffect } from 'react';
import Header from '../home/components/Header';
import CVHero from './components/CVHero';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Languages from './components/Languages';
import Projects from './components/Projects';

const CVPage = () => {
  useEffect(() => {
    document.title = 'CV - Шер Агент-разработчик | UX/UI Designer & Frontend Developer';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Резюме Шер - опытный UX/UI дизайнер и фронтенд разработчик с экспертизой в React, TypeScript, Figma. Создание современных пользовательских интерфейсов.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'CV, резюме, UX/UI дизайнер, фронтенд разработчик, React, TypeScript, Figma');
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="max-w-4xl mx-auto px-6 py-12 pt-24">
        <CVHero />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16">
          <div className="lg:col-span-2 space-y-12">
            <Experience />
            <Projects />
          </div>
          <div className="space-y-12">
            <Skills />
            <Education />
            <Languages />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVPage;
