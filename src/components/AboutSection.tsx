import { useEffect, useRef, useState } from 'react';
import { Award, Users, Clock, Heart, Star, Sparkles } from 'lucide-react';

const stats = [
  { icon: Award, number: '10+', label: 'Anos de Experiência' },
  { icon: Users, number: '5000+', label: 'Clientes Satisfeitos' },
  { icon: Clock, number: '24/7', label: 'Atendimento Especial' }
];

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate stats numbers
          setTimeout(() => {
            setAnimatedStats([10, 5000, 24]);
          }, 500);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-12 md:py-16 lg:py-20 overflow-hidden relative">
      {/* Background decorative elements - Hidden on very small screens */}
      <div className="hidden sm:block absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 border border-luxury-gold-500 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-luxury-gold-500 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-luxury-gold-500 rounded-full"></div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="flex items-center justify-center mb-3 sm:mb-4">
                <div className="w-8 sm:w-12 h-0.5 bg-luxury-gold-500 mr-2 sm:mr-4"></div>
                <Heart className="w-6 sm:w-8 h-6 sm:h-8 text-luxury-gold-500" />
                <div className="w-8 sm:w-12 h-0.5 bg-luxury-gold-500 ml-2 sm:ml-4"></div>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-luxury-gold-500 mb-3 sm:mb-4 px-2">
                Nossa <span className="text-luxury-gold-400">História</span>
              </h2>
              <p className="text-luxury-gold-400 text-sm sm:text-base md:text-lg font-sans max-w-2xl mx-auto px-3 sm:px-4">
                Uma jornada de paixão, dedicação e transformação
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16 items-start lg:items-center mb-10 sm:mb-16 md:mb-20">
            {/* Story Content */}
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                <div className="bg-gradient-to-br from-black via-black to-petrol-800 p-3 sm:p-4 md:p-5 lg:p-6 backdrop-blur-sm rounded-xl sm:rounded-2xl border" style={{ borderColor: '#FFD700' }}>
                  <div className="flex items-start sm:items-center mb-3 sm:mb-4">
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-luxury-gold-500 mr-2 sm:mr-3 flex-shrink-0 mt-1 sm:mt-0" />
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold font-serif text-luxury-gold-500">O Início do Sonho</h3>
                  </div>
                  <p className="text-luxury-gold-400 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
                    A Victor Barbershop nasceu através de um jovem sonhador chamado Victor, que acreditava que cada corte de cabelo podia ir além da estética: podia transformar o dia de uma pessoa, resgatar sua autoestima e até mesmo mudar sua energia.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-black via-black to-petrol-800 p-3 sm:p-4 md:p-5 lg:p-6 backdrop-blur-sm rounded-xl sm:rounded-2xl border" style={{ borderColor: '#FFD700' }}>
                  <div className="flex items-start sm:items-center mb-3 sm:mb-4">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-luxury-gold-500 mr-2 sm:mr-3 flex-shrink-0 mt-1 sm:mt-0" />
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold font-serif text-luxury-gold-500">Paixão Desde Cedo</h3>
                  </div>
                  <p className="text-luxury-gold-400 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
                    Desde cedo, aos 11 anos de idade, Victor tinha uma paixão especial por barbearias. O som das tesouras, o cheiro da loção pós-barba e as conversas descontraídas entre os clientes que frequentavam a barbearia de seu velho pai, sempre despertavam nele um sentimento de pertencimento.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-black via-black to-petrol-800 p-3 sm:p-4 md:p-5 lg:p-6 backdrop-blur-sm rounded-xl sm:rounded-2xl border" style={{ borderColor: '#FFD700' }}>
                  <div className="flex items-start sm:items-center mb-3 sm:mb-4">
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-luxury-gold-500 mr-2 sm:mr-3 flex-shrink-0 mt-1 sm:mt-0" />
                    <h3 className="text-base sm:text-lg md:text-xl font-semibold font-serif text-luxury-gold-500">O Diferencial</h3>
                  </div>
                  <p className="text-luxury-gold-400 text-xs sm:text-sm md:text-base leading-relaxed font-sans">
                    Mas havia algo que ele queria fazer diferente: criar um espaço onde cada cliente fosse recebido com atenção e cuidado. Com esse propósito no coração, nasceu a Victor Barbershop — não apenas uma barbearia, mas um lugar onde cada detalhe foi pensado para encantar.
                  </p>
                </div>
              </div>
            </div>

            {/* Images Grid */}
            <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'} mt-6 lg:mt-0`}>
              <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                <div className="space-y-2 sm:space-y-3 md:space-y-4">
                  <div className="group relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl shadow-xl sm:shadow-2xl">
                    <img
                      src="/VICTOR_B-15.jpg"
                      alt="Victor Barbershop - Interior"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-40 sm:h-48 md:h-56 lg:h-100 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="group relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl shadow-xl sm:shadow-2xl">
                    <img
                      src="/VICTOR_B-16.jpg"
                      alt="Atendimento profissional"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-40 sm:h-48 md:h-56 lg:h-100 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
                <div className="space-y-2 sm:space-y-3 md:space-y-4 mt-4 sm:mt-6 md:mt-8">
                  <div className="group relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl shadow-xl sm:shadow-2xl">
                    <img
                      src="/VICTOR_B-12.jpg"
                      alt="Equipamentos modernos"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-40 sm:h-48 md:h-56 lg:h-100 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="group relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl shadow-xl sm:shadow-2xl">
                    <img
                      src="/VICTOR_B-99.jpg"
                      alt="Ambiente acolhedor"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-40 sm:h-48 md:h-56 lg:h-100 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className={`transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="bg-gradient-to-br from-black via-black to-petrol-800 p-4 sm:p-5 md:p-6 lg:p-8 rounded-2xl sm:rounded-3xl backdrop-blur-sm mb-8 sm:mb-12 md:mb-16 border" style={{ borderColor: '#FFD700' }}>
              <div className="text-center max-w-4xl mx-auto">
                <p className="text-luxury-gold-400 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed font-sans mb-4 sm:mb-5 md:mb-6">
                  A música ambiente suave, o atendimento caloroso e a excelência nos serviços tornaram-se a marca registrada do espaço. A Victor Barbershop não surgiu apenas para cortar cabelo ou aparar barbas, mas para contar histórias, criar momentos e construir memórias.
                </p>
                <p className="text-luxury-gold-400 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed font-sans mb-4 sm:mb-5 md:mb-6">
                  Cada cliente que entra é tratado como parte de uma família que cresce a cada dia. E assim, aquele sonho do jovem Victor deixou de ser apenas uma ideia e se transformou em um legado de estilo e confiança — um lugar onde cada visita é mais que um atendimento, é uma experiência inesquecível.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-luxury-gold-500" />
                  <p className="text-luxury-gold-500 text-sm sm:text-base md:text-lg lg:text-xl font-semibold font-serif text-center px-2">
                    Victor Barbershop: onde tradição encontra encanto, e cada detalhe faz a diferença.
                  </p>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-luxury-gold-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Animated Stats */}
          <div className={`transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="bg-gradient-to-br from-luxury-gold-600 to-luxury-gold-500 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-xl sm:shadow-2xl border border-luxury-gold-400 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                  </div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold font-serif text-luxury-gold-500 mb-1 sm:mb-2">
                    {index === 0 ? `${animatedStats[0]}+` : 
                     index === 1 ? `${animatedStats[1]}+` : 
                     `${animatedStats[2]}/7`}
                  </div>
                  <div className="text-xs sm:text-sm text-luxury-gold-400 font-sans px-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}