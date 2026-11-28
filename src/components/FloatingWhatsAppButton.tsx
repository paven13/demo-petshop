import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppLink } from '../utils/contact';

export const FloatingWhatsAppButton: React.FC = () => {
  const whatsappUrl = getGeneralWhatsAppLink();

  if (!whatsappUrl) {
    return null;
  }

  return (
    <aside
      className="floating-whatsapp-container"
      aria-label="Floating WhatsApp Contact"
    >
      <span className="floating-whatsapp-tooltip" id="wa-tooltip">
        Chat with us on WhatsApp 🐾
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-describedby="wa-tooltip"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="floating-whatsapp-pulse" aria-hidden="true" />
        <MessageCircle size={32} />
      </a>
    </aside>
  );
};
