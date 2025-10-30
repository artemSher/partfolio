
export default function PortfolioHero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
      <div className="text-center max-w-4xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-extralight mb-8 tracking-widest text-white hover:scale-105 transition-transform duration-700">
          Портфолио
        </h1>
        <p className="text-xl text-gray-300 font-light mb-12 tracking-wide opacity-90 hover:opacity-100 transition-opacity duration-500 max-w-2xl mx-auto leading-relaxed">
          Избранные проекты, которые демонстрируют мой подход к решению сложных задач 
          и создание современных цифровых продуктов
        </p>
        
        <div className="flex items-center justify-center gap-12 mt-16">
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-light text-white mb-2 group-hover:text-gray-300 transition-colors duration-300">15+</div>
            <div className="text-sm text-gray-400 uppercase tracking-wider group-hover:text-gray-300 transition-colors duration-300">Проектов</div>
          </div>
          <div className="w-px h-12 bg-white/20"></div>
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-light text-white mb-2 group-hover:text-gray-300 transition-colors duration-300">8</div>
            <div className="text-sm text-gray-400 uppercase tracking-wider group-hover:text-gray-300 transition-colors duration-300">Отраслей</div>
          </div>
          <div className="w-px h-12 bg-white/20"></div>
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="text-3xl font-light text-white mb-2 group-hover:text-gray-300 transition-colors duration-300">100%</div>
            <div className="text-sm text-gray-400 uppercase tracking-wider group-hover:text-gray-300 transition-colors duration-300">Успешных</div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="ri-arrow-down-line text-gray-500 text-2xl"></i>
      </div>
    </section>
  );
}
