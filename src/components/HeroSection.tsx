import { Heart, Sparkles, Moon, Star } from 'lucide-react';

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };


  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video de fondo */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=mystical%20dark%20background%20candles%20spiritual%20energy%20esoteric%20atmosphere&image_size=landscape_16_9"
        >
          <source
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=mystical%20candles%20burning%20spiritual%20energy%20dark%20atmosphere%20esoteric%20ritual&image_size=landscape_16_9"
            type="video/mp4"
          />
          {/* Fallback para navegadores que no soportan video */}
          <img
            src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=mystical%20dark%20background%20candles%20spiritual%20energy%20esoteric%20atmosphere&image_size=landscape_16_9"
            alt="Fondo místico con velas"
            className="w-full h-full object-cover"
          />
        </video>
      </div>

      {/* Overlay oscuro con efecto de partículas */}
      <div className="absolute inset-0 bg-black bg-opacity-70 stars-bg z-10"></div>

      {/* Contenido principal */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        {/* Iconos flotantes */}
        <div className="flex justify-center space-x-8 mb-8">
          <div className="text-mystic-gold text-4xl">
            <Moon size={48} />
          </div>
          <div className="text-mystic-gold text-4xl">
            <Sparkles size={48} />
          </div>
          <div className="text-mystic-gold text-4xl">
            <Star size={48} />
          </div>
        </div>

        {/* Título principal */}
        <h1 className="font-heading text-2xl md:text-hero text-mystic-white mb-6 mystic-border font-thin">
          ✨ AMARRES DE AMOR EFECTIVOS ✨
        </h1>

        {/* Subtítulo con palabras clave */}
        <div className="mb-8">
          <h2 className="font-heading text-lg md:text-section text-mystic-gold mb-4 text-shadow-gold font-thin">
            Reconquista a tu Pareja • Brujería Poderosa • Limpias Espirituales
          </h2>
          
          {/* Video de conversión */}
          <div className="mb-6 max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-mystic-gold via-red-600 to-mystic-gold p-1 rounded-xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-64 object-cover rounded-lg"
                poster="/compressed-altar-brujo.webp"
              >
                <source src="/CONSULTAGRATIS.mp4" type="video/mp4" />
                {/* Fallback para navegadores que no soportan video */}
                <img
                  src="/compressed-altar-brujo.webp"
                  alt="Maestro realizando ritual de amor con altar rojo"
                  className="w-full h-64 object-cover rounded-lg"
                  fetchPriority="high"
                />
              </video>
            </div>
          </div>
          
          <p className="font-special text-xl text-mystic-white max-w-4xl mx-auto leading-relaxed">
            🔮 <strong>Resultados Garantizados en 7-21 días</strong> 🔮<br />
            Más de 15 años de experiencia en trabajos esotéricos.<br />
            Miles de parejas reunidas y corazones sanados.
          </p>
        </div>

        {/* Beneficios destacados */}
        <div className="grid md:grid-cols-3 gap-6 mb-10 max-w-4xl mx-auto">
          <div className="bg-mystic-gradient p-6 rounded-lg border border-mystic-gold mystic-hover">
            <Heart className="text-mystic-gold mx-auto mb-3" size={32} />
            <h3 className="font-special text-lg text-mystic-gold mb-2">Amarre para que se Enamore</h3>
            <p className="text-mystic-white text-sm">Rituales poderosos para conquistar el corazón de esa persona especial</p>
          </div>
          <div className="bg-mystic-gradient p-6 rounded-lg border border-mystic-gold mystic-hover">
            <Sparkles className="text-mystic-gold mx-auto mb-3" size={32} />
            <h3 className="font-special text-lg text-mystic-gold mb-2">Reconquista Garantizada</h3>
            <p className="text-mystic-white text-sm">Recupera el amor perdido con trabajos de alta efectividad</p>
          </div>
          <div className="bg-mystic-gradient p-6 rounded-lg border border-mystic-gold mystic-hover">
            <Moon className="text-mystic-gold mx-auto mb-3" size={32} />
            <h3 className="font-special text-lg text-mystic-gold mb-2">Limpias Espirituales</h3>
            <p className="text-mystic-white text-sm">Elimina energías negativas que bloquean tu felicidad</p>
          </div>
        </div>

        {/* Llamadas a la acción */}
        <div className="space-y-4">
          <button
            onClick={scrollToContact}
            className="btn-mystic font-special text-lg px-8 py-4 mx-2 animate-pulse-gold"
          >
            🔮 CONSULTA GRATIS AHORA 🔮
          </button>
          <br />
          <button
            onClick={scrollToContact}
            className="bg-transparent border-2 border-mystic-white text-mystic-white font-special px-6 py-3 rounded-lg hover:bg-mystic-white hover:text-mystic-black transition-all duration-300 mx-2"
          >
            📱 WhatsApp Directo
          </button>
        </div>

        {/* Testimonios rápidos */}
        <div className="mt-12 max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="bg-black bg-opacity-50 p-4 rounded-lg border border-mystic-gold">
              <p className="text-mystic-white italic mb-2">
                "En solo 15 días mi esposo regresó pidiendo perdón. ¡Increíble!"
              </p>
              <p className="text-mystic-gold font-special">⭐⭐⭐⭐⭐ - María Elena, México</p>
            </div>
            <div className="bg-black bg-opacity-50 p-4 rounded-lg border border-mystic-gold">
              <p className="text-mystic-white italic mb-2">
                "Mi novia regresó y ahora planificamos casarnos. ¡Funciona!"
              </p>
              <p className="text-mystic-gold font-special">⭐⭐⭐⭐⭐ - Carlos R., Colombia</p>
            </div>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="text-mystic-gold text-2xl">
            ⬇️
          </div>
          <p className="text-mystic-white text-sm mt-2 font-special">Descubre más servicios</p>
        </div>
      </div>

      {/* Efectos de partículas adicionales */}
      <div className="absolute inset-0 z-15 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-mystic-gold rounded-full opacity-50"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}