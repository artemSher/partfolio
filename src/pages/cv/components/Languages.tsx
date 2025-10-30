
const Languages = () => {
  const languages = [
    {
      name: "Русский",
      level: "Родной",
      proficiency: 100
    },
    {
      name: "Английский",
      level: "Продвинутый",
      proficiency: 90
    },
    {
      name: "Немецкий",
      level: "Средний",
      proficiency: 65
    }
  ];

  return (
    <section className="animate-slide-up">
      <h3 className="text-2xl font-light mb-8 text-white">Языки</h3>
      
      <div className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800">
        <div className="space-y-6">
          {languages.map((lang, index) => (
            <div key={index} className="group">
              <div className="flex justify-between items-center mb-3">
                <span className="text-gray-300 font-medium">{lang.name}</span>
                <span className="text-gray-400 text-sm">{lang.level}</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-gray-400 to-gray-300 h-2 rounded-full transition-all duration-1000 ease-out group-hover:from-white group-hover:to-gray-200"
                  style={{ width: `${lang.proficiency}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Languages;
