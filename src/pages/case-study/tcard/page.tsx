
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

export default function TCardCaseStudy() {
  const heroData = {
    title: "T-CARD",
    description: "Разработка инновационного мобильного приложения для управления банковскими картами с современным интерфейсом и расширенным функционалом безопасности.",
    image: "https://readdy.ai/api/search-image?query=modern%20mobile%20banking%20card%20management%20app%20interface%20on%20smartphone%2C%20clean%20financial%20application%20design%20with%20card%20visualization%2C%20professional%20mobile%20fintech%20interface&width=600&height=450&seq=tcard-hero&orientation=landscape",
    category: "Мобильные приложения",
    date: "2024"
  };

  const problemData = {
    title: "Описание проблемы",
    content: "Пользователи нуждались в удобном мобильном решении для управления множественными банковскими картами с возможностью мгновенного контроля трат и безопасности.\n\nСуществующие решения не предоставляли достаточно гибкости в настройке лимитов и уведомлений, а также имели сложный интерфейс.\n\nТребовалось создать интуитивное приложение с фокусом на безопасность и удобство использования."
  };

  const roleData = {
    title: "Моя роль & задачи",
    role: "Ведущий UX/UI дизайнер мобильного приложения",
    tasks: [
      "Исследование пользовательского опыта в сфере мобильного банкинга",
      "Создание пользовательских персон и сценариев использования",
      "Разработка информационной архитектуры приложения",
      "Дизайн интерфейса с фокусом на безопасность",
      "Прототипирование и пользовательское тестирование",
      "Создание дизайн-системы для мобильной платформы"
    ]
  };

  const processData = {
    title: "Процесс решения",
    descriptions: [
      "Провел комплексное исследование пользователей мобильного банкинга, изучил их потребности в управлении картами. Проанализировал конкурентов и выявил возможности для инноваций.",
      "Создал детальную информационную архитектуру с учетом различных сценариев использования. Разработал wireframes основных экранов с фокусом на простоту навигации.",
      "Разработал визуальную концепцию приложения с современным дизайном. Создал интерактивные прототипы и провел множественные итерации тестирования с пользователями."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=mobile%20app%20user%20research%20process%2C%20UX%20analysis%20for%20banking%20application%2C%20user%20interviews%20and%20testing%20sessions&width=600&height=450&seq=tcard-research&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20app%20wireframes%20and%20user%20flow%20diagrams%20for%20card%20management%20application%2C%20sketches%20and%20planning%20process&width=600&height=450&seq=tcard-wireframes&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20app%20design%20system%20and%20UI%20components%20for%20banking%20application%2C%20modern%20interface%20design%20process&width=600&height=450&seq=tcard-design&orientation=landscape"
    ]
  };

  const implementationData = {
    title: "Реализация решения",
    descriptions: [
      "Создал модульную дизайн-систему специально для мобильной платформы с учетом iOS и Android guidelines. Внедрил биометрическую аутентификацию и многоуровневую систему безопасности.",
      "Разработал интуитивный интерфейс управления картами с возможностью быстрого переключения между ними. Добавил функции настройки лимитов и категоризации трат.",
      "Оптимизировал пользовательский опыт для быстрого выполнения основных операций. Внедрил систему умных уведомлений и персонализированной аналитики трат."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=mobile%20banking%20app%20security%20features%20interface%2C%20biometric%20authentication%20and%20secure%20design%20elements&width=600&height=450&seq=tcard-security&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20card%20management%20interface%20with%20multiple%20cards%20display%2C%20spending%20limits%20and%20controls&width=600&height=450&seq=tcard-management&orientation=landscape",
      "https://readdy.ai/api/search-image?query=mobile%20app%20analytics%20and%20spending%20tracking%20interface%2C%20financial%20insights%20and%20notifications&width=600&height=450&seq=tcard-analytics&orientation=landscape"
    ]
  };

  const resultImages = [
    "https://readdy.ai/api/search-image?query=final%20T-CARD%20mobile%20app%20interface%20with%20modern%20card%20management%20design%2C%20clean%20banking%20application%20on%20smartphone&width=800&height=600&seq=tcard-result-1&orientation=portrait",
    "https://readdy.ai/api/search-image?query=T-CARD%20app%20card%20selection%20and%20management%20interface%2C%20multiple%20banking%20cards%20display%20on%20mobile&width=800&height=600&seq=tcard-result-2&orientation=portrait",
    "https://readdy.ai/api/search-image?query=T-CARD%20app%20spending%20analytics%20and%20transaction%20history%20interface%2C%20financial%20tracking%20on%20mobile&width=800&height=600&seq=tcard-result-3&orientation=portrait",
    "https://readdy.ai/api/search-image?query=T-CARD%20app%20security%20settings%20and%20limits%20configuration%20interface%2C%20banking%20app%20controls&width=800&height=600&seq=tcard-result-4&orientation=portrait"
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