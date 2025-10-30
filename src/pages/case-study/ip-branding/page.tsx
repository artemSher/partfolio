
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

const IPBrandingCaseStudy = () => {
  const caseData = {
    title: 'IP',
    subtitle: 'Дизайн постов и брендирование',
    description: 'Комплексное брендирование и создание визуального контента для социальных сетей с разработкой фирменного стиля и дизайн-системы.',
    category: 'Брендинг',
    year: '2024',
    client: 'IP Company',
    duration: '2 месяца',
    heroImage: 'https://readdy.ai/api/search-image?query=modern%20branding%20design%20with%20social%20media%20posts%2C%20brand%20identity%20elements%2C%20color%20palette%2C%20typography%2C%20professional%20brand%20presentation%20layout&width=1200&height=800&seq=ip-branding-hero&orientation=landscape'
  };

  const problemData = {
    title: 'Проблема',
    description: 'Компании требовалось создание целостного визуального образа и системы для постоянного производства контента в социальных сетях.',
    challenges: [
      'Отсутствие единого визуального стиля',
      'Необходимость создания узнаваемого бренда',
      'Разработка шаблонов для постов в соцсетях',
      'Создание масштабируемой дизайн-системы'
    ]
  };

  const roleData = {
    role: 'Brand Designer & Visual Identity Specialist',
    responsibilities: [
      'Исследование целевой аудитории и конкурентов',
      'Разработка концепции бренда и позиционирования',
      'Создание логотипа и фирменного стиля',
      'Разработка дизайн-системы для социальных сетей',
      'Создание шаблонов постов и сторис',
      'Подготовка брендбука и гайдлайнов'
    ]
  };

  const processSteps = [
    {
      title: 'Исследование бренда',
      description: 'Анализ целевой аудитории, конкурентов и определение уникального позиционирования бренда.',
      image: 'https://readdy.ai/api/search-image?query=brand%20research%20process%20with%20competitor%20analysis%2C%20target%20audience%20personas%2C%20brand%20positioning%20strategy%2C%20professional%20branding%20workspace&width=600&height=400&seq=ip-research&orientation=landscape'
    },
    {
      title: 'Концепция',
      description: 'Разработка креативной концепции бренда, определение ключевых визуальных элементов и стиля.',
      image: 'https://readdy.ai/api/search-image?query=brand%20concept%20development%20with%20mood%20boards%2C%20visual%20references%2C%20style%20exploration%2C%20creative%20branding%20process&width=600&height=400&seq=ip-concept&orientation=landscape'
    },
    {
      title: 'Визуальная идентичность',
      description: 'Создание логотипа, цветовой палитры, типографики и основных элементов фирменного стиля.',
      image: 'https://readdy.ai/api/search-image?query=brand%20identity%20design%20with%20logo%20variations%2C%20color%20palette%2C%20typography%20system%2C%20brand%20elements%20presentation&width=600&height=400&seq=ip-identity&orientation=landscape'
    },
    {
      title: 'Контент-дизайн',
      description: 'Разработка шаблонов для социальных сетей и создание системы визуального контента.',
      image: 'https://readdy.ai/api/search-image?query=social%20media%20content%20design%20with%20post%20templates%2C%20story%20designs%2C%20brand%20consistency%2C%20professional%20content%20creation&width=600&height=400&seq=ip-content&orientation=landscape'
    }
  ];

  const results = [
    {
      title: 'Логотип и фирменный стиль',
      description: 'Современный логотип с вариациями использования и основные элементы фирменного стиля.',
      image: 'https://readdy.ai/api/search-image?query=modern%20logo%20design%20with%20brand%20identity%20elements%2C%20logo%20variations%2C%20color%20scheme%2C%20professional%20brand%20presentation&width=800&height=600&seq=ip-logo&orientation=landscape'
    },
    {
      title: 'Посты для Instagram',
      description: 'Коллекция шаблонов постов для Instagram с единым визуальным стилем и брендингом.',
      image: 'https://readdy.ai/api/search-image?query=Instagram%20post%20designs%20with%20consistent%20branding%2C%20social%20media%20templates%2C%20modern%20visual%20style%2C%20brand%20colors&width=800&height=600&seq=ip-instagram&orientation=landscape'
    },
    {
      title: 'Stories и контент',
      description: 'Дизайн сторис и дополнительного контента для различных социальных платформ.',
      image: 'https://readdy.ai/api/search-image?query=Instagram%20stories%20design%20with%20brand%20elements%2C%20social%20media%20content%20templates%2C%20consistent%20visual%20identity&width=800&height=600&seq=ip-stories&orientation=landscape'
    },
    {
      title: 'Брендбук',
      description: 'Комплексный брендбук с правилами использования фирменного стиля и примерами применения.',
      image: 'https://readdy.ai/api/search-image?query=brand%20guidelines%20book%20with%20logo%20usage%20rules%2C%20color%20specifications%2C%20typography%20guidelines%2C%20professional%20brand%20documentation&width=800&height=600&seq=ip-brandbook&orientation=landscape'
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

export default IPBrandingCaseStudy;
