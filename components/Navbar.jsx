"use client";
import { useState, useEffect } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FaPhone, FaEnvelope } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#programs" },
  { label: "Why SIS", href: "#why-sis" },
  { label: "News", href: "#news" },
  { label: "Faculty", href: "#faculty" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="bg-dark text-white text-sm py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <FaPhone size={12} />
              09560369408
            </span>
            <span className="flex items-center gap-2">
              <FaEnvelope size={12} />
              stratford.edu.ph
            </span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-secondary transition-colors">Student Portal</a>
            <a href="#" className="hover:text-secondary transition-colors">Parent Portal</a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-primary shadow-lg"
            : "bg-primary/90 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/images/sis.png"
              alt="SIS Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="text-white">
              <div className="font-bold text-lg leading-tight">Stratford International School</div>
              
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/90 hover:text-secondary px-3 py-2 text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              className="ml-3 bg-secondary text-dark px-5 py-2 rounded font-semibold text-sm hover:bg-secondary/90 transition-colors"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-dark border-t border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-6 py-3 text-white/90 hover:bg-primary hover:text-secondary transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="px-6 py-3">
              <a
                href="#apply"
                className="block text-center bg-secondary text-dark px-5 py-2 rounded font-semibold text-sm"
              >
                Apply Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
