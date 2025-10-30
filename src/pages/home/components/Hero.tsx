export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-50"></div>
      <div className="text-center max-w-4xl relative z-10 animate-fade-in">
        <h1 className="text-6xl md:text-8xl font-extralight mb-8 tracking-widest text-white hover:scale-105 transition-transform duration-700 cursor-default">
          Artem Sherstobitov
        </h1>
        <p className="text-2xl text-gray-300 font-light mb-20 tracking-wide opacity-90 hover:opacity-100 transition-opacity duration-500">
          SHER
        </p>
        
        <div className="text-gray-400 font-light text-lg leading-relaxed max-w-2xl mx-auto mb-20 hover:text-gray-300 transition-colors duration-500">
          Создаю цифровые продукты, которые решают реальные задачи бизнеса. 
          Специализируюсь на разработке веб-приложений и пользовательских интерфейсов.
        </div>
        
        <div className="flex items-center justify-center gap-16 mt-24">
          <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="text-xs text-gray-500 mb-3 uppercase tracking-widest group-hover:text-gray-400 transition-colors duration-300">Статус</div>
            <div className="text-green-400 text-sm font-light flex items-center justify-center gap-2 group-hover:text-green-300 transition-colors duration-300">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Доступен для проектов
            </div>
          </div>
          {/* <div className="text-center group hover:scale-105 transition-transform duration-300">
            <div className="text-xs text-gray-500 mb-3 uppercase tracking-widest group-hover:text-gray-400 transition-colors duration-300">Специализация</div>
            <div className="text-gray-300 text-sm font-light group-hover:text-white transition-colors duration-300">Full-stack разработка</div>
          </div> */}
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="ri-arrow-down-line text-gray-500 text-2xl"></i>
      </div>
    </section>
  );
}