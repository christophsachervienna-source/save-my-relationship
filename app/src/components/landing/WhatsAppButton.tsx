import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { WHATSAPP_URL } from "@/lib/constants";

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground pl-5 pr-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 group"
      aria-label="Sofort-Hilfe auf WhatsApp"
      onClick={() => trackEvent("cta_whatsapp")}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-urgent opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-urgent" />
      </span>
      <span className="font-body text-sm font-medium">WhatsApp Sofort-Hilfe</span>
      <div className="w-9 h-9 bg-gold/20 rounded-full flex items-center justify-center group-hover:bg-gold/30 transition-colors">
        <MessageCircle className="w-5 h-5 text-gold" />
      </div>
    </a>
  );
};

export default WhatsAppButton;
