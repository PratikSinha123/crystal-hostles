import { useRef, useState, useEffect } from "react";
import { Link } from "react-router";
import { properties, leadership } from "../data";

export function meta() {
  return [
    { title: "Crystal Hostels | Best Hostels in Dehradun Near UPES | Luxury Student Living" },
    { name: "description", content: "Crystal Hostels — Dehradun's #1 luxury student hostels near UPES. 16+ years of trust. Premium rooms, gourmet meals, 24/7 security, Wi-Fi, AC & more. Girls & boys hostels in Bidholi & Kandoli, Dehradun. Admissions open!" },
    { name: "keywords", content: "hostels in Dehradun, best hostel Dehradun, hostel near UPES, student hostel Dehradun, girls hostel Dehradun, boys hostel Dehradun, luxury hostel Dehradun, PG in Dehradun, Crystal Hostels, hostel near UPES Bidholi, hostel Kandoli Dehradun, student accommodation Dehradun, paying guest near UPES" },

    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Crystal Hostels" },
    { property: "og:title", content: "Crystal Hostels | Best Hostels in Dehradun Near UPES" },
    { property: "og:description", content: "Dehradun's #1 luxury student hostels near UPES. 16+ years of trust. Premium rooms, gourmet meals, 24/7 security. Admissions open!" },
    { property: "og:url", content: "https://crystalhostles.in/" },
    { property: "og:image", content: "https://crystalhostles.in/images/crystal-logo-highres.jpg" },
    { property: "og:image:alt", content: "Crystal Hostels — Luxury Student Living in Dehradun" },
    { property: "og:locale", content: "en_IN" },

    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Crystal Hostels | Best Hostels in Dehradun Near UPES" },
    { name: "twitter:description", content: "Dehradun's #1 luxury student hostels near UPES. 16+ years of trust. Premium rooms, gourmet meals, 24/7 security." },
    { name: "twitter:image", content: "https://crystalhostles.in/images/crystal-logo-highres.jpg" },

    // JSON-LD Structured Data — LocalBusiness + Hostel
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": ["Hostel", "LocalBusiness"],
        "name": "Crystal Hostels",
        "alternateName": "The Crystal Hostels Dehradun",
        "description": "Dehradun's premier luxury student hostels near UPES campus. 16+ years of excellence in student accommodation with premium rooms, gourmet meals, 24/7 security, Wi-Fi, and AC.",
        "url": "https://crystalhostles.in",
        "logo": "https://crystalhostles.in/images/crystal-logo-highres.jpg",
        "image": "https://crystalhostles.in/images/crystal-logo-highres.jpg",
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
        "founder": {
          "@type": "Person",
          "name": "Mr. Inderpal Singh"
        },
        "foundingDate": "2009",
        "sameAs": [
          "https://www.instagram.com/crystal_hostels/"
        ],
        "priceRange": "₹₹₹",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "amenityFeature": [
          { "@type": "LocationFeatureSpecification", "name": "Wi-Fi", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Air Conditioning", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "24/7 Security", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "CCTV Surveillance", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Biometric Access", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Gourmet Meals", "value": true },
          { "@type": "LocationFeatureSpecification", "name": "Housekeeping", "value": true }
        ],
        "areaServed": {
          "@type": "City",
          "name": "Dehradun"
        },
        "keywords": "hostels in Dehradun, hostel near UPES, student hostel Dehradun, luxury hostel, girls hostel Dehradun, boys hostel Dehradun"
      }
    },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "What are the best hostels near UPES in Dehradun?", "acceptedAnswer": { "@type": "Answer", "text": "Crystal Hostels offers 5 premium student hostels near UPES campus in Dehradun — Crystal Grand, Crystal Elemento, Crystal Queen (girls hostels in Bidholi), and Crystal King, Crystal Castle (boys hostels). All located within walking distance of UPES campus." } },
          { "@type": "Question", "name": "What amenities do Crystal Hostels in Dehradun provide?", "acceptedAnswer": { "@type": "Answer", "text": "All Crystal Hostels in Dehradun include fully furnished AC rooms, high-speed Wi-Fi, gourmet meals, 24/7 CCTV security, biometric access, daily housekeeping, study lounges, and laundry services. Crystal Elemento also features a private Dolby Atmos cinema theatre." } },
          { "@type": "Question", "name": "Are there separate girls and boys hostels near UPES Dehradun?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! Crystal Hostels operates dedicated girls hostels (Crystal Grand, Crystal Elemento, Crystal Queen) and boys hostels (Crystal King, Crystal Castle) near UPES campus in Dehradun, each with gender-specific security and management." } },
          { "@type": "Question", "name": "How far are Crystal Hostels from UPES campus in Dehradun?", "acceptedAnswer": { "@type": "Answer", "text": "Crystal Hostels are located in Bidholi and Kandoli, Dehradun — within 100 meters to 1 km of UPES campus. Crystal Elemento is the closest at just 100 meters from the UPES gate." } },
          { "@type": "Question", "name": "What is the admission process for hostels near UPES Dehradun?", "acceptedAnswer": { "@type": "Answer", "text": "Contact Crystal Hostels at +91 97595 54445 or fill out the inquiry form on our website. You can also schedule a campus visit to tour our luxury student hostels in Dehradun before booking." } }
        ]
      }
    }
  ];
}

interface InstagramPost {
  id: number;
  image: string;
  video?: string;
  title: string;
  tag: string;
  likes: string;
  type: string;
}

function InstagramPostCard({ post, instagramUrl }: { post: InstagramPost; instagramUrl: string }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().then(() => {
              setIsPlaying(true);
            }).catch(() => {
              // Browser autoplay policy handler
            });
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(card);

    return () => {
      observer.disconnect();
    };
  }, []);

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  return (
    <a
      ref={cardRef}
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex-shrink-0 w-72 sm:w-80 bg-white rounded-3xl overflow-hidden border border-cream-dark shadow-md hover:shadow-2xl transition-all duration-300 snap-start flex flex-col justify-between hover:border-accent/50"
    >
      {/* Post Video/Image with Instagram Overlays */}
      <div className="relative aspect-square overflow-hidden bg-black">
        {post.video ? (
          <video
            ref={videoRef}
            src={post.video}
            poster={post.image}
            muted
            playsInline
            loop
            preload="metadata"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30 pointer-events-none"></div>

        {/* Top Bar: Handle & Type & Audio Toggle */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-white flex items-center gap-1.5 border border-white/20">
            <span className="text-accent">💎</span>
            <span>@crystal_hostels</span>
          </div>
          
          <div className="flex items-center gap-1.5">
            {post.video && (
              <button
                type="button"
                onClick={toggleMute}
                className="bg-black/60 hover:bg-black/80 backdrop-blur-md text-white w-7 h-7 rounded-full flex items-center justify-center text-xs border border-white/20 transition-all"
                title={isMuted ? "Unmute sound" : "Mute sound"}
              >
                {isMuted ? "🔇" : "🔊"}
              </button>
            )}
            <span className="bg-gradient-to-r from-accent to-accent-light text-primary-dark text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider shadow flex items-center gap-1">
              {isPlaying && <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>}
              {post.type}
            </span>
          </div>
        </div>

        {/* Video Reel Center Watermark on Hover */}
        {post.video && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-black/60 backdrop-blur-md text-white w-12 h-12 rounded-full flex items-center justify-center text-lg border border-white/30 shadow-lg">
              {isPlaying ? "⏸" : "▶"}
            </div>
          </div>
        )}

        {/* Bottom Image Stats */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold z-10">
          <span className="bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1">
            ❤️ {post.likes}
          </span>
          <span className="bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-lg text-[11px] text-cream">
            {post.tag}
          </span>
        </div>
      </div>

      {/* Caption & Card Footer */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <p className="text-xs sm:text-sm text-gray-700 line-clamp-3 font-normal leading-relaxed mb-4">
          {post.title}
        </p>

        <div className="pt-3 border-t border-cream-dark flex items-center justify-between text-xs font-bold text-accent-dark group-hover:text-primary transition-colors">
          <span>Watch on Instagram</span>
          <span>↗</span>
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -350 });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 350 });
    }
  };

  const features = [
    { icon: "🥗", title: "Hygienic & Nutritious Meals", desc: "Freshly prepared wholesome food catering to diverse student tastes." },
    { icon: "🛡️", title: "Multi-Tier 24/7 Security", desc: "Biometric access, round-the-clock CCTV surveillance, and dedicated wardens." },
    { icon: "⚡", title: "High-Speed Optical Wi-Fi", desc: "Seamless connectivity throughout the premises for studies and leisure." },
    { icon: "🏔️", title: "Panoramic Himalayan Views", desc: "Lush green valley views and mountain-facing private balconies." },
    { icon: "🧹", title: "Daily Housekeeping & Laundry", desc: "Spotless living quarters with professional sanitization and laundry care." },
    { icon: "🏛️", title: "Modern Infrastructure", desc: "State-of-the-art architectural design, ergonomic study spaces, high-speed elevators, and premium living quarters." },
  ];

  const instagramPosts: InstagramPost[] = [
    {
      id: 1,
      image: "/images/instagram/post-rang-barse.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-friends-celebrating-with-colored-powder-at-holi-festival-41584-large.mp4",
      title: "Rang Barse 2026! 🎨 Grand Holi celebrations with music & colors across Crystal residences.",
      tag: "Celebration",
      likes: "1.2k",
      type: "Reel"
    },
    {
      id: 2,
      image: "/images/instagram/post-womens-day.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-group-of-friends-taking-a-selfie-42410-large.mp4",
      title: "Happy International Women's Day! Celebrating the vibrant energy of our female residents.",
      tag: "Community",
      likes: "980",
      type: "Reel"
    },
    {
      id: 3,
      image: "/images/instagram/post-study-hacks.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-studying-in-a-library-42407-large.mp4",
      title: "Top Study Hacks for UPES Semester Exams! High-focus quiet study pods at Crystal.",
      tag: "Campus Life",
      likes: "1.5k",
      type: "Reel"
    },
    {
      id: 4,
      image: "/images/instagram/post-happy-holi.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-friends-celebrating-with-colored-powder-at-holi-festival-41584-large.mp4",
      title: "Colors, joy & family moments! A home away from home for thousands of students.",
      tag: "Culture",
      likes: "1.1k",
      type: "Reel"
    },
    {
      id: 5,
      image: "/images/instagram/post-welcome-student.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-group-of-young-college-students-walking-outdoors-42408-large.mp4",
      title: "Welcoming our new residents to the Crystal Hostels family in Dehradun!",
      tag: "Admissions",
      likes: "850",
      type: "Reel"
    },
    {
      id: 6,
      image: "/images/instagram/post-lunch-break.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-at-a-dinner-party-42409-large.mp4",
      title: "Lunch Break at Crystal Grand! Hot, hygienic, multi-cuisine meals served fresh daily.",
      tag: "Gourmet Dining",
      likes: "1.4k",
      type: "Reel"
    },
    {
      id: 7,
      image: "/images/instagram/post-crystal-castle.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-building-exterior-41484-large.mp4",
      title: "Crystal Castle Boys Residence — 100m from UPES campus with mountain view balconies.",
      tag: "Property Spotlight",
      likes: "1.3k",
      type: "Reel"
    },
    {
      id: 8,
      image: "/images/instagram/post-admissions-open.jpg",
      video: "https://assets.mixkit.co/videos/preview/mixkit-group-of-young-college-students-walking-outdoors-42408-large.mp4",
      title: "Admissions Open for Session 2026-27! Book early to secure your preferred room layout.",
      tag: "Admissions",
      likes: "2.1k",
      type: "Reel"
    }
  ];

  const testimonials = [
    { name: "Aarav Sharma", text: "From the nutritious food to the premium infrastructure, Crystal Hostels makes living away from home completely hassle-free and luxurious.", property: "Crystal Elemento", year: "UPES 2nd Year" },
    { name: "Priya Malik", text: "As a girl coming to Dehradun for the first time, safety was my family's top concern. Crystal Queen exceeded all expectations.", property: "Crystal Queen", year: "UPES 1st Year" },
    { name: "Aditya Verma", text: "The leadership team genuinely treats every student like family. 16 years of experience shows in every small detail.", property: "Crystal Grand", year: "UPES Final Year" },
  ];

  return (
    <div className="flex-1 w-full bg-bg-light">
      
      {/* ─────────────────────────────────────────────────────────────
          1. FOUNDER & LEADERSHIP OPENING SHOWCASE (First Thing on Open)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative bg-gradient-to-b from-primary-dark via-primary to-primary-dark text-white pt-12 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-accent/30 shadow-2xl">
        {/* Ambient golden glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-accent/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Top Badge & Instagram Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-10 border-b border-cream/15 mb-12">
            <div className="flex items-center gap-3">
              <span className="bg-accent/20 border border-accent/40 text-accent-light px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wider uppercase">
                ✨ 16+ Years of Excellence & Trust
              </span>
              <span className="hidden md:inline-block text-cream/60 text-xs">
                Near UPES Campus, Dehradun
              </span>
            </div>

            <a
              href={leadership.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full shadow-lg transition-all transform hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span>Follow @crystal_hostels</span>
            </a>
          </div>

          {/* Heading */}
          <div className="text-center max-w-4xl mx-auto mb-14">
            <span className="text-accent-light text-xs md:text-sm uppercase tracking-[0.25em] font-semibold block mb-3">
              The Leadership & Legacy
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
              Luxury Student Hostels in Dehradun <span className="block text-accent">Near UPES Campus</span>
            </h1>
            <p className="mt-4 text-base sm:text-xl text-cream/90 font-light max-w-2xl mx-auto">
              Dehradun's most trusted student hostels near UPES — 16+ years of excellence in luxury student accommodation. Premium girls & boys hostels in Bidholi & Kandoli with gourmet meals, 24/7 security, Wi-Fi, and AC.
            </p>
          </div>

          {/* Dual Leadership Showcase (Owner & Son) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* 1. Founder: Mr. Inderpal Singh */}
            <div className="lg:col-span-7 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-accent/40 shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-accent transition-all duration-300">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-accent/15 rounded-full blur-2xl pointer-events-none"></div>
              
              <div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-6">
                  {/* Founder Image Card */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={leadership.founder.image}
                      alt={`${leadership.founder.name} - Founder of Crystal Hostels Dehradun`}
                      className="w-44 h-56 sm:w-48 sm:h-60 object-cover rounded-2xl border-2 border-accent/60 shadow-xl"
                    />
                    <span className="absolute bottom-2 left-2 right-2 bg-black/80 backdrop-blur-sm text-accent-light text-[11px] font-bold text-center py-1 rounded-lg">
                      16 Years of Vision
                    </span>
                  </div>

                  {/* Founder Details */}
                  <div className="text-center sm:text-left">
                    <span className="inline-block bg-accent/20 text-accent-light text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
                      {leadership.founder.role}
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mb-2">
                      {leadership.founder.name}
                    </h2>
                    <p className="text-cream/90 text-sm leading-relaxed mb-4 font-light">
                      {leadership.founder.bio}
                    </p>
                    <div className="bg-black/30 border-l-4 border-accent p-3 rounded-r-xl">
                      <p className="text-accent-light text-sm italic font-serif">
                        "{leadership.founder.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Founder Stats */}
              <div className="pt-6 border-t border-cream/15 grid grid-cols-3 gap-2 text-center text-xs text-cream/80">
                <div className="bg-black/20 p-2.5 rounded-xl">
                  <span className="block text-accent font-bold text-sm">🏆 16+ Years</span>
                  <span>Empowering Students</span>
                </div>
                <div className="bg-black/20 p-2.5 rounded-xl">
                  <span className="block text-accent font-bold text-sm">📍 Dehradun</span>
                  <span>Uttarakhand</span>
                </div>
                <div className="bg-black/20 p-2.5 rounded-xl">
                  <span className="block text-accent font-bold text-sm">🏡 Thousands</span>
                  <span>Of Alumni</span>
                </div>
              </div>
            </div>

            {/* 2. Son & Managing Director: Jasleen Singh */}
            <div className="lg:col-span-5 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl flex flex-col justify-between hover:border-accent/40 transition-all duration-300">
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-white/10 text-cream text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Next-Gen Leadership
                  </span>
                  <a
                    href={leadership.son.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-accent-light hover:underline font-semibold"
                  >
                    {leadership.son.instagramHandle} ↗
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
                  <div className="w-28 h-32 sm:w-32 sm:h-36 rounded-2xl overflow-hidden border-2 border-accent/60 shadow-lg flex-shrink-0 bg-black/40">
                    <img
                      src={leadership.son.image}
                      alt={`${leadership.son.name} - Managing Director Crystal Hostels Dehradun`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                      {leadership.son.name}
                    </h3>
                    <p className="text-xs text-accent-light font-semibold mb-2">
                      {leadership.son.role}
                    </p>
                    <p className="text-xs text-cream/80 leading-relaxed font-light">
                      {leadership.son.bio}
                    </p>
                  </div>
                </div>

                {/* Operations & Student Care Note */}
                <div className="bg-black/30 p-4 rounded-2xl border border-cream/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Managed with Personal Care</span>
                    <a 
                      href={leadership.coDirector.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-accent-light hover:underline font-medium"
                    >
                      {leadership.coDirector.instagramHandle}
                    </a>
                  </div>
                  <p className="text-xs text-cream/70 font-light">
                    Every hostel is managed with direct family attention, premium hygiene, gourmet dining, and 24/7 security.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 grid grid-cols-2 gap-3">
                <Link
                  to="/properties"
                  className="w-full text-center bg-accent hover:bg-accent-dark text-primary-dark font-bold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-colors duration-200"
                >
                  Explore Hostels
                </Link>
                <Link
                  to="/about"
                  className="w-full text-center bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm py-3 rounded-xl border border-white/20 transition-colors duration-200"
                >
                  Our Full Story
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. THE CRYSTAL STANDARD / WHY CHOOSE US
         ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-cream-dark border-b border-cream-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-1">Unmatched Quality</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">The Crystal Standard</h2>
            <div className="w-20 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-beige shadow-sm hover:shadow-lg hover:border-accent/50 transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. OUR RESIDENCES (NO PRICING DISPLAYED)
         ───────────────────────────────────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-1">Explore Residences</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">Our Premium Properties</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Choose from our specialized hostels equipped with modern amenities, study lounges, and scenic mountain views.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div 
              key={property.id} 
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-cream-dark hover:border-accent/40"
            >
              <div className="relative h-64 overflow-hidden bg-black/20">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-taupe flex items-center justify-center">
                   <span className="text-2xl font-serif text-white/50">{property.name}</span>
                </div>
                <img 
                  src={property.image} 
                  alt={`${property.name} - ${property.type} near UPES Dehradun`}
                  className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                {/* Badges Bar */}
                <div className="absolute top-4 right-4 flex items-center justify-end pointer-events-none">
                  <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold text-primary shadow uppercase tracking-wider">
                    {property.type}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 bg-black/60 backdrop-blur-sm px-2.5 py-0.5 rounded-md text-[11px] font-semibold text-white">
                  📸 {property.gallery.length} Photos
                </div>
              </div>
              
              <div className="p-7 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <h3 className="text-2xl font-serif font-bold text-primary group-hover:text-accent-dark transition-colors">
                      {property.name}
                    </h3>
                    <span className={`flex-shrink-0 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-sm ${
                      property.type.toLowerCase().includes('girls') 
                        ? 'bg-pink-50 text-pink-700 border-pink-300' 
                        : property.type.toLowerCase().includes('boys') 
                        ? 'bg-blue-50 text-blue-700 border-blue-300' 
                        : 'bg-amber-50 text-amber-700 border-amber-300'
                    }`}>
                      {property.type.toLowerCase().includes('girls') ? '👩 Girls' 
                       : property.type.toLowerCase().includes('boys') ? '👦 Boys' 
                       : '👫 Co-ed'}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                    {property.shortDescription}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {property.amenities.slice(0, 3).map((amenity, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-600">
                        <span className="text-accent font-bold mr-2">✓</span>
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-cream-dark flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-medium">Near UPES Campus</span>
                  <Link 
                    to={`/properties/${property.slug}`}
                    className="bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold transition-all shadow"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. INSTAGRAM POST SLIDER / CAMPUS LIFE
         ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-warm-white border-y border-cream-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header with Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4]/15 via-[#fd1d1d]/15 to-[#fcb045]/15 px-3.5 py-1 rounded-full border border-[#fd1d1d]/20 text-xs font-bold text-primary mb-3">
                <span className="w-2 h-2 rounded-full bg-[#fd1d1d] animate-pulse"></span>
                <span>Live from Instagram @crystal_hostels</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
                Campus Life & Community Stories
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-2xl font-light">
                Catch the latest updates, festive events, delicious meals, student milestones, and life around our Dehradun residences.
              </p>
            </div>

            {/* Slider Navigation Buttons & Instagram CTA */}
            <div className="flex items-center gap-3">
              <a
                href={leadership.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow hover:opacity-90 transition-opacity"
              >
                <span>Follow @crystal_hostels</span> ↗
              </a>
              <button
                onClick={slideLeft}
                className="w-11 h-11 rounded-xl bg-white border border-cream-dark shadow hover:bg-accent hover:text-primary-dark text-primary flex items-center justify-center font-bold text-lg transition-all"
                aria-label="Previous slide"
              >
                ❮
              </button>
              <button
                onClick={slideRight}
                className="w-11 h-11 rounded-xl bg-white border border-cream-dark shadow hover:bg-accent hover:text-primary-dark text-primary flex items-center justify-center font-bold text-lg transition-all"
                aria-label="Next slide"
              >
                ❯
              </button>
            </div>
          </div>

          {/* Horizontal Slider Scrollable Container */}
          <div 
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {instagramPosts.map((post) => (
              <InstagramPostCard 
                key={post.id} 
                post={post} 
                instagramUrl={leadership.instagram} 
              />
            ))}
          </div>

          {/* Mobile Follow Button */}
          <div className="mt-6 text-center sm:hidden">
            <a
              href={leadership.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full gap-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white text-sm font-bold py-3.5 rounded-2xl shadow"
            >
              <span>Follow @crystal_hostels on Instagram</span> ↗
            </a>
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. STUDENT TESTIMONIALS
         ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-bg-light px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-1">Community Voices</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">What Students Say</h2>
            <div className="w-20 h-1 bg-accent mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-cream-dark relative flex flex-col justify-between hover:border-accent/40 transition-colors">
                <div>
                  <div className="text-accent text-5xl opacity-25 font-serif mb-2 leading-none">“</div>
                  <p className="text-gray-700 italic mb-6 text-sm leading-relaxed">"{t.text}"</p>
                </div>
                <div className="flex items-center pt-4 border-t border-cream-dark">
                  <div className="w-10 h-10 bg-accent/20 text-accent-dark rounded-full flex items-center justify-center font-bold mr-3 text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm">{t.name}</p>
                    <span className="text-xs text-gray-500">{t.property} • {t.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          FAQS
         ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary text-center mb-12">
            Frequently Asked Questions About Hostels in Dehradun
          </h2>
          <div className="space-y-6">
            {[
              { q: "What are the best hostels near UPES in Dehradun?", a: "Crystal Hostels offers 5 premium student hostels near UPES campus in Dehradun — Crystal Grand, Crystal Elemento, Crystal Queen (girls hostels in Bidholi), and Crystal King, Crystal Castle (boys hostels). All located within walking distance of UPES campus." },
              { q: "What amenities do Crystal Hostels in Dehradun provide?", a: "All Crystal Hostels in Dehradun include fully furnished AC rooms, high-speed Wi-Fi, gourmet meals, 24/7 CCTV security, biometric access, daily housekeeping, study lounges, and laundry services. Crystal Elemento also features a private Dolby Atmos cinema theatre." },
              { q: "Are there separate girls and boys hostels near UPES Dehradun?", a: "Yes! Crystal Hostels operates dedicated girls hostels (Crystal Grand, Crystal Elemento, Crystal Queen) and boys hostels (Crystal King, Crystal Castle) near UPES campus in Dehradun, each with gender-specific security and management." },
              { q: "How far are Crystal Hostels from UPES campus in Dehradun?", a: "Crystal Hostels are located in Bidholi and Kandoli, Dehradun — within 100 meters to 1 km of UPES campus. Crystal Elemento is the closest at just 100 meters from the UPES gate." },
              { q: "What is the admission process for hostels near UPES Dehradun?", a: "Contact Crystal Hostels at +91 97595 54445 or fill out the inquiry form on our website. You can also schedule a campus visit to tour our luxury student hostels in Dehradun before booking." },
            ].map((faq, i) => (
              <details key={i} className="bg-white rounded-2xl shadow-sm border border-beige/50 overflow-hidden group">
                <summary className="px-6 py-5 cursor-pointer font-semibold text-primary hover:text-accent transition-colors text-sm sm:text-base flex items-center justify-between">
                  {faq.q}
                  <span className="ml-4 text-accent group-open:rotate-45 transition-transform text-xl">+</span>
                </summary>
                <p className="px-6 pb-5 text-taupe text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. CONTACT & INSTAGRAM CALL TO ACTION
         ───────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-r from-primary-dark via-primary to-primary-dark text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10 space-y-6">
          <span className="bg-accent/20 border border-accent/40 text-accent-light px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            Admissions Open 2026-2027
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold">
            Reserve Your Space at Crystal Hostels
          </h2>
          <p className="text-base md:text-lg text-cream/90 max-w-2xl mx-auto font-light">
            Directly connect with our management team for room inquiries, hostel tours, and seamless admissions.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link 
              to="/contact" 
              className="bg-accent hover:bg-accent-dark text-primary-dark font-bold text-base px-8 py-3.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Book a Visit / Inquire
            </Link>
            <a 
              href="tel:+919759554445" 
              className="bg-white/10 hover:bg-white/20 text-white font-semibold text-base px-8 py-3.5 rounded-xl border border-white/20 transition-all"
            >
              Call: +91 97595 54445
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
