export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-light text-white mb-8 hover:text-gray-3
00 transition-colors duration-500">О себе</h2>
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p className="hover:text-gray-300 transition-colors duration-300">
                  Привет! Меня зовут Артем, я дизайнер и разработчик с более чем 3-летним опытом создания 
                  цифровых продуктов с точки зрения дизайна и 1.5 года разработки.
                </p>
                <p className="hover:text-gray-300 transition-colors duration-300">
                  Я верю, что хороший код — это не только функциональность, но и искусство. 
                  Каждый проект для меня — это возможность создать что-то уникальное, что будет 
                  работать безупречно и приносить реальную пользу пользователям.
                </p>
                <p className="hover:text-gray-300 transition-colors duration-300">
                  Мой подход основан на глубоком понимании потребностей клиента, современных 
                  технологиях и принципах чистого кода. Я не просто пишу программы — 
                  я создаю цифровые экосистемы.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-12">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105">
                <div className="text-3xl font-light text-white mb-2">50+</div>
                <div className="text-sm text-gray-400">Проектов</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-105">
                <div className="text-3xl font-light text-white mb-2">5+</div>
                <div className="text-sm text-gray-400">Лет опыта</div>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <img 
              src="https://readdy.ai/api/search-image?query=Professional%20software%20developer%20portrait%20in%20modern%20minimalist%20style%2C%20clean%20background%2C%20confident%20expression%2C%20wearing%20casual%20business%20attire%2C%20soft%20lighting%2C%20high%20quality%20photography%2C%20contemporary%20aesthetic&width=500&height=600&seq=about-photo&orientation=portrait"
              alt="Sher - Агент-разработчик"
              className="relative rounded-3xl w-full h-auto object-cover border border-white/20 group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
