import { useEffect, useState } from 'react';
import { MapPin, Instagram, Phone, Calendar, Sparkles, Star } from 'lucide-react';

const links = [
  {
    icon: MapPin,
    title: 'Nossa Localização',
    description: 'Encontre-nos no mapa',
    gradient: 'from-petrol-700 via-petrol-600 via-black',
    hoverGradient: 'hover:from-luxury-gold-500 hover:via-luxury-gold-400 hover:to-luxury-gold-300',
    href: 'https://maps.app.goo.gl/CnLZH7KrTMkk8Crx5',
    delay: 'delay-200'
  },
  {
    icon: Instagram,
    title: '@victorbarbershopoficial',
    description: 'Siga nosso Instagram',
    gradient: 'from-petrol-700 via-petrol-600 via-black',
    hoverGradient: 'hover:from-petrol-600 hover:via-petrol-500 hover:to-luxury-gold-500',
    href: 'https://www.instagram.com/victorbarbershopoficial/',
    delay: 'delay-300'
  },
  {
    icon: Phone,
    title: 'WhatsApp',
    description: 'Fale conosco agora',
    gradient: 'from-petrol-700 via-petrol-600 via-black',
    hoverGradient: 'hover:from-luxury-gold-400 hover:via-luxury-gold-500 hover:to-petrol-600',
    href: 'https://wa.me/5562991887298',
    delay: 'delay-400'
  },
  {
    icon: Calendar,
    title: 'Agendamento Online',
    description: 'Marque seu horário',
    gradient: 'from-petrol-700 via-petrol-600 via-black',
    hoverGradient: 'hover:from-petrol-700 hover:via-luxury-gold-500 hover:to-luxury-gold-400',
    href: 'https://agendeonline.salonsoft.com.br/victorbarbershop',
    delay: 'delay-500'
  }
];

export default function LinkInBio() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="pt-32 pb-16  min-h-screen flex items-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 border border-luxury-gold-500 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-luxury-gold-500 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-luxury-gold-500 rounded-full animate-pulse delay-500"></div>
        <Sparkles className="absolute top-1/4 right-1/4 w-8 h-8 text-luxury-gold-500 animate-bounce delay-700" />
        <Star className="absolute bottom-1/4 left-1/3 w-6 h-6 text-luxury-gold-500 animate-pulse delay-300" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-md mx-auto">
          {/* Profile Section */}
          <div className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Profile Image with enhanced styling */}
            <div className="relative w-40 h-40 mx-auto mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold-500 via-luxury-gold-600 to-luxury-gold-700 rounded-full animate-spin-slow"></div>
              <div className="absolute inset-1 bg-gradient-to-br from-petrol-900 to-petrol-800 rounded-full flex items-center justify-center shadow-2xl">
                <img 
                  src="/ChatGPT Image 30 de set. de 2025, 16_57_39.png"
                  alt="Victor Barber Shop Logo"
                  width="200"
                  height="200"
                  loading="eager"
                  decoding="async"
                  className="w-50 h-50 object-contain filter drop-shadow-2xl"
                />
              </div>
              {/* Floating elements around profile */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-luxury-gold-500 rounded-full animate-bounce delay-200"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-luxury-gold-600 rounded-full animate-bounce delay-500"></div>
            </div>

            {/* Title and description */}
            <div className="space-y-4">
             
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-8 h-0.5 bg-luxury-gold-500"></div>
                <Sparkles className="w-5 h-5 text-luxury-gold-500" />
                <div className="w-8 h-0.5 bg-luxury-gold-500"></div>
              </div>
             
            </div>
          </div>

          {/* Enhanced Links */}
          <div className="space-y-6">
            {links.map((link, index) => (
              <div
                key={index}
                className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${link.delay}`}
              >
                <a
                  href={link.href}
                  className={`bg-gradient-to-r ${link.gradient} ${link.hoverGradient} block w-full p-6 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-2xl group border border-luxury-gold-600/30 hover:border-luxury-gold-500/50 backdrop-blur-sm relative overflow-hidden`}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                  
                  <div className="flex items-center space-x-5 relative z-10">
                    {/* Icon container */}
                    <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 group-hover:bg-white/20 transition-all duration-300 shadow-lg">
                      <link.icon className="w-7 h-7 text-white drop-shadow-lg" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-bold font-serif text-white text-lg group-hover:text-white/95 transition-colors duration-300 mb-1">
                        {link.title}
                      </h3>
                      <p className="text-white/80 font-sans text-sm group-hover:text-white/90 transition-colors duration-300">
                        {link.description}
                      </p>
                    </div>
                    
                    {/* Arrow indicator */}
                    <div className="text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>

          {/* Enhanced Scroll indicator */}
          <div className={`text-center mt-16 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-12 h-0.5 bg-luxury-gold-500"></div>
              <Sparkles className="w-4 h-4 text-luxury-gold-500" />
              <div className="w-12 h-0.5 bg-luxury-gold-500"></div>
            </div>
            <p className="text-luxury-gold-400 text-sm mb-6 font-sans">
              Deslize para baixo para conhecer nossa história
            </p>
            <div className="w-8 h-12 border-2 border-luxury-gold-500 rounded-full mx-auto flex justify-center relative overflow-hidden">
              <div className="w-1.5 h-4 bg-luxury-gold-500 rounded-full mt-2 animate-bounce"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-gold-500/20 to-transparent animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for slow spin animation */}
      <style>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  );
}