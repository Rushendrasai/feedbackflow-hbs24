import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "https://hubcity.net" },
  { label: "Other Tools", href: "https://hubcity.net/businesstools.html" },
  { label: "Crypto Tools", href: "https://hubcity.net/cryptotools.html" },
  { label: "Contact Us", href: "https://hubcity.net/contacthubcity.html" },
];

function AdBanner({
  src,
  href,
  label,
}: { src: string; href: string; label: string }) {
  return (
    <div className="w-full bg-muted/40 py-2 flex justify-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="block w-full max-w-[960px] mx-auto px-4"
        data-ocid="ad_banner"
      >
        <img
          src={src}
          alt={label}
          className="w-full object-cover rounded-lg"
          style={{ maxHeight: "200px", maxWidth: "960px" }}
          loading="lazy"
        />
      </a>
    </div>
  );
}

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* HEADER */}
      <header className="bg-card border-b border-border shadow-xs sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2 font-display font-extrabold text-xl text-primary transition-smooth hover:opacity-80"
            data-ocid="header.brand_link"
          >
            <span className="w-9 h-9 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
              <Sparkles size={18} />
            </span>
            FeedbackFlow
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-lg text-sm font-semibold text-foreground/70 hover:text-primary hover:bg-primary/5 transition-smooth"
                data-ocid={`header.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-smooth"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            data-ocid="header.mobile_menu_toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-3 rounded-lg text-sm font-semibold text-foreground/70 hover:text-primary hover:bg-primary/5 transition-smooth"
                onClick={() => setMenuOpen(false)}
                data-ocid={`header.mobile_nav_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* TOP AD BANNER */}
      <AdBanner
        src="https://adsection.tigoy.com/001.png"
        href="https://adsection.tigoy.com/ad001.html"
        label="Advertisement"
      />

      {/* MAIN CONTENT */}
      <main className="flex-1 bg-background">{children}</main>

      {/* BOTTOM AD BANNER */}
      <AdBanner
        src="https://adsection.tigoy.com/002.png"
        href="https://adsection.tigoy.com/ad002.html"
        label="Advertisement"
      />

      {/* FOOTER */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-5xl mx-auto px-4 py-5">
          {/* Footer Nav */}
          <nav
            className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-3"
            aria-label="Footer navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-muted-foreground hover:text-primary transition-smooth"
                data-ocid={`footer.nav_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          {/* Copyright */}
          <p className="text-center text-xs text-muted-foreground">
            © 2025 TIGOY.com | Hubcity.com. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
