export interface RoomType {
  name: string;
  details?: string;
  occupancy?: string;
}

export interface GalleryPhoto {
  url: string;
  title: string;
  category: "Bedrooms" | "Lounges" | "Views & Exterior" | "Dining & Amenities";
}

export interface Property {
  id: string;
  name: string;
  slug: string;
  type: string;
  tag?: string;
  shortDescription: string;
  description: string;
  roomTypes: RoomType[];
  amenities: string[];
  image: string;
  gallery: GalleryPhoto[];
  virtualTourAvailable?: boolean;
}

export const leadership = {
  founder: {
    name: "Mr. Inderpal Singh",
    role: "Founder & Visionary",
    experience: "16+ Years of Journey",
    quote: "Our goal is simple — create a better living space for Students.",
    image: "/images/founder-inderpal-singh.jpg",
    bio: "The visionary behind Crystal Hostels. What started 16 years ago with relentless hard work, dedication, and trust is today a cherished home away from home for thousands of students pursuing their dreams in Dehradun."
  },
  son: {
    name: "Jasleen Singh",
    role: "Founder & Managing Director",
    instagram: "https://www.instagram.com/jasleen2713/",
    instagramHandle: "@jasleen2713",
    image: "/images/jasleen-official.jpg",
    bio: "Carrying forward the proud family legacy with modern luxury, world-class amenities, and dynamic student-centric living spaces across Dehradun."
  },
  coDirector: {
    name: "Aman Kaur",
    role: "Director of Operations & Student Experience",
    instagram: "https://www.instagram.com/kauraman2629/",
    instagramHandle: "@kauraman2629",
    image: "/images/jasleen-rome-clean.jpg",
    bio: "Overseeing student welfare, comfort, hygienic culinary standards, and fostering a warm, empowering, and secure living environment."
  },
  instagram: "https://www.instagram.com/crystal_hostels/",
  instagramHandle: "@crystal_hostels",
  phoneNumbers: ["+91 97595 54445", "+91 97595 54444"],
  location: "Near UPES Campus, Bidholi / Kandoli, Dehradun, Uttarakhand, India"
};

export const properties: Property[] = [
  {
    id: "crystal-grand",
    name: "Crystal Grand",
    slug: "crystal-grand",
    type: "Girls Hostel",
    shortDescription: "Our flagship girls hostel in Dehradun near UPES Bidholi, featuring elegant architecture with golden ambient lighting and private balconies.",
    description: "Crystal Grand is Dehradun's premier luxury girls hostel, located near UPES campus in Bidholi. Featuring elegant architecture with golden ambient lighting, a multi-story building with private balconies on every floor, designer interiors with premium wallpaper, executive furniture, marble-finished bathrooms, and a dedicated executive lounge.",
    roomTypes: [
      { name: "Twin Sharing Room", occupancy: "2 Students", details: "Two single beds, ergonomic study desks, individual wardrobes, AC, balcony access" },
      { name: "Single Occupancy Room", occupancy: "1 Student", details: "Private room, ergonomic workstation, designer wardrobe, AC, private balcony" }
    ],
    amenities: [
      "AC in all rooms", "Private balconies", "Designer wardrobes", "Study desks with ergonomic chairs", 
      "LED-lit mirrors", "Marble bathrooms with rain showers", "Lounge with large-screen TV", 
      "High-speed optical Wi-Fi", "24/7 security with CCTV", "Biometric entry", "Daily housekeeping", 
      "Professional laundry service", "100% Power backup"
    ],
    image: "/images/properties/crystal-grand/photo-1.jpg",
    gallery: [
      { url: "/images/properties/crystal-grand/photo-1.jpg", title: "Illuminated Night Façade & Balconies", category: "Views & Exterior" },
      { url: "/images/properties/crystal-grand/photo-2.jpg", title: "Deluxe Single Room with Study Console & Balcony", category: "Bedrooms" },
      { url: "/images/properties/crystal-grand/photo-3.jpg", title: "Twin Sharing Bedroom with Premium Woodwork", category: "Bedrooms" },
      { url: "/images/properties/crystal-grand/photo-4.jpg", title: "Executive Student Lounge with Smart TV & AC", category: "Lounges" },
      { url: "/images/properties/crystal-grand/photo-5.jpg", title: "Conference & Management Reception", category: "Lounges" },
      { url: "/images/properties/crystal-grand/photo-6.jpg", title: "Marble Finished Washroom with Rain Shower", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-grand/photo-7.jpg", title: "Dining Hall & Healthy Meal Counter", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-grand/photo-8.jpg", title: "Private Balcony with Mountain Views", category: "Views & Exterior" },
      { url: "/images/properties/crystal-grand/photo-9.jpg", title: "Study Station & High-Speed Wi-Fi Zone", category: "Bedrooms" },
      { url: "/images/properties/crystal-grand/photo-10.jpg", title: "Main Lobby & Secure Entrance", category: "Views & Exterior" }
    ]
  },
  {
    id: "crystal-elemento",
    name: "Crystal Elemento",
    slug: "crystal-elemento",
    type: "Girls Hostel",
    shortDescription: "Next-gen luxury girls hostel near UPES Dehradun featuring a Private Dolby Atmos Cinema Theatre, 24/7 snack station, and modern aesthetics.",
    description: "Crystal Elemento is the newest luxury girls hostel in Dehradun, located just 100 meters from UPES campus. Featuring state-of-the-art student accommodation with a private Dolby Atmos entertainment theatre, smart digital study zones, 24/7 vending machine lounge, and premium furnished suites.",
    roomTypes: [
      { name: "Executive Twin Sharing", occupancy: "2 Students", details: "Spacious layout, custom woodwork, acoustic insulation, study station" },
      { name: "Deluxe Triple Sharing", occupancy: "3 Students", details: "Comfortable beds, individual storage closets, attached luxury bathroom" },
      { name: "Private Studio Suite", occupancy: "1 Student", details: "Exclusive private suite with mini-refrigerator and panoramic valley view" }
    ],
    amenities: [
      "Private Dolby Atmos Cinema Theatre", "24/7 Vending Machine Station", "AC in all rooms", 
      "100m from UPES Campus", "Nutritious gourmet meals", "High-speed optical Wi-Fi", 
      "Biometric security", "Daily room housekeeping", "Recreation lounge", "Laundry support"
    ],
    image: "/images/properties/crystal-elemento/photo-1.jpg",
    gallery: [
      { url: "/images/properties/crystal-elemento/photo-1.jpg", title: "Crystal Elemento Grand Architecture", category: "Views & Exterior" },
      { url: "/images/properties/crystal-elemento/photo-2.jpg", title: "Private Dolby Atmos Cinema Theatre", category: "Lounges" },
      { url: "/images/properties/crystal-elemento/photo-3.jpg", title: "24/7 Refreshment & Vending Lounge", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-elemento/photo-4.jpg", title: "Girls Wing Admissions & Reception", category: "Views & Exterior" },
      { url: "/images/properties/crystal-elemento/photo-5.jpg", title: "Deluxe Student Suite with Ergonomic Study", category: "Bedrooms" },
      { url: "/images/properties/crystal-elemento/photo-6.jpg", title: "Twin Sharing Luxury Bedroom", category: "Bedrooms" },
      { url: "/images/properties/crystal-elemento/photo-7.jpg", title: "Modern Ensuite Washroom", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-elemento/photo-8.jpg", title: "Common Study & Collaboration Zone", category: "Lounges" }
    ]
  },
  {
    id: "crystal-king",
    name: "Crystal King",
    slug: "crystal-king",
    type: "Boys Hostel",
    shortDescription: "Modern boys hostel near UPES Dehradun with contemporary interiors, stunning mountain views, and premium furnishings.",
    description: "Crystal King is a premium boys hostel in Dehradun near UPES campus, featuring contemporary grey and wood interiors. Stunning mountain views from every room with floor-to-ceiling windows, sleek design with cove lighting, and premium student accommodation furnishings.",
    roomTypes: [
      { name: "Twin Sharing Room", occupancy: "2 Students", details: "Comfortable bedding, individual desks, wardrobes, attached bathroom" },
      { name: "Triple Sharing Room", occupancy: "3 Students", details: "Spacious room, dedicated study corners, balcony view" }
    ],
    amenities: [
      "AC rooms", "Mountain-view balconies", "Study desks", "Wardrobes", "Grey marble bathrooms", 
      "Common lounge", "High-speed Wi-Fi", "24/7 security", "CCTV coverage", "Daily housekeeping", 
      "Laundry service", "Power backup"
    ],
    image: "/images/properties/crystal-king/photo-1.jpg",
    gallery: [
      { url: "/images/properties/crystal-king/photo-1.jpg", title: "Modern Boys Residence Exterior", category: "Views & Exterior" },
      { url: "/images/properties/crystal-king/photo-2.jpg", title: "Mountain View Bedroom with Large Windows", category: "Bedrooms" },
      { url: "/images/properties/crystal-king/photo-3.jpg", title: "Twin Sharing Room with Study Stations", category: "Bedrooms" },
      { url: "/images/properties/crystal-king/photo-4.jpg", title: "Common Student Lounge & Recreation", category: "Lounges" },
      { url: "/images/properties/crystal-king/photo-5.jpg", title: "Modern Washroom with Geyser", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-king/photo-6.jpg", title: "Panoramic Mountain Balcony View", category: "Views & Exterior" },
      { url: "/images/properties/crystal-king/photo-7.jpg", title: "Dining Area with Fresh Meals", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-king/photo-8.jpg", title: "Dedicated Study Hall", category: "Lounges" },
      { url: "/images/properties/crystal-king/photo-9.jpg", title: "Spacious Triple Sharing Layout", category: "Bedrooms" },
      { url: "/images/properties/crystal-king/photo-10.jpg", title: "Evening Terrace View", category: "Views & Exterior" }
    ]
  },
  {
    id: "crystal-queen",
    name: "Crystal Queen",
    slug: "crystal-queen",
    type: "Girls Hostel",
    shortDescription: "Exclusive girls hostel near UPES Dehradun with panoramic mountain views, modern design, and top-tier security.",
    description: "Crystal Queen is an exclusive girls hostel in Dehradun near UPES campus, featuring a modern building with blue-railed balconies and breathtaking panoramic mountain views. Bright, airy student rooms with large windows overlooking lush green valleys, protected with top-tier multi-level security.",
    roomTypes: [
      { name: "Twin Sharing Room", occupancy: "2 Students", details: "Bright airy space, plush beds, study consoles, hill views" },
      { name: "Triple Sharing Room", occupancy: "3 Students", details: "Well-ventilated, ample storage, attached modern bathroom" }
    ],
    amenities: [
      "AC rooms", "Mountain-view balconies", "Study desks", "Wardrobes", "Attached bathrooms", 
      "Common lounge", "High-speed Wi-Fi", "24/7 security with female wardens", "CCTV monitoring", 
      "Daily housekeeping", "Laundry service", "Power backup"
    ],
    image: "/images/properties/crystal-queen/photo-1.jpg",
    gallery: [
      { url: "/images/properties/crystal-queen/photo-1.jpg", title: "Crystal Queen Girls Residence & Mountain Backdrop", category: "Views & Exterior" },
      { url: "/images/properties/crystal-queen/photo-2.jpg", title: "Bright & Airy Girls Twin Sharing Suite", category: "Bedrooms" },
      { url: "/images/properties/crystal-queen/photo-3.jpg", title: "Secure Girls Lounge & Social Hall", category: "Lounges" },
      { url: "/images/properties/crystal-queen/photo-4.jpg", title: "Private Balcony with Blue Railings & Valley View", category: "Views & Exterior" },
      { url: "/images/properties/crystal-queen/photo-5.jpg", title: "Study Desk with Ergonomic Seating", category: "Bedrooms" },
      { url: "/images/properties/crystal-queen/photo-6.jpg", title: "Spacious Wardrobe & Storage Units", category: "Bedrooms" },
      { url: "/images/properties/crystal-queen/photo-7.jpg", title: "Modern Clean Attached Washroom", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-queen/photo-8.jpg", title: "Dining & Breakfast Lounge", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-queen/photo-9.jpg", title: "Scenic Valley Sunrise from Terrace", category: "Views & Exterior" }
    ]
  },
  {
    id: "crystal-castle",
    name: "Crystal Castle",
    slug: "crystal-castle",
    type: "Boys Hostel",
    shortDescription: "Spacious boys hostel near UPES Dehradun with warm wood accents, hill views, and modern student amenities.",
    description: "Crystal Castle is a spacious boys hostel in Dehradun near UPES campus, featuring warm wood accents and modern furnishings. Large windows bring in natural light and stunning hill views. Student rooms feature elegant bedding, dedicated study areas, and full-length mirrors.",
    roomTypes: [
      { name: "Twin Sharing Room", occupancy: "2 Students", details: "Wood-finished interiors, ergonomic workstations, attached washroom" },
      { name: "Triple Sharing Room", occupancy: "3 Students", details: "Spacious layout with personal storage and hill view windows" }
    ],
    amenities: [
      "AC rooms", "Hill-view windows", "Study desks with ergonomic chairs", "Wardrobes", 
      "Marble bathrooms", "Common lounge", "High-speed Wi-Fi", "24/7 security", "CCTV", 
      "Daily housekeeping", "Laundry service", "Power backup"
    ],
    image: "/images/properties/crystal-castle/photo-1.jpg",
    gallery: [
      { url: "/images/properties/crystal-castle/photo-1.jpg", title: "Boys Residence 100m from UPES", category: "Views & Exterior" },
      { url: "/images/properties/crystal-castle/photo-2.jpg", title: "Warm Wood Finished Deluxe Bedroom", category: "Bedrooms" },
      { url: "/images/properties/crystal-castle/photo-3.jpg", title: "Hill View Windows with Abundant Sunlight", category: "Bedrooms" },
      { url: "/images/properties/crystal-castle/photo-4.jpg", title: "Large Study Desk & High-Speed Optical Wi-Fi", category: "Bedrooms" },
      { url: "/images/properties/crystal-castle/photo-5.jpg", title: "Common Recreation & Games Zone", category: "Lounges" },
      { url: "/images/properties/crystal-castle/photo-6.jpg", title: "Clean Hygienic Attached Bathroom", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-castle/photo-7.jpg", title: "Cafeteria & Meal Station", category: "Dining & Amenities" },
      { url: "/images/properties/crystal-castle/photo-8.jpg", title: "Secure Lobby & Biometric Entry", category: "Views & Exterior" },
      { url: "/images/properties/crystal-castle/photo-9.jpg", title: "Panoramic View of Lush Doon Hills", category: "Views & Exterior" },
      { url: "/images/properties/crystal-castle/photo-10.jpg", title: "Modern Study Pods", category: "Lounges" }
    ]
  }
];
