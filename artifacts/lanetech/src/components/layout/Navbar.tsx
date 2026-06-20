import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-border shadow-sm py-3"
          : "bg-white/80 backdrop-blur-sm border-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* 1. Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-display font-extrabold text-2xl tracking-tight text-primary">
            LANE<span className="text-accent">TECH</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {/* 2, 3, 4. Nav Links */}
          <Link
            href="/"
            className={`text-sm font-semibold transition-colors hover:text-primary ${
              location === "/" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Home
          </Link>
          <Link
            href="/services"
            className={`text-sm font-semibold transition-colors hover:text-primary ${
              location === "/services" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Services
          </Link>
          <Link
            href="/about"
            className={`text-sm font-semibold transition-colors hover:text-primary ${
              location === "/about" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            About
          </Link>
          
          <div className="w-px h-6 bg-border mx-2" />

          {/* 5. Facebook Icon */}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-[#1877F2] transition-colors"
            aria-label="Follow us on Facebook"
          >
            <FaFacebook className="w-5 h-5" />
          </a>

          {/* 6. Request Service Button */}
          <Link href="/contact">
            <Button className="rounded-full font-bold px-6 shadow-md hover:shadow-lg transition-shadow">
              Request Service
            </Button>
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b shadow-lg flex flex-col p-4 animate-in slide-in-from-top-2">
          <Link
            href="/"
            onClick={closeMenu}
            className={`p-4 text-base font-semibold border-b ${
              location === "/" ? "text-primary bg-primary/5" : "text-foreground"
            }`}
          >
            Home
          </Link>
          <Link
            href="/services"
            onClick={closeMenu}
            className={`p-4 text-base font-semibold border-b ${
              location === "/services" ? "text-primary bg-primary/5" : "text-foreground"
            }`}
          >
            Services
          </Link>
          <Link
            href="/about"
            onClick={closeMenu}
            className={`p-4 text-base font-semibold border-b ${
              location === "/about" ? "text-primary bg-primary/5" : "text-foreground"
            }`}
          >
            About
          </Link>
          
          <div className="flex items-center justify-between p-4 mt-2">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-[#1877F2] font-medium"
            >
              <FaFacebook className="w-5 h-5" />
              <span>Facebook</span>
            </a>
          </div>
          
          <div className="p-4 pt-2">
            <Link href="/contact" onClick={closeMenu}>
              <Button className="w-full rounded-full font-bold">
                Request Service
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
