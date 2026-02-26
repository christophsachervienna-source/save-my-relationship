import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_NUMBER = "4367762037179";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hallo Christoph, ich bin gerade in einer schwierigen Situation mit meiner Beziehung und brauche Hilfe."
);

const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground pl-5 pr-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 group"
      aria-label="Sofort-Hilfe auf WhatsApp"
      onClick={() => trackEvent("cta_whatsapp")}
    >
      <span className="font-body text-sm font-medium">WhatsApp Sofort-Hilfe</span>
      <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center group-hover:bg-gold/30 transition-colors">
        <MessageCircle className="w-5 h-5 text-gold" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
