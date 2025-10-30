
import { Link } from 'react-router-dom';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export default function PortfolioGrid() {
  const projects: Project[] = [
    {
      id: 1,
      title: 'TOOLS',
      description: 'Современная веб-платформа для управления инструментами и оборудованием с интуитивным интерфейсом.',
      image: 'https://readdy.ai/api/search-image?query=modern%20industrial%20tools%20management%20platform%20interface%20with%20clean%20dashboard%20design%2C%20professional%20blue%20and%20white%20color%20scheme%2C%20organized%20layout%20with%20tool%20inventory%20and%20analytics&width=600&height=400&seq=tools-portfolio&orientation=landscape',
      category: 'Веб-разработка',
      tags: ['React', 'TypeScript', 'Dashboard'],
      link: '/case-study/tools'
    },
    {
      id: 2,
      title: 'T-CARD',
      description: 'Интуитивное мобильное приложение для управления банковскими картами с современным дизайном.',
      image: 'https://readdy.ai/api/search-image?query=modern%20mobile%20banking%20app%20interface%20design%20with%20card%20management%20features%2C%20clean%20fintech%20UI%2C%20professional%20financial%20application&width=600&height=400&seq=tcard-portfolio&orientation=landscape',
      category: 'Мобильное приложение',
      tags: ['React Native', 'Fintech', 'Mobile'],
      link: '/case-study/tcard'
    },
    {
      id: 3,
      title: 'FIO',
      description: 'Корпоративный веб-сайт с акцентом на профессионализм и эффективную презентацию услуг.',
      image: 'https://readdy.ai/api/search-image?query=modern%20corporate%20website%20design%20with%20professional%20layout%2C%20clean%20business%20interface%2C%20elegant%20typography%2C%20corporate%20blue%20color%20scheme&width=600&height=400&seq=fio-portfolio&orientation=landscape',
      category: 'Веб-дизайн',
      tags: ['Corporate', 'Responsive', 'SEO'],
      link: '/case-study/fio'
    },
    {
      id: 4,
      title: 'Тинькофф',
      description: 'Редизайн веб-платформы финансовых услуг для улучшения конверсии и пользовательского опыта.',
      image: 'https://readdy.ai/api/search-image?query=modern%20fintech%20banking%20website%20interface%20with%20yellow%20brand%20colors%2C%20clean%20financial%20dashboard%2C%20professional%20banking%20platform%20design&width=600&height=400&seq=tinkoff-portfolio&orientation=landscape',
      category: 'Веб-дизайн',
      tags: ['Fintech', 'UX/UI', 'Conversion'],
      link: '/case-study/tinkoff'
    },
    {
      id: 5,
      title: 'CHAPTER FOUR PRODUCTION',
      description: 'Креативный веб-сайт продакшн-студии с акцентом на визуальную подачу портфолио.',
      image: 'https://readdy.ai/api/search-image?query=creative%20production%20studio%20website%20with%20bold%20typography%2C%20vibrant%20colors%2C%20video%20production%20portfolio%20showcase%2C%20modern%20artistic%20layout&width=600&height=400&seq=chapter-four-portfolio&orientation=landscape',
      category: 'Веб-дизайн',
      tags: ['Creative', 'Portfolio', 'Video'],
      link: '/case-study/chapter-four'
    },
    {
      id: 6,
      title: 'IP',
      description: 'Комплексное брендирование и создание визуального контента для социальных сетей.',
      image: 'https://readdy.ai/api/search-image?query=modern%20branding%20design%20with%20social%20media%20posts%2C%20brand%20identity%20elements%2C%20color%20palette%2C%20typography%2C%20professional%20brand%20presentation&width=600&height=400&seq=ip-branding-portfolio&orientation=landscape',
      category: 'Брендинг',
      tags: ['Branding', 'Social Media', 'Identity'],
      link: '/case-study/ip-branding'
    },
    {
      id: 7,
      title: 'TDA',
      description: 'Торговая платформа с современным интерфейсом и оптимизированным пользовательским опытом.',
      image: 'https://readdy.ai/api/search-image?query=modern%20trading%20platform%20interface%20with%20financial%20charts%2C%20dashboard%20design%2C%20professional%20trading%20application%2C%20clean%20fintech%20layout&width=600&height=400&seq=tda-portfolio&orientation=landscape',
      category: 'Веб-платформа',
      tags: ['Trading', 'Fintech', 'Dashboard'],
      link: '/case-study/tda'
    },
    {
      id: 8,
      title: 'Championika',
      description: 'Комплексное брендирование спортивной платформы с динамичным фирменным стилем.',
      image: 'https://readdy.ai/api/search-image?query=dynamic%20sports%20branding%20design%20with%20athletic%20elements%2C%20energetic%20color%20scheme%2C%20championship%20theme%2C%20modern%20sports%20brand%20identity&width=600&height=400&seq=championika-portfolio&orientation=landscape',
      category: 'Брендинг',
      tags: ['Sports', 'Branding', 'Dynamic'],
      link: '/case-study/championika'
    },
    {
      id: 9,
      title: 'ТКП',
      description: 'Корпоративное брендирование промышленной компании с профессиональным фирменным стилем.',
      image: 'https://readdy.ai/api/search-image?query=professional%20corporate%20branding%20design%20with%20industrial%20elements%2C%20business%20identity%2C%20clean%20corporate%20colors%2C%20modern%20professional%20brand&width=600&height=400&seq=tkp-portfolio&orientation=landscape',
      category: 'Брендинг',
      tags: ['Corporate', 'Industrial', 'Professional'],
      link: '/case-study/tkp'
    },
    {
      id: 10,
      title: 'Портфолио Королев',
      description: 'Элегантный персональный сайт-портфолио для демонстрации творческих работ.',
      image: 'https://readdy.ai/api/search-image?query=elegant%20personal%20portfolio%20website%20design%20with%20creative%20layout%2C%20modern%20typography%2C%20artistic%20presentation%2C%20professional%20creative%20showcase&width=600&height=400&seq=korolev-portfolio-thumb&orientation=landscape',
      category: 'Веб-дизайн',
      tags: ['Portfolio', 'Personal', 'Creative'],
      link: '/case-study/korolev-portfolio'
    },
    {
      id: 11,
      title: 'Duqa',
      description: 'Современная маркетплейс платформа с интуитивным интерфейсом для покупателей и продавцов.',
      image: 'https://readdy.ai/api/search-image?query=modern%20marketplace%20website%20interface%20with%20product%20listings%2C%20e-commerce%20platform%20design%2C%20clean%20shopping%20experience%2C%20professional%20marketplace%20layout&width=600&height=400&seq=duqa-portfolio&orientation=landscape',
      category: 'Веб-платформа',
      tags: ['E-commerce', 'Marketplace', 'UX/UI'],
      link: '/case-study/duqa'
    },
    {
      id: 12,
      title: 'MB',
      description: 'Современная веб-платформа с акцентом на пользовательский опыт и функциональность.',
      image: 'https://readdy.ai/api/search-image?query=modern%20web%20platform%20interface%20with%20clean%20design%2C%20professional%20layout%2C%20user-friendly%20navigation%2C%20contemporary%20digital%20solution&width=600&height=400&seq=mb-portfolio&orientation=landscape',
      category: 'Веб-платформа',
      tags: ['Platform', 'UX/UI', 'Modern'],
      link: '/case-study/mb'
    }
  ];

  return (
    <section className="py-32 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-light text-white mb-6 hover:text-gray-300 transition-colors duration-500">Избранные работы</h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed hover:text-gray-300 transition-colors duration-300">
            Каждый проект — это уникальное решение, созданное с учетом специфики бизнеса и потребностей пользователей
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link 
              key={project.id}
              to={project.link}
              className="group cursor-pointer block"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-700 hover:scale-105 hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-blue-400 font-light uppercase tracking-wider group-hover:text-blue-300 transition-colors duration-300">
                      {project.category}
                    </span>
                    <i className="ri-arrow-right-up-line text-gray-500 group-hover:text-white group-hover:scale-125 transition-all duration-300"></i>
                  </div>
                  
                  <h3 className="text-lg font-light text-white mb-3 group-hover:text-gray-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 group-hover:text-gray-300 transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-2 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-gray-400 border border-white/20 group-hover:bg-white/20 group-hover:text-gray-300 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-20">
          <div className="inline-flex items-center space-x-4 bg-white/5 backdrop-blur-sm rounded-full px-8 py-4 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
            <span className="text-gray-400 font-light">Всего проектов: {projects.length}</span>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
