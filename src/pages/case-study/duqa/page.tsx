
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

const DuqaCaseStudy = () => {
  const caseData = {
    title: 'Duqa',
    subtitle: 'Маркетплейс платформа',
    description: 'Разработка современной маркетплейс платформы с интуитивным интерфейсом для покупателей и продавцов, оптимизированной для конверсии.',
    category: 'Веб-платформа',
    year: '2024',
    client: 'Duqa Marketplace',
    duration: '6 месяцев',
    heroImage: 'https://readdy.ai/api/search-image?query=modern%20marketplace%20website%20interface%20with%20product%20listings%2C%20e-commerce%20platform%20design%2C%20clean%20shopping%20experience%2C%20professional%20marketplace%20layout&width=1200&height=800&seq=duqa-hero&orientation=landscape'
  };

  const problemData = {
    title: 'Проблема',
    description: 'Создание конкурентоспособной маркетплейс платформы, которая бы обеспечивала удобный опыт как для покупателей, так и для продавцов.',
    challenges: [
      'Сложность создания интуитивного интерфейса для двух типов пользователей',
      'Необходимость высокой конверсии и удобства покупок',
      'Создание доверия к новой платформе',
      'Оптимизация для большого количества товаров'
    ]
  };

  const roleData = {
    role: 'Lead UX/UI Designer & Frontend Architect',
    responsibilities: [
      'UX исследование поведения пользователей маркетплейсов',
      'Создание пользовательских сценариев для покупателей и продавцов',
      'Разработка информационной архитектуры платформы',
      'Проектирование интерфейсов для e-commerce',
      'Frontend разработка и оптимизация конверсии',
      'A/B тестирование ключевых элементов'
    ]
  };

  const processSteps = [
    {
      title: 'E-commerce исследование',
      description: 'Глубокий анализ поведения пользователей маркетплейсов, изучение лучших практик и конкурентов.',
      image: 'https://readdy.ai/api/search-image?query=e-commerce%20research%20with%20marketplace%20analysis%2C%20user%20behavior%20studies%2C%20shopping%20patterns%20research%2C%20professional%20UX%20workspace&width=600&height=400&seq=duqa-research&orientation=landscape'
    },
    {
      title: 'Архитектура платформы',
      description: 'Создание сложной информационной архитектуры для маркетплейса с учетом потребностей всех пользователей.',
      image: 'https://readdy.ai/api/search-image?query=marketplace%20information%20architecture%20with%20user%20flows%2C%20site%20structure%2C%20complex%20platform%20planning%2C%20professional%20UX%20design&width=600&height=400&seq=duqa-architecture&orientation=landscape'
    },
    {
      title: 'UI/UX дизайн',
      description: 'Разработка современного интерфейса с акцентом на удобство покупок и управление товарами.',
      image: 'https://readdy.ai/api/search-image?query=marketplace%20UI%20design%20with%20product%20cards%2C%20shopping%20interface%2C%20e-commerce%20components%2C%20modern%20platform%20design&width=600&height=400&seq=duqa-design&orientation=landscape'
    },
    {
      title: 'Разработка и тестирование',
      description: 'Frontend разработка с оптимизацией производительности и A/B тестирование ключевых элементов.',
      image: 'https://readdy.ai/api/search-image?query=e-commerce%20platform%20development%20with%20performance%20optimization%2C%20A%2FB%20testing%2C%20marketplace%20coding%2C%20professional%20development&width=600&height=400&seq=duqa-development&orientation=landscape'
    }
  ];

  const results = [
    {
      title: 'Главная страница',
      description: 'Современная главная страница с персонализированными рекомендациями и удобной навигацией по категориям.',
      image: 'https://readdy.ai/api/search-image?query=marketplace%20homepage%20with%20product%20recommendations%2C%20category%20navigation%2C%20modern%20e-commerce%20design%2C%20clean%20shopping%20interface&width=800&height=600&seq=duqa-homepage&orientation=landscape'
    },
    {
      title: 'Каталог товаров',
      description: 'Оптимизированный каталог с мощными фильтрами, сортировкой и удобным просмотром товаров.',
      image: 'https://readdy.ai/api/search-image?query=marketplace%20product%20catalog%20with%20filters%2C%20product%20grid%2C%20search%20functionality%2C%20e-commerce%20listing%20interface&width=800&height=600&seq=duqa-catalog&orientation=landscape'
    },
    {
      title: 'Страница товара',
      description: 'Детальная страница товара с галереей изображений, отзывами и удобным процессом покупки.',
      image: 'https://readdy.ai/api/search-image?query=marketplace%20product%20page%20with%20image%20gallery%2C%20product%20details%2C%20reviews%2C%20buy%20button%2C%20e-commerce%20product%20interface&width=800&height=600&seq=duqa-product&orientation=landscape'
    },
    {
      title: 'Панель продавца',
      description: 'Интуитивная панель управления для продавцов с аналитикой, управлением товарами и заказами.',
      image: 'https://readdy.ai/api/search-image?query=marketplace%20seller%20dashboard%20with%20analytics%2C%20product%20management%2C%20order%20tracking%2C%20professional%20seller%20interface&width=800&height=600&seq=duqa-seller&orientation=landscape'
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

export default DuqaCaseStudy;
