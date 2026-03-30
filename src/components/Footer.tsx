import Link from "next/link";
import { Gem, Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

const LINKS = {
  Explore: [
    { href: "/costumes", label: "Costume Catalog" },
    { href: "/try-on", label: "Virtual Try-On" },
    { href: "/booking", label: "Book a Costume" },
    { href: "/map", label: "Find a Shop" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
    { href: "/policy", label: "Rental Policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(201,168,76,0.15)] bg-[#060408]">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.4)] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#c9a84c] to-[#8b1a3b] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Gem className="w-4 h-4 text-[#08050a]" strokeWidth={2.5} />
              </div>
              <span
                className="text-xl font-bold text-gradient-gold"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                KhmerWear
              </span>
            </Link>
            <p className="text-[#c8b5a0] text-sm leading-relaxed max-w-xs mb-6">
              Celebrating Cambodia's rich cultural heritage through authentic Khmer traditional costumes.
              Dress like royalty for your most memorable moments.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full glass border-gold flex items-center justify-center text-[#c9a84c] hover:bg-[rgba(201,168,76,0.15)] transition-all duration-200 hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-[#f5e6d3] font-semibold text-sm mb-4 tracking-wide uppercase">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[#c8b5a0] text-sm hover:text-[#c9a84c] transition-colors duration-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="mt-12 pt-8 border-t border-[rgba(201,168,76,0.1)] flex flex-wrap gap-6 text-sm text-[#c8b5a0]">
          <a href="mailto:hello@khmerwear.com" className="flex items-center gap-2 hover:text-[#c9a84c] transition-colors">
            <Mail className="w-4 h-4" /> hello@khmerwear.com
          </a>
          <a href="tel:+85512345678" className="flex items-center gap-2 hover:text-[#c9a84c] transition-colors">
            <Phone className="w-4 h-4" /> +855 12 345 678
          </a>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Siem Reap, Cambodia
          </span>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#c8b5a0]/60">
          <p>© {new Date().getFullYear()} KhmerWear. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/policy" className="hover:text-[#c9a84c] transition-colors">Privacy Policy</Link>
            <Link href="/policy" className="hover:text-[#c9a84c] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
