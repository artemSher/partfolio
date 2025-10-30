
import React from 'react';

const CVHero = () => {
  return (
    <section>
      {/* Main Hero Content */}
      <div className="flex flex-col lg:flex-row items-start gap-12 animate-fade-in">
        <div className="flex-shrink-0">
          <div className="w-48 h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 p-1">
            <img
              src="https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20young%20creative%20designer%20with%20modern%20style%2C%20clean%20background%2C%20confident%20expression%2C%20studio%20lighting%2C%20high%20quality%20portrait%20photography&width=400&height=400&seq=cv-photo&orientation=squarish"
              alt="Шер - UX/UI Designer"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        <div className="flex-1">
          <h1 className="text-5xl font-light mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Шер
          </h1>
          <h2 className="text-2xl text-gray-300 mb-6 font-light">
            UX/UI Designer & Frontend Developer
          </h2>

          <div className="space-y-4 text-gray-400">
            <div className="flex items-center gap-3">
              <i className="ri-mail-line text-lg"></i>
              <span>sher.designer@email.com</span>
            </div>
            <div className="flex items-center gap-3">
              <i className="ri-phone-line text-lg"></i>
              <span>+7 (999) 123-45-67</span>
            </div>
            <div className="flex items-center gap-3">
              <i className="ri-map-pin-line text-lg"></i>
              <span>Москва, Россия</span>
            </div>
            <div className="flex items-center gap-3">
              <i className="ri-linkedin-line text-lg"></i>
              <span>linkedin.com/in/sher-designer</span>
            </div>
            <div className="flex items-center gap-3">
              <i className="ri-github-line text-lg"></i>
              <span>github.com/sher-designer</span>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800">
            <p className="text-gray-300 leading-relaxed">
              Опытный UX/UI дизайнер и фронтенд разработчик с 5+ годами опыта создания 
              современных пользовательских интерфейсов. Специализируюсь на разработке 
              комплексных дизайн-систем и их технической реализации с использованием 
              React и TypeScript.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CVHero;
