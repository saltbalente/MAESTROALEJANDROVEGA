import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, AlertCircle, User, MessageSquare } from 'lucide-react';
import { useAppStore, useLeadTracking } from '@/store/useAppStore';
import { FormularioContacto } from '@/types';

// Schema de validación con Zod
const contactSchema = z.object({
  nombre: z.string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres')
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, 'El nombre solo puede contener letras'),
  mensaje: z.string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .max(500, 'El mensaje no puede exceder 500 caracteres')
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [showSuccess, setShowSuccess] = useState(false);
  const { isSubmitting, submitError, submitSuccess } = useAppStore();
  const { trackAndSubmit } = useLeadTracking();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onChange'
  });

  const watchedFields = watch();

  const onSubmit = async (data: ContactFormData) => {
    try {
      await trackAndSubmit(data, 'formulario_principal');
      setShowSuccess(true);
      reset();
      
      // Ocultar mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error al enviar formulario:', error);
    }
  };



  return (
    <section id="contacto" className="py-20 bg-mystic-gradient relative overflow-hidden">
      {/* Fondo con estrellas */}
      <div className="absolute inset-0 stars-bg opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Título de la sección */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-section text-mystic-white mb-4 mystic-border inline-block animate-glow">
            🔮 CONSULTA GRATUITA 🔮
          </h2>
          <p className="font-special text-xl text-mystic-gold max-w-3xl mx-auto">
            Cuéntanos tu situación y recibe una consulta personalizada sin costo.
            <br />Respuesta garantizada en menos de 2 horas.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Información de contacto */}
            <div className="space-y-8">
              <div className="bg-black bg-opacity-50 p-8 rounded-lg border border-mystic-gold">
                <h3 className="font-special text-2xl text-mystic-gold mb-6">¿Por qué elegirnos?</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-mystic-gold" size={24} />
                    <span className="text-mystic-white">✨ Más de 15 años de experiencia</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-mystic-gold" size={24} />
                    <span className="text-mystic-white">🎯 Resultados garantizados en 7-21 días</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-mystic-gold" size={24} />
                    <span className="text-mystic-white">🔒 Total discreción y confidencialidad</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-mystic-gold" size={24} />
                    <span className="text-mystic-white">💰 Consulta inicial completamente gratis</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-mystic-gold" size={24} />
                    <span className="text-mystic-white">📱 Atención 24/7 por WhatsApp</span>
                  </div>
                </div>
              </div>

              {/* Testimonios rápidos */}
              <div className="bg-black bg-opacity-50 p-6 rounded-lg border border-mystic-gold">
                <h4 className="font-special text-lg text-mystic-gold mb-4">Lo que dicen nuestros clientes:</h4>
                <div className="space-y-3 text-sm">
                  <blockquote className="text-mystic-white italic">
                    "Después de 3 meses separada, en 15 días él regresó pidiendo perdón."
                    <footer className="text-mystic-gold mt-1">⭐⭐⭐⭐⭐ - María Elena</footer>
                  </blockquote>
                  <blockquote className="text-mystic-white italic">
                    "Mi novia regresó y ahora planificamos casarnos. ¡Increíble!"
                    <footer className="text-mystic-gold mt-1">⭐⭐⭐⭐⭐ - Carlos R.</footer>
                  </blockquote>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div>
              <form onSubmit={handleSubmit(onSubmit)} className="bg-black bg-opacity-70 p-8 rounded-lg border-2 border-mystic-gold space-y-6">
                {/* Nombre */}
                <div>
                  <label className="flex items-center space-x-2 text-mystic-white font-special mb-2">
                    <User size={20} className="text-mystic-gold" />
                    <span>Tu Nombre Completo *</span>
                  </label>
                  <input
                    {...register('nombre')}
                    type="text"
                    placeholder="Ej: María Elena González"
                    className="w-full p-3 bg-mystic-black border-2 border-mystic-gold rounded-lg text-mystic-white placeholder-gray-400 focus:border-mystic-gold focus:ring-2 focus:ring-mystic-gold focus:ring-opacity-50 transition-all"
                  />
                  {errors.nombre && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle size={16} />
                      <span>{errors.nombre.message}</span>
                    </p>
                  )}
                </div>



                {/* Mensaje */}
                <div>
                  <label className="flex items-center space-x-2 text-mystic-white font-special mb-2">
                    <MessageSquare size={20} className="text-mystic-gold" />
                    <span>Cuéntanos tu situación *</span>
                  </label>
                  <textarea
                    {...register('mensaje')}
                    rows={4}
                    placeholder="Describe tu situación amorosa con el mayor detalle posible. Mientras más información nos proporciones, mejor podremos ayudarte..."
                    className="w-full p-3 bg-mystic-black border-2 border-mystic-gold rounded-lg text-mystic-white placeholder-gray-400 focus:border-mystic-gold focus:ring-2 focus:ring-mystic-gold focus:ring-opacity-50 transition-all resize-none"
                  />
                  {errors.mensaje && (
                    <p className="text-red-400 text-sm mt-1 flex items-center space-x-1">
                      <AlertCircle size={16} />
                      <span>{errors.mensaje.message}</span>
                    </p>
                  )}
                  <p className="text-gray-400 text-xs mt-1">
                    {watchedFields.mensaje?.length || 0}/500 caracteres
                  </p>
                </div>

                {/* Botón de envío */}
                <button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className={`w-full btn-mystic font-special text-lg py-4 flex items-center justify-center space-x-2 ${
                    !isValid || isSubmitting ? 'opacity-50 cursor-not-allowed' : 'animate-pulse-gold'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-mystic-black"></div>
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>🔮 ENVIAR CONSULTA GRATIS 🔮</span>
                    </>
                  )}
                </button>

                {/* Mensajes de estado */}
                {submitError && (
                  <div className="bg-red-900 bg-opacity-50 border border-red-500 text-red-200 p-3 rounded-lg flex items-center space-x-2">
                    <AlertCircle size={20} />
                    <span>{submitError}</span>
                  </div>
                )}

                {(submitSuccess || showSuccess) && (
                  <div className="bg-green-900 bg-opacity-50 border border-green-500 text-green-200 p-3 rounded-lg flex items-center space-x-2">
                    <CheckCircle size={20} />
                    <span>¡Mensaje enviado! Te contactaremos por WhatsApp en menos de 2 horas.</span>
                  </div>
                )}

                {/* Nota de privacidad */}
                <p className="text-xs text-gray-400 text-center">
                  🔒 Tu información está completamente protegida. No compartimos datos con terceros.
                  <br />Al enviar este formulario aceptas ser contactado por WhatsApp.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}