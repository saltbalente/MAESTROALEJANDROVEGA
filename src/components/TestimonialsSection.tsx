import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote, Heart, CheckCircle, Calendar } from 'lucide-react';
import { testimoniosDestacados } from '@/types';

interface TestimonialCardProps {
  testimonio: typeof testimoniosDestacados[0];
  isActive: boolean;
}

function TestimonialCard({ testimonio, isActive }: TestimonialCardProps) {
  return (
    <div
      className={`relative bg-gradient-to-br from-black via-mystic-dark-purple to-black border-2 rounded-xl p-8 mx-4 ${
        isActive ? 'border-mystic-gold shadow-2xl shadow-mystic-gold/30' : 'border-mystic-gold/50'
      }`}
    >
      {/* Efecto de brillo */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-mystic-gold to-transparent opacity-0 animate-pulse rounded-xl"></div>
      
      {/* Estrellas de fondo */}
      <div className="absolute inset-0 stars-bg opacity-20 rounded-xl"></div>
      
      {/* Contenido */}
      <div className="relative z-10">
        {/* Header con foto y datos */}
        <div className="flex items-start space-x-4 mb-6">
          <div className="relative">
            <img
              src={testimonio.foto}
              alt={testimonio.nombre}
              className="w-16 h-16 rounded-full border-2 border-mystic-gold object-cover"
            />
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-black flex items-center justify-center">
              <CheckCircle size={12} className="text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h4 className="font-special text-lg text-mystic-white mb-1">{testimonio.nombre}</h4>
            <p className="text-mystic-gold text-sm mb-2">{testimonio.ubicacion}</p>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-yellow-400 fill-current" />
              ))}
              <span className="text-mystic-gold text-xs ml-2">Verificado ✓</span>
            </div>
          </div>
        </div>

        {/* Servicio utilizado */}
        <div className="bg-mystic-gold bg-opacity-20 border border-mystic-gold rounded-lg p-3 mb-4">
          <div className="flex items-center space-x-2">
            <Heart size={16} className="text-mystic-gold" />
            <span className="text-mystic-gold font-special text-sm">
              Servicio: {testimonio.servicio}
            </span>
          </div>
        </div>

        {/* Testimonio */}
        <div className="relative mb-6">
          <Quote size={24} className="text-mystic-gold opacity-50 absolute -top-2 -left-2" />
          <p className="text-mystic-white leading-relaxed pl-6 font-special">
            "{testimonio.testimonio}"
          </p>
        </div>

        {/* Resultado y tiempo */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-green-900 bg-opacity-30 border border-green-500 rounded-lg p-3 text-center">
            <div className="text-green-400 font-bold text-sm">RESULTADO</div>
            <div className="text-green-300 text-xs">{testimonio.resultado}</div>
          </div>
          <div className="bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg p-3 text-center">
            <div className="text-blue-400 font-bold text-sm flex items-center justify-center space-x-1">
              <Calendar size={12} />
              <span>TIEMPO</span>
            </div>
            <div className="text-blue-300 text-xs">{testimonio.tiempoResultado}</div>
          </div>
        </div>

        {/* Fecha */}
        <div className="text-center text-gray-400 text-xs">
          Testimonio del {testimonio.fecha}
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play del carrusel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => 
        prev === testimoniosDestacados.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => 
      prev === testimoniosDestacados.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? testimoniosDestacados.length - 1 : prev - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section 
      id="testimonios" 
      className="py-20 bg-gradient-to-b from-mystic-dark-purple via-mystic-black to-mystic-dark-purple relative overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Fondo con efectos */}
      <div className="absolute inset-0">
        <div className="stars-bg opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-mystic-gold via-transparent to-mystic-gold opacity-5 animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Título de la sección */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-section text-mystic-white mb-6 mystic-border inline-block animate-glow">
            💕 CASOS DE ÉXITO REALES 💕
          </h2>
          <p className="font-special text-xl text-mystic-gold max-w-4xl mx-auto leading-relaxed">
            Más de 500 parejas reunidas gracias a nuestros trabajos esotéricos.
            <br />Lee los testimonios verificados de nuestros clientes satisfechos.
          </p>
        </div>

        {/* Estadísticas de éxito */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { numero: '98%', texto: 'Tasa de Éxito Comprobada', icono: CheckCircle },
            { numero: '7-21', texto: 'Días Promedio de Resultados', icono: Calendar },
            { numero: '500+', texto: 'Parejas Felizmente Reunidas', icono: Heart }
          ].map((stat, index) => (
            <div key={index} className="text-center bg-black bg-opacity-50 p-6 rounded-lg border border-mystic-gold">
              <stat.icono size={32} className="text-mystic-gold mx-auto mb-3" />
              <div className="font-special text-3xl text-mystic-gold mb-2">{stat.numero}</div>
              <div className="font-special text-mystic-white">{stat.texto}</div>
            </div>
          ))}
        </div>

        {/* Carrusel de testimonios */}
        <div className="relative max-w-4xl mx-auto">
          {/* Controles de navegación */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={prevTestimonial}
              className="bg-mystic-gold bg-opacity-20 hover:bg-opacity-40 border border-mystic-gold rounded-full p-3 transition-all duration-300 group"
            >
              <ChevronLeft size={24} className="text-mystic-gold group-hover:animate-pulse" />
            </button>
            
            <div className="flex space-x-2">
              {testimoniosDestacados.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-mystic-gold scale-125' 
                      : 'bg-mystic-gold bg-opacity-50 hover:bg-opacity-75'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="bg-mystic-gold bg-opacity-20 hover:bg-opacity-40 border border-mystic-gold rounded-full p-3 transition-all duration-300 group"
            >
              <ChevronRight size={24} className="text-mystic-gold group-hover:animate-pulse" />
            </button>
          </div>

          {/* Testimonios */}
          <div className="relative h-96 overflow-hidden">
            <div className="absolute inset-0">
              <TestimonialCard
                testimonio={testimoniosDestacados[currentIndex]}
                isActive={true}
              />
            </div>
          </div>

          {/* Indicador de auto-play */}
          <div className="text-center mt-6">
            <div className="flex items-center justify-center space-x-2 text-mystic-gold text-sm">
              <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
              <span className="font-special">
                {isAutoPlaying ? 'Reproducción automática activa' : 'Pausa en reproducción'}
              </span>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-mystic-gold via-yellow-600 to-mystic-gold p-8 rounded-xl">
            <h3 className="font-special text-2xl text-mystic-black mb-4">
              🌟 ¿QUIERES SER EL PRÓXIMO CASO DE ÉXITO? 🌟
            </h3>
            <p className="text-mystic-black font-special text-lg mb-6">
              Únete a las cientos de personas que ya recuperaron a su amor perdido.
              <br />Tu historia de éxito puede ser la siguiente.
            </p>
            <button
              onClick={() => {
                document.getElementById('contacto')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
              className="bg-mystic-black text-mystic-gold border-2 border-mystic-black hover:bg-mystic-gold hover:text-mystic-black font-special text-xl px-12 py-4 rounded-lg transition-all duration-300 animate-pulse-gold"
            >
              🔮 INICIAR MI CASO DE ÉXITO 🔮
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}