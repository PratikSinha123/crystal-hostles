import { Link } from "react-router";
import { properties } from "../data";

export function meta() {
  return [
    { title: "All Hostels & Properties in Dehradun | Crystal Hostels Near UPES" },
    { name: "description", content: "Browse all Crystal Hostels properties in Dehradun — Crystal Grand, Crystal Elemento, Crystal King, Crystal Queen & Crystal Castle. Luxury boys & girls hostels near UPES campus in Bidholi & Kandoli." },
    { name: "keywords", content: "Crystal Grand hostel, Crystal Elemento hostel, Crystal King hostel, Crystal Queen hostel, Crystal Castle hostel, hostels near UPES Dehradun, girls hostel Bidholi, boys hostel Kandoli, student accommodation Dehradun" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Crystal Hostels" },
    { property: "og:title", content: "All Hostels & Properties in Dehradun | Crystal Hostels" },
    { property: "og:description", content: "Browse all Crystal Hostels properties — luxury boys & girls hostels near UPES Dehradun." },
    { property: "og:url", content: "https://crystalhostles.in/properties" },
    { property: "og:image", content: "https://crystalhostles.in/images/crystal-logo-highres.jpg" },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "All Hostels & Properties | Crystal Hostels Dehradun" },
    { name: "twitter:description", content: "Browse all Crystal Hostels properties — luxury boys & girls hostels near UPES Dehradun." },
    { name: "twitter:image", content: "https://crystalhostles.in/images/crystal-logo-highres.jpg" },
  ];
}

export default function Properties() {
  return (
    <div className="bg-bg-light min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-2">Residences & Campus Living</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Luxury Student Hostels in Dehradun Near UPES Campus</h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-taupe text-lg max-w-3xl mx-auto mt-4">Browse all Crystal Hostels properties — premium boys & girls hostels in Dehradun near UPES campus in Bidholi & Kandoli. 16+ years of trust in luxury student accommodation.</p>
        </div>

        {/* Property Cards */}
        <div className="space-y-16">
          {properties.map((property, idx) => (
            <div 
              key={property.id} 
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white rounded-3xl overflow-hidden shadow-xl border border-cream-dark group hover:border-accent/40 transition-all duration-300`}
            >
              {/* Image Section */}
              <div className="lg:w-1/2 relative h-80 lg:h-auto overflow-hidden bg-black/20">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-taupe flex items-center justify-center">
                   <span className="text-3xl font-serif text-white/40">{property.name}</span>
                </div>
                <img 
                  src={property.image} 
                  alt={`${property.name} - ${property.type} near UPES Dehradun`} 
                  className="absolute inset-0 w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
                
                {/* Badges */}
                <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-primary shadow-lg uppercase tracking-wider">
                  {property.type}
                </div>

                <div className="absolute bottom-4 left-6 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-semibold text-white">
                  📸 {property.gallery.length} High-Res Photos
                </div>
              </div>

              {/* Content Section */}
              <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-3 group-hover:text-accent-dark transition-colors">
                    {property.name}
                  </h2>
                  <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed font-light">
                    {property.description}
                  </p>
                  
                  {/* Key Highlights */}
                  <div className="mb-6">
                    <h3 className="text-xs font-bold text-taupe uppercase tracking-wider mb-3">Key Highlights</h3>
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.slice(0, 5).map((amenity, i) => (
                        <span key={i} className="bg-cream text-primary text-xs font-medium px-3 py-1.5 rounded-xl border border-cream-dark">
                          ✓ {amenity}
                        </span>
                      ))}
                      {property.amenities.length > 5 && (
                        <span className="bg-accent/10 text-accent-dark text-xs font-bold px-3 py-1.5 rounded-xl">
                          +{property.amenities.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-cream-dark flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-gray-500 font-medium">
                    📍 100m to 300m from UPES Campus
                  </span>
                  <Link 
                    to={`/properties/${property.slug}`}
                    className="w-full sm:w-auto text-center bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow transition-all transform hover:-translate-y-0.5"
                  >
                    View Photos & Room Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
