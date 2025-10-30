
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

const KorolevPortfolioCaseStudy = () => {
  const caseData = {
    title: 'Портфолио Королев',
    subtitle: 'Персональный веб-сайт портфолио',
    description: 'Создание элегантного персонального сайта-портфолио для демонстрации творческих работ с акцентом на визуальную подачу и пользовательский опыт.',
    category: 'Веб-дизайн',
    year: '2024',
    client: 'Королев Александр',
    duration: '1.5 месяца',
    heroImage: 'https://readdy.ai/api/search-image?query=elegant%20personal%20portfolio%20website%20design%20with%20creative%20layout%2C%20modern%20typography%2C%20artistic%20presentation%2C%20professional%20creative%20showcase&width=1200&height=800&seq=korolev-hero&orientation=landscape'
  };

  const problemData = {
    title: 'Проблема',
    description: 'Творческому профессионалу требовался персональный сайт для эффективной презентации портфолио и привлечения новых клиентов.',
    challenges: [
      'Создание уникального персонального бренда',
      'Эффективная презентация разнообразных работ',
      'Баланс между креативностью и функциональностью',
      'Оптимизация для поисковых систем'
    ]
  };

  const roleData = {
    role: 'Personal Brand Designer & Web Developer',
    responsibilities: [
      'Создание персонального бренда и позиционирования',
      'Разработка уникального визуального стиля',
      'Проектирование пользовательского опыта',
      'Создание адаптивного дизайна',
      'Frontend разработка и оптимизация',
      'SEO оптимизация и настройка аналитики'
    ]
  };

  const processSteps = [
    {
      title: 'Персональный брендинг',
      description: 'Определение уникального позиционирования, создание персонального бренда и визуального стиля.',
      image: 'https://readdy.ai/api/search-image?query=personal%20branding%20process%20with%20creative%20identity%20development%2C%20portfolio%20planning%2C%20artistic%20brand%20creation%2C%20professional%20workspace&width=600&height=400&seq=korolev-branding&orientation=landscape'
    },
    {
      title: 'UX планирование',
      description: 'Создание структуры сайта, пользовательских сценариев и оптимального пути презентации работ.',
      image: 'https://readdy.ai/api/search-image?query=UX%20planning%20for%20portfolio%20website%20with%20user%20journey%20mapping%2C%20site%20structure%2C%20wireframe%20sketches%2C%20professional%20planning&width=600&height=400&seq=korolev-ux&orientation=landscape'
    },
    {
      title: 'Визуальный дизайн',
      description: 'Разработка элегантного дизайна с акцентом на презентацию творческих работ и личного стиля.',
      image: 'https://readdy.ai/api/search-image?query=elegant%20portfolio%20website%20design%20with%20creative%20layouts%2C%20artistic%20presentation%2C%20modern%20typography%2C%20professional%20visual%20design&width=600&height=400&seq=korolev-design&orientation=landscape'
    },
    {
      title: 'Разработка и оптимизация',
      description: 'Создание отзывчивого сайта с оптимизацией загрузки изображений и SEO настройками.',
      image: 'https://readdy.ai/api/search-image?query=portfolio%20website%20development%20with%20responsive%20design%2C%20image%20optimization%2C%20clean%20code%20development%2C%20professional%20workspace&width=600&height=400&seq=korolev-development&orientation=landscape'
    }
  ];

  const results = [
    {
      title: 'Главная страница',
      description: 'Элегантная главная страница с презентацией личного бренда и ключевых работ.',
      image: 'https://readdy.ai/api/search-image?query=elegant%20portfolio%20homepage%20with%20personal%20branding%2C%20creative%20hero%20section%2C%20professional%20presentation%2C%20modern%20design&width=800&height=600&seq=korolev-homepage&orientation=landscape'
    },
    {
      title: 'Галерея работ',
      description: 'Структурированная галерея портфолио с фильтрацией по категориям и детальным просмотром.',
      image: 'https://readdy.ai/api/search-image?query=portfolio%20gallery%20with%20creative%20work%20showcase%2C%20organized%20grid%20layout%2C%20professional%20project%20presentation%2C%20artistic%20display&width=800&height=600&seq=korolev-gallery&orientation=landscape'
    },
    {
      title: 'О себе',
      description: 'Персональная страница с историей, навыками и профессиональным опытом.',
      image: 'https://readdy.ai/api/search-image?query=personal%20about%20page%20with%20professional%20story%2C%20skills%20presentation%2C%20creative%20biography%2C%20elegant%20layout%20design&width=800&height=600&seq=korolev-about&orientation=landscape'
    },
    {
      title: 'Контакты',
      description: 'Удобная страница контактов с формой связи и информацией для сотрудничества.',
      image: 'https://readdy.ai/api/search-image?query=elegant%20contact%20page%20with%20contact%20form%2C%20professional%20contact%20information%2C%20clean%20design%2C%20creative%20layout&width=800&height=600&seq=korolev-contact&orientation=landscape'
    }
  ];

  return (
    <CaseStudyLayout>
      <CaseHero {...caseData} />
      <ProblemDescription {...problemData} />
      <MyRole {...roleData} />
      <ProcessSection steps={processSteps} />
      <ResultGallery results={results} />
    </CaseStudyLayout>
  );
};

export default KorolevPortfolioCaseStudy;
