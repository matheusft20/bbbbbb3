const galleryImages = [
  'VICTOR_B-94.jpg',
  'VICTOR_B-61.jpg',
  'VICTOR_B-47.jpg',
  'VICTOR_B-1.jpg',
  'VICTOR_B-73.jpg',
  'VICTOR_B-3.jpg'
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-3 sm:px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-luxury-gold-500 mb-3 sm:mb-4 px-2">
              Nossa <span className="text-luxury-gold-500">Galeria</span>
            </h2>
            <p className="text-luxury-gold-400 text-sm sm:text-base max-w-2xl mx-auto font-sans px-3">
              Conheça nosso ambiente e veja alguns dos nossos trabalhos. 
              Cada foto conta uma história de dedicação e qualidade.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg sm:rounded-xl aspect-square cursor-pointer shadow-xl hover:shadow-2xl transition-shadow duration-300 border border-luxury-gold-600/30"
              >
                <img
                  src={image}
                  alt={`Galeria Victor Barber ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}