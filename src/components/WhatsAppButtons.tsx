import { MessageCircle } from 'lucide-react';

const WhatsAppButtons = () => {
  const handleChat = () => {
    window.open('https://api.whatsapp.com/send?phone=19142090428&text=Necesito%20ayuda%20con%20el%20maestro/a', '_blank');
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Botón de Chat WhatsApp con texto */}
      <button
        onClick={handleChat}
        className="group flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 border border-green-400 hover:border-green-300"
        title="Chat por WhatsApp"
        aria-label="Chat por WhatsApp"
      >
        <MessageCircle size={20} className="group-hover:animate-pulse" />
        <span className="font-special text-sm font-light hidden sm:block">
          Clic para chatear
        </span>
        <span className="font-special text-xs font-light block sm:hidden">
          Chat
        </span>
      </button>
    </div>
  );
};

export default WhatsAppButtons;