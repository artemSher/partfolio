
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

export default function MBCaseStudy() {
  const heroData = {
    title: "МБ",
    description: "Создание современного банковского мобильного приложения нового поколения с фокусом на пользовательский опыт и безопасность транзакций. Разработка интуитивного интерфейса для управления финансами.",
    image: "https://readdy.ai/api/search-image?query=modern%20mobile%20banking%20app%20interface%20design%2C%20clean%20financial%20application%20on%20smartphone%2C%20professional%20fintech%20mobile%20design%20with%20white%20background&width=600&height=450&seq=mb-hero&orientation=landscape",
    category: "Веб продукты",
    date: "2023"
  };

  const problemData = {
    title: "Описание проблемы",
    content: "Существующее мобильное приложение банка имело устаревший дизайн и сложную навигацию, что приводило к низким рейтингам в App Store и оттоку клиентов.\n\nПользователи жаловались на долгий процесс выполнения базовых операций, неясную структуру меню и отсутствие современных функций управления финансами.\n\nТребовалось полностью переосмыслить пользовательский опыт и создать приложение, соответствующее современным стандартам мобильного банкинга."
  };

  const roleData = {
    title: "Моя роль & задачи",
    role: "Ведущий UX/UI дизайнер мобильного приложения, ответственный за создание нового пользовательского интерфейса.",
    tasks: [
      "Анализ текущего приложения и выявление проблем UX",
      "Исследование пользователей и их потребностей в мобильном банкинге",
      "Создание новой информационной архитектуры",
      "Дизайн мобильного интерфейса и системы навигации",
      "Прототипирование и тестирование с реальными пользователями"
    ]
  };

  const processData = {
    title: "Процесс решения",
    descriptions: [
      "Провел комплексный аудит существующего приложения и проанализировал отзывы пользователей в App Store. Организовал фокус-группы с клиентами банка разных возрастных категорий.\n\nИсследовал конкурентов в сфере мобильного банкинга и выявил лучшие практики отрасли.",
      "Создал новую информационную архитектуру, основанную на частоте использования функций. Разработал систему быстрых действий для наиболее популярных операций.\n\nПровел card sorting с реальными пользователями для оптимизации структуры меню.",
      "Использовал методологию Design Thinking для создания инновационных решений в области мобильного банкинга. Создал детальные пользовательские персоны.\n\nРазработал интерактивные прототипы и провел множественные итерации тестирования."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20user%20research%20and%20analysis%2C%20UX%20design%20process%20documentation%2C%20wireframes%20and%20user%20flows%20on%20white%20background&width=600&height=450&seq=mb-process-1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20app%20wireframes%20and%20prototypes%20for%20banking%20application%2C%20user%20interface%20sketches%20and%20design%20process&width=600&height=450&seq=mb-process-2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20user%20testing%20session%2C%20UX%20research%20with%20real%20users%2C%20design%20validation%20process&width=600&height=450&seq=mb-process-3&orientation=landscape"
    ]
  };

  const implementationData = {
    title: "Реализация решения",
    descriptions: [
      "Создал модульную систему дизайна специально для мобильной платформы с учетом guidelines iOS и Android. Внедрил биометрическую аутентификацию для повышения безопасности.\n\nРазработал единую библиотеку компонентов для обеих платформ.",
      "Разработал персонализированный дашборд с возможностью настройки виджетов под потребности пользователя. Добавил функции управления бюджетом и аналитики трат.\n\nВнедрил систему умных уведомлений о важных финансовых событиях.",
      "Оптимизировал все процессы под принцип \"одного касания\" для максимального удобства использования. Добавил поддержку Apple Pay и Google Pay.\n\nПровел финальное тестирование производительности и безопасности приложения."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=modern%20mobile%20banking%20app%20interface%20with%20clean%20design%2C%20financial%20dashboard%20on%20smartphone%2C%20professional%20mobile%20fintech%20design&width=600&height=450&seq=mb-implementation-1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20design%20system%20components%2C%20UI%20elements%20for%20financial%20application%2C%20modern%20mobile%20interface%20patterns&width=600&height=450&seq=mb-implementation-2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20security%20features%20interface%2C%20biometric%20authentication%20and%20secure%20payment%20design&width=600&height=450&seq=mb-implementation-3&orientation=landscape"
    ]
  };

  const resultImages = [
    "https://readdy.ai/api/search-image?query=final%20mobile%20banking%20app%20interface%20with%20modern%20design%2C%20clean%20financial%20dashboard%20on%20smartphone%2C%20professional%20mobile%20application&width=800&height=600&seq=mb-result-1&orientation=portrait",
    "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20transaction%20history%20and%20payments%20interface%2C%20clean%20mobile%20financial%20design&width=800&height=600&seq=mb-result-2&orientation=portrait",
    "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20budget%20management%20and%20analytics%20interface%2C%20financial%20planning%20features%20on%20mobile&width=800&height=600&seq=mb-result-3&orientation=portrait",
    "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20card%20management%20and%20settings%20interface%2C%20modern%20mobile%20financial%20application%20design&width=800&height=600&seq=mb-result-4&orientation=portrait"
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
