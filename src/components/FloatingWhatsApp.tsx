import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/brandConfig';
import { PageView } from '../data/catalog';

interface FloatingWhatsAppProps {
  activeView: PageView;
}

const CONTEXT_MESSAGES: Record<PageView, string> = {
  home: 'Hello MUMTAS, I would love to enquire about your Culinary, Beauty, or Lip Studio services.',
  culinary: 'Hello MUMTAS Culinary, I would like to place a cake or catering order.',
  beauty: 'Hello MUMTAS Beauty, I would like to book a makeup artistry session.',
  'lip-studio': 'Hello MUMTAS Lip Studio, I have an enquiry about your lip care collection.',
  contact: 'Hello MUMTAS Concierge, I would love to speak with customer support.',
};

export function FloatingWhatsApp({ activeView }: FloatingWhatsAppProps) {
  const url = buildWhatsAppUrl(CONTEXT_MESSAGES[activeView]);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MUMTAS on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 bg-[#2C1B16] text-[#FAF6F1] hover:bg-[#422A23] border border-[#B5925B]/45 shadow-lg rounded-sm transition-transform duration-200 hover:-translate-y-0.5 min-h-[44px]"
    >
      <MessageCircle className="w-4 h-4 text-[#E8CFCB] shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide whitespace-nowrap">
        WhatsApp Concierge
      </span>
    </a>
  );
}
