import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: 'Cât durează o lucrare de vopsitorie completă?',
      answer: 'Durata unei vopsitorii complete variază între 3-7 zile lucrătoare, în funcție de complexitatea lucrării și starea inițială a vehiculului. Pentru vopsiri parțiale, durata este de 1-3 zile.'
    },
    {
      question: 'Oferiți garanție pentru lucrările efectuate?',
      answer: 'Da, oferim garanție pentru toate lucrările noastre: 2 ani pentru vopsitorie, 1 an pentru tinichigerie și 6 luni pentru serviciile mecanice. Garanția acoperă defectele de execuție și materialele folosite.'
    },
    {
      question: 'Ce tipuri de vopsea folosiți?',
      answer: 'Folosim exclusiv vopsele de calitate premium de la producători recunoscuți precum PPG, Dupont și Standox. Toate vopselele sunt de tip bi-componente, cu rezistență ridicată la UV și intemperii.'
    },
    {
      question: 'Cum se stabilește prețul pentru o lucrare?',
      answer: 'Prețul se stabilește după o evaluare detaliată a vehiculului. Oferim devis gratuit și transparent, fără costuri ascunse. Prețurile noastre sunt competitive și justificate de calitatea materialelor și execuției.'
    },
    {
      question: 'Pot să aduc mașina în afara programului normal?',
      answer: 'Pentru situații de urgență sau la cererea clientului, putem programa predarea/ridicarea vehiculului și în afara programului normal, cu o programare prealabilă.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Întrebări Frecvente
          </h2>
          <p className="text-lg text-[#333333] max-w-3xl mx-auto">
            Găsește răspunsuri la cele mai comune întrebări despre serviciile noastre. 
            Pentru alte întrebări, nu ezita să ne contactezi direct.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-[#1A1A1A] pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.includes(index) ? (
                    <Minus className="h-5 w-5 text-[#12c0db]" />
                  ) : (
                    <Plus className="h-5 w-5 text-[#12c0db]" />
                  )}
                </div>
              </button>
              
              {openItems.includes(index) && (
                <div className="px-6 pb-5 pt-0 animate-slideDown overflow-hidden">
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-[#333333] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-[#333333] mb-6">
            Nu ai găsit răspunsul la întrebarea ta?
          </p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#12c0db] text-white px-8 py-3 rounded-lg hover:bg-[#0ea5be] transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
          >
            Contactează-ne Direct
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;