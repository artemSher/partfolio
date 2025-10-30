
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

const ToolsCaseStudy = () => {
  const heroData = {
    title: 'TOOLS',
    description: 'Разработка современной веб-платформы для управления инструментами и оборудованием с интуитивным интерфейсом и мощным функционалом.',
    image: 'https://readdy.ai/api/search-image?query=modern%20industrial%20tools%20management%20platform%20interface%20with%20clean%20dashboard%20design%2C%20professional%20blue%20and%20white%20color%20scheme%2C%20organized%20layout%20with%20tool%20inventory%2C%20analytics%20charts%2C%20and%20user-friendly%20navigation%20elements&width=1200&height=800&seq=tools-hero&orientation=landscape',
    category: 'Веб-разработка',
    date: '2024'
  };

  const problemData = {
    title: 'Описание проблемы',
    content: 'Компания нуждалась в современной платформе для управления инструментами, которая бы объединила инвентаризацию, аналитику и планирование в одном решении.\n\nОтсутствие централизованной системы учета инструментов приводило к потерям и неэффективному использованию ресурсов.\n\nТребовалось создать интуитивное решение для отслеживания состояния и местоположения оборудования.'
  };

  const roleData = {
    title: 'Моя роль & задачи',
    role: 'Lead UI/UX Designer & Frontend Developer',
    tasks: [
      'Исследование пользователей и анализ требований',
      'Создание пользовательских сценариев и wireframes',
      'Разработка дизайн-системы и UI компонентов',
      'Прототипирование и тестирование интерфейса',
      'Frontend разработка на React/TypeScript',
      'Интеграция с backend API'
    ]
  };

  const processData = {
    title: 'Процесс решения',
    descriptions: [
      'Провел глубокий анализ потребностей пользователей и изучил конкурентов в области управления инструментами. Определил ключевые функции платформы на основе интервью с менеджерами и операторами.',
      'Создал информационную архитектуру и пользовательские сценарии для основных процессов. Разработал wireframes ключевых экранов с фокусом на простоту использования.',
      'Разработал визуальный стиль и создал комплексную дизайн-систему. Детализировал все интерфейсы платформы с учетом различных ролей пользователей.'
    ],
    images: [
      'https://readdy.ai/api/search-image?query=user%20research%20process%20with%20interviews%2C%20surveys%2C%20competitor%20analysis%20charts%2C%20sticky%20notes%20on%20wall%2C%20professional%20workspace%20environment&width=600&height=400&seq=tools-research&orientation=landscape',
      'https://readdy.ai/api/search-image?query=wireframe%20sketches%20and%20user%20flow%20diagrams%20for%20tools%20management%20platform%2C%20clean%20paper%20mockups%2C%20organized%20layout%20planning&width=600&height=400&seq=tools-wireframes&orientation=landscape',
      'https://readdy.ai/api/search-image?query=modern%20UI%20design%20system%20with%20components%2C%20color%20palette%2C%20typography%2C%20dashboard%20interface%20mockups%20for%20industrial%20platform&width=600&height=400&seq=tools-design&orientation=landscape'
    ]
  };

  const implementationData = {
    title: 'Реализация решения',
    descriptions: [
      'Выполнил frontend разработку с использованием React и TypeScript для создания отзывчивого интерфейса. Внедрил современные технологии для обеспечения высокой производительности.',
      'Создал модульную архитектуру компонентов и настроил интеграцию с backend API. Реализовал систему уведомлений и real-time обновления данных.',
      'Провел комплексное тестирование и оптимизацию производительности. Внедрил систему мониторинга и аналитики использования платформы.'
    ],
    images: [
      'https://readdy.ai/api/search-image?query=clean%20code%20development%20workspace%20with%20multiple%20monitors%20showing%20React%20TypeScript%20code%2C%20modern%20development%20environment&width=600&height=400&seq=tools-development&orientation=landscape',
      'https://readdy.ai/api/search-image?query=API%20integration%20and%20backend%20development%20process%2C%20technical%20documentation%20and%20system%20architecture&width=600&height=400&seq=tools-integration&orientation=landscape',
      'https://readdy.ai/api/search-image?query=software%20testing%20and%20quality%20assurance%20process%2C%20performance%20optimization%20and%20monitoring%20tools&width=600&height=400&seq=tools-testing&orientation=landscape'
    ]
  };

  const resultImages = [
    'https://readdy.ai/api/search-image?query=clean%20dashboard%20interface%20for%20tools%20management%20platform%20with%20charts%2C%20metrics%20cards%2C%20navigation%20menu%2C%20professional%20blue%20color%20scheme&width=800&height=600&seq=tools-dashboard&orientation=landscape',
    'https://readdy.ai/api/search-image?query=tools%20catalog%20interface%20with%20grid%20layout%2C%20search%20filters%2C%20tool%20cards%20with%20images%20and%20specifications%2C%20organized%20inventory%20view&width=800&height=600&seq=tools-catalog&orientation=landscape',
    'https://readdy.ai/api/search-image?query=analytics%20dashboard%20with%20charts%2C%20graphs%2C%20usage%20statistics%20for%20tools%20management%2C%20clean%20data%20visualization%20interface&width=800&height=600&seq=tools-analytics&orientation=landscape',
    'https://readdy.ai/api/search-image?query=mobile%20responsive%20design%20for%20tools%20management%20app%2C%20smartphone%20interface%20with%20clean%20navigation%2C%20touch-friendly%20buttons&width=400&height=800&seq=tools-mobile&orientation=portrait'
  ];

  return (
    <CaseStudyLayout>
      <CaseHero {...heroData} />
      <ProblemDescription {...problemData} />
      <MyRole {...roleData} />
      <ProcessSection {...processData} />
      <ProcessSection {...implementationData} />
      <ResultGallery title="Результат" images={resultImages} />
    </CaseStudyLayout>
  );
};

export default ToolsCaseStudy;
