import { Award, Clock, Users, Shield, Star, Eye, Heart, Zap } from 'lucide-react';

export default function AboutSection() {

  const credenciales = [
    {
      icono: Award,
      titulo: "Maestro en Artes Esotéricas",
      descripcion: "Certificado por la Academia Internacional de Ciencias Ocultas",
      año: "2008"
    },
    {
      icono: Clock,
      titulo: "15+ Años de Experiencia",
      descripcion: "Más de una década perfeccionando técnicas ancestrales",
      año: "2009-2024"
    },
    {
      icono: Users,
      titulo: "500+ Casos Exitosos",
      descripcion: "Parejas reunidas y vidas transformadas positivamente",
      año: "Verificado"
    },
    {
      icono: Shield,
      titulo: "Linaje Familiar",
      descripcion: "Tercera generación de curanderos y especialistas en amor",
      año: "Tradición"
    }
  ];

  const especialidades = [
    { icono: Heart, nombre: "Amarres de Amor", nivel: "Experto" },
    { icono: Zap, nombre: "Limpias Espirituales", nivel: "Maestro" },
    { icono: Eye, nombre: "Lectura de Energías", nivel: "Avanzado" },
    { icono: Star, nombre: "Rituales Personalizados", nivel: "Experto" }
  ];

  return (
    <section id="sobre-nosotros" className="py-20 bg-gradient-to-b from-mystic-black via-mystic-dark-purple to-mystic-black relative overflow-hidden">
      {/* Fondo con efectos místicos */}
      <div className="absolute inset-0">
        <div className="stars-bg opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-mystic-gold to-transparent opacity-5 animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Título de la sección */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-section text-mystic-white mb-6 mystic-border inline-block animate-glow">
            🔮 MAESTRO ALEJANDRO VEGA 🔮
          </h2>
          <p className="font-special text-xl text-mystic-gold max-w-4xl mx-auto leading-relaxed">
            Curandero de tercera generación especializado en reunir parejas y sanar corazones.
            <br />Más de 15 años devolviendo la felicidad a familias de todo el mundo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Imagen y presentación personal */}
          <div className="space-y-8">
            {/* Imagen del maestro */}
            <div className="relative">
              <div className="bg-gradient-to-br from-mystic-gold via-yellow-600 to-mystic-gold p-1 rounded-xl">
                <img
                  src="https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=Ultra-realistic%20photograph%20of%20a%20male%20healer%20from%20Catemaco%20Mexico%2052%20years%20old%20medium%20brown%20skin%20short%20slightly%20graying%20hair%20natural%20facial%20wrinkles%20serene%20and%20focused%20expression%20wearing%20pastel%20cream%20tunic%20adorned%20with%20subtle%20pearls%20performing%20healing%20ritual%20on%20sick%20person%20lying%20face%20down%20on%20wooden%20treatment%20table%20partially%20covered%20with%20light%20blanket%20spiritual%20temple%20setting%20warm%20candlelight%20earthy%20colored%20walls%20stepped%20altar%20with%20multiple%20levels%20realistic%20saint%20statues%20flowers%20offerings%20large%20detailed%20statue%20of%20Saint%20Jude%20Thaddeus%20surrounded%20by%20lit%20candles%20mystical%20tranquil%20atmosphere%20sharp%20textures%20warm%20natural%20side%20light%20entering%20through%20window%20cinematic%20depth%20of%20field%20documentary%20photography%20style%208K%20resolution%20hyper-realistic&image_size=portrait_4_3"
                  alt="Maestro Alejandro Vega - Curandero Especialista"
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white p-3 rounded-full border-4 border-mystic-black">
                <Shield size={24} />
              </div>
            </div>

            {/* Historia personal */}
            <div className="bg-black bg-opacity-50 p-6 rounded-lg border border-mystic-gold">
              <h3 className="font-special text-xl text-mystic-gold mb-4">Mi Historia</h3>
              <p className="text-mystic-white leading-relaxed font-special">
                Nací en una familia de curanderos en Veracruz, México. Desde pequeño, mi abuela me enseñó 
                los secretos ancestrales para sanar corazones rotos y reunir almas gemelas. 
                <br /><br />
                Durante más de 15 años, he dedicado mi vida a ayudar a personas de todo el mundo 
                a recuperar su felicidad amorosa. Cada caso es único, cada historia es sagrada para mí.
                <br /><br />
                Mi misión es simple: devolver la esperanza y el amor verdadero a quienes lo han perdido.
              </p>
            </div>
          </div>

          {/* Credenciales y especialidades */}
          <div className="space-y-8">
            {/* Credenciales */}
            <div>
              <h3 className="font-special text-2xl text-mystic-gold mb-6 text-center">Credenciales y Experiencia</h3>
              <div className="grid gap-4">
                {credenciales.map((credencial, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-black via-mystic-dark-purple to-black border border-mystic-gold rounded-lg p-4 flex items-center space-x-4"
                  >
                    <div className="bg-mystic-gold bg-opacity-20 p-3 rounded-full">
                      <credencial.icono size={24} className="text-mystic-gold" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-special text-mystic-white font-bold">{credencial.titulo}</h4>
                      <p className="text-gray-300 text-sm">{credencial.descripcion}</p>
                    </div>
                    <div className="text-mystic-gold font-special text-sm">{credencial.año}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Especialidades */}
            <div>
              <h3 className="font-special text-2xl text-mystic-gold mb-6 text-center">Especialidades</h3>
              <div className="grid grid-cols-2 gap-4">
                {especialidades.map((especialidad, index) => (
                  <div
                    key={index}
                    className="bg-black bg-opacity-50 border border-mystic-gold rounded-lg p-4 text-center hover:bg-opacity-70 transition-all duration-300"
                  >
                    <especialidad.icono size={32} className="text-mystic-gold mx-auto mb-2" />
                    <h4 className="font-special text-mystic-white text-sm mb-1">{especialidad.nombre}</h4>
                    <span className="text-mystic-gold text-xs font-special">{especialidad.nivel}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Garantías */}
            <div className="bg-gradient-to-r from-mystic-gold via-yellow-600 to-mystic-gold p-6 rounded-lg">
              <h3 className="font-special text-xl text-mystic-black mb-4 text-center">Mis Garantías</h3>
              <div className="space-y-3 text-mystic-black">
                <div className="flex items-center space-x-2">
                  <Shield size={20} />
                  <span className="font-special">100% de confidencialidad y discreción</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={20} />
                  <span className="font-special">Resultados visibles en 7-21 días</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart size={20} />
                  <span className="font-special">Seguimiento personalizado hasta lograr resultados</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star size={20} />
                  <span className="font-special">Garantía de satisfacción o devolución del dinero</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filosofía y enfoque */}
        <div className="mt-16 text-center">
          <div className="bg-black bg-opacity-50 border-2 border-mystic-gold rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="font-special text-2xl text-mystic-gold mb-6">Mi Filosofía</h3>
            <p className="text-mystic-white leading-relaxed font-special text-lg">
              "El amor verdadero nunca muere, solo se oculta tras las heridas del alma. 
              Mi trabajo no es crear amor donde no existe, sino despertar el que ya vive 
              en los corazones y eliminar los obstáculos que impiden su florecimiento."
            </p>
            <div className="mt-6 text-mystic-gold font-special text-lg">
              - Maestro Alejandro Vega
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <button
            onClick={() => {
              document.getElementById('contacto')?.scrollIntoView({ 
                behavior: 'smooth' 
              });
            }}
            className="btn-mystic font-special text-xl px-12 py-4 animate-pulse-gold"
          >
            🔮 CONSULTAR CON EL MAESTRO 🔮
          </button>
          <p className="text-mystic-gold font-special text-sm mt-4">
            ✨ Primera consulta completamente gratuita ✨
          </p>
        </div>
      </div>
    </section>
  );
}