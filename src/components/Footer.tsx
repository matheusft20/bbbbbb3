import { Instagram, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-luxury-gold-600/30">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo and Description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src="/ChatGPT Image 30 de set. de 2025, 16_57_39.png" 
                  alt="Victor Barbershop Logo"
                  width="40"
                  height="40"
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 object-contain"
                />
                <div>
                  <h3 className="text-xl font-bold font-serif text-luxury-gold-500 tracking-wider">
                    VICTOR <span className="text-luxury-gold-500">BARBERSHOP</span>
                  </h3>
                  <p className="text-xs text-luxury-gold-400 uppercase tracking-widest font-sans">Barbearia Premium</p>
                </div>
              </div>
              <p className="text-luxury-gold-400 mb-4 max-w-md font-sans">
                Tradição e qualidade em cada corte. Há mais de 10 anos cuidando 
                do seu visual com profissionalismo e dedicação.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-luxury-gold-500 font-semibold font-serif mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-luxury-gold-400 hover:text-luxury-gold-500 transition-colors font-sans">Nossa História</a></li>
                <li><a href="#services" className="text-luxury-gold-400 hover:text-luxury-gold-500 transition-colors font-sans">Serviços</a></li>
                <li><a href="#gallery" className="text-luxury-gold-400 hover:text-luxury-gold-500 transition-colors font-sans">Galeria</a></li>
                <li><a href="#booking" className="text-luxury-gold-400 hover:text-luxury-gold-500 transition-colors font-sans">Agendamento</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-luxury-gold-500 font-semibold font-serif mb-4">Contato</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-luxury-gold-500" />
                  <span className="text-luxury-gold-400 text-sm font-sans">(62) 99188-7298</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-luxury-gold-500" />
                  <span className="text-luxury-gold-400 text-sm font-sans">Rua Sr-003, 14, Residencial Santa Rita Quarta Etapa, Goiânia GO, 74370-766, Brasil</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Instagram className="w-4 h-4 text-luxury-gold-500" />
                  <span className="text-luxury-gold-400 text-sm font-sans">@victorbarbershopoficial</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-luxury-gold-600/30 mt-8 pt-8 text-center">
            <p className="text-luxury-gold-400 text-sm font-sans">
              © 2025 Victor Barber. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}