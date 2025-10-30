
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

export default function TinkoffCaseStudy() {
  const heroData = {
    title: "Тинькофф",
    description: "Разработка современной веб-платформы для финансовых услуг с инновационным пользовательским интерфейсом и комплексным функционалом управления финансами.",
    image: "https://readdy.ai/api/search-image?query=modern%20fintech%20web%20platform%20interface%20with%20yellow%20and%20black%20Tinkoff%20branding%2C%20professional%20financial%20services%20website%20design&width=600&height=450&seq=tinkoff-hero&orientation=landscape",
    category: "Веб-платформы",
    date: "2024"
  };

  const problemData = {
    title: "Описание проблемы",
    content: "Тинькофф нуждался в обновлении веб-платформы для улучшения пользовательского опыта и увеличения конверсии онлайн-сервисов.\n\nСуществующая платформа имела сложную навигацию и не соответствовала современным стандартам UX в финтех-индустрии.\n\nТребовалось создать интуитивную платформу, которая бы упростила доступ к финансовым продуктам и повысила удовлетворенность клиентов."
  };

  const roleData = {
    title: "Моя роль & задачи",
    role: "Senior UX/UI Designer веб-платформы",
    tasks: [
      "Исследование пользовательского опыта в финтех-сфере",
      "Анализ текущей платформы и выявление проблем UX",
      "Создание новой информационной архитектуры",
      "Разработка дизайн-системы в соответствии с брендом",
      "Прототипирование ключевых пользовательских сценариев",
      "Тестирование и итерация дизайн-решений"
    ]
  };

  const processData = {
    title: "Процесс решения",
    descriptions: [
      "Провел глубокий анализ пользовательского поведения на существующей платформе и изучил лучшие практики в финтех-индустрии. Организовал интервью с клиентами разных сегментов.",
      "Создал новую информационную архитектуру с упрощенной навигацией и логичной группировкой сервисов. Разработал пользовательские сценарии для ключевых операций.",
      "Разработал современный дизайн в фирменном стиле Тинькофф с акцентом на желтый цвет бренда. Создал комплексную дизайн-систему для всех компонентов платформы."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=fintech%20user%20research%20and%20analytics%2C%20UX%20analysis%20for%20banking%20platform%2C%20user%20behavior%20studies&width=600&height=450&seq=tinkoff-research&orientation=landscape",
      "https://readdy.ai/api/search-image?query=information%20architecture%20and%20user%20flow%20design%20for%20fintech%20platform%2C%20wireframes%20and%20navigation%20planning&width=600&height=450&seq=tinkoff-architecture&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Tinkoff%20brand%20design%20system%20with%20yellow%20color%20scheme%2C%20fintech%20UI%20components%20and%20style%20guide&width=600&height=450&seq=tinkoff-design&orientation=landscape"
    ]
  };

  const implementationData = {
    title: "Реализация решения",
    descriptions: [
      "Создал адаптивный дизайн платформы с фокусом на мобильные устройства, учитывая высокий процент мобильного трафика. Внедрил прогрессивные веб-технологии для быстрой загрузки.",
      "Разработал интуитивную систему навигации с быстрым доступом к популярным сервисам. Создал персонализированный дашборд с релевантными предложениями для каждого пользователя.",
      "Оптимизировал конверсионные воронки для ключевых продуктов банка. Внедрил систему A/B тестирования для постоянной оптимизации пользовательского опыта."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=responsive%20web%20design%20for%20fintech%20platform%2C%20mobile-first%20approach%20and%20progressive%20web%20technologies&width=600&height=450&seq=tinkoff-responsive&orientation=landscape",
      "https://readdy.ai/api/search-image?query=personalized%20dashboard%20design%20for%20banking%20platform%2C%20user-centric%20financial%20interface&width=600&height=450&seq=tinkoff-dashboard&orientation=landscape",
      "https://readdy.ai/api/search-image?query=conversion%20optimization%20and%20A%2FB%20testing%20for%20fintech%20platform%2C%20analytics%20and%20performance%20metrics&width=600&height=450&seq=tinkoff-optimization&orientation=landscape"
    ]
  };

  const resultImages = [
    "https://readdy.ai/api/search-image?query=modern%20Tinkoff%20web%20platform%20homepage%20with%20yellow%20branding%2C%20clean%20fintech%20interface%20design&width=800&height=600&seq=tinkoff-result-1&orientation=landscape",
    "https://readdy.ai/api/search-image?query=Tinkoff%20banking%20services%20page%20with%20organized%20product%20layout%2C%20professional%20fintech%20design&width=800&height=600&seq=tinkoff-result-2&orientation=landscape",
    "https://readdy.ai/api/search-image?query=Tinkoff%20user%20dashboard%20with%20financial%20overview%2C%20personalized%20banking%20interface&width=800&height=600&seq=tinkoff-result-3&orientation=landscape",
    "https://readdy.ai/api/search-image?query=Tinkoff%20mobile%20responsive%20design%2C%20banking%20platform%20on%20smartphone%20and%20tablet&width=800&height=600&seq=tinkoff-result-4&orientation=landscape"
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