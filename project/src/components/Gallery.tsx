import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const beforeAfterImages = [
    {
      after: 'images/after.jpg',
      before: 'images/before.jpg',
      title: 'Restaurare Completă Caroserie',
      description: 'Vopsitorie completă cu finisaj premium'
    },
    {
      before: '',
      after: '',
      title: 'Reparații Tinichigerie',
      description: 'Îndreptare tabla și vopsire parțială'
    },
    {
      before: '',
      after: '',
      title: 'Polish și Detailing',
      description: 'Restaurare vopsea și protecție ceramică'
    }
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % beforeAfterImages.length);
    setSliderPosition(50); // Reset slider position
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + beforeAfterImages.length) % beforeAfterImages.length);
    setSliderPosition(50); // Reset slider position
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setSliderPosition(50); // Reset slider position
  };

  const currentImage = beforeAfterImages[currentSlide];

  return (
    <section id="galerie" className="py-20 bg-[#F8F9FA] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gray-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-gray-200 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gray-200 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Galeria <span className="text-[#12c0db]">Transformărilor</span>
          </h2>
          <p className="text-lg text-[#333333] max-w-3xl mx-auto mb-4">
            Descoperă diferența remarcabilă pe care o face precizia noastră în detailing. 
            Fiecare vehicul spune o poveste de transformare.
          </p>
          <p className="text-[#12c0db] font-medium">
            Trage slider-ul pentru a dezvălui transformarea uimitoare
          </p>
        </div>

        {/* Before/After Slider */}
        <div className="relative mb-12">
          <div
            ref={containerRef}
            className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-2xl"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Before Image */}
            <div className="absolute inset-0">
              <img
                src={currentImage.before}
                alt="Before"
                className="w-full h-full object-cover"
                draggable={false}
              />
              {/* Before Label */}
              <div className="absolute top-4 left-4 bg-gray-800 bg-opacity-80 text-white px-3 py-1 rounded-full text-sm font-medium">
                Înainte
              </div>
            </div>

            {/* After Image */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <img
                src={currentImage.after}
                alt="After"
                className="w-full h-full object-cover"
                draggable={false}
              />
              {/* After Label */}
              <div className="absolute top-4 right-4 bg-[#12c0db] bg-opacity-90 text-white px-3 py-1 rounded-full text-sm font-medium">
                După
              </div>
            </div>

            {/* Slider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
              style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
            >
              {/* Slider Handle */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-ew-resize">
                <div className="flex space-x-1">
                  <div className="w-1 h-4 bg-gray-400 rounded"></div>
                  <div className="w-1 h-4 bg-gray-400 rounded"></div>
                </div>
              </div>
            </div>

            {/* Image Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-xl font-bold text-white mb-2">
                {currentImage.title}
              </h3>
              <p className="text-gray-300">
                {currentImage.description}
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronLeft className="h-6 w-6 text-white" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm"
          >
            <ChevronRight className="h-6 w-6 text-white" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center items-center space-x-4 mb-8">
          <div className="flex space-x-2">
            {beforeAfterImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-[#12c0db] w-8' 
                    : 'bg-gray-500 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
          <div className="text-[#666666] text-sm">
            {currentSlide + 1} din {beforeAfterImages.length}
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => window.open('https://www.facebook.com/avggarage/photos', '_blank')}
            className="bg-[#12c0db] text-white px-8 py-4 rounded-lg hover:bg-[#0ea5be] transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Vezi Galeria Completă
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;