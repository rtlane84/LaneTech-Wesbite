import React from "react";
import { Link } from "wouter";
import { FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12 md:py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                LANE<span className="text-accent">TECH</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A trusted local partner bringing modern technology to the small towns, farms, and rural businesses of West Virginia. The people who actually show up.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1877F2] transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Home</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">All Services</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Contact & Support</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-display font-bold text-lg mb-6">Services</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Network & Internet</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">IT Support & Managed</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Security Systems</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Smart Home Automation</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Web Design & Dev</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Phone & Communications</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Lanetech Solutions. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-2">
            Based in West Virginia
          </p>
        </div>
      </div>
    </footer>
  );
}
