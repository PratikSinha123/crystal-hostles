import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { properties, leadership } from "../data";

export function meta({ params }: { params: { slug?: string } }) {
  const property = properties.find(p => p.slug === params.slug);
  if (!property) return [{ title: "Property Not Found | Crystal Hostels" }];

  const title = `${property.name} — ${property.type} in Dehradun | Crystal Hostels Near UPES`;
  const description = `${property.name} by Crystal Hostels — ${property.description} Located near UPES campus, Dehradun. Admissions open!`;
  const url = `https://crystalhostles.in/properties/${property.slug}`;
  const image = `https://crystalhostles.in${property.image}`;

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: `${property.name}, ${property.type} Dehradun, hostel near UPES, ${property.slug} hostel, student hostel Dehradun, Crystal Hostels ${property.name}` },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Crystal Hostels" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Hostel",
        "name": property.name,
        "description": property.description,
        "url": url,
        "image": image,
        "telephone": ["+919759554445", "+919759554444"],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Near UPES Campus, Bidholi & Kandoli",
          "addressLocality": "Dehradun",
          "addressRegion": "Uttarakhand",
          "postalCode": "248007",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 30.3917,
          "longitude": 78.0789
        },
        "parentOrganization": {
          "@type": "Organization",
          "name": "Crystal Hostels",
          "url": "https://crystalhostles.in"
        }
      }
    },
  ];
}

export default function PropertyDetail() {
  const { slug } = useParams();
  const property = properties.find(p => p.slug === slug);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen || !property) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % property.gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + property.gallery.length) % property.gallery.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, property]);

  if (!property) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 bg-bg-light">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">Property Not Found</h1>
        <p className="text-gray-600 mb-8">We couldn't find the property you're looking for.</p>
        <Link to="/properties" className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-light transition-colors">
          Back to All Properties
        </Link>
      </div>
    );
  }

  const categories = ["All", ...Array.from(new Set(property.gallery.map(g => g.category)))];

  const filteredGallery = activeCategory === "All" 
    ? property.gallery 
    : property.gallery.filter(g => g.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-bg-light min-h-screen">
      
      {/* ─────────────────────────────────────────────────────────────
          1. HERO & INTERACTIVE MAIN PHOTO VIEWER
         ───────────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-primary-dark via-[#4a3a2e] to-primary text-white pt-8 pb-16 px-4 sm:px-6 lg:px-8 border-b border-accent/30">
        <div className="max-w-7xl mx-auto">
          
          {/* Breadcrumb & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-xs text-cream/70">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-accent-light transition-colors">Home</Link>
              <span>/</span>
              <Link to="/properties" className="hover:text-accent-light transition-colors">Properties</Link>
              <span>/</span>
              <span className="text-accent-light font-semibold">{property.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-white/10 px-3 py-1 rounded-full text-cream font-medium text-xs">
                {property.type}
              </span>
            </div>
          </div>

          {/* Title and location */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-tight">
                {property.name} — {property.type} in Dehradun
              </h1>
              <p className="text-cream/80 text-base sm:text-lg mt-2 flex items-center gap-2">
                <span>📍</span> Near UPES Campus, Dehradun, Uttarakhand
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => openLightbox(selectedImageIndex)}
                className="bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/20 transition-all flex items-center gap-2"
              >
                <span>🔍 View Fullscreen ({property.gallery.length} Photos)</span>
              </button>
              <a
                href="tel:+919759554445"
                className="bg-accent hover:bg-accent-dark text-primary-dark text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg transition-all"
              >
                📞 Call Admissions
              </a>
            </div>
          </div>

          {/* Main Large Photo Display */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-accent/40 bg-black/40 h-[400px] sm:h-[520px] md:h-[600px] group">
            <img 
              src={property.gallery[selectedImageIndex]?.url || property.image} 
              alt={`${property.name} ${property.type} Dehradun - ${property.gallery[selectedImageIndex]?.title || property.name}`}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 cursor-pointer"
              onClick={() => openLightbox(selectedImageIndex)}
            />
            
            {/* Gradient & Caption Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none"></div>

            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <span className="bg-accent/90 text-primary-dark text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider mb-2 inline-block">
                  {property.gallery[selectedImageIndex]?.category || "Photo"}
                </span>
                <p className="text-xl sm:text-2xl font-serif font-bold text-white drop-shadow-md">
                  {property.gallery[selectedImageIndex]?.title}
                </p>
              </div>

              <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-xs font-semibold text-cream">
                Photo {selectedImageIndex + 1} of {property.gallery.length}
              </div>
            </div>

            {/* Prev / Next Click Arrows on Main View */}
            <button
              onClick={() => setSelectedImageIndex((prev) => (prev - 1 + property.gallery.length) % property.gallery.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-accent text-white hover:text-primary-dark rounded-full flex items-center justify-center backdrop-blur-sm transition-all border border-white/20"
              aria-label="Previous image"
            >
              ❮
            </button>
            <button
              onClick={() => setSelectedImageIndex((prev) => (prev + 1) % property.gallery.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-accent text-white hover:text-primary-dark rounded-full flex items-center justify-center backdrop-blur-sm transition-all border border-white/20"
              aria-label="Next image"
            >
              ❯
            </button>
          </div>

          {/* Thumbnail Strip Switcher */}
          <div className="mt-6 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
            {property.gallery.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`relative flex-shrink-0 w-24 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden border-2 transition-all transform ${
                  selectedImageIndex === idx 
                    ? "border-accent scale-105 shadow-lg opacity-100 ring-2 ring-accent/50" 
                    : "border-cream/20 opacity-60 hover:opacity-100"
                }`}
              >
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN CONTENT + INTERACTIVE GALLERY & DETAILS
         ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left / Main Section (8 cols) */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* About Property */}
            <section className="bg-white p-8 sm:p-10 rounded-3xl border border-cream-dark shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🏛️</span>
                <h2 className="text-3xl font-serif font-bold text-primary">About {property.name}</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed font-light">
                {property.description}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-cream-dark">
                <div className="bg-cream p-4 rounded-2xl border border-cream-dark">
                  <span className="text-xs text-gray-500 uppercase font-bold block">Distance to UPES</span>
                  <span className="text-base font-bold text-primary">~100 - 300 Meters</span>
                </div>
                <div className="bg-cream p-4 rounded-2xl border border-cream-dark">
                  <span className="text-xs text-gray-500 uppercase font-bold block">Meal Plan</span>
                  <span className="text-base font-bold text-primary">4-Time Gourmet</span>
                </div>
                <div className="bg-cream p-4 rounded-2xl border border-cream-dark">
                  <span className="text-xs text-gray-500 uppercase font-bold block">Security</span>
                  <span className="text-base font-bold text-primary">24/7 CCTV & Warden</span>
                </div>
              </div>
            </section>

            {/* ─────────────────────────────────────────────────────────────
                FULL INTERACTIVE PHOTO GALLERY WITH CATEGORY FILTERS
               ───────────────────────────────────────────────────────────── */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-1">
                    Visual Showcase
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-primary">
                    Interactive Photo Gallery
                  </h2>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                        activeCategory === cat
                          ? "bg-primary text-white shadow"
                          : "bg-white text-gray-600 border border-cream-dark hover:border-accent"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredGallery.map((photo, idx) => {
                  const globalIndex = property.gallery.findIndex(g => g.url === photo.url);
                  return (
                    <div
                      key={idx}
                      onClick={() => openLightbox(globalIndex !== -1 ? globalIndex : idx)}
                      className="group relative h-64 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-cream-dark cursor-pointer bg-cream"
                    >
                      <img 
                        src={photo.url} 
                        alt={`${property.name} Dehradun - ${photo.title}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                      
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                        <span className="self-end bg-accent text-primary-dark text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
                          {photo.category}
                        </span>
                        <div>
                          <h3 className="text-white font-serif font-bold text-base leading-snug">
                            {photo.title}
                          </h3>
                          <span className="text-accent-light text-xs font-medium mt-1 inline-flex items-center gap-1">
                            <span>Click for full view</span> 🔍
                          </span>
                        </div>
                      </div>

                      <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-lg text-[11px] font-semibold text-white/90">
                        Photo {globalIndex + 1}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Room Types & Living Options (Zero Pricing) */}
            <section className="space-y-6">
              <div>
                <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-1">
                  Living Options
                </span>
                <h2 className="text-3xl font-serif font-bold text-primary">
                  Available Room Types & Options
                </h2>
              </div>

              <div className="grid gap-6">
                {property.roomTypes.map((room, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white p-7 rounded-3xl border border-cream-dark shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-accent/50 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="text-2xl font-serif font-bold text-primary">{room.name}</h3>
                        {room.occupancy && (
                          <span className="bg-accent/20 text-accent-dark text-xs font-bold px-3 py-1 rounded-full">
                            👤 {room.occupancy}
                          </span>
                        )}
                      </div>
                      {room.details && (
                        <p className="text-gray-600 text-sm leading-relaxed max-w-xl">
                          {room.details}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-3 pt-2 text-xs text-gray-500">
                        <span>✨ AC Included</span>
                        <span>•</span>
                        <span>📚 Study Desk</span>
                        <span>•</span>
                        <span>🚿 Attached Washroom</span>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <a
                        href="#inquire-form"
                        className="inline-block bg-primary hover:bg-primary-light text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors shadow"
                      >
                        Inquire Availability
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Amenities Grid */}
            <section className="bg-white p-8 sm:p-10 rounded-3xl border border-cream-dark shadow-sm space-y-6">
              <h2 className="text-3xl font-serif font-bold text-primary">Included Amenities & Services</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center text-gray-700 bg-cream p-4 rounded-2xl border border-cream-dark">
                    <span className="text-accent font-bold mr-3 text-lg">✓</span>
                    <span className="text-sm font-semibold">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Related Hostels in Dehradun */}
            <section className="mt-16 mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-8">Other Hostels in Dehradun Near UPES</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {properties.filter(p => p.slug !== property.slug).map((p) => (
                  <Link key={p.slug} to={`/properties/${p.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-beige/50 shadow-sm hover:shadow-lg transition-all">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={p.image} alt={`${p.name} - ${p.type} near UPES Dehradun`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-serif font-bold text-primary text-sm">{p.name}</h3>
                      <p className="text-xs text-taupe mt-1">{p.type} • Dehradun</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Direct Leadership Guarantee */}
            <section className="bg-gradient-to-br from-primary-dark to-primary text-white p-8 sm:p-10 rounded-3xl border border-accent/40 shadow-xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                <img 
                  src="/images/father-son-family.jpg" 
                  alt="Crystal Hostels Dehradun - Founded by Mr. Inderpal Singh"
                  className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-2xl border-2 border-accent shadow-lg flex-shrink-0"
                />
                <div className="space-y-2">
                  <span className="text-accent-light text-xs uppercase font-bold tracking-wider">
                    Direct Family Management
                  </span>
                  <h2 className="text-2xl font-serif font-bold text-white">
                    Personalized Care & Uncompromising Security
                  </h2>
                  <p className="text-sm text-cream/90 font-light leading-relaxed">
                    Under the visionary guidance of <strong>{leadership.founder.name}</strong> and Managing Director <strong>{leadership.son.name}</strong>, every resident at {property.name} receives immediate attention, nutritious home-style food, and round-the-clock safety.
                  </p>
                </div>
              </div>
            </section>

          </div>

          {/* Right / Sticky Sidebar (4 cols) */}
          <div className="lg:col-span-4">
            <div id="inquire-form" className="bg-white p-8 rounded-3xl shadow-xl border border-cream-dark sticky top-28 space-y-6">
              
              <div className="space-y-1">
                <span className="text-accent-dark text-xs uppercase font-bold tracking-wider">Session 2026-27</span>
                <h2 className="text-2xl font-serif font-bold text-primary">Inquire / Book a Visit</h2>
                <p className="text-xs text-gray-500">
                  Connect directly with the admissions team for <strong>{property.name}</strong>.
                </p>
              </div>

              {formSubmitted ? (
                <div className="bg-cream border border-accent text-primary p-6 rounded-2xl text-center space-y-2">
                  <div className="text-3xl">🎉</div>
                  <h4 className="font-bold text-base">Inquiry Submitted!</h4>
                  <p className="text-xs text-gray-600">Our warden and management team will call you within 30 minutes.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-bold text-accent-dark underline pt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setFormSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Student Name</label>
                    <input 
                      type="text" 
                      required 
                      className="w-full px-4 py-2.5 border border-beige rounded-xl focus:ring-2 focus:ring-accent outline-none bg-cream text-sm" 
                      placeholder="e.g. Yash Sharma" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Contact Number</label>
                    <input 
                      type="tel" 
                      required 
                      className="w-full px-4 py-2.5 border border-beige rounded-xl focus:ring-2 focus:ring-accent outline-none bg-cream text-sm" 
                      placeholder="+91 98765 43210" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">University / Department</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2.5 border border-beige rounded-xl focus:ring-2 focus:ring-accent outline-none bg-cream text-sm" 
                      placeholder="e.g. UPES Bidholi / Kandoli" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">Preferred Room</label>
                    <select className="w-full px-4 py-2.5 border border-beige rounded-xl focus:ring-2 focus:ring-accent outline-none bg-cream text-sm">
                      {property.roomTypes.map((r, i) => (
                        <option key={i} value={r.name}>{r.name} ({r.occupancy || "Standard"})</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full bg-accent hover:bg-accent-dark text-primary-dark font-bold py-3.5 rounded-xl transition-all shadow-md text-sm mt-2 transform hover:-translate-y-0.5"
                  >
                    Send Admission Request
                  </button>
                </form>
              )}

              {/* Direct Help & WhatsApp */}
              <div className="pt-6 border-t border-cream-dark space-y-3 text-center">
                <span className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold block">
                  Direct Admission Helpline
                </span>
                
                <div className="space-y-1">
                  <a 
                    href="tel:+919759554445" 
                    className="block font-bold text-primary hover:text-accent-dark text-lg transition-colors"
                  >
                    +91 97595 54445
                  </a>
                  <a 
                    href="tel:+919759554444" 
                    className="block font-semibold text-gray-600 hover:text-primary text-sm transition-colors"
                  >
                    +91 97595 54444
                  </a>
                </div>

                <div className="pt-2">
                  <a 
                    href={leadership.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-accent-dark font-bold hover:underline"
                  >
                    <span>Follow @crystal_hostels on Instagram</span> ↗
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. FULL-SCREEN LIGHTBOX MODAL
         ───────────────────────────────────────────────────────────── */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 animate-fadeIn">
          {/* Lightbox Header */}
          <div className="flex items-center justify-between text-white z-10">
            <div>
              <span className="text-xs text-accent-light uppercase tracking-wider font-bold">
                {property.name} • {property.gallery[lightboxIndex]?.category}
              </span>
              <h4 className="text-lg sm:text-2xl font-serif font-bold text-white mt-0.5">
                {property.gallery[lightboxIndex]?.title}
              </h4>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-cream/70">
                {lightboxIndex + 1} / {property.gallery.length}
              </span>
              <button
                onClick={() => setLightboxOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent hover:text-primary-dark text-white flex items-center justify-center text-xl font-bold transition-all"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Lightbox Center Image with Next/Prev Controls */}
          <div className="relative flex-grow flex items-center justify-center my-4 overflow-hidden">
            <button
              onClick={() => setLightboxIndex((prev) => (prev - 1 + property.gallery.length) % property.gallery.length)}
              className="absolute left-2 sm:left-6 z-20 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-black/60 hover:bg-accent text-white hover:text-primary-dark flex items-center justify-center text-2xl font-bold backdrop-blur-sm transition-all border border-white/20"
              aria-label="Previous photo"
            >
              ❮
            </button>

            <img
              src={property.gallery[lightboxIndex]?.url}
              alt={property.gallery[lightboxIndex]?.title}
              className="max-h-[75vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl transition-all duration-300"
            />

            <button
              onClick={() => setLightboxIndex((prev) => (prev + 1) % property.gallery.length)}
              className="absolute right-2 sm:right-6 z-20 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-black/60 hover:bg-accent text-white hover:text-primary-dark flex items-center justify-center text-2xl font-bold backdrop-blur-sm transition-all border border-white/20"
              aria-label="Next photo"
            >
              ❯
            </button>
          </div>

          {/* Lightbox Footer Thumbnail Navigation */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 z-10 max-w-4xl mx-auto">
            {property.gallery.map((g, idx) => (
              <button
                key={idx}
                onClick={() => setLightboxIndex(idx)}
                className={`relative flex-shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  lightboxIndex === idx ? "border-accent scale-110 ring-2 ring-accent" : "border-white/20 opacity-50 hover:opacity-90"
                }`}
              >
                <img src={g.url} alt={g.title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}
