import { useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import AboutSection from '@/components/AboutSection';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';
import { useLoadPersistedLeads } from '@/store/useAppStore';

export default function Home() {
  // Cargar leads persistidos al montar el componente
  useLoadPersistedLeads();

  // Optimización SEO y meta tags
  useEffect(() => {
    // Título optimizado para SEO
    document.title = 'Amarres de Amor Efectivos | Maestro Alejandro Vega | Resultados Garantizados';
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 
        'Amarres de amor efectivos con el Maestro Alejandro Vega. Más de 15 años reuniendo parejas. Resultados garantizados en 7-21 días. Consulta gratuita por WhatsApp 24/7.'
      );
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Amarres de amor efectivos con el Maestro Alejandro Vega. Más de 15 años reuniendo parejas. Resultados garantizados en 7-21 días. Consulta gratuita por WhatsApp 24/7.';
      document.head.appendChild(meta);
    }

    // Keywords meta tag
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 
        'amarre para que se enamore de mi, amarres de amor, como reconquistar a tu pareja, amarres efectivos de amor, brujeria, curanderos, limpias espirituales, maestro alejandro vega'
      );
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'amarre para que se enamore de mi, amarres de amor, como reconquistar a tu pareja, amarres efectivos de amor, brujeria, curanderos, limpias espirituales, maestro alejandro vega';
      document.head.appendChild(meta);
    }

    // Open Graph tags para redes sociales
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:title');
      meta.content = 'Amarres de Amor Efectivos | Maestro Alejandro Vega';
      document.head.appendChild(meta);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:description');
      meta.content = 'Recupera a tu amor perdido con amarres efectivos. Más de 15 años de experiencia. Resultados garantizados.';
      document.head.appendChild(meta);
    }

    // Structured data para SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Maestro Alejandro Vega - Amarres de Amor",
      "description": "Curandero especialista en amarres de amor efectivos con más de 15 años de experiencia",
      "url": window.location.origin,
      "telephone": "+52-55-1234-5678",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Veracruz",
        "addressCountry": "MX"
      },
      "openingHours": "Mo-Su 00:00-23:59",
      "priceRange": "$$",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "500"
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      // Cleanup al desmontar
      const scripts = document.querySelectorAll('script[type="application/ld+json"]');
      scripts.forEach(script => script.remove());
    };
  }, []);

  return (
    <div className="min-h-screen bg-mystic-black">
      {/* Hero Section - Primera impresión crucial */}
      <HeroSection />
      
      {/* Services Section - Mostrar ofertas inmediatamente */}
      <ServicesSection />
      
      {/* Testimonials Section - Prueba social */}
      <TestimonialsSection />
      
      {/* About Section - Credibilidad */}
      <AboutSection />
      
      {/* Contact Form - Call to action principal */}
      <ContactForm />
      
      {/* Footer - Información adicional y confianza */}
      <Footer />
    </div>
  );
}