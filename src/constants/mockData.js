export const HOTELS_DATA = [
  {
    id: "royal-crest-london",
    name: "Royal Crest Mayfair",
    description: "Experience the pinnacle of British elegance in the heart of Mayfair. Royal Crest Mayfair blends historic 19th-century grandeur with cutting-edge bespoke amenities, dedicated 24-hour butler service, and an award-winning Michelin-star restaurant. A true sanctuary for the sophisticated traveler.",
    location: "London, UK",
    rating: 4.9,
    reviewsCount: 342,
    basePrice: 650,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Bespoke Butler", "Michelin Dining", "Private Spa", "Limousine Service", "Wine Cellar", "Helipad Access"],
    coordinates: { lat: 51.5074, lng: -0.1278 },
    rooms: [
      {
        id: "rc-mayfair-deluxe",
        name: "Deluxe Heritage Room",
        description: "Adorned with hand-woven silk tapestries and premium oak finishings, our Deluxe Heritage Room offers refined comfort with a king-sized canopy bed, an Italian marble bathroom, and state-of-the-art climate control.",
        price: 650,
        capacity: 2,
        size: "45 m²",
        bedType: "King Size",
        images: [
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Free Wi-Fi", "Espresso Machine", "Marble Bath", "4K Smart TV", "Luxury Bathrobes", "Minibar"],
        available: true
      },
      {
        id: "rc-mayfair-executive",
        name: "Executive Grand Suite",
        description: "An expansive suite featuring a separate stately living area, a private writing desk, and breathtaking floor-to-ceiling views of the Mayfair gardens. Uncompromised luxury with personalized in-room check-in.",
        price: 950,
        capacity: 3,
        size: "75 m²",
        bedType: "Super King Size",
        images: [
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["24/7 Butler Service", "Walk-in Closet", "Rain Shower & Tub", "Welcome Champagne", "Sound System"],
        available: true
      },
      {
        id: "rc-mayfair-presidential",
        name: "The Royal Mayfair Penthouse",
        description: "The crown jewel of London. A palatial penthouse with three private terraces, a dedicated personal chef, private elevator access, and a custom Steinway grand piano. The ultimate luxury experience.",
        price: 2400,
        capacity: 6,
        size: "220 m²",
        bedType: "2x California King",
        images: [
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Private Chef", "Limousine Transfers", "Jacuzzi Deck", "Steinway Piano", "Private Gym", "Full Bar"],
        available: true
      }
    ],
    reviews: [
      {
        id: "rev-1",
        author: "Lord Charles Sinclair",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
        rating: 5,
        date: "May 12, 2026",
        comment: "An exceptional weekend stay. The butler service was impeccable, anticipating every need. The dining experience at the signature restaurant was worthy of its legendary status. Absolutely flawless."
      },
      {
        id: "rev-2",
        author: "Dr. Evelyn Thorne",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
        rating: 5,
        date: "April 28, 2026",
        comment: "Unmatched service. From the moment the airport limousine arrived to the express in-suite checkout, every detail was carefully curated. The spa treatment was arguably the best in the world."
      }
    ]
  },
  {
    id: "royal-crest-paris",
    name: "Royal Crest George V",
    description: "Steeped in Parisian romance, Royal Crest George V commands spectacular views of the Eiffel Tower. Steps away from the Champs-Élysées, this masterpiece features lavish crystal chandeliers, high-fashion art deco interiors, and a world-renowned wellness spa.",
    location: "Paris, France",
    rating: 4.8,
    reviewsCount: 298,
    basePrice: 720,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Eiffel Tower Views", "Art Deco Styling", "Wellness Center", "Patisserie Room", "VIP Shopping", "Heated Pool"],
    coordinates: { lat: 48.8566, lng: 2.3522 },
    rooms: [
      {
        id: "rc-paris-deluxe",
        name: "Deluxe Parisian Room",
        description: "Exquisite Parisian flair meets modern tech. High ceilings, plaster moldings, an opulent king bed, and a private balcony overlooking the internal courtyard lined with white roses.",
        price: 720,
        capacity: 2,
        size: "50 m²",
        bedType: "King Size",
        images: [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Free Wi-Fi", "Macaron Platter", "Marble Bath", "Courtyard View", "Nespresso", "Pillow Menu"],
        available: true
      },
      {
        id: "rc-paris-signature",
        name: "Champs-Élysées View Suite",
        description: "A breathtaking suite boasting direct views of Paris's iconic boulevard. Features a marble fireplace, a plush salon area, and dedicated VIP access to high-fashion showrooms.",
        price: 1100,
        capacity: 3,
        size: "80 m²",
        bedType: "Super King Size",
        images: [
          "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Eiffel/Avenue View", "Bespoke Concierge", "Dior Bath Amenities", "Private Dining Salon"],
        available: true
      },
      {
        id: "rc-paris-presidential",
        name: "The Imperial Versailles Suite",
        description: "A monumental residence recreating the luxury of Versailles. Silk wall coverings, antiques of museum quality, a majestic dining table for 10, and a personal round-the-clock butler.",
        price: 3200,
        capacity: 4,
        size: "260 m²",
        bedType: "2x King Size",
        images: [
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: [" Versailles Decor", "24hr Butler", "Private Elevator", "Wine Tasting Lounge", "Personal Chef"],
        available: true
      }
    ],
    reviews: [
      {
        id: "rev-3",
        author: "Jean-Louis Dupont",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
        rating: 4.8,
        date: "May 20, 2026",
        comment: "Spectacular. The attention to detail in the Versailles Suite is staggering. We were treated like royalty. Waking up to fresh pastries and the Eiffel Tower view is something I will never forget."
      }
    ]
  },
  {
    id: "royal-crest-dubai",
    name: "Royal Crest The Palm",
    description: "Soaring above the turquoise waters of the Arabian Gulf, Royal Crest The Palm represents the epitome of futuristic ultra-luxury. A grand architectural marvel containing a private sandy beach, an underwater dining hall, and floating sky villas.",
    location: "Dubai, UAE",
    rating: 4.95,
    reviewsCount: 521,
    basePrice: 850,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Private Beach", "Underwater Bar", "Infinity Pools", "Helipad & Yacht", "Gold-leaf Spa", "Sky Lounge"],
    coordinates: { lat: 25.1124, lng: 55.1390 },
    rooms: [
      {
        id: "rc-dubai-deluxe",
        name: "Deluxe Ocean Vista",
        description: "Gaze out onto the deep blue waters of the Gulf from a sprawling marble balcony. Includes golden fixtures, a deluxe soaking tub, smart room glass triggers, and premium linen sheets.",
        price: 850,
        capacity: 2,
        size: "60 m²",
        bedType: "King Size",
        images: [
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Ocean View Balcony", "Gold Fittings", "Smart Automation", "Bvlgari Toiletries", "Free Wi-Fi"],
        available: true
      },
      {
        id: "rc-dubai-villa",
        name: "Floating Overwater Sky Villa",
        description: "An architectural masterpiece detached from the mainland, featuring glass floors directly above the coral reefs, a private plunge pool, and direct yacht access.",
        price: 1800,
        capacity: 4,
        size: "140 m²",
        bedType: "2x King Size",
        images: [
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Plunge Pool", "Glass Floors", "Yacht Decking", "Private Jet Ski", "24/7 Chef Service"],
        available: true
      },
      {
        id: "rc-dubai-royal",
        name: "The Royal Obsidian Residence",
        description: "The peak of opulence. Featuring gold-plated walls, an in-house private cinema, a 30-meter private infinity pool, a multi-car showroom, and a personal team of 5 staff members.",
        price: 4900,
        capacity: 8,
        size: "550 m²",
        bedType: "4x California King",
        images: [
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Private Cinema", "Infinity Pool", "Gold Walls", "Showroom", "Dedicated Staff", "Cocktail Bar"],
        available: true
      }
    ],
    reviews: [
      {
        id: "rev-4",
        author: "Alexander Romanov",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80",
        rating: 5,
        date: "May 15, 2026",
        comment: "This resort is beyond comprehension. The Floating Sky Villa feels like staying on a luxury vessel in paradise. Gold, marble, glass, service, everything is 10/10."
      }
    ]
  },
  {
    id: "royal-crest-maldives",
    name: "Royal Crest Maldives Sanctuary",
    description: "An untouched tropical paradise where hyper-luxury meets serene ocean life. Tucked away in a private atoll, this escape offers stunning water villas, coral nursery dives, and Michelin dining under the stars.",
    location: "Maldives",
    rating: 4.92,
    reviewsCount: 184,
    basePrice: 900,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Overwater Bungalows", "Coral Nursery", "Starlit Beach BBQ", "Underwater Spa", "Sunset Cruises", "Personal Marine Biologist"],
    coordinates: { lat: 3.2028, lng: 73.2207 },
    rooms: [
      {
        id: "rc-maldives-lagoon",
        name: "Lagoon Oasis Overwater Villa",
        description: "Step straight into the warm ocean from your bedroom. This overwater villa offers an expansive sundeck, a glass floor viewing panel, a private plunge pool, and a luxury outdoor rainfall shower.",
        price: 900,
        capacity: 2,
        size: "70 m²",
        bedType: "King Size",
        images: [
          "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Direct Lagoon Access", "Plunge Pool", "Glass Viewing Floor", "Outdoor Rain Shower", "Hammock"],
        available: true
      },
      {
        id: "rc-maldives-grand",
        name: "Grand Coral Ocean Residence",
        description: "An ultimate multi-room floating sanctuary with panoramic glass walls, high-definition telescope for stargazing, customized infinity pool, and around-the-clock chef services.",
        price: 1850,
        capacity: 5,
        size: "180 m²",
        bedType: "2x Super King Size",
        images: [
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
        ],
        amenities: ["Telescope", "Infinity Pool", "Private Butler & Chef", "Ocean Hammock", "Wine Rack"],
        available: true
      }
    ],
    reviews: [
      {
        id: "rev-5",
        author: "Sophia Martinez",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
        rating: 5,
        date: "May 04, 2026",
        comment: "This resort is the physical definition of heaven. Swimming with manta rays directly off the deck of our Lagoon Villa was surreal. The underwater spa was an incredible wellness journey."
      }
    ]
  }
];

export const AMENITIES_LIST = [
  "Bespoke Butler",
  "Michelin Dining",
  "Private Spa",
  "Limousine Service",
  "Wine Cellar",
  "Helipad Access",
  "Eiffel Tower Views",
  "Art Deco Styling",
  "Wellness Center",
  "Heated Pool",
  "Private Beach",
  "Underwater Bar",
  "Infinity Pools",
  "Gold-leaf Spa",
  "Sky Lounge",
  "Overwater Bungalows",
  "Coral Nursery"
];

export const LOCATIONS_LIST = [
  "London, UK",
  "Paris, France",
  "Dubai, UAE",
  "Maldives"
];

export const SERVICES_DATA = [
  {
    id: "serv-butler",
    title: "Bespoke Butler Service",
    description: "Enjoy round-the-clock dedicated butler assistance trained to the rigorous standards of royal households, ensuring absolute fulfillment of your requests.",
    icon: "FaConciergeBell"
  },
  {
    id: "serv-dining",
    title: "Michelin-Star Gastronomy",
    description: "Embark on culinary journeys curated by legendary chefs, boasting private table dining, rare vintage wine pairings, and customized menus.",
    icon: "FaUtensils"
  },
  {
    id: "serv-spa",
    title: "Wellness & Royal Spas",
    description: "Restore balance with advanced cellular beauty treatments, hot-stone therapy, gold-leaf facials, and private hydrotherapy suites.",
    icon: "FaSpa"
  },
  {
    id: "serv-transport",
    title: "Elite Fleet & Aviation",
    description: "Arrive in peerless style via private helicopter landings, superyacht docking charters, or our chauffeured fleet of Rolls-Royce Phantoms.",
    icon: "FaHelicopter"
  }
];

export const TESTIMONIALS_DATA = [
  {
    id: "test-1",
    author: "Sir Reginald Hargreeves",
    title: "Global Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    comment: "Royal Crest has set a new global benchmark for hospitality. Their commitment to privacy, flawless butler attention, and grand architecture makes it my only choice."
  },
  {
    id: "test-2",
    author: "Lady Victoria Sterling",
    title: "Philanthropist & Tastemaker",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    comment: "The French art-deco inspiration in Paris and the floating sky villas in Dubai are absolute works of art. The concierge desk operates with absolute magic."
  },
  {
    id: "test-3",
    author: "Count Marcus von Buelow",
    title: "Aviation Magnate",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    comment: "A breathtaking integration of modern intelligence and historic royal luxury. The custom yacht charters and helipad transfers are perfectly streamlined."
  }
];

export const GALLERY_DATA = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&q=80"
];
