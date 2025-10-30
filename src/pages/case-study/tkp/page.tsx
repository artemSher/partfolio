
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

const TKPCaseStudy = () => {
  const caseData = {
    title: 'ТКП',
    subtitle: 'Корпоративное брендирование',
    description: 'Разработка корпоративного бренда для промышленной компании с созданием профессионального фирменного стиля и деловой идентичности.',
    category: 'Брендинг',
    year: '2024',
    client: 'ТКП Корпорация',
    duration: '2 месяца',
    heroImage: 'https://readdy.ai/api/search-image?query=professional%20corporate%20branding%20design%20with%20industrial%20elements%2C%20business%20identity%2C%20clean%20corporate%20colors%2C%20modern%20professional%20brand%20presentation&width=1200&height=800&seq=tkp-hero&orientation=landscape'
  };

  const problemData = {
    title: 'Проблема',
    description: 'Промышленной компании требовался профессиональный корпоративный бренд, который бы отражал надежность и экспертизу в отрасли.',
    challenges: [
      'Отсутствие единого корпоративного стиля',
      'Необходимость создания доверия к бренду',
      'Разработка профессиональной визуальной идентичности',
      'Создание системы для корпоративных коммуникаций'
    ]
  };

  const roleData = {
    role: 'Corporate Brand Designer',
    responsibilities: [
      'Анализ корпоративной культуры и ценностей',
      'Исследование промышленной отрасли',
      'Разработка концепции корпоративного бренда',
      'Создание логотипа и фирменного стиля',
      'Разработка корпоративных материалов',
      'Подготовка брендбука и гайдлайнов'
    ]
  };

  const processSteps = [
    {
      title: 'Корпоративный анализ',
      description: 'Изучение компании, ее ценностей, целевой аудитории и позиционирования в промышленной отрасли.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20analysis%20process%20with%20business%20strategy%20planning%2C%20industrial%20company%20research%2C%20professional%20consulting%20workspace&width=600&height=400&seq=tkp-analysis&orientation=landscape'
    },
    {
      title: 'Стратегия бренда',
      description: 'Разработка стратегии корпоративного бренда с акцентом на профессионализм и надежность.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20brand%20strategy%20development%20with%20business%20planning%2C%20brand%20positioning%2C%20professional%20strategy%20session&width=600&height=400&seq=tkp-strategy&orientation=landscape'
    },
    {
      title: 'Визуальная идентичность',
      description: 'Создание профессионального логотипа, корпоративных цветов и элементов фирменного стиля.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20visual%20identity%20design%20with%20professional%20logo%2C%20business%20colors%2C%20industrial%20brand%20elements%2C%20clean%20corporate%20design&width=600&height=400&seq=tkp-identity&orientation=landscape'
    },
    {
      title: 'Корпоративные материалы',
      description: 'Разработка деловой документации, презентаций и корпоративных коммуникационных материалов.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20materials%20design%20with%20business%20documents%2C%20presentations%2C%20professional%20stationery%2C%20industrial%20company%20branding&width=600&height=400&seq=tkp-materials&orientation=landscape'
    }
  ];

  const results = [
    {
      title: 'Корпоративный логотип',
      description: 'Профессиональный логотип, отражающий надежность и экспертизу компании в промышленной сфере.',
      image: 'https://readdy.ai/api/search-image?query=professional%20corporate%20logo%20design%20with%20industrial%20elements%2C%20business%20identity%2C%20clean%20modern%20corporate%20branding&width=800&height=600&seq=tkp-logo&orientation=landscape'
    },
    {
      title: 'Деловая документация',
      description: 'Фирменные бланки, визитки и корпоративная документация с единым стилем.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20stationery%20design%20with%20business%20cards%2C%20letterheads%2C%20professional%20documents%2C%20industrial%20company%20branding&width=800&height=600&seq=tkp-stationery&orientation=landscape'
    },
    {
      title: 'Презентационные материалы',
      description: 'Корпоративные презентации и маркетинговые материалы для деловых коммуникаций.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20presentation%20design%20with%20professional%20slides%2C%20business%20graphics%2C%20industrial%20company%20materials%2C%20clean%20layout&width=800&height=600&seq=tkp-presentations&orientation=landscape'
    },
    {
      title: 'Корпоративный брендбук',
      description: 'Комплексное руководство по использованию фирменного стиля и корпоративной идентичности.',
      image: 'https://readdy.ai/api/search-image?query=corporate%20brand%20guidelines%20book%20with%20logo%20usage%2C%20color%20specifications%2C%20professional%20brand%20documentation%2C%20industrial%20design&width=800&height=600&seq=tkp-brandbook&orientation=landscape'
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

export default TKPCaseStudy;
