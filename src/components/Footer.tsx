import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Shield, 
  Heart, 
  Star, 
  MessageCircle,
  Facebook,
  Instagram,
  Youtube,
  ChevronUp
} from 'lucide-react';

export default function Footer() {


  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactInfo = [
    {
      icono: Phone,
      titulo: "WhatsApp 24/7",
      valor: "+52 55 1234 5678",
      enlace: "https://wa.me/5255123456789?text=Hola,%20me%20interesa%20una%20consulta%20gratuita"
    },
    {
      icono: Mail,
      titulo: "Email",
      valor: "maestro@alejandrovega.com",
      enlace: "mailto:maestro@alejandrovega.com"
    },
    {
      icono: MapPin,
      titulo: "Ubicación",
      valor: "Veracruz, México",
      enlace: null
    },
    {
      icono: Clock,
      titulo: "Horario",
      valor: "24 horas, 7 días",
      enlace: null
    }
  ];

  const serviciosRapidos = [
    "Amarres de Amor Efectivos",
    "Reconquistar a tu Pareja",
    "Limpias Espirituales",
    "Trabajos de Brujería",
    "Endulzamientos",
    "Protección Espiritual"
  ];

  const garantias = [
    { icono: Shield, texto: "100% Confidencial" },
    { icono: Star, texto: "Resultados Garantizados" },
    { icono: Heart, texto: "15+ Años de Experiencia" },
    { icono: MessageCircle, texto: "Atención Personalizada" }
  ];

  return (
    <footer className="bg-mystic-black border-t-2 border-mystic-gold relative overflow-hidden">
      {/* Fondo con estrellas */}
      <div className="absolute inset-0 stars-bg opacity-20"></div>
      
      {/* Contenido principal del footer */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Información principal */}
          <div className="space-y-6">
            <div>
              <h3 className="font-special text-2xl text-mystic-gold mb-4 animate-glow">
                🔮 MAESTRO ALEJANDRO
              </h3>
              <p className="text-mystic-white font-special leading-relaxed">
                Curandero especialista en amarres de amor con más de 15 años 
                reuniendo parejas y sanando corazones rotos.
              </p>
            </div>
            
            {/* Redes sociales */}
            <div>
              <h4 className="font-special text-mystic-gold mb-3">Síguenos</h4>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="bg-mystic-gold bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition-all duration-300 group"
                >
                  <Facebook size={20} className="text-mystic-gold group-hover:animate-pulse" />
                </a>
                <a 
                  href="#" 
                  className="bg-mystic-gold bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition-all duration-300 group"
                >
                  <Instagram size={20} className="text-mystic-gold group-hover:animate-pulse" />
                </a>
                <a 
                  href="#" 
                  className="bg-mystic-gold bg-opacity-20 hover:bg-opacity-40 p-3 rounded-full transition-all duration-300 group"
                >
                  <Youtube size={20} className="text-mystic-gold group-hover:animate-pulse" />
                </a>
              </div>
            </div>
          </div>

          {/* Información de contacto */}
          <div className="space-y-6">
            <h3 className="font-special text-xl text-mystic-gold mb-4">Contacto Directo</h3>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="bg-mystic-gold bg-opacity-20 p-2 rounded-full">
                    <info.icono size={16} className="text-mystic-gold" />
                  </div>
                  <div>
                    <div className="text-mystic-white text-sm font-special">{info.titulo}</div>
                    {info.enlace ? (
                      <a 
                        href={info.enlace}
                        className="text-mystic-gold hover:text-yellow-400 transition-colors duration-300 text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {info.valor}
                      </a>
                    ) : (
                      <div className="text-mystic-gold text-sm">{info.valor}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Servicios rápidos */}
          <div className="space-y-6">
            <h3 className="font-special text-xl text-mystic-gold mb-4">Nuestros Servicios</h3>
            <div className="space-y-2">
              {serviciosRapidos.map((servicio, index) => (
                <button
                  key={index}
                  onClick={() => {
                    document.getElementById('servicios')?.scrollIntoView({ 
                      behavior: 'smooth' 
                    });
                  }}
                  className="block text-mystic-white hover:text-mystic-gold transition-colors duration-300 text-sm font-special text-left"
                >
                  • {servicio}
                </button>
              ))}
            </div>
          </div>

          {/* Garantías y certificaciones */}
          <div className="space-y-6">
            <h3 className="font-special text-xl text-mystic-gold mb-4">Nuestras Garantías</h3>
            <div className="space-y-3">
              {garantias.map((garantia, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <garantia.icono size={16} className="text-mystic-gold" />
                  <span className="text-mystic-white text-sm font-special">{garantia.texto}</span>
                </div>
              ))}
            </div>
            
            {/* Certificaciones */}
            <div className="bg-mystic-gold bg-opacity-10 border border-mystic-gold rounded-lg p-4">
              <h4 className="font-special text-mystic-gold text-sm mb-2">Certificado por:</h4>
              <div className="text-mystic-white text-xs space-y-1">
                <div>✓ Academia Internacional de Ciencias Ocultas</div>
                <div>✓ Asociación de Curanderos Tradicionales</div>
                <div>✓ Registro Nacional de Especialistas</div>
              </div>
            </div>
          </div>
        </div>

        {/* Separador */}
        <div className="border-t border-mystic-gold my-12"></div>

        {/* Call to action final */}
        <div className="text-center mb-12">
          <div className="bg-gradient-to-r from-mystic-gold via-yellow-600 to-mystic-gold p-6 rounded-xl">
            <h3 className="font-special text-xl text-mystic-black mb-3">
              🌟 ¿LISTO PARA RECUPERAR A TU AMOR? 🌟
            </h3>
            <p className="text-mystic-black font-special mb-4">
              No esperes más. Cada día que pasa es una oportunidad perdida.
            </p>
            <button
              onClick={() => {
                document.getElementById('contacto')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
              className="bg-mystic-black text-mystic-gold border-2 border-mystic-black hover:bg-mystic-gold hover:text-mystic-black font-special text-lg px-8 py-3 rounded-lg transition-all duration-300 animate-pulse-gold"
            >
              🔮 CONSULTA GRATUITA AHORA 🔮
            </button>
          </div>
        </div>

        {/* Copyright y legal */}
        <div className="text-center space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div className="text-mystic-white text-sm font-special">
              © 2024 Maestro Alejandro Vega. Todos los derechos reservados.
            </div>
            <div className="flex space-x-4 text-xs text-gray-400">
              <a href="#" className="hover:text-mystic-gold transition-colors duration-300">Términos y Condiciones</a>
              <a href="#" className="hover:text-mystic-gold transition-colors duration-300">Política de Privacidad</a>
              <a href="#" className="hover:text-mystic-gold transition-colors duration-300">Aviso Legal</a>
            </div>
          </div>
          
          <div className="text-xs text-gray-400 max-w-4xl mx-auto">
            <p>
              Los servicios ofrecidos son de carácter espiritual y esotérico. Los resultados pueden variar según cada persona. 
              Este sitio es solo para entretenimiento y no sustituye el consejo médico o psicológico profesional.
            </p>
          </div>
        </div>
      </div>

      {/* Botón para volver arriba */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-mystic-gold hover:bg-yellow-600 text-mystic-black p-3 rounded-full shadow-lg transition-all duration-300 z-50 animate-pulse"
      >
        <ChevronUp size={24} />
      </button>
    </footer>
  );
}