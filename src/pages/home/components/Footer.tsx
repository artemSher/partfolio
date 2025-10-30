
export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-gray-900 to-black border-t border-white/10 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <div className="text-2xl font-light text-white tracking-wider hover:text-gray-300 transition-colors duration-300">SHER</div>
            <p className="text-gray-400 leading-relaxed hover:text-gray-300 transition-colors duration-300">
              Агент-разработчик, создающий современные цифровые решения для вашего бизнеса.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300">
                <i className="ri-github-line text-white hover:text-blue-300 transition-colors duration-300"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300">
                <i className="ri-telegram-line text-white hover:text-blue-300 transition-colors duration-300"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-110 transition-all duration-300">
                <i className="ri-linkedin-line text-white hover:text-blue-300 transition-colors duration-300"></i>
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-white font-light text-lg hover:text-gray-300 transition-colors duration-300">Навигация</h3>
            <div className="space-y-3">
              <a href="#about" className="block text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300">О себе</a>
              <a href="#services" className="block text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300">Услуги</a>
              <a href="#stack" className="block text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300">Технологии</a>
              <a href="/portfolio" className="block text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300">Портфолио</a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="text-white font-light text-lg hover:text-gray-300 transition-colors duration-300">Контакты</h3>
            <div className="space-y-3">
              <div className="text-gray-400 hover:text-white transition-colors duration-300">sher@example.com</div>
              <div className="text-gray-400 hover:text-white transition-colors duration-300">@sher_dev</div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm">Доступен для проектов</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-gray-500 text-sm hover:text-gray-400 transition-colors duration-300">
            © 2024 SHER. Все права защищены.
          </div>
          <a 
            href="https://readdy.ai/?origin=logo" 
            className="text-gray-500 text-sm hover:text-white hover:scale-105 transition-all duration-300"
          >
            Powered by Readdy
          </a>
        </div>
      </div>
    </footer>
  );
}
