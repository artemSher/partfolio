interface ProblemDescriptionProps {
  title: string;
  content: string;
}

export default function ProblemDescription({ title, content }: ProblemDescriptionProps) {
  return (
    <section className="py-20 px-6 bg-gray-900/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-light text-white mb-8">{title}</h2>
        <div className="text-gray-300 text-lg leading-relaxed font-light">
          {content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-6 last:mb-0">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}