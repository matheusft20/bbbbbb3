import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Silva',
    text: 'Excelente atendimento! O corte ficou perfeito e o ambiente é muito acolhedor.',
    rating: 5
  },
  {
    name: 'João Santos',
    text: 'Melhor barbearia da cidade! Profissionais qualificados e preço justo.',
    rating: 5
  },
  {
    name: 'Pedro Lima',
    text: 'Frequento há 2 anos e sempre saio satisfeito. Recomendo demais!',
    rating: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 ">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-serif text-luxury-gold-500 mb-4">
              O que Nossos <span className="text-luxury-gold-500">Clientes</span> Dizem
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-petrol-800/50 p-6 rounded-xl border border-luxury-gold-600/30 shadow-2xl hover:shadow-3xl transition-shadow duration-300 backdrop-blur-sm"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-luxury-gold-500 fill-current" />
                  ))}
                </div>
                <p className="text-luxury-gold-400 mb-4 italic font-sans">"{testimonial.text}"</p>
                <p className="text-luxury-gold-500 font-semibold font-sans">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}