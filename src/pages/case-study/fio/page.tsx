
import CaseStudyLayout from '../components/CaseStudyLayout';
import CaseHero from '../components/CaseHero';
import ProblemDescription from '../components/ProblemDescription';
import MyRole from '../components/MyRole';
import ProcessSection from '../components/ProcessSection';
import ResultGallery from '../components/ResultGallery';

export default function FIOCaseStudy() {
  const heroData = {
    title: "FIO",
    description: "Создание современного корпоративного веб-сайта с фокусом на профессиональный имидж компании и удобную навигацию для клиентов и партнеров.",
    image: "https://readdy.ai/api/search-image?query=modern%20corporate%20website%20design%20with%20professional%20layout%2C%20clean%20business%20interface%2C%20elegant%20typography%20and%20organized%20content%20structure&width=600&height=450&seq=fio-hero&orientation=landscape",
    category: "Веб-сайты",
    date: "2023"
  };

  const problemData = {
    title: "Описание проблемы",
    content: "Компания FIO нуждалась в обновлении своего корпоративного веб-присутствия для улучшения имиджа и привлечения новых клиентов.\n\nСуществующий сайт имел устаревший дизайн, плохую навигацию и не отражал профессиональный уровень компании.\n\nТребовалось создать современный, респектабельный веб-сайт, который бы эффективно представлял услуги компании и генерировал лиды."
  };

  const roleData = {
    title: "Моя роль & задачи",
    role: "Ведущий веб-дизайнер и фронтенд-разработчик",
    tasks: [
      "Анализ текущего сайта и конкурентной среды",
      "Создание новой информационной архитектуры",
      "Разработка современного веб-дизайна",
      "Создание адаптивного интерфейса",
      "Frontend разработка и оптимизация",
      "SEO-оптимизация и настройка аналитики"
    ]
  };

  const processData = {
    title: "Процесс решения",
    descriptions: [
      "Провел аудит существующего сайта и проанализировал конкурентов в отрасли. Изучил потребности целевой аудитории и определил ключевые цели нового сайта.",
      "Создал новую структуру сайта с логичной навигацией и четким представлением услуг. Разработал wireframes основных страниц с фокусом на конверсию.",
      "Разработал элегантный корпоративный дизайн, отражающий профессионализм компании. Создал систему компонентов для обеспечения консистентности дизайна."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=website%20audit%20and%20competitor%20analysis%20process%2C%20corporate%20web%20design%20research%20and%20planning&width=600&height=450&seq=fio-research&orientation=landscape",
      "https://readdy.ai/api/search-image?query=website%20wireframes%20and%20information%20architecture%20planning%2C%20corporate%20site%20structure%20design&width=600&height=450&seq=fio-wireframes&orientation=landscape",
      "https://readdy.ai/api/search-image?query=corporate%20website%20design%20system%20and%20visual%20identity%2C%20professional%20web%20design%20components&width=600&height=450&seq=fio-design&orientation=landscape"
    ]
  };

  const implementationData = {
    title: "Реализация решения",
    descriptions: [
      "Выполнил frontend разработку с использованием современных технологий для обеспечения быстрой загрузки и отзывчивости. Внедрил адаптивный дизайн для всех устройств.",
      "Создал систему управления контентом для легкого обновления информации. Настроил формы обратной связи и интеграцию с CRM-системой.",
      "Провел SEO-оптимизацию и настроил веб-аналитику для отслеживания эффективности. Выполнил тестирование производительности и кроссбраузерной совместимости."
    ],
    images: [
      "https://readdy.ai/api/search-image?query=frontend%20development%20process%20for%20corporate%20website%2C%20modern%20web%20development%20workspace&width=600&height=450&seq=fio-development&orientation=landscape",
      "https://readdy.ai/api/search-image?query=content%20management%20system%20setup%20and%20CRM%20integration%20for%20corporate%20website&width=600&height=450&seq=fio-cms&orientation=landscape",
      "https://readdy.ai/api/search-image?query=website%20SEO%20optimization%20and%20analytics%20setup%2C%20performance%20testing%20and%20optimization&width=600&height=450&seq=fio-seo&orientation=landscape"
    ]
  };

  const resultImages = [
    "https://readdy.ai/api/search-image?query=modern%20corporate%20FIO%20website%20homepage%20with%20professional%20design%2C%20clean%20business%20layout%20and%20elegant%20typography&width=800&height=600&seq=fio-result-1&orientation=landscape",
    "https://readdy.ai/api/search-image?query=FIO%20website%20services%20page%20with%20organized%20content%20layout%2C%20professional%20corporate%20design&width=800&height=600&seq=fio-result-2&orientation=landscape",
    "https://readdy.ai/api/search-image?query=FIO%20website%20about%20company%20page%20with%20team%20presentation%2C%20corporate%20identity%20design&width=800&height=600&seq=fio-result-3&orientation=landscape",
    "https://readdy.ai/api/search-image?query=FIO%20website%20contact%20page%20with%20forms%20and%20company%20information%2C%20professional%20business%20design&width=800&height=600&seq=fio-result-4&orientation=landscape"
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