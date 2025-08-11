import { create } from 'zustand';
import { AppStore, FormularioContacto, Lead, whatsappConfig } from '@/types';

// Declaraciones globales para analytics
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    fbq?: (...args: any[]) => void;
  }
}

const gtag = window.gtag;
const fbq = window.fbq;

// Función para enviar mensaje a WhatsApp
const sendWhatsAppMessage = async (lead: FormularioContacto): Promise<void> => {
  try {
    // Formatear el mensaje para WhatsApp
    const mensaje = `🔮 *NUEVO LEAD ESOTÉRICO* 🔮\n\n` +
      `👤 *Nombre:* ${lead.nombre}\n` +
      `💬 *Mensaje:* ${lead.mensaje}\n\n` +
      `🕐 *Fecha:* ${new Date().toLocaleString('es-ES')}\n` +
      `🌟 *Estado:* Nuevo Lead - Contactar Inmediatamente`;

    // Simular envío a WhatsApp (en producción usar la API real)
    console.log('Enviando a WhatsApp:', mensaje);
    
    // URL para abrir WhatsApp con el mensaje pre-formateado
    const whatsappUrl = `https://wa.me/${whatsappConfig.businessPhoneNumber.replace('+', '')}?text=${encodeURIComponent(
      `Hola, estoy interesado(a) en sus servicios esotéricos.\n\n` +
      `Mi nombre es: ${lead.nombre}\n` +
      `Mensaje: ${lead.mensaje}`
    )}`;
    
    // Abrir WhatsApp en una nueva ventana
    window.open(whatsappUrl, '_blank');
    
    // En un entorno real, aquí haríamos la llamada a la API de WhatsApp Business
    /*
    const response = await fetch(`https://graph.facebook.com/v18.0/${whatsappConfig.phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${whatsappConfig.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: whatsappConfig.businessPhoneNumber,
        type: 'text',
        text: {
          body: mensaje
        }
      })
    });
    
    if (!response.ok) {
      throw new Error('Error al enviar mensaje a WhatsApp');
    }
    */
    
  } catch (error) {
    console.error('Error enviando mensaje a WhatsApp:', error);
    throw new Error('Error al conectar con WhatsApp. Por favor, intenta nuevamente.');
  }
};

// Store principal de la aplicación
export const useAppStore = create<AppStore>((set, get) => ({
  // Estado inicial
  leads: [],
  currentLead: null,
  isSubmitting: false,
  submitSuccess: false,
  submitError: null,

  // Acciones
  setCurrentLead: (lead: FormularioContacto) => {
    set({ currentLead: lead, submitError: null });
  },

  submitLead: async (lead: FormularioContacto) => {
    set({ isSubmitting: true, submitError: null, submitSuccess: false });
    
    try {
      // Validar datos del formulario
      if (!lead.nombre.trim()) {
        throw new Error('El nombre es requerido');
      }
      if (!lead.mensaje.trim()) {
        throw new Error('El mensaje es requerido');
      }

      // Crear objeto Lead completo
      const newLead: Lead = {
        id: Date.now().toString(),
        nombre: lead.nombre,
        telefono: '', // Campo vacío por compatibilidad
        email: '', // Campo vacío por compatibilidad
        servicioInteres: 'amarre-amor', // Valor por defecto
        mensaje: lead.mensaje,
        fechaCreacion: new Date(),
        estado: 'nuevo'
      };

      // Enviar a WhatsApp
      await sendWhatsAppMessage(lead);

      // Guardar en el estado local
      const currentLeads = get().leads;
      set({ 
        leads: [...currentLeads, newLead],
        submitSuccess: true,
        isSubmitting: false,
        currentLead: null
      });

      // Guardar en localStorage para persistencia
      localStorage.setItem('esoteric_leads', JSON.stringify([...currentLeads, newLead]));
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      set({ 
        submitError: errorMessage,
        isSubmitting: false,
        submitSuccess: false
      });
    }
  },

  clearForm: () => {
    set({ 
      currentLead: null, 
      submitError: null, 
      submitSuccess: false,
      isSubmitting: false
    });
  },

  setSubmitting: (isSubmitting: boolean) => {
    set({ isSubmitting });
  },

  setSubmitSuccess: (success: boolean) => {
    set({ submitSuccess: success });
  },

  setSubmitError: (error: string | null) => {
    set({ submitError: error });
  }
}));

// Hook personalizado para analytics y tracking
export const useLeadTracking = () => {
  const submitLead = useAppStore(state => state.submitLead);
  
  const trackAndSubmit = async (lead: FormularioContacto, source?: string) => {
    // Tracking de conversión
    console.log('🎯 Conversión registrada:', {
      lead,
      source: source || 'formulario_principal',
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent
    });
    
    // Enviar evento a analytics (Google Analytics, Facebook Pixel, etc.)
    if (gtag) {
      gtag('event', 'conversion', {
        event_category: 'lead_generation',
        event_label: 'consulta_gratuita',
        value: 1
      });
    }
    
    // Enviar a Facebook Pixel si está disponible
    if (fbq) {
      fbq('track', 'Lead', {
        content_name: 'consulta_gratuita',
        content_category: 'servicios_esotericos'
      });
    }
    
    await submitLead(lead);
  };
  
  return { trackAndSubmit };
};

// Hook para cargar leads desde localStorage al iniciar
export const useLoadPersistedLeads = () => {
  const setLeads = (leads: Lead[]) => useAppStore.setState({ leads });
  
  const loadLeads = () => {
    try {
      const savedLeads = localStorage.getItem('esoteric_leads');
      if (savedLeads) {
        const leads = JSON.parse(savedLeads) as Lead[];
        setLeads(leads);
      }
    } catch (error) {
      console.error('Error cargando leads guardados:', error);
    }
  };
  
  return { loadLeads };
};