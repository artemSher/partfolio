
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

export default function ChapterFourCaseStudy() {
  const heroData = {
    title: "CHAPTER FOUR PRODUCTION",
    description: "Создание креативного веб-сайта для продакшн-студии с акцентом на визуальное представление портфолио и современный дизайн.",
    image: "https://readdy.ai/api/search-image?query=creative%20production%20studio%20website%20design%20with%20modern%20layout%2C%20video%20production%20company%20interface%2C%20artistic%20and%20professional%20web%20design&width=600&height=450&seq=chapter-four-hero&orientation=landscape",
    category: "Креативные сайты",
    date: "2023"
  };

  const problemData = {
    title: "Описание проблемы",
    content: "CHAPTER FOUR PRODUCTION нуждалась в современном веб-сайте, который бы эффективно демонстрировал их креативные проекты и привлекал новых клиентов.\n\nСуществующее веб-присутствие не отражало высокий уровень их продакшн-работ и не обеспечивало должного представления портфолио.\n\nТребовалось создать визуально впечатляющий сайт с фокусом на демонстрацию видео-контента и креативных решений."
  };

  const roleData = {
    title: "Моя роль & задачи",
    role: "Креативный веб-дизайнер и разработчик",
    tasks: [
      "Исследование креативной индустрии и анализ конкурентов",
      "Создание концепции визуального представления портфолио",
      "Разработка уникального дизайна с акцентом на видео-контент",
      "Создание интерактивных элементов и анимаций",
      "Оптимизация для демонстрации мультимедиа-контента",
      "Разработка адаптивного интерфейса"
    ]
  };

  const processData = {
    title: "Процесс решения",
    descriptions: [
      "Изучил специфику продакшн-индустрии и проанализировал лучшие примеры креативных студий. Определил ключевые требования к представлению видео-портфолио.",
      "Создал концепцию сайта с фокусом на визуальное воздействие и удобную навигацию по проектам. Разработал структуру для эффективной демонстрации работ.",
      "Разработал уникальный визуальный стиль, отражающий креативность студии. Создал систему компонентов для представления различных типов проектов."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=creative%20industry%20research%20and%20competitor%20analysis%20for%20production%20studio%20website%20design&width=600&height=450&seq=chapter-four-research&orientation=landscape",
      "https://readdy.ai/api/search-image?query=video%20portfolio%20website%20concept%20and%20wireframes%2C%20creative%20layout%20planning%20for%20production%20studio&width=600&height=450&seq=chapter-four-concept&orientation=landscape",
      "https://readdy.ai/api/search-image?query=creative%20website%20design%20system%20with%20video-focused%20components%2C%20production%20studio%20visual%20identity&width=600&height=450&seq=chapter-four-design&orientation=landscape"
    ]
  };

  const implementationData = {
    title: "Реализация решения",
    descriptions: [
      "Создал высокопроизводительный сайт с оптимизацией для загрузки видео-контента. Внедрил современные веб-технологии для плавного воспроизведения медиа.",
      "Разработал интерактивное портфолио с удобной фильтрацией проектов по категориям. Создал систему превью для быстрого просмотра работ.",
      "Оптимизировал сайт для поисковых систем и социальных сетей. Настроил аналитику для отслеживания взаимодействия с портфолио."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=video-optimized%20website%20development%2C%20high-performance%20web%20technologies%20for%20media%20content&width=600&height=450&seq=chapter-four-development&orientation=landscape",
      "https://readdy.ai/api/search-image?query=interactive%20portfolio%20interface%20with%20video%20previews%2C%20creative%20project%20showcase%20system&width=600&height=450&seq=chapter-four-portfolio&orientation=landscape",
      "https://readdy.ai/api/search-image?query=website%20SEO%20optimization%20for%20creative%20studio%2C%20social%20media%20integration%20and%20analytics%20setup&width=600&height=450&seq=chapter-four-optimization&orientation=landscape"
    ]
  };

  const resultImages = [
    "https://readdy.ai/api/search-image?query=CHAPTER%20FOUR%20PRODUCTION%20website%20homepage%20with%20creative%20design%2C%20modern%20production%20studio%20interface&width=800&height=600&seq=chapter-four-result-1&orientation=landscape",
    "https://readdy.ai/api/search-image?query=creative%20studio%20portfolio%20page%20with%20video%20showcase%2C%20professional%20production%20company%20website&width=800&height=600&seq=chapter-four-result-2&orientation=landscape",
    "https://readdy.ai/api/search-image?query=production%20studio%20services%20page%20with%20creative%20layout%2C%20video%20production%20company%20website%20design&width=800&height=600&seq=chapter-four-result-3&orientation=landscape",
    "https://readdy.ai/api/search-image?query=CHAPTER%20FOUR%20PRODUCTION%20contact%20page%20with%20creative%20elements%2C%20production%20studio%20website%20design&width=800&height=600&seq=chapter-four-result-4&orientation=landscape"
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