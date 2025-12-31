import { CONTENT } from "@/lib/content";
import { Twitter, Youtube, Facebook, MessageSquare } from "lucide-react";
import Logo from "@/assets/logo.png";

export default function Footer() {
  const getIcon = (label: string) => {
    switch (label.toLowerCase()) {
      case "twitter": return <Twitter size={20} />;
      case "youtube": return <Youtube size={20} />;
      case "facebook": return <Facebook size={20} />;
      case "reddit": return <MessageSquare size={20} />;
      default: return null;
    }
  };

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src={Logo} alt="WebDashcam Logo" className="w-8 h-8 object-contain" />
            <span className="font-bold text-lg">{CONTENT.header.logo}</span>
          </div>
          
          {/* Social Links */}
          <div className="flex items-center gap-6">
            {CONTENT.footer.links.map((link) => (
              <a 
                key={link.label} 
                href={link.href}
                target="_blank"
                rel="noreferrer" 
                className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                aria-label={link.label}
              >
                {getIcon(link.label)}
                <span className="hidden sm:inline text-sm font-medium">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="text-sm text-muted-foreground">
              {CONTENT.footer.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}
