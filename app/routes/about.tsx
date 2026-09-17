import { Link } from "react-router";
import { leadership, properties } from "../data";

export function meta() {
  return [
    { title: "About Us | Crystal Hostels Dehradun — 16+ Years of Trust & Leadership" },
    { name: "description", content: "Meet Mr. Inderpal Singh (Founder) & Jasleen Singh (Managing Director) — the leadership behind Dehradun's most trusted student hostels near UPES. 16+ years of excellence in luxury student living." },
    { name: "keywords", content: "Crystal Hostels founder, Inderpal Singh, Jasleen Singh, hostel leadership Dehradun, about Crystal Hostels, student hostel Dehradun history" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Crystal Hostels" },
    { property: "og:title", content: "About Us | Crystal Hostels Dehradun — 16+ Years of Trust" },
    { property: "og:description", content: "Meet the leadership behind Dehradun's most trusted student hostels near UPES. 16+ years of excellence." },
    { property: "og:url", content: "https://crystalhostles.in/about" },
    { property: "og:image", content: "https://crystalhostles.in/images/founder-inderpal-singh.jpg" },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "About Us | Crystal Hostels Dehradun" },
    { name: "twitter:description", content: "Meet the leadership behind Dehradun's most trusted student hostels near UPES." },
    { name: "twitter:image", content: "https://crystalhostles.in/images/founder-inderpal-singh.jpg" },
  ];
}

export default function About() {
  return (
    <div className="bg-bg-light min-h-screen pt-10 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-2">Our Heritage & Leadership</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">About Crystal Hostels Dehradun — 16+ Years of Student Living Excellence</h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 font-light max-w-2xl mx-auto">
            16 years of vision, dedication, and building Dehradun's premier luxury student residences — the most trusted student hostels in Dehradun near UPES campus.
          </p>
        </div>

        {/* 1. Founder Spotlight */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-cream-dark mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            <div className="lg:col-span-5 bg-gradient-to-br from-primary-dark via-primary to-[#2c2017] p-8 sm:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="relative mb-6 group">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-accent to-accent-light rounded-3xl blur opacity-75"></div>
                <img 
                  src={leadership.founder.image} 
                  alt={`${leadership.founder.name} - Founder of Crystal Hostels Dehradun`}
                  className="relative w-64 h-80 object-cover object-top rounded-2xl shadow-2xl border-2 border-accent"
                />
              </div>
              <div className="inline-block bg-accent/20 border border-accent/50 text-accent-light px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                Founder & Visionary
              </div>
              <h2 className="text-3xl font-serif font-bold text-white mb-1">{leadership.founder.name}</h2>
              <span className="text-accent text-sm font-semibold">16 Years of Vision & Legacy</span>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-6">
              <div className="space-y-4 text-gray-700 leading-relaxed text-base md:text-lg">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                  The Man Behind The Mission
                </h3>
                <p>
                  16 years ago, <strong>Mr. Inderpal Singh</strong> recognized a vital need in Dehradun's burgeoning student hub: students traveling far from their homes needed a haven that prioritized safety, unmatched comfort, and a true family environment.
                </p>
                <p>
                  With relentless determination, heartfelt hospitality, and steadfast trust, he built what started as a single residence into <strong>The Crystal Hostels</strong>—now the trusted home away from home for thousands of alumni and students studying near UPES and across Dehradun.
                </p>
                
                <blockquote className="bg-cream p-6 rounded-2xl border-l-4 border-accent italic text-primary font-serif text-lg">
                  "{leadership.founder.quote}"
                  <span className="block mt-2 not-italic text-xs font-bold uppercase tracking-wider text-accent-dark">
                    — {leadership.founder.name}, Founder
                  </span>
                </blockquote>
              </div>
            </div>

          </div>
        </div>

        {/* 2. Next Generation Leadership (Son Jasleen Singh & Aman Kaur) */}
        <div className="bg-gradient-to-br from-primary via-[#4a3a2e] to-primary-dark text-white rounded-3xl shadow-2xl p-8 sm:p-12 mb-16 border border-accent/30">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-accent-light text-xs font-bold uppercase tracking-widest block mb-2">Continuing the Excellence</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">Next-Generation Leadership</h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            
            {/* Jasleen Singh */}
            <div className="bg-black/30 backdrop-blur-sm p-8 rounded-2xl border border-cream/15 flex flex-col justify-between space-y-6">
              <div className="flex items-center gap-5">
                <img 
                  src={leadership.son.image} 
                  alt="Jasleen Singh - Managing Director of Crystal Hostels Dehradun"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-cover object-top rounded-2xl border-2 border-accent shadow-md"
                />
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white">{leadership.son.name}</h3>
                  <p className="text-xs text-accent-light font-semibold mb-2">{leadership.son.role}</p>
                  <a 
                    href={leadership.son.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-cream/80 hover:text-white underline font-medium"
                  >
                    <span>{leadership.son.instagramHandle}</span> ↗
                  </a>
                </div>
              </div>
              <p className="text-sm text-cream/90 font-light leading-relaxed">
                {leadership.son.bio} spearheading modern architectural expansions, high-tech amenities like the Private Dolby Cinema at Crystal Elemento, and unmatched student hospitality.
              </p>
            </div>

            {/* Aman Kaur */}
            <div className="bg-black/30 backdrop-blur-sm p-8 rounded-2xl border border-cream/15 flex flex-col justify-between space-y-6">
              <div className="flex items-center gap-5">
                <img 
                  src={leadership.coDirector.image} 
                  alt="Aman Kaur - Director of Operations at Crystal Hostels Dehradun"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-cover object-top rounded-2xl border-2 border-accent shadow-md"
                />
                <div>
                  <h3 className="text-2xl font-serif font-bold text-white">{leadership.coDirector.name}</h3>
                  <p className="text-xs text-accent-light font-semibold mb-2">{leadership.coDirector.role}</p>
                  <a 
                    href={leadership.coDirector.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-cream/80 hover:text-white underline font-medium"
                  >
                    <span>{leadership.coDirector.instagramHandle}</span> ↗
                  </a>
                </div>
              </div>
              <p className="text-sm text-cream/90 font-light leading-relaxed">
                {leadership.coDirector.bio} ensuring female student security, hygienic dining environments, and creating an empathetic, caring home environment.
              </p>
            </div>

          </div>
        </div>

        {/* 3. Core Pillars */}
        <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-cream-dark mb-16">
          <h2 className="text-3xl font-serif font-bold text-primary text-center mb-10">Our Core Pillars</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-cream rounded-2xl border border-cream-dark">
              <div className="w-14 h-14 bg-accent/20 text-accent-dark rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🛡️
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Uncompromising Safety</h3>
              <p className="text-sm text-gray-600">Round-the-clock CCTV, biometric security, verified warden oversight, and high-standard protocols.</p>
            </div>

            <div className="p-6 bg-cream rounded-2xl border border-cream-dark">
              <div className="w-14 h-14 bg-accent/20 text-accent-dark rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🍲
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Nutritious Dining</h3>
              <p className="text-sm text-gray-600">Pure, hygienic, and wholesome 4-time meals crafted with fresh ingredients to nourish mind and body.</p>
            </div>

            <div className="p-6 bg-cream rounded-2xl border border-cream-dark">
              <div className="w-14 h-14 bg-accent/20 text-accent-dark rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                ✨
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Luxury Comfort</h3>
              <p className="text-sm text-gray-600">Ergonomic study suites, private balconies, climate-controlled AC rooms, and private entertainment lounges.</p>
            </div>
          </div>
        </div>

        <div className="text-center py-8 mb-8">
          <p className="text-taupe mb-4">Explore our luxury student hostels in Dehradun near UPES campus</p>
          <Link to="/properties" className="inline-block bg-accent hover:bg-accent-dark text-primary-dark text-sm uppercase tracking-wider font-bold px-8 py-3 rounded-full shadow transition-all transform hover:scale-105">
            View All Hostels
          </Link>
        </div>

        {/* 4. Connect with Us on Instagram & Visit */}
        <div className="text-center bg-cream-dark p-10 rounded-3xl border border-beige space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
            Connect With Our Leadership
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-sm md:text-base">
            Follow our vibrant community, hostel events, student celebrations, and live tours on Instagram.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={leadership.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 text-white font-bold px-6 py-3 rounded-xl shadow transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2 text-sm"
            >
              <span>Follow @crystal_hostels</span> ↗
            </a>
            <Link
              to="/contact"
              className="bg-primary hover:bg-primary-light text-white font-bold px-6 py-3 rounded-xl shadow transition-all text-sm"
            >
              Contact for Admissions
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
