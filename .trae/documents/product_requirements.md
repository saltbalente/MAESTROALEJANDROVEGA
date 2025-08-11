# Documento de Requerimientos del Producto - Landing Page Esotérico

## 1. Resumen del Producto

Landing page de alta conversión especializado en servicios esotéricos y amarres de amor. Diseñado para capturar leads cualificados mediante una experiencia inmersiva que combina elementos místicos, testimonios convincentes y llamadas a la acción estratégicas. El objetivo es maximizar las conversiones de visitantes interesados en servicios de brujería, amarres amorosos y limpias espirituales.

## 2. Características Principales

### 2.1 Roles de Usuario

| Rol           | Método de Acceso           | Permisos Principales                                             |
| ------------- | -------------------------- | ---------------------------------------------------------------- |
| Visitante     | Acceso directo a la página | Puede navegar, ver contenido, completar formulario de contacto   |
| Administrador | Panel de administración    | Gestión de contenido, análisis de conversiones, gestión de leads |

### 2.2 Módulos de Características

Nuestro landing page esotérico consta de las siguientes secciones principales:

1. **Página Principal (Index)**: hero section místico, navegación fluida, secciones de servicios, testimonios, formulario de contacto.

### 2.3 Detalles de Página

| Nombre de Página | Nombre del Módulo      | Descripción de Características                                                                                  |
| ---------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| Página Principal | Hero Section           | Video de fondo en bucle, título impactante con palabras clave, llamada a la acción principal                    |
| Página Principal | Sección de Servicios   | Tarjetas de servicios (amarres de amor, reconquista, limpias), iconografía esotérica, descripciones persuasivas |
| Página Principal | Testimonios            | Videos testimoniales en bucle al estar visibles, casos de éxito reales, elementos de credibilidad               |
| Página Principal | Formulario de Contacto | Campos optimizados para captura de leads, integración con WhatsApp API, validación en tiempo real               |
| Página Principal | Sección Sobre Nosotros | Credenciales del curandero, experiencia, elementos de confianza                                                 |
| Página Principal | Footer                 | Información de contacto, enlaces legales, elementos de confianza adicionales                                    |

## 3. Proceso Principal

Flujo principal del usuario:

1. El visitante llega a la página principal a través de búsquedas orgánicas o campañas pagadas
2. Visualiza el hero section con video impactante y mensaje principal
3. Navega por las secciones de servicios y testimonios
4. Los videos se reproducen automáticamente en bucle cuando están visibles en pantalla
5. Completa el formulario de contacto con sus datos y necesidades específicas
6. El formulario se conecta automáticamente con WhatsApp API para contacto inmediato
7. Recibe confirmación y es redirigido a WhatsApp para continuar la conversación

```mermaid
graph TD
    A[Llegada a la Página] --> B[Hero Section con Video]
    B --> C[Navegación por Servicios]
    C --> D[Visualización de Testimonios]
    D --> E[Formulario de Contacto]
    E --> F[Integración WhatsApp]
    F --> G[Conversación Directa]
```

## 4. Diseño de Interfaz de Usuario

### 4.1 Estilo de Diseño

* **Colores primarios**: Negro profundo (#000000), Blanco puro (#FFFFFF)

* **Colores secundarios**: Dorado místico (#FFD700), Púrpura profundo (#4B0082)

* **Estilo de botones**: Bordes dorados brillantes, efectos hover místicos, sombras suaves

* **Fuentes**: Fuentes esotéricas como "Enchanted Land", "Mystical", "Gothic" (evitar Cinzel)

* **Tamaños de fuente preferidos**: H1: 48px, H2: 36px, H3: 24px, Texto: 16px

* **Estilo de layout**: Diseño de una sola página con scroll fluido, secciones full-width

* **Iconografía**: Símbolos místicos, lunas, estrellas, pentagramas, velas, cristales

### 4.2 Resumen de Diseño de Página

| Nombre de Página | Nombre del Módulo    | Elementos de UI                                                                                                                |
| ---------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Página Principal | Hero Section         | Video de fondo en bucle, overlay oscuro semitransparente, título con bordes dorados brillantes, botón CTA con efectos místicos |
| Página Principal | Sección de Servicios | Tarjetas con bordes dorados, iconos esotéricos, fondos negros con gradientes sutiles                                           |
| Página Principal | Testimonios          | Videos en contenedores con marcos dorados, nombres con fuentes místicas, estrellas doradas                                     |
| Página Principal | Formulario           | Campos con bordes blancos brillantes, placeholders en texto blanco, botón de envío con efectos mágicos                         |

### 4.3 Responsividad

Diseño mobile-first con adaptación completa para desktop. Optimización táctil para dispositivos móviles, videos optimizados para diferentes tamaños de pantalla, formulario adaptativo para facilitar la conversión en móviles.
