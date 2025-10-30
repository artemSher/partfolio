interface CaseHeroProps {
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
}

export default function CaseHero({ title, description, image, category, date }: CaseHeroProps) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-yellow-400 text-sm font-light mb-4">{category}</div>
            <h1 className="text-5xl font-light text-white mb-6 leading-tight">{title}</h1>
            <p className="text-gray-300 text-lg leading-relaxed font-light mb-8">
              {description}
            </p>
            <div className="text-gray-500 text-sm font-light">{date}</div>
          </div>
          
          <div className="aspect-[4/3] overflow-hidden rounded-lg">
            <img 
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}