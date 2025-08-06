import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Andrei Popescu',
      location: 'Iași',
      rating: 5,
      text: 'Servicii impecabile! Mi-au reparat și vopsit mașina după un accident. Rezultatul a depășit așteptările. Recomand cu încredere!',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Maria Ionescu',
      location: 'Cristești',
      rating: 5,
      text: 'Profesionalism de top! Echipa AVG GARAGE m-a impresionat prin atenția la detalii și respectarea termenelor convenite.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Constantin Radu',
      location: 'Iași',
      rating: 5,
      text: 'Cea mai bună investiție pentru mașina mea. Polish-ul și detailing-ul au făcut-o să arate ca nouă. Mulțumesc!',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-orange-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimoniale" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Ce Spun Clienții Noștri
          </h2>
          <p className="text-lg text-[#666666] max-w-3xl mx-auto">
            Încrederea clienților noștri este cea mai bună recomandare. 
            Iată câteva dintre experiențele lor cu serviciile AVG GARAGE.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
            >
              {/* User Info */}
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-[#1A1A1A] text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-[#666666]">
                    {testimonial.location}
                  </p>
                </div>
              </div>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              {/* Quote */}
              <div className="relative">
                <span className="text-6xl text-[#12c0db] opacity-20 absolute -top-2 -left-2 font-serif leading-none">
                  "
                </span>
                <p className="text-[#666666] leading-relaxed text-sm italic pl-4">
                  {testimonial.text}
                </p>
                <span className="text-6xl text-[#12c0db] opacity-20 absolute -bottom-6 -right-2 font-serif leading-none">
                  "
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Summary */}
        <div className="flex justify-center">
          <div className="bg-white px-8 py-4 rounded-full shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-6 h-6"
              />
              <span className="font-medium text-[#1A1A1A]">Google Reviews</span>
            </div>
            
            <div className="flex items-center space-x-2">
              {renderStars(5)}
              <span className="font-bold text-[#1A1A1A] ml-2">4.9</span>
              <span className="text-[#666666]">(127 reviews)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;