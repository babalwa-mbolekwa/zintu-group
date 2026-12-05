import { MessageCircle } from "lucide-react";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

/** Floating WhatsApp button. Hidden until a WhatsApp number is added in Company details. */
export async function WhatsAppButton({ message = "Hi Zintu Group, I'd like to find out more about…" }: { message?: string }) {
  const s = await getSettings();
  const href = whatsappLink(s.whatsappNumber, message);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-semibold text-white shadow-lg hover:brightness-95"
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}
