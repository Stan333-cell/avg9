import React from 'react';
import { CheckCircle, Users, Trophy, Clock } from 'lucide-react';

const About = () => {
  const features = [
    'Materiale premium de la furnizori de renume',
    'Echipament modern și tehnologie avansată',
    'Personal calificat cu experiență vastă',
    'Calitate garantată și service post-vânzare'
  ];

  const stats = [
    { icon: Users, number: '500+', label: 'Clienți Mulțumiți' },
    { icon: Trophy, number: '5+', label: 'Ani Experiență' },
    { icon: Clock, number: '24h', label: 'Timp de Răspuns' },
  ];

  return (
    <section id="despre" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div>
            <div className="border-l-4 border-[#1DBF73] pl-4 mb-8">
            <div className="border-l-4 border-[#12c0db] pl-4 mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
                Despre AVG GARAGE
              </h2>
            </div>
            </div>
            
            <p className="text-lg text-[#333333] mb-6 leading-relaxed">
              AVG GARAGE este atelierul auto de încredere din Cristești, Iași, 
              specializat în servicii complete de vopsitorie, tinichigerie și reparații auto. 
              Ne dedicăm să oferim rezultate excepționale pentru fiecare vehicul.
            </p>

            <p className="text-[#333333] mb-8 leading-relaxed">
              Cu o echipă de specialiști experimentați și echipament de ultimă generație, 
              garantăm calitatea și durabilitatea lucrărilor noastre. Fiecare proiect 
              este tratat cu atenție deosebită, de la diagnosticare până la finalizare.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-[#12c0db] mr-3 mt-1 flex-shrink-0" />
                  <span className="text-[#333333]">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-2">
                      <IconComponent className="h-8 w-8 text-[#12c0db]" />
                    </div>
                    <div className="text-2xl font-bold text-[#1A1A1A]">{stat.number}</div>
                    <div className="text-sm text-[#333333]">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="images/why.jpg"
                alt="Atelier AVG GARAGE"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-[#12c0db] rounded-full flex items-center justify-center mr-4">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-[#1A1A1A]">Calitate Premium</div>
                  <div className="text-sm text-[#333333]">Rezultate garantate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;