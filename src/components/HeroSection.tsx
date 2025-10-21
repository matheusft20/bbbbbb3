export default function HeroSection() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0 bg-gradient-to-r via-black "></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold font-serif text-luxury-gold-500 mb-6 leading-tight">
            Tradição e <span className="text-luxury-gold-500">Estilo</span><br />
            em Cada <span className="text-luxury-gold-400">Corte</span>
          </h2>
          <p className="text-xl text-luxury-gold-400 mb-8 max-w-2xl mx-auto font-sans">
            Há mais de 10 anos oferecendo o melhor em cortes masculinos, 
            barba e tratamentos capilares com técnicas tradicionais e modernas.
          </p>
          <a
            href="#booking"
            className="inline-block bg-gradient-to-r from-luxury-gold-600 to-luxury-gold-500 text-petrol-900 px-8 py-4 rounded-full text-lg font-semibold font-sans hover:from-luxury-gold-500 hover:to-luxury-gold-400 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl border border-luxury-gold-400"
          >
            Agende Seu Horário
          </a>
        </div>
      </div>
    </section>
  );
}