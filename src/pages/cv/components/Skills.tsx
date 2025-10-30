
const Skills = () => {
  const skillCategories = [
    {
      title: "Дизайн",
      skills: [
        { name: "Figma", level: 95 },
        { name: "Adobe Creative Suite", level: 90 },
        { name: "Sketch", level: 85 },
        { name: "Principle", level: 80 },
        { name: "Framer", level: 75 }
      ]
    },
    {
      title: "Разработка",
      skills: [
        { name: "React", level: 90 },
        { name: "TypeScript", level: 88 },
        { name: "JavaScript", level: 92 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 }
      ]
    },
    {
      title: "UX/UI",
      skills: [
        { name: "User Research", level: 85 },
        { name: "Wireframing", level: 92 },
        { name: "Prototyping", level: 90 },
        { name: "Design Systems", level: 88 },
        { name: "Usability Testing", level: 80 }
      ]
    }
  ];

  return (
    <section className="animate-slide-up">
      <h3 className="text-2xl font-light mb-8 text-white">Навыки</h3>
      <div className="space-y-8">
        {skillCategories.map((category, index) => (
          <div 
            key={index}
            className="p-6 bg-gray-900/30 backdrop-blur-sm rounded-xl border border-gray-800"
          >
            <h4 className="text-lg font-medium text-white mb-6">{category.title}</h4>
            <div className="space-y-4">
              {category.skills.map((skill, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-300 text-sm">{skill.name}</span>
                    <span className="text-gray-400 text-xs">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-gray-400 to-gray-300 h-2 rounded-full transition-all duration-1000 ease-out group-hover:from-white group-hover:to-gray-200"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
