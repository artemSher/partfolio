export default function Services() {
  const services = [
    {
      icon: 'ri-code-s-slash-line',
      title: 'Веб-разработка',
      description: 'Создание современных веб-приложений с использованием React, Next.js, TypeScript и других передовых технологий.',
      features: ['SPA приложения', 'Progressive Web Apps', 'Серверный рендеринг']
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Управление',
      description: 'Разработка кроссплатформенных мобильных приложений с нативной производительностью.',
      features: ['React Native', 'iOS & Android', 'Нативная производительность']
    },
    {
      icon: 'ri-palette-line',
      title: 'UI/UX Дизайн',
      description: 'Проектирование пользовательских интерфейсов с фокусом на удобство и современные тренды.',
      features: ['Пользовательский опыт', 'Интерфейс дизайн', 'Прототипирование']
    },
    {
      icon: 'ri-database-2-line',
      title: 'Backend разработка',
      description: 'Создание надежных серверных решений и API для ваших приложений.',
      features: ['RESTful API', 'База данных', 'Облачные решения']
    }
  ];

  return (
    <section id="services" className="py-32 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-light text-white mb-6 hover:text-gray-300 transition-colors duration-500">Услуги</h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed hover:text-gray-300 transition-colors duration-300">
            Полный цикл разработки от идеи до запуска продукта
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2"
            >
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                  <i className={`${service.icon} text-2xl text-white group-hover:text-blue-300 transition-colors duration-300`}></i>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-light text-white mb-4 group-hover:text-gray-300 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:bg-blue-300 transition-colors duration-300"></div>
                        <span className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
