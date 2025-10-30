interface MyRoleProps {
  title: string;
  role: string;
  tasks: string[];
}

export default function MyRole({ title, role, tasks }: MyRoleProps) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-light text-white mb-12">{title}</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-light text-white mb-4">Моя роль</h3>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              {role}
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-light text-white mb-4">Задачи</h3>
            <ul className="space-y-3">
              {tasks.map((task, index) => (
                <li key={index} className="text-gray-300 text-lg leading-relaxed font-light flex items-start">
                  <span className="text-yellow-400 mr-3 mt-1">•</span>
                  {task}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}