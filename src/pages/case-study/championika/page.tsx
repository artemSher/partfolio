
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

const ChampionikaCaseStudy = () => {
  const caseData = {
    title: 'Championika',
    subtitle: 'Брендирование спортивной платформы',
    description: 'Комплексное брендирование спортивной платформы включая разработку фирменного стиля, дизайн постов и визуальной идентичности.',
    category: 'Брендинг',
    year: '2024',
    client: 'Championika Sports',
    duration: '3 месяца',
    heroImage: 'https://readdy.ai/api/search-image?query=dynamic%20sports%20branding%20design%20with%20athletic%20elements%2C%20energetic%20color%20scheme%2C%20championship%20theme%2C%20modern%20sports%20brand%20identity%20presentation&width=1200&height=800&seq=championika-hero&orientation=landscape'
  };

  const problemData = {
    title: 'Проблема',
    description: 'Спортивной платформе требовался динамичный и энергичный бренд, который бы отражал дух соревнований и мотивировал пользователей.',
    challenges: [
      'Создание энергичного и мотивирующего образа бренда',
      'Разработка визуального языка для спортивной тематики',
      'Баланс между профессионализмом и динамикой',
      'Создание узнаваемого стиля в конкурентной среде'
    ]
  };

  const roleData = {
    role: 'Brand Designer & Visual Identity Creator',
    responsibilities: [
      'Исследование спортивной индустрии и трендов',
      'Разработка концепции спортивного бренда',
      'Создание динамичного логотипа и фирменного стиля',
      'Разработка визуальных элементов для спорта',
      'Дизайн контента для социальных сетей',
      'Создание брендбука и применений'
    ]
  };

  const processSteps = [
    {
      title: 'Спортивное исследование',
      description: 'Анализ спортивной индустрии, изучение целевой аудитории и конкурентного окружения.',
      image: 'https://readdy.ai/api/search-image?query=sports%20industry%20research%20with%20athletic%20brand%20analysis%2C%20competitor%20study%2C%20sports%20marketing%20trends%2C%20professional%20research%20workspace&width=600&height=400&seq=championika-research&orientation=landscape'
    },
    {
      title: 'Концепция бренда',
      description: 'Разработка концепции динамичного спортивного бренда с акцентом на достижения и мотивацию.',
      image: 'https://readdy.ai/api/search-image?query=sports%20brand%20concept%20development%20with%20dynamic%20elements%2C%20championship%20themes%2C%20energetic%20mood%20boards%2C%20athletic%20inspiration&width=600&height=400&seq=championika-concept&orientation=landscape'
    },
    {
      title: 'Визуальная идентичность',
      description: 'Создание энергичного логотипа, динамичной цветовой палитры и спортивных визуальных элементов.',
      image: 'https://readdy.ai/api/search-image?query=dynamic%20sports%20logo%20design%20with%20athletic%20elements%2C%20energetic%20color%20palette%2C%20championship%20branding%2C%20professional%20sports%20identity&width=600&height=400&seq=championika-identity&orientation=landscape'
    },
    {
      title: 'Контент и применения',
      description: 'Разработка спортивного контента для социальных сетей и различных применений бренда.',
      image: 'https://readdy.ai/api/search-image?query=sports%20social%20media%20content%20design%20with%20athletic%20posts%2C%20championship%20themes%2C%20dynamic%20layouts%2C%20energetic%20branding&width=600&height=400&seq=championika-content&orientation=landscape'
    }
  ];

  const results = [
    {
      title: 'Логотип и символика',
      description: 'Динамичный логотип с элементами чемпионства и спортивной символикой.',
      image: 'https://readdy.ai/api/search-image?query=dynamic%20sports%20logo%20with%20championship%20elements%2C%20athletic%20symbolism%2C%20energetic%20design%2C%20professional%20sports%20branding&width=800&height=600&seq=championika-logo&orientation=landscape'
    },
    {
      title: 'Фирменный стиль',
      description: 'Комплексный фирменный стиль с энергичными цветами и спортивными элементами.',
      image: 'https://readdy.ai/api/search-image?query=sports%20brand%20identity%20with%20energetic%20colors%2C%20athletic%20patterns%2C%20championship%20elements%2C%20professional%20sports%20design&width=800&height=600&seq=championika-identity-full&orientation=landscape'
    },
    {
      title: 'Спортивный контент',
      description: 'Дизайн постов для социальных сетей с мотивирующими сообщениями и спортивной тематикой.',
      image: 'https://readdy.ai/api/search-image?query=sports%20social%20media%20posts%20with%20motivational%20messages%2C%20athletic%20imagery%2C%20championship%20themes%2C%20dynamic%20layouts&width=800&height=600&seq=championika-posts&orientation=landscape'
    },
    {
      title: 'Мерчандайзинг',
      description: 'Применение бренда на спортивной атрибутике и мерчандайзинге.',
      image: 'https://readdy.ai/api/search-image?query=sports%20merchandise%20with%20brand%20application%2C%20athletic%20apparel%2C%20championship%20products%2C%20professional%20sports%20branding&width=800&height=600&seq=championika-merch&orientation=landscape'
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

export default ChampionikaCaseStudy;
