import React from 'react';
import { Phone, Calendar, MessageCircle, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-[#1A1A1A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        {/* Animated emerald orbs */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-500 rounded-full blur-xl opacity-40 animate-pulse"></div>
        <div className="absolute top-32 right-20 w-24 h-24 bg-emerald-400 rounded-full blur-lg opacity-35 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-emerald-600 rounded-full blur-2xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 right-1/3 w-28 h-28 bg-emerald-300 rounded-full blur-xl opacity-45 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-36 h-36 bg-emerald-500 rounded-full blur-2xl opacity-35 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        
        {/* Additional orbs for richer effect */}
        <div className="absolute top-16 right-1/4 w-20 h-20 bg-emerald-400 rounded-full blur-lg opacity-30 animate-pulse" style={{ animationDelay: '2.5s' }}></div>
        <div className="absolute bottom-16 left-16 w-44 h-44 bg-emerald-500 rounded-full blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/3 right-12 w-16 h-16 bg-emerald-300 rounded-full blur-md opacity-40 animate-pulse" style={{ animationDelay: '0.8s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-52 h-52 bg-emerald-600 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.8s' }}></div>
        <div className="absolute top-20 left-1/2 w-18 h-18 bg-emerald-400 rounded-full blur-sm opacity-50 animate-pulse" style={{ animationDelay: '2.2s' }}></div>
        <div className="absolute bottom-24 right-16 w-26 h-26 bg-emerald-500 rounded-full blur-lg opacity-35 animate-pulse" style={{ animationDelay: '1.2s' }}></div>
        <div className="absolute top-2/3 left-20 w-22 h-22 bg-emerald-300 rounded-full blur-md opacity-45 animate-pulse" style={{ animationDelay: '2.8s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Gata să Îți Transformi <span className="text-[#12c0db]">Mașina</span>?
        </h2>
        <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
          Nu mai aștepta! Contactează-ne astăzi pentru o <span className="text-[#12c0db]">consultație gratuită</span> și 
          o <span className="text-[#12c0db]">ofertă personalizată</span> pentru vehiculul tău.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => window.open('tel:+40750123456', '_self')}
            className="bg-[#12c0db] text-white px-8 py-4 rounded-lg hover:bg-[#0ea5be] transition-all duration-300 font-semibold shadow-lg hover:shadow-xl flex items-center justify-center group"
          >
            <Phone className="h-5 w-5 mr-2" />
            Sună Acum
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-[#12c0db] text-[#12c0db] hover:bg-[#12c0db] hover:text-white px-8 py-4 rounded-lg transition-all duration-300 font-semibold flex items-center justify-center group"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Programează Vizita
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <Phone className="h-8 w-8 text-[#12c0db] mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Răspuns Rapid</h3>
            <p className="text-white opacity-80 text-sm">
              Răspundem în maxim 2 ore
            </p>
          </div>
          <div className="text-center">
            <Calendar className="h-8 w-8 text-[#12c0db] mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Programare Flexibilă</h3>
            <p className="text-white opacity-80 text-sm">
              Găsim cea mai bună dată pentru tine
            </p>
          </div>
          <div className="text-center">
            <MessageCircle className="h-8 w-8 text-[#12c0db] mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Consultație Gratuită</h3>
            <p className="text-white opacity-80 text-sm">
              Evaluare și sfaturi fără cost
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;