
export default function Stack() {
  const technologies = [
    { name: 'React', icon: 'ri-reactjs-line', category: 'Frontend' },
    { name: 'TypeScript', icon: 'ri-code-s-slash-line', category: 'Language' },
    { name: 'Next.js', icon: 'ri-pages-line', category: 'Framework' },
    { name: 'Node.js', icon: 'ri-nodejs-line', category: 'Backend' },
    { name: 'PostgreSQL', icon: 'ri-database-2-line', category: 'Database' },
    { name: 'Docker', icon: 'ri-container-line', category: 'DevOps' },
    { name: 'AWS', icon: 'ri-cloud-line', category: 'Cloud' },
    { name: 'Git', icon: 'ri-git-branch-line', category: 'Tools' }
  ];

  return (
    <section id="stack" className="py-32 px-6 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-light text-white mb-6 hover:text-gray-300 transition-colors duration-500">Технологии</h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed hover:text-gray-300 transition-colors duration-300">
            Современный стек технологий для создания высокопроизводительных решений
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <div 
              key={index}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:scale-110 hover:-translate-y-3 text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/20">
                <i className={`${tech.icon} text-2xl text-white group-hover:text-blue-300 transition-colors duration-300`}></i>
              </div>
              <h3 className="text-white font-light mb-2 group-hover:text-gray-300 transition-colors duration-300">
                {tech.name}
              </h3>
              <p className="text-xs text-gray-500 uppercase tracking-wider group-hover:text-gray-400 transition-colors duration-300">
                {tech.category}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-4 bg-white/5 backdrop-blur-sm rounded-full px-8 py-4 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-gray-400 font-light">Постоянно изучаю новые технологии</span>
          </div>
        </div>
      </div>
    </section>
  );
}
