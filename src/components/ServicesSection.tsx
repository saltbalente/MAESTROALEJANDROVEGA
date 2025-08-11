import { Heart, Sparkles, Shield, Star, Zap, Crown, Eye, Flame } from 'lucide-react';
import { serviciosDisponibles } from '@/types';

interface ServiceCardProps {
  servicio: typeof serviciosDisponibles[0];
}

function ServiceCard({ servicio }: ServiceCardProps) {
  const iconMap = {
    'amarre-amor': Heart,
    'reconquista': Sparkles,
    'limpia-espiritual': Shield,
    'brujeria-general': Star,
    'endulzamiento': Crown,
    'separacion': Zap,
    'proteccion': Eye,
    'ritual-fuego': Flame
  };

  const IconComponent = iconMap[servicio.id as keyof typeof iconMap] || Star;

  return (
    <div className="group relative bg-gradient-to-br from-black via-mystic-dark-purple to-black border-2 border-mystic-gold rounded-xl p-6 overflow-hidden cursor-pointer">
      {/* Efecto de brillo en hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-mystic-gold to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
      
      {/* Estrellas de fondo */}
      <div className="absolute inset-0 stars-bg opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
      
      {/* Contenido de la tarjeta */}
      <div className="relative z-10">
        {/* Icono y precio */}
        <div className="flex justify-between items-start mb-4">
          <div className="bg-mystic-gold bg-opacity-20 p-3 rounded-full group-hover:bg-opacity-30 transition-all duration-300">
            <IconComponent 
              size={32} 
              className="text-mystic-gold group-hover:animate-pulse" 
            />
          </div>

        </div>

        {/* Título */}
        <h3 className="font-special text-xl text-mystic-white mb-3 group-hover:text-mystic-gold transition-colors duration-300">
          {servicio.nombre}
        </h3>

        {/* Descripción */}
        <p className="text-gray-300 text-sm mb-4 leading-relaxed">
          {servicio.descripcion}
        </p>

        {/* Características */}
        <div className="space-y-2 mb-6">
          {servicio.caracteristicas.map((caracteristica, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-mystic-gold rounded-full animate-pulse"></div>
              <span className="text-mystic-white text-xs">{caracteristica}</span>
            </div>
          ))}
        </div>

        {/* Tiempo de resultados */}
        <div className="bg-mystic-gold bg-opacity-10 border border-mystic-gold rounded-lg p-3 mb-4">
          <div className="flex items-center space-x-2">
            <Sparkles size={16} className="text-mystic-gold" />
            <span className="text-mystic-gold font-special text-sm">
              Resultados en {servicio.tiempoResultados}
            </span>
          </div>
        </div>

        {/* Botón de acción */}
        <button
          onClick={() => {
            // Scroll al formulario de contacto
            document.getElementById('contacto')?.scrollIntoView({ 
              behavior: 'smooth' 
            });
          }}
          className="w-full btn-mystic font-special text-sm py-3 group-hover:animate-pulse-gold transition-all duration-300"
        >
          🔮 CONSULTAR AHORA 🔮
        </button>

        {/* Badge de popularidad */}
        {servicio.popular && (
          <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full transform rotate-12 animate-pulse">
            ⭐ MÁS POPULAR
          </div>
        )}
      </div>
    </div>
  );
}

export default function ServicesSection() {

  return (
    <section id="servicios" className="py-20 bg-gradient-to-b from-mystic-black via-mystic-dark-purple to-mystic-black relative overflow-hidden">
      {/* Fondo con efectos místicos */}
      <div className="absolute inset-0">
        <div className="stars-bg opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-mystic-gold to-transparent opacity-5 animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Imagen del ritual de amor */}
        <div className="text-center mb-12">
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-gradient-to-br from-mystic-gold via-red-600 to-mystic-gold p-1 rounded-xl">
              <img
                src="/compressed-altar-brujo.webp"
                alt="Maestro realizando ritual de amor con altar rojo"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
        
        {/* Título de la sección */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-section text-mystic-white mb-6 mystic-border inline-block animate-glow">
            ⚡ NUESTROS SERVICIOS ESOTÉRICOS ⚡
          </h2>
          <p className="font-special text-xl text-mystic-gold max-w-4xl mx-auto leading-relaxed">
            Trabajos de alta magia con más de 15 años de experiencia.
            <br />Resultados garantizados respaldados por cientos de testimonios reales.
          </p>
        </div>

        {/* Estadísticas rápidas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { numero: '500+', texto: 'Parejas Reunidas' },
            { numero: '15+', texto: 'Años de Experiencia' },
            { numero: '98%', texto: 'Tasa de Éxito' },
            { numero: '24/7', texto: 'Atención WhatsApp' }
          ].map((stat, index) => (
            <div key={index} className="text-center bg-black bg-opacity-50 p-4 rounded-lg border border-mystic-gold">
              <div className="font-special text-2xl text-mystic-gold mb-1">{stat.numero}</div>
              <div className="font-special text-sm text-mystic-white">{stat.texto}</div>
            </div>
          ))}
        </div>

        {/* Grid de servicios */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {serviciosDisponibles.map((servicio) => (
            <ServiceCard
              key={servicio.id}
              servicio={servicio}
            />
          ))}
        </div>

        {/* Sección de garantías */}
        <div className="bg-gradient-to-r from-mystic-gold via-yellow-600 to-mystic-gold p-8 rounded-xl text-center">
          <h3 className="font-special text-2xl text-mystic-black mb-4">
            🛡️ GARANTÍA TOTAL DE RESULTADOS 🛡️
          </h3>
          <p className="text-mystic-black font-special text-lg mb-6">
            Si no ves resultados en el tiempo establecido, te devolvemos el 100% de tu dinero.
            <br />Somos los únicos que ofrecemos esta garantía porque confiamos en nuestro trabajo.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-mystic-black">
            <div className="flex items-center justify-center space-x-2">
              <Shield size={24} />
              <span className="font-bold">Garantía de Resultados</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Eye size={24} />
              <span className="font-bold">Total Discreción</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Heart size={24} />
              <span className="font-bold">Atención Personalizada</span>
            </div>
          </div>
        </div>

        {/* Call to action final */}
        <div className="text-center mt-12">
          <button
            onClick={() => {
              document.getElementById('contacto')?.scrollIntoView({ 
                behavior: 'smooth' 
              });
            }}
            className="btn-mystic font-special text-xl px-12 py-4 animate-pulse-gold"
          >
            🔮 OBTENER CONSULTA GRATUITA AHORA 🔮
          </button>
          <p className="text-mystic-gold font-special text-sm mt-4">
            ⏰ Respuesta garantizada en menos de 2 horas
          </p>
        </div>
      </div>
    </section>
  );
}