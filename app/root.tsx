import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  Link,
  useLocation
} from "react-router";
import { useState } from "react";

import type { LinksFunction } from "react-router";
import { leadership } from "./data";
import "./app.css";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "About & Leadership", path: "/about" },
    { name: "Contact & Admissions", path: "/contact" },
  ];

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3d2e22" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="keywords" content="hostels in Dehradun, hostel near UPES, student hostel Dehradun, girls hostel Dehradun, boys hostel Dehradun, luxury hostel Dehradun, PG in Dehradun, hostel near UPES Bidholi, hostel near UPES Kandoli, Crystal Hostels, Crystal Grand, Crystal Elemento, Crystal King, Crystal Queen, Crystal Castle, student accommodation Dehradun, best hostel Dehradun, paying guest Dehradun" />
        <meta name="author" content="Crystal Hostels" />
        <meta name="geo.region" content="IN-UK" />
        <meta name="geo.placename" content="Dehradun, Uttarakhand" />
        <meta name="geo.position" content="30.3917;78.0789" />
        <meta name="ICBM" content="30.3917, 78.0789" />
        <link rel="canonical" href={`https://crystalhostles.in${location.pathname}`} />
        <Meta />
        <Links />
      </head>
      <body className="flex flex-col min-h-screen">
        
        {/* Top Notification Bar */}
        <div className="bg-primary-dark text-accent-light text-[11px] sm:text-xs py-2 px-4 text-center border-b border-accent/20 flex flex-wrap items-center justify-center gap-3">
          <span className="font-semibold">🏛️ 16+ Years of Trust & Luxury Student Living in Dehradun</span>
          <span className="hidden sm:inline text-cream/40">•</span>
          <a 
            href={leadership.instagram} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:underline font-bold flex items-center gap-1 text-white"
          >
            <span>Instagram: @crystal_hostels</span> ↗
          </a>
          <span className="hidden sm:inline text-cream/40">•</span>
          <a href="tel:+919759554445" className="hover:underline font-semibold text-accent-light">
            Helpline: +91 97595 54445
          </a>
        </div>

        {/* Navbar */}
        <header className="bg-warm-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-beige/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="text-2xl font-serif font-bold text-primary flex items-center gap-3">
                  <img 
                    src="/images/crystal-logo.jpg" 
                    alt="Crystal Hostels - Luxury Student Hostels in Dehradun" 
                    className="w-12 h-12 rounded-full object-cover border border-accent/40 shadow-sm"
                  />
                  <div className="flex flex-col">
                    <span className="leading-none">Crystal Hostels</span>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-taupe font-sans font-semibold mt-1">
                      Luxury Living • Dehradun
                    </span>
                  </div>
                </Link>
              </div>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center space-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`transition-colors duration-200 hover:text-accent font-medium text-xs uppercase tracking-wider ${
                      location.pathname === link.path ? "text-accent-dark font-bold border-b-2 border-accent pb-1" : "text-taupe"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}

                <Link
                  to="/contact"
                  className="bg-accent hover:bg-accent-dark text-primary-dark text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-full shadow transition-all transform hover:scale-105"
                >
                  Inquire Now
                </Link>
              </nav>

              {/* Mobile menu button */}
              <div className="md:hidden flex items-center">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-primary hover:text-accent focus:outline-none p-2"
                  aria-label="Toggle Menu"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <div className="md:hidden bg-warm-white border-t border-beige/30 shadow-xl">
              <div className="px-4 pt-3 pb-5 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-medium ${
                      location.pathname === link.path
                        ? "text-accent-dark bg-cream font-bold"
                        : "text-taupe hover:text-primary hover:bg-cream"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-center bg-accent text-primary-dark font-bold text-sm py-3 rounded-xl shadow"
                  >
                    Inquire Admissions
                  </Link>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="flex-grow flex flex-col">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-primary-dark text-cream pt-16 pb-8 border-t border-accent/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-taupe/30 pb-12">
              
              {/* Brand Col */}
              <div className="md:col-span-4 space-y-4">
                <Link to="/" className="text-2xl font-serif font-bold text-white flex items-center gap-3">
                  <img 
                    src="/images/crystal-logo.jpg" 
                    alt="Crystal Hostels - Luxury Student Hostels in Dehradun" 
                    className="w-12 h-12 rounded-full object-cover border border-accent/60 shadow"
                  />
                  <span>Crystal Hostels</span>
                </Link>
                <p className="text-beige text-sm leading-relaxed max-w-md">
                  Founded by <strong>Mr. Inderpal Singh</strong> with 16+ years of excellence, now led alongside <strong>Jasleen Singh</strong>. Providing luxury living, gourmet dining, and safe environments for students near UPES Dehradun.
                </p>
                <div className="pt-2">
                  <a
                    href={leadership.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-xs font-bold px-4 py-2 rounded-full shadow hover:opacity-90 transition-opacity"
                  >
                    <span>Follow @crystal_hostels on Instagram</span> ↗
                  </a>
                </div>
              </div>
              
              {/* Quick Links */}
              <div className="md:col-span-2">
                <h3 className="text-sm font-serif text-white font-semibold mb-4 uppercase tracking-wider">Navigation</h3>
                <ul className="space-y-2.5 text-sm">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <Link to={link.path} className="text-beige hover:text-accent transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Our Hostels */}
              <div className="md:col-span-3">
                <h3 className="text-sm font-serif text-white font-semibold mb-4 uppercase tracking-wider">Our Hostels in Dehradun</h3>
                <ul className="space-y-2.5 text-sm">
                  <li><Link to="/properties/crystal-grand" className="text-beige hover:text-accent transition-colors">Crystal Grand — Girls Hostel</Link></li>
                  <li><Link to="/properties/crystal-elemento" className="text-beige hover:text-accent transition-colors">Crystal Elemento — Girls Hostel</Link></li>
                  <li><Link to="/properties/crystal-king" className="text-beige hover:text-accent transition-colors">Crystal King — Boys Hostel</Link></li>
                  <li><Link to="/properties/crystal-queen" className="text-beige hover:text-accent transition-colors">Crystal Queen — Girls Hostel</Link></li>
                  <li><Link to="/properties/crystal-castle" className="text-beige hover:text-accent transition-colors">Crystal Castle — Boys Hostel</Link></li>
                </ul>
              </div>

              {/* Contact Information */}
              <div className="md:col-span-3 space-y-3">
                <h3 className="text-sm font-serif text-white font-semibold mb-4 uppercase tracking-wider">Admissions & Helplines</h3>
                <ul className="space-y-3 text-sm text-beige">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5">📍</span>
                    <span>Near UPES Campus, Bidholi & Kandoli,<br />Dehradun, Uttarakhand, India</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>📞</span>
                    <a href="tel:+919759554445" className="hover:text-accent font-bold text-white transition-colors">+91 97595 54445</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>📞</span>
                    <a href="tel:+919759554444" className="hover:text-accent transition-colors">+91 97595 54444</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span>📸</span>
                    <a href={leadership.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                      @crystal_hostels
                    </a>
                  </li>
                </ul>
              </div>

            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-beige/60 text-xs gap-4">
              <p>&copy; {new Date().getFullYear()} The Crystal Hostels. 16+ Years of Excellence. All rights reserved.</p>
              <p>Premium Living for UPES Dehradun Students</p>
            </div>
          </div>
        </footer>
        
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: Error }) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (error instanceof Error) {
    message = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto text-center">
      <h1 className="text-4xl font-serif font-bold mb-4">{message}</h1>
      <p className="mb-4">{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto text-left bg-gray-100 rounded">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
