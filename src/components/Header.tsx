export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50  backdrop-blur-sm border-b border-luxury-gold-600/30 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-center">
          <div className="flex items-center space-x-3">
          
            <div className="text-center">
              <h1 className="text-2xl font-bold font-serif text-luxury-gold-500 tracking-wider">
                VICTOR <span className="text-luxury-gold-500">BARBERSHOP</span>
              </h1>
              <p className="text-xs text-luxury-gold-400 uppercase tracking-widest font-sans">Barbearia Premium</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}