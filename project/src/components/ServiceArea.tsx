import React from 'react';
import { MapPin, Navigation, Clock, Phone, Car, Shield, Zap, Users } from 'lucide-react';

const ServiceArea = () => {
  const benefits = [
    {
      icon: Car,
      title: 'Transport Gratuit',
      description: 'Ridicare și livrare gratuită în raza de 15 km'
    },
    {
      icon: Shield,
      title: 'Asigurare Completă',
      description: 'Vehiculul tău este asigurat pe toată durata lucrărilor'
    },
    {
      icon: Zap,
      title: 'Intervenție Rapidă',
      description: 'Răspundem în maxim 2 ore la solicitări'
    },
    {
      icon: Users,
      title: 'Echipă Mobilă',
      description: 'Pentru urgențe, venim la tine acasă'
    }
  ];

  return (
    <section id="service-area" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Zona de Servicii
          </h2>
          <p className="text-lg text-[#333333] max-w-3xl mx-auto">
            Deservim întreaga zonă metropolitană Iași cu servicii complete de transport și intervenție rapidă. 
            Localizează-ne ușor și beneficiază de avantajele noastre exclusive.
          </p>
        </div>

        {/* Map Section - Now on top */}
        <div className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="h-96 md:h-[500px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2712.5!2d27.6!3d47.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDEyJzAwLjAiTiAyN8KwMzYnMDAuMCJF!5e0!3m2!1sen!2sro!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AVG GARAGE Location"
              ></iframe>
              
              {/* Map Overlay Info */}
              <div className="absolute top-4 left-4 bg-white p-4 rounded-lg shadow-lg max-w-xs">
                <div className="flex items-center mb-2">
                  <MapPin className="h-5 w-5 text-[#12c0db] mr-2" />
                  <span className="font-semibold text-[#1A1A1A]">AVG GARAGE</span>
                </div>
                <p className="text-sm text-[#333333] mb-2">
                  Strada Principală, Nr. 123<br />
                  Cristești, Iași
                </p>
                <button
                  onClick={() => window.open('https://maps.google.com/?q=Cristești,Iași', '_blank')}
                  className="text-[#12c0db] hover:text-[#0ea5be] font-medium text-sm flex items-center"
                >
                  <Navigation className="h-4 w-4 mr-1" />
                  Obține Direcții
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact and Service Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <div className="bg-[#F8F9FA] p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">
              Informații Contact
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-[#12c0db] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-[#1A1A1A] mb-1">Adresa Completă</h4>
                  <p className="text-[#333333]">
                    Strada Principală, Nr. 123<br />
                    Cristești, Iași 707055, România
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="h-6 w-6 text-[#12c0db] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-[#1A1A1A] mb-1">Telefon</h4>
                  <a 
                    href="tel:+40750123456" 
                    className="text-[#333333] hover:text-[#12c0db] transition-colors duration-200"
                  >
                    +40 750 123 456
                  </a>
                  <p className="text-sm text-[#666666] mt-1">
                    Disponibil 24/7 pentru urgențe
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="h-6 w-6 text-[#12c0db] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-[#1A1A1A] mb-1">Program de Lucru</h4>
                  <div className="text-[#333333] space-y-1">
                    <div className="flex justify-between">
                      <span>Luni - Vineri:</span>
                      <span className="font-medium">08:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sâmbătă:</span>
                      <span className="font-medium">08:00 - 14:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duminică:</span>
                      <span className="text-red-500 font-medium">Închis</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Benefits */}
          <div className="bg-[#F8F9FA] p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-6">
              Avantajele Noastre
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-[#12c0db] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <IconComponent className="h-8 w-8 text-[#12c0db]" />
                    </div>
                    <h4 className="font-semibold text-[#1A1A1A] mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-sm text-[#333333]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceArea;