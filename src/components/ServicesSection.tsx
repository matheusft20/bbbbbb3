import React from 'react';

export default function ServicesSection() {
  const leftColumn = [
    { name: 'Alisamento', price: 'R$ 50,00' },
    { name: 'Barba com Equipe', price: 'R$ 45,00' },
    { name: 'Barba com Victor', price: 'R$ 50,00' },
    { name: 'Barbaterapia com Vapor de ozonio', price: 'R$ 85,00' },
    { name: 'Corte com equipe', price: 'R$ 45,00' },
    { name: 'Corte com Victor', price: 'R$ 50,00' },
    { name: 'Depilação Orelha', price: 'R$ 20,00' },

  ];

  const rightColumn = [
    { name: 'Limpeza de Pele Simples', price: 'R$ 60,00' },
    { name: 'Pigmentação Barba', price: 'R$ 35,00' },
    { name: 'Selagem', price: 'R$ 75,00' },
    { name: 'Corte Kids - até 6 anos', price: 'R$ 50,00' },
    { name: 'Botox Capilar', price: 'R$ 60,00' },
    { name: 'Depilação Nasal', price: 'R$ 20,00' },

  ];

  return (
    <section id="services" className="text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#F8A93B] mb-10">
          NOSSOS SERVIÇOS
        </h2>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto text-left">
          {/* Coluna Esquerda */}
          <div className="space-y-3">
            {leftColumn.map((service, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-dotted border-gray-600 pb-1"
              >
                <span className="text-sm md:text-base">{service.name}</span>
                <span className="text-sm md:text-base">{service.price}</span>
              </div>
            ))}
          </div>

          {/* Coluna Direita */}
          <div className="space-y-3">
            {rightColumn.map((service, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-dotted border-gray-600 pb-1"
              >
                <span className="text-sm md:text-base">{service.name}</span>
                <span className="text-sm md:text-base">{service.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Botão */}
        <div className="mt-10">
          <button className="bg-[#F8A93B] text-black font-semibold px-8 py-3 rounded-lg hover:bg-[#f6b24e] transition-all">
            Agende seu horário
          </button>
        </div>
      </div>
    </section>
  );
}
