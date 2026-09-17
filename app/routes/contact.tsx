import { Form, useActionData, Link } from "react-router";
import { properties, leadership } from "../data";

export function meta() {
  return [
    { title: "Contact & Admissions | Crystal Hostels Dehradun — Book Your Room" },
    { name: "description", content: "Contact Crystal Hostels for admissions, campus tours & room bookings. Hostels near UPES Dehradun in Bidholi & Kandoli. Call +91 97595 54445. Admissions open for boys & girls hostels!" },
    { name: "keywords", content: "Crystal Hostels contact, hostel admission Dehradun, book hostel near UPES, hostel inquiry Dehradun, Crystal Hostels phone number, hostel Bidholi contact, hostel Kandoli contact" },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Crystal Hostels" },
    { property: "og:title", content: "Contact & Admissions | Crystal Hostels Dehradun" },
    { property: "og:description", content: "Contact Crystal Hostels for admissions & room bookings near UPES Dehradun. Call +91 97595 54445." },
    { property: "og:url", content: "https://crystalhostles.in/contact" },
    { property: "og:image", content: "https://crystalhostles.in/images/crystal-logo-highres.jpg" },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Contact & Admissions | Crystal Hostels Dehradun" },
    { name: "twitter:description", content: "Contact Crystal Hostels for admissions & room bookings near UPES Dehradun." },
    { name: "twitter:image", content: "https://crystalhostles.in/images/crystal-logo-highres.jpg" },
  ];
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  await new Promise((resolve) => setTimeout(resolve, 800));
  
  return { 
    success: true, 
    message: "Thank you for reaching out! Our admissions team will contact you shortly." 
  };
}

export default function Contact() {
  const actionData = useActionData<{ success?: boolean; message?: string }>();

  return (
    <div className="bg-bg-light min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-accent-dark text-xs uppercase tracking-widest font-bold block mb-2">Admissions & Inquiries</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Contact Crystal Hostels Dehradun — Hostel Admissions & Visits</h1>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-taupe text-lg max-w-2xl mx-auto">Get in touch for admissions, campus tours & room bookings at our luxury student hostels in Dehradun near UPES campus.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl shadow-xl overflow-hidden border border-cream-dark">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-5 bg-gradient-to-br from-primary-dark via-primary to-[#2c2017] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-accent opacity-15 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 space-y-8">
              <div>
                <span className="text-accent-light text-xs uppercase font-bold tracking-wider">Direct Admission Helpline</span>
                <h2 className="text-3xl font-serif font-bold mt-1 text-white">Get in Touch</h2>
                <p className="text-cream/80 text-sm mt-2 font-light">
                  16+ years of trusted student accommodation near UPES Dehradun.
                </p>
              </div>
              
              <div className="space-y-6 text-base">
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-0.5">📍</span>
                  <div>
                    <h3 className="font-bold text-accent-light text-sm uppercase tracking-wider">Location</h3>
                    <p className="text-cream/90 text-sm mt-0.5 leading-relaxed">
                      Near UPES Campus, Bidholi & Kandoli,<br />
                      Dehradun, Uttarakhand, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-0.5">📞</span>
                  <div>
                    <h3 className="font-bold text-accent-light text-sm uppercase tracking-wider">Phone & WhatsApp</h3>
                    <div className="space-y-1 mt-1">
                      <a href="tel:+919759554445" className="block text-white hover:text-accent-light font-bold text-base">
                        +91 97595 54445
                      </a>
                      <a href="tel:+919759554444" className="block text-cream/90 hover:text-accent-light font-medium text-sm">
                        +91 97595 54444
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-0.5">📸</span>
                  <div>
                    <h3 className="font-bold text-accent-light text-sm uppercase tracking-wider">Official Instagram</h3>
                    <a 
                      href={leadership.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-white hover:text-accent-light font-bold text-sm block mt-1 underline"
                    >
                      {leadership.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-beige/50">
                  <h3 className="font-serif font-bold text-primary mb-2">Explore Our Hostels</h3>
                  <p className="text-taupe text-sm mb-3">View our luxury student hostels in Dehradun before booking</p>
                  <Link to="/properties" className="inline-flex items-center gap-2 text-accent-dark font-bold text-sm hover:text-primary transition-colors">
                    View All Properties ↗
                  </Link>
                </div>
              </div>
            </div>

            {/* Founder Note */}
            <div className="relative z-10 mt-10 pt-6 border-t border-cream/20 bg-black/20 p-4 rounded-2xl">
              <span className="text-xs text-accent-light font-semibold uppercase block mb-1">Founder's Assurance</span>
              <p className="text-xs text-cream/80 italic font-serif">
                "{leadership.founder.quote}"
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-primary mb-2">Send an Inquiry</h2>
            <p className="text-sm text-gray-500 mb-8">We will connect with you immediately regarding room availability and scheduling visits.</p>
            
            {actionData?.success ? (
              <div className="bg-cream border border-accent text-primary p-8 rounded-2xl text-center space-y-3">
                <div className="text-4xl">✨</div>
                <h3 className="text-xl font-serif font-bold">Inquiry Received!</h3>
                <p className="text-sm text-gray-700">{actionData.message}</p>
                <button 
                  onClick={() => window.location.reload()} 
                  className="mt-4 text-xs font-bold uppercase tracking-wider text-accent-dark underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <Form method="post" className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-xs font-bold uppercase text-gray-700 mb-1">First Name</label>
                    <input type="text" name="firstName" id="firstName" required className="w-full px-4 py-3 border border-beige rounded-xl focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-cream text-sm" placeholder="e.g. Rahul" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs font-bold uppercase text-gray-700 mb-1">Last Name</label>
                    <input type="text" name="lastName" id="lastName" required className="w-full px-4 py-3 border border-beige rounded-xl focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-cream text-sm" placeholder="e.g. Sharma" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold uppercase text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" name="phone" id="phone" required className="w-full px-4 py-3 border border-beige rounded-xl focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-cream text-sm" placeholder="+91 98765 43210" />
                  </div>
                  <div>
                    <label htmlFor="property" className="block text-xs font-bold uppercase text-gray-700 mb-1">Select Property</label>
                    <select name="property" id="property" className="w-full px-4 py-3 border border-beige rounded-xl focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-cream text-sm">
                      <option value="">All Residences / General Inquiry</option>
                      {properties.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.type})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase text-gray-700 mb-1">Message / Requirements</label>
                  <textarea name="message" id="message" rows={4} required className="w-full px-4 py-3 border border-beige rounded-xl focus:ring-2 focus:ring-accent focus:border-accent outline-none bg-cream text-sm" placeholder="Tell us about your university course, preferred room sharing, or scheduled visit date..."></textarea>
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl text-base transition-colors shadow-md hover:shadow-lg">
                  Submit Admission Inquiry
                </button>
              </Form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
