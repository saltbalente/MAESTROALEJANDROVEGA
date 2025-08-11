# Documento de Arquitectura Técnica - Landing Page Esotérico

## 1. Diseño de Arquitectura

```mermaid
graph TD
    A[Navegador del Usuario] --> B[Aplicación React Frontend]
    B --> C[WhatsApp Business API]
    B --> D[Servicios de Video/Imagen]
    B --> E[Google Fonts API]
    
    subgraph "Capa Frontend"
        B
    end
    
    subgraph "APIs Externas"
        C
        E
    end
    
    subgraph "Recursos Multimedia"
        D
    end
```

## 2. Descripción de Tecnología

* Frontend: React\@18 + TailwindCSS\@3 + Vite + Framer Motion

* Backend: Ninguno (landing page estático optimizado)

* APIs: WhatsApp Business API para formulario de contacto

* Multimedia: Videos optimizados MP4, imágenes WebP/AVIF

## 3. Definiciones de Rutas

| Ruta | Propósito                                                                               |
| ---- | --------------------------------------------------------------------------------------- |
| /    | Página principal única con todas las secciones (hero, servicios, testimonios, contacto) |

## 4. Definiciones de API

### 4.1 API Principal

Integración con WhatsApp Business

```
POST https://graph.facebook.com/v18.0/{phone-number-id}/messages
```

Request:

| Nombre del Parámetro | Tipo de Parámetro | Es Requerido | Descripción                         |
| -------------------- | ----------------- | ------------ | ----------------------------------- |
| messaging\_product   | string            | true         | Siempre "whatsapp"                  |
| to                   | string            | true         | Número de teléfono del destinatario |
| type                 | string            | true         | Tipo de mensaje "template" o "text" |
| template             | object            | true         | Plantilla de mensaje predefinida    |

Response:

| Nombre del Parámetro | Tipo de Parámetro | Descripción                             |
| -------------------- | ----------------- | --------------------------------------- |
| messaging\_product   | string            | Confirmación del producto de mensajería |
| contacts             | array             | Información del contacto                |
| messages             | array             | ID del mensaje enviado                  |

Ejemplo:

```json
{
  "messaging_product": "whatsapp",
  "to": "+1234567890",
  "type": "template",
  "template": {
    "name": "nuevo_lead_esoterico",
    "language": {
      "code": "es"
    },
    "components": [
      {
        "type": "body",
        "parameters": [
          {
            "type": "text",
            "text": "Juan Pérez"
          },
          {
            "type": "text",
            "text": "Amarre de amor"
          }
        ]
      }
    ]
  }
}
```

## 5. Arquitectura del Servidor

```mermaid
graph TD
    A[Cliente / Frontend] --> B[Capa de Componentes React]
    B --> C[Capa de Servicios]
    C --> D[Capa de Integración API]
    D --> E[WhatsApp Business API]
    
    subgraph Aplicación Frontend
        B
        C
        D
    end
```

## 6. Modelo de Datos

### 6.1 Definición del Modelo de Datos

```mermaid
erDiagram
    LEAD {
        string id PK
        string nombre
        string telefono
        string email
        string servicio_interes
        string mensaje
        datetime fecha_creacion
        string estado
    }
    
    SERVICIO {
        string id PK
        string nombre
        string descripcion
        string categoria
        boolean activo
    }
    
    TESTIMONIO {
        string id PK
        string nombre_cliente
        string servicio_realizado
        string testimonio_texto
        string video_url
        boolean destacado
    }
    
    LEAD ||--|| SERVICIO : solicita
```

### 6.2 Lenguaje de Definición de Datos

Estructuras de datos TypeScript para el frontend:

```typescript
// Interfaces principales
interface Lead {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  servicioInteres: 'amarre-amor' | 'reconquista' | 'limpia-espiritual' | 'brujeria-general';
  mensaje: string;
  fechaCreacion: Date;
  estado: 'nuevo' | 'contactado' | 'convertido';
}

interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: 'amarres' | 'limpias' | 'reconquista' | 'brujeria';
  icono: string;
  videoUrl?: string;
  activo: boolean;
}

interface Testimonio {
  id: string;
  nombreCliente: string;
  servicioRealizado: string;
  testimonioTexto: string;
  videoUrl: string;
  destacado: boolean;
  calificacion: number;
}

interface FormularioContacto {
  nombre: string;
  telefono: string;
  email: string;
  servicioInteres: string;
  mensaje: string;
}

// Configuración de WhatsApp
interface WhatsAppConfig {
  phoneNumberId: string;
  accessToken: string;
  businessPhoneNumber: string;
  templateName: string;
}

// Datos iniciales
const serviciosDisponibles: Servicio[] = [
  {
    id: 'amarre-amor',
    nombre: 'Amarres de Amor Efectivos',
    descripcion: 'Rituales poderosos para que esa persona especial se enamore perdidamente de ti',
    categoria: 'amarres',
    icono: '💕',
    activo: true
  },
  {
    id: 'reconquista-pareja',
    nombre: 'Reconquista a tu Pareja',
    descripcion: 'Rituales especializados para recuperar el amor perdido y fortalecer la relación',
    categoria: 'reconquista',
    icono: '💖',
    activo: true
  },
  {
    id: 'limpia-espiritual',
    nombre: 'Limpias Espirituales',
    descripcion: 'Eliminación de energías negativas y bloqueos que impiden el amor en tu vida',
    categoria: 'limpias',
    icono: '🕯️',
    activo: true
  },
  {
    id: 'brujeria-general',
    nombre: 'Trabajos de Brujería',
    descripcion: 'Rituales personalizados según tus necesidades específicas de amor y protección',
    categoria: 'brujeria',
```

