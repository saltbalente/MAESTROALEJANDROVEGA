// Interfaces principales para el landing page esotérico

export interface Lead {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  servicioInteres: 'amarre-amor' | 'reconquista' | 'limpia-espiritual' | 'brujeria-general';
  mensaje: string;
  fechaCreacion: Date;
  estado: 'nuevo' | 'contactado' | 'convertido';
}

export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: 'amarres' | 'limpias' | 'reconquista' | 'brujeria';
  icono: string;
  videoUrl?: string;
  activo: boolean;
  duracion: string;
  incluye: string[];
  caracteristicas: string[];
  tiempoResultados: string;
  popular?: boolean;
}

export interface Testimonio {
  id: string;
  nombre: string;
  ubicacion: string;
  servicio: string;
  testimonio: string;
  resultado: string;
  tiempoResultado: string;
  fecha: string;
  calificacion: number;
  foto: string;
}

export interface FormularioContacto {
  nombre: string;
  mensaje: string;
}

// Configuración de WhatsApp
export interface WhatsAppConfig {
  phoneNumberId: string;
  accessToken: string;
  businessPhoneNumber: string;
  templateName: string;
}

// Datos iniciales de servicios
export const serviciosDisponibles: Servicio[] = [
  {
    id: 'amarre-amor',
    nombre: 'Amarres de Amor Efectivos',
    descripcion: 'Rituales poderosos para que esa persona especial se enamore perdidamente de ti. Trabajos realizados con ingredientes naturales y energías ancestrales.',
    categoria: 'amarres',
    icono: '💕',
    activo: true,
    duracion: '7-15 días',
    incluye: ['Ritual personalizado', 'Seguimiento diario', 'Garantía de resultados'],
    caracteristicas: [
      'Técnicas ancestrales de alta magia',
      'Materiales consagrados especialmente',
      'Seguimiento personalizado 24/7',
      'Garantía de satisfacción total'
    ],
    tiempoResultados: '7-15 días',
    popular: true,
    videoUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=love%20spell%20ritual%20candles%20roses%20mystical%20atmosphere&image_size=landscape_16_9'
  },
  {
    id: 'reconquista-pareja',
    nombre: 'Reconquista a tu Pareja',
    descripcion: 'Rituales especializados para recuperar el amor perdido y fortalecer la relación. Regresa a tu ser amado con trabajos de alta efectividad.',
    categoria: 'reconquista',
    icono: '💖',
    activo: true,
    duracion: '10-21 días',
    incluye: ['Limpia energética', 'Ritual de reconquista', 'Protección espiritual'],
    caracteristicas: [
      'Eliminación de terceras personas',
      'Fortalecimiento del vínculo amoroso',
      'Protección contra futuras separaciones',
      'Ritual de unión permanente'
    ],
    tiempoResultados: '10-21 días',
    popular: true,
    videoUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=couple%20reunion%20spiritual%20healing%20love%20energy%20mystical&image_size=landscape_16_9'
  },
  {
    id: 'limpia-espiritual',
    nombre: 'Limpias Espirituales',
    descripcion: 'Eliminación de energías negativas y bloqueos que impiden el amor en tu vida. Purifica tu aura y atrae la felicidad.',
    categoria: 'limpias',
    icono: '🕯️',
    activo: true,
    duracion: '3-7 días',
    incluye: ['Diagnóstico energético', 'Limpia completa', 'Protección permanente'],
    caracteristicas: [
      'Diagnóstico energético completo',
      'Limpieza de chakras y aura',
      'Eliminación de maldiciones',
      'Escudo de protección espiritual'
    ],
    tiempoResultados: '3-7 días',
    videoUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=spiritual%20cleansing%20ritual%20white%20sage%20crystals%20healing%20energy&image_size=landscape_16_9'
  },
  {
    id: 'brujeria-general',
    nombre: 'Trabajos de Brujería',
    descripcion: 'Rituales personalizados según tus necesidades específicas de amor y protección. Magia blanca para resultados garantizados.',
    categoria: 'brujeria',
    icono: '🔮',
    activo: true,
    duracion: '15-30 días',
    incluye: ['Consulta personalizada', 'Ritual único', 'Seguimiento completo'],
    caracteristicas: [
      'Diseño completamente personalizado',
      'Uso de elementos específicos',
      'Múltiples sesiones de refuerzo',
      'Garantía extendida de resultados'
    ],
    tiempoResultados: '15-30 días',
    videoUrl: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=custom%20witchcraft%20ritual%20personalized%20magic%20mystical%20altar&image_size=landscape_16_9'
  }
];

// Testimonios de ejemplo
export const testimoniosDestacados: Testimonio[] = [
  {
    id: '1',
    nombre: 'María Elena González',
    ubicacion: 'Ciudad de México',
    servicio: 'Amarre de Amor Efectivo',
    testimonio: 'Después de 3 meses separada de mi esposo, decidí buscar ayuda. En solo 15 días él regresó pidiendo perdón y ahora somos más felices que nunca.',
    resultado: 'Pareja Reunida',
    tiempoResultado: '15 días',
    fecha: '15 de Enero 2024',
    calificacion: 5,
    foto: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20hispanic%20woman%20smiling%20portrait%20professional%20headshot&image_size=square'
  },
  {
    id: '2',
    nombre: 'Carlos Ramírez',
    ubicacion: 'Guadalajara, Jalisco',
    servicio: 'Reconquista de Pareja',
    testimonio: 'Mi novia me había dejado por otro. Gracias a los rituales, no solo regresó conmigo sino que terminó con él y ahora planificamos casarnos.',
    resultado: 'Compromiso Matrimonial',
    tiempoResultado: '21 días',
    fecha: '10 de Febrero 2024',
    calificacion: 5,
    foto: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=happy%20hispanic%20man%20smiling%20portrait%20professional%20headshot&image_size=square'
  },
  {
    id: '3',
    nombre: 'Ana Sofía Morales',
    ubicacion: 'Monterrey, Nuevo León',
    servicio: 'Limpia Espiritual',
    testimonio: 'Tenía muy mala suerte en el amor. Después de la limpia espiritual conocí al amor de mi vida y ahora vivimos juntos.',
    resultado: 'Relación Fortalecida',
    tiempoResultado: '10 días',
    fecha: '5 de Marzo 2024',
    calificacion: 5,
    foto: 'https://trae-api-us.mchost.guru/api/ide/v1/text_to_image?prompt=spiritual%20cleansing%20woman%20testimonial%20positive%20energy%20mystical%20aura&image_size=square'
  }
];

// Configuración de WhatsApp (valores de ejemplo)
export const whatsappConfig: WhatsAppConfig = {
  phoneNumberId: import.meta.env.VITE_WHATSAPP_PHONE_NUMBER_ID || '',
  accessToken: import.meta.env.VITE_WHATSAPP_ACCESS_TOKEN || '',
  businessPhoneNumber: import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER || '+19015636659',
  templateName: 'nuevo_lead_esoterico'
};

// Tipos para el estado de la aplicación
export interface AppState {
  leads: Lead[];
  currentLead: FormularioContacto | null;
  isSubmitting: boolean;
  submitSuccess: boolean;
  submitError: string | null;
}

// Acciones del store
export interface AppActions {
  setCurrentLead: (lead: FormularioContacto) => void;
  submitLead: (lead: FormularioContacto) => Promise<void>;
  clearForm: () => void;
  setSubmitting: (isSubmitting: boolean) => void;
  setSubmitSuccess: (success: boolean) => void;
  setSubmitError: (error: string | null) => void;
}

export type AppStore = AppState & AppActions;