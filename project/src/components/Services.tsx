import React, { useState, useEffect } from 'react';
import { Paintbrush, Hammer, Sparkles, Settings, Zap, Car, ChevronLeft, ChevronRight } from 'lucide-react';

const Services = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const services = [
    {
      icon: Paintbrush,
      title: 'Vopsitorie Auto',
      description: 'Vopsire completă sau parțială cu materiale premium. Rezultate de calitate profesională cu finisaj impecabil și durabilitate garantată.',
      startingPrice: '800'
    },
    {
      icon: Hammer,
      title: 'Tinichigerie',
      description: 'Reparații caroserie, îndreptare tabla, sudură și restaurare. Echipament modern pentru rezultate perfecte și precizie maximă.',
      startingPrice: '300'
    },
    {
      icon: Sparkles,
      title: 'Polish & Detailing',
      description: 'Servicii complete de polish, ceruire și detailing interior/exterior pentru un aspect ca nou și protecție de lungă durată.',
      startingPrice: '150'
    },
    {
      icon: Settings,
      title: 'Service Mecanic',
      description: 'Diagnosticare și reparații mecanice complete. Întreținere preventivă și reparații de urgență cu echipament profesional.',
      startingPrice: '100'
    },
    {
      icon: Zap,
      title: 'Vulcanizare',
      description: 'Repararea și montarea anvelope. Echilibrare și geometrie roți pentru o conducere sigură și confortabilă.',
      startingPrice: '50'
    },
    {
      icon: Car,
      title: 'Consultanță Auto',
      description: 'Evaluare stare tehnică, consultanță pentru achiziții și estimări pentru asigurări. Expertiză profesională și sfaturi de încredere.',
      startingPrice: '80'
    },
  ];

  const cardsPerView = 3;
  const totalSlides = Math.ceil(services.length / cardsPerView);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section id="servicii" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Serviciile Noastre
          </h2>
          <p className="text-lg text-[#333333] max-w-3xl mx-auto">
            Oferim o gamă completă de servicii auto profesionale, 
            folosind tehnologie modernă și materiale de cea mai bună calitate.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:bg-[#12c0db]"
          >
            <ChevronLeft className="h-6 w-6 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group hover:bg-[#12c0db]"
          >
            <ChevronRight className="h-6 w-6 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
                    {services
                      .slice(slideIndex * cardsPerView, (slideIndex + 1) * cardsPerView)
                      .map((service, cardIndex) => {
                        const IconComponent = service.icon;
                        const actualIndex = slideIndex * cardsPerView + cardIndex;
                        return (
                          <div
                            key={actualIndex}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border border-transparent hover:border-[#12c0db] overflow-hidden"
                          >
                            {/* Card Content */}
                            <div className="p-8 text-center h-full flex flex-col">
                              {/* Icon */}
                              <div className="flex items-center justify-center w-20 h-20 bg-[#12c0db] bg-opacity-10 rounded-full mb-6 mx-auto group-hover:bg-[#12c0db] group-hover:bg-opacity-100 transition-all duration-300">
                                <IconComponent className="h-10 w-10 text-[#12c0db] group-hover:text-white transition-colors duration-300" />
                              </div>
                              
                              {/* Title */}
                              <h3 className="text-xl font-semibold text-[#1A1A1A] mb-4">
                                {service.title}
                              </h3>
                              
                              {/* Description */}
                              <p className="text-[#333333] leading-relaxed flex-grow mb-6">
                                {service.description}
                              </p>
                              
                              {/* Price */}
                              <div className="mb-6">
                                <div className="text-2xl font-bold text-[#12c0db] mb-1">
                                  de la {service.startingPrice} lei
                                </div>
                                <div className="text-sm text-[#666666]">
                                  *Prețul final depinde de complexitatea lucrării
                                </div>
                              </div>
                              
                              {/* CTA Button */}
                              <button
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                className="bg-[#12c0db] bg-opacity-10 text-[#12c0db] px-6 py-3 rounded-lg hover:bg-[#12c0db] hover:text-white transition-all duration-300 font-medium group-hover:bg-[#12c0db] group-hover:text-white"
                              >
                                Află Mai Multe
                              </button>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-[#12c0db] w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Main CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#12c0db] text-white px-8 py-4 rounded-lg hover:bg-[#0ea5be] transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Solicită o Ofertă Personalizată
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;