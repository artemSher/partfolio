
const Projects = () => {
  const projects = [
    {
      title: "E-commerce Platform Redesign",
      description: "Полный редизайн платформы электронной коммерции с фокусом на UX и конверсию",
      technologies: ["React", "TypeScript", "Figma", "A/B Testing"],
      results: "Увеличение конверсии на 45%, снижение bounce rate на 30%",
      link: "#"
    },
    {
      title: "Mobile Banking App",
      description: "Дизайн и разработка мобильного банковского приложения с акцентом на безопасность",
      technologies: ["React Native", "Figma", "User Research", "Prototyping"],
      results: "4.8★ в App Store, 100K+ скачиваний за первый месяц",
      link: "#"
    },
    {
      title: "Design System Creation",
      description: "Создание комплексной дизайн-системы для корпоративных продуктов",
      technologies: ["Figma", "Storybook", "React", "Documentation"],
      results: "Ускорение разработки на 60%, унификация 15+ продуктов",
      link: "#"
    }
  ];

  return (
    <section className="animate-slide-up">
      <h3 className="text-2xl font-light mb-8 text-white">Ключевые проекты</h3>
      
      <div className="space-y-6">
        {projects.map((project, index) => (
          <div 
            key={index}
            className="group p-6 bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:bg-gray-900/50"
          >
            <h4 className="text-xl font-medium text-white mb-3 group-hover:text-gray-100 transition-colors">
              {project.title}
            </h4>
            
            <p className="text-gray-300 mb-4 leading-relaxed">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.map((tech, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full border border-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            <div className="p-4 bg-gray-800/50 rounded-lg mb-4">
              <p className="text-gray-400 text-sm">
                <span className="text-gray-300 font-medium">Результат:</span> {project.results}
              </p>
            </div>
            
            <a 
              href={project.link}
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
            >
              <span>Посмотреть проект</span>
              <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
