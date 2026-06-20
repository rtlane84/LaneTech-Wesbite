import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { FaFacebook } from "react-icons/fa";

function LaneTechLogo() {
  return (
    <svg width="40" height="36" viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M20 2L6 26H34L20 2Z" fill="white" opacity="0.15" />
      <path d="M6 26L20 6L34 26" stroke="white" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
      <path d="M1 32L12 16L20 26L28 16L39 32" stroke="white" strokeWidth="2.5" strokeLinejoin="round" fill="none" opacity="0.6" />
      <path d="M14 10 Q20 4 26 10" stroke="#3b82f6" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M11 13 Q20 1 29 13" stroke="#3b82f6" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export default function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(228,45%,7%)] border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3 group" data-testid="link-logo">
          <LaneTechLogo />
          <span className="font-display font-bold text-xl tracking-tight text-white">
            LANE<span className="text-blue-400">TECH</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`link-nav-${link.label.toLowerCase()}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="w-px h-5 bg-white/20 mx-3" />

          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/60 hover:text-blue-400 transition-colors p-2"
            aria-label="Follow us on Facebook"
            data-testid="link-facebook"
          >
            <FaFacebook className="w-5 h-5" />
          </a>

          <Link href="/contact" data-testid="button-request-service-nav">
            <button className="ml-2 px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-full transition-colors">
              Request Service
            </button>
          </Link>
        </nav>

        <button
          className="md:hidden p-2 text-white/70 hover:text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[hsl(228,45%,9%)] border-t border-white/10 flex flex-col py-2">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`px-6 py-4 text-base font-medium border-b border-white/5 ${
                  isActive ? "text-white bg-white/10" : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="flex items-center justify-between px-6 py-4">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-blue-400 font-medium text-sm"
            >
              <FaFacebook className="w-5 h-5" />
              <span>Facebook</span>
            </a>
          </div>
          <div className="px-6 pb-4">
            <Link href="/contact" onClick={closeMenu}>
              <button className="w-full px-5 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full transition-colors">
                Request Service
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
