import React from 'react';
import { Calendar, Clock, Scissors, Phone } from 'lucide-react';

export default function BookingSection() {
  return (
    <section id="booking" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-4xl font-bold font-serif text-luxury-gold-500 mb-4">
              Agende Seu <span className="text-luxury-gold-500">Horário</span>
            </h2>
            <p className="text-luxury-gold-400 max-w-2xl mx-auto font-sans">
              Reserve seu horário de forma rápida e prática. 
              Escolha o melhor dia e horário para cuidar do seu visual.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-petrol-800/50 p-6 rounded-xl shadow-2xl border border-luxury-gold-600/30 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl border border-luxury-gold-400">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold font-serif text-luxury-gold-400 mb-2">Agendamento Online</h3>
              <p className="text-luxury-gold-400 mb-4 font-sans">
                Sistema prático e rápido para marcar seu horário
              </p>
              <a
                href="https://agendeonline.salonsoft.com.br/victorbarbershop"
                className="inline-block bg-gradient-to-r from-luxury-gold-600 to-luxury-gold-500 text-petrol-900 px-6 py-3 rounded-full font-semibold font-sans hover:from-luxury-gold-500 hover:to-luxury-gold-400 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl border border-luxury-gold-400"
              >
                Agendar Online
              </a>
            </div>

            <div className="bg-petrol-800/50 p-6 rounded-xl shadow-2xl border border-luxury-gold-600/30 backdrop-blur-sm">
              <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl border border-luxury-gold-400">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold font-serif text-luxury-gold-400 mb-2">WhatsApp</h3>
              <p className="text-luxury-gold-400 mb-4 font-sans">
                Fale conosco diretamente pelo WhatsApp
              </p>
              <a
                href="https://wa.me/5562991887298"
                className="inline-block bg-gradient-to-r from-luxury-gold-600 to-luxury-gold-500 text-petrol-900 px-6 py-3 rounded-full font-semibold font-sans hover:from-luxury-gold-500 hover:to-luxury-gold-400 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl border border-luxury-gold-400"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-petrol-800/50 p-8 rounded-xl shadow-2xl border border-luxury-gold-600/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold font-serif text-luxury-gold-500 mb-6">
              Por que Escolher a <span className="text-luxury-gold-500">Victor Barber</span>?
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-2xl border border-luxury-gold-400">
                  <Scissors className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold font-serif text-luxury-gold-500 mb-2">Profissionais Qualificados</h4>
                <p className="text-luxury-gold-400 text-sm font-sans">Equipe experiente e sempre atualizada</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-2xl border border-luxury-gold-400">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold font-serif text-luxury-gold-500 mb-2">Pontualidade</h4>
                <p className="text-luxury-gold-400 text-sm font-sans">Respeitamos seu tempo e horário</p>
              </div>
              <div className="text-center">
                <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 shadow-2xl border border-luxury-gold-400">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold font-serif text-luxury-gold-500 mb-2">Flexibilidade</h4>
                <p className="text-luxury-gold-400 text-sm font-sans">Horários que se adaptam à sua rotina</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}