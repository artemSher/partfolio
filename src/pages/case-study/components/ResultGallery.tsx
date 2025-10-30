import { useState } from 'react';

interface ResultGalleryProps {
  title: string;
  images: string[];
}

export default function ResultGallery({ title, images }: ResultGalleryProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-light text-white mb-12 text-center">{title}</h2>
        
        {/* Основной слайдер */}
        <div className="relative mb-12">
          <div className="aspect-[16/9] overflow-hidden rounded-lg cursor-pointer" onClick={() => setIsModalOpen(true)}>
            <img 
              src={images[currentImage]}
              alt={`Результат ${currentImage + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <i className="ri-arrow-left-line text-xl"></i>
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <i className="ri-arrow-right-line text-xl"></i>
              </button>
            </>
          )}
        </div>
        
        {/* Миниатюры */}
        {images.length > 1 && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`aspect-square overflow-hidden rounded-lg border-2 transition-all ${
                  index === currentImage 
                    ? 'border-yellow-400' 
                    : 'border-gray-800 hover:border-gray-600'
                }`}
              >
                <img 
                  src={image}
                  alt={`Миниатюра ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Модальное окно */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="relative max-w-7xl w-full">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 text-2xl font-light z-10"
            >
              ✕
            </button>
            
            <div className="aspect-[16/9] overflow-hidden rounded-lg">
              <img 
                src={images[currentImage]}
                alt={`Результат ${currentImage + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
            
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                >
                  <i className="ri-arrow-left-line text-xl"></i>
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
                >
                  <i className="ri-arrow-right-line text-xl"></i>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}