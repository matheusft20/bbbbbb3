import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function LocationSection() {
  return (
    <section id="location" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-serif text-luxury-gold-500 mb-4">
              Nossa <span className="text-luxury-gold-500">Localização</span>
            </h2>
            <p className="text-luxury-gold-400 max-w-2xl mx-auto font-sans">
              Venha nos visitar! Estamos localizados em um ponto estratégico 
              e de fácil acesso para melhor atendê-lo.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Map */}
            <div className="relative">
              <div className="bg-gradient-to-br from-petrol-700 to-petrol-800 p-4 rounded-xl shadow-2xl border border-luxury-gold-600/30">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3820.773350152838!2d-49.34547800000001!3d-16.738156999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDQ0JzE3LjQiUyA0OcKwMjAnNDMuNyJX!5e0!3m2!1spt-BR!2sbr!4v1760748620902!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-petrol-700/50 to-petrol-800/50 p-6 rounded-xl border border-luxury-gold-600/30 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 p-3 rounded-full shadow-2xl border border-luxury-gold-400">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold font-serif text-luxury-gold-500">Endereço</h3>
                    <p className="text-luxury-gold-400 font-sans">Rua Sr-003, 14, Residencial Santa Rita Quarta Etapa, Goiânia GO, 74370-766, Brasil</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-petrol-700/50 to-petrol-800/50 p-6 rounded-xl border border-luxury-gold-600/30 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 p-3 rounded-full shadow-2xl border border-luxury-gold-400">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold font-serif text-luxury-gold-500">Horário de Funcionamento</h3>
                    <div className="text-luxury-gold-400 space-y-1 font-sans">
                      <p>Segunda a Sexta: 9h às 20h</p>
                      <p>Sábado: 9h às 19h</p>
                      <p>Domingo: Fechado</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-petrol-700/50 to-petrol-800/50 p-6 rounded-xl border border-luxury-gold-600/30 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 p-3 rounded-full shadow-2xl border border-luxury-gold-400">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold font-serif text-luxury-gold-500">Contato</h3>
                    <p className="text-luxury-gold-400 font-sans">(62) 99188-7298</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/5562991887298"
                  className="inline-block bg-gradient-to-r from-luxury-gold-600 to-luxury-gold-500 text-petrol-900 px-6 py-3 rounded-full font-semibold font-sans hover:from-luxury-gold-500 hover:to-luxury-gold-400 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl border border-luxury-gold-400"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}