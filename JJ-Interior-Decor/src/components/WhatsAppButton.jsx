import { MessageCircle } from "lucide-react";
import { whatsapp } from "../lib/site";
export default function WhatsAppButton({ children = "WhatsApp Us", className = "" }) {
  return <a href={whatsapp()} target="_blank" rel="noreferrer" className={`wa-button ${className}`}><MessageCircle size={15}/>{children}</a>;
}
