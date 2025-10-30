
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

export default function TDACaseStudy() {
  const heroData = {
    title: "TDA",
    description: "Разработка современной торговой платформы с интуитивным интерфейсом и продвинутой аналитикой для профессиональных трейдеров. Создание комплексного решения, которое объединяет удобство использования с мощными аналитическими возможностями.",
    image: "https://readdy.ai/api/search-image?query=modern%20trading%20platform%20interface%20with%20clean%20design%2C%20financial%20charts%20and%20data%20visualization%2C%20professional%20dashboard%20with%20dark%20theme%2C%20minimalist%20trading%20application%20design&width=600&height=450&seq=tda-hero&orientation=landscape",
    category: "Веб продукты",
    date: "2024"
  };

  const problemData = {
    title: "Описание проблемы",
    content: "Существующие торговые платформы часто страдают от перегруженного интерфейса и сложной навигации, что затрудняет работу трейдеров и снижает их эффективность.\n\nКлиенты жаловались на медленную загрузку данных, неинтуитивное расположение инструментов и отсутствие персонализации рабочего пространства.\n\nТребовалось создать решение, которое бы сочетало в себе мощный функционал с простотой использования."
  };

  const roleData = {
    title: "Моя роль & задачи",
    role: "UX/UI дизайнер, ответственный за полный цикл проектирования пользовательского интерфейса торговой платформы.",
    tasks: [
      "Проведение исследования пользователей и анализ конкурентов",
      "Создание пользовательских сценариев и карты путешествия",
      "Разработка wireframes и интерактивных прототипов",
      "Дизайн визуального интерфейса и системы компонентов",
      "Тестирование юзабилити и итерации дизайна"
    ]
  };

  const processData = {
    title: "Процесс решения",
    descriptions: [
      "Начал с глубокого анализа существующего сайта и изучения поведения пользователей через аналитику. Провел интервью с ключевыми стейкхолдерами компании для понимания бизнес-целей.\n\nИсследовал конкурентов в сфере логистики и выявил лучшие практики в отрасли. Создал карту пользовательских путей для разных типов клиентов.",
      "Разработал новую информационную архитектуру сайта, основанную на потребностях пользователей. Создал детальные wireframes для всех ключевых страниц.\n\nПровел A/B тестирование различных вариантов главной страницы с фокус-группами потенциальных клиентов.",
      "Создал интерактивные прототипы в Figma для демонстрации пользовательских сценариев. Провел юзабилити-тестирование с реальными пользователями.\n\nИтеративно улучшал дизайн на основе полученной обратной связи, особое внимание уделил мобильной версии сайта."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=logistics%20website%20user%20research%20and%20analysis%2C%20UX%20design%20process%20documentation%2C%20wireframes%20and%20user%20flows%20on%20white%20background&width=600&height=450&seq=tda-process-1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=website%20wireframes%20and%20information%20architecture%20for%20logistics%20company%2C%20user%20interface%20sketches%20and%20design%20process&width=600&height=450&seq=tda-process-2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=website%20prototyping%20and%20user%20testing%20session%2C%20UX%20research%20with%20real%20users%2C%20design%20validation%20process&width=600&height=450&seq=tda-process-3&orientation=landscape"
    ]
  };

  const implementationData = {
    title: "Реализация решения",
    descriptions: [
      "Создал модульную систему дизайна с фокусом на доверие и профессионализм. Использовал корпоративные цвета компании и добавил современные акценты.\n\nРазработал библиотеку компонентов для обеспечения консистентности дизайна на всех страницах сайта.",
      "Оптимизировал пользовательские сценарии для быстрого получения коммерческих предложений. Внедрил интерактивный калькулятор стоимости доставки.\n\nДобавил систему отслеживания грузов в реальном времени с интуитивно понятным интерфейсом.",
      "Провел техническую оптимизацию для улучшения скорости загрузки. Внедрил адаптивный дизайн для всех устройств.\n\nНастроил аналитику для отслеживания конверсий и поведения пользователей на новом сайте."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=modern%20logistics%20website%20interface%20with%20clean%20design%2C%20professional%20transportation%20company%20website%2C%20corporate%20web%20design&width=600&height=450&seq=tda-implementation-1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=logistics%20website%20design%20system%20components%2C%20UI%20elements%20for%20transportation%20company%2C%20modern%20web%20interface%20patterns&width=600&height=450&seq=tda-implementation-2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=responsive%20logistics%20website%20on%20different%20devices%2C%20mobile%20and%20desktop%20versions%20of%20transportation%20company%20site&width=600&height=450&seq=tda-implementation-3&orientation=landscape"
    ]
  };

  const resultImages = [
    "https://readdy.ai/api/search-image?query=final%20trading%20platform%20interface%20with%20dark%20theme%2C%20professional%20dashboard%20with%20charts%20and%20data%2C%20modern%20fintech%20application%20design&width=800&height=600&seq=tda-result-1&orientation=landscape",
    "https://readdy.ai/api/search-image?query=trading%20platform%20portfolio%20view%20with%20performance%20charts%2C%20clean%20interface%20design%2C%20professional%20financial%20dashboard&width=800&height=600&seq=tda-result-2&orientation=landscape",
    "https://readdy.ai/api/search-image?query=trading%20platform%20market%20analysis%20interface%2C%20real-time%20data%20visualization%2C%20modern%20financial%20application&width=800&height=600&seq=tda-result-3&orientation=landscape",
    "https://readdy.ai/api/search-image?query=trading%20platform%20settings%20and%20customization%20panel%2C%20user%20interface%20configuration%2C%20professional%20design&width=800&height=600&seq=tda-result-4&orientation=landscape"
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
}
