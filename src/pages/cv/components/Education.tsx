
const Education = () => {
  const education = [
    {
      degree: "Магистр",
      field: "Информационные технологии",
      school: "МГУ им. М.В. Ломоносова",
      period: "2017 - 2019",
      description: "Специализация: Разработка пользовательских интерфейсов"
    },
    {
      degree: "Бакалавр",
      field: "Компьютерные науки",
      school: "МФТИ",
      period: "2013 - 2017",
      description: "Диплом с отличием"
    }
  ];

  const certifications = [
    "Google UX Design Certificate",
    "React Developer Certification",
    "Figma Advanced Certification",
    "Adobe Certified Expert"
  ];

  return (
    <section className="animate-slide-up">
      <h3 className="text-2xl font-light mb-8 text-white">Образование</h3>
      
      <div className="space-y-6 mb-8">
        {education.map((edu, index) => (
          <div 
            key={index}
            className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-gray-700 transition-all duration-300"
          >
            <h4 className="text-lg font-medium text-white mb-2">
              {edu.degree}
            </h4>
            <p className="text-gray-300 mb-2">{edu.field}</p>
            <p className="text-gray-400 text-sm mb-2">{edu.school}</p>
            <p className="text-gray-500 text-xs mb-3">{edu.period}</p>
            <p className="text-gray-400 text-sm">{edu.description}</p>
          </div>
        ))}
      </div>

      <div className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800">
        <h4 className="text-lg font-medium text-white mb-4">Сертификаты</h4>
        <div className="space-y-3">
          {certifications.map((cert, index) => (
            <div key={index} className="flex items-center gap-3">
              <i className="ri-award-line text-gray-400"></i>
              <span className="text-gray-300 text-sm">{cert}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
