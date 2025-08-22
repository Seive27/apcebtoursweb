import React from "react";
import Navbar from "./Navbar";

function Tours() {
  const tourPackages = [
    {
      id: 1,
      title: "City Tour",
      itinerary: [
        "Temple of Leah",
        "Sirao Flower Garden",
        "La Vie Parisienne",
        "Heritage Monument",
        "Yap-Sandiego Ancestral House",
        "Basilica del Santo Niño",
        "Magellan's Cross",
        "Fort San Pedro"
      ],
      pricing: {
        sedan: "₱3,500",
        suv: "₱4,500",
        van: "₱5,500"
      },
      duration: "Full Day",
      description: "Explore Cebu's rich history and cultural landmarks including ancient temples and historical sites.",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada",
      rating: 4.9,
      highlights: ["Cultural Sites", "Photo Stops", "Local Guide"]
    },
    {
      id: 2,
      title: "Moalboal Tour",
      itinerary: [
        "Kawasan Falls Canyoneering",
        "Sardine Run Experience",
        "Turtle Spotting",
        "White Beach",
        "Local Lunch",
        "Swimming & Snorkeling"
      ],
      pricing: {
        sedan: "₱6,000",
        suv: "₱7,500",
        van: "₱9,000"
      },
      duration: "Full Day",
      description: "Adventure-packed day with canyoneering, marine life encounters, and pristine beaches in Moalboal.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256",
      rating: 4.8,
      highlights: ["Canyoneering", "Sardine Run", "Beach Time"]
    },
    {
      id: 3,
      title: "Oslob Tour",
      itinerary: [
        "Whale Shark Watching",
        "Tumalog Falls",
        "Cuartel Ruins",
        "Local Breakfast",
        "Souvenir Shopping",
        "Beach Time"
      ],
      pricing: {
        sedan: "₱7,000",
        suv: "₱8,500",
        van: "₱10,000"
      },
      duration: "Full Day",
      description: "Swimming with gentle giants and exploring beautiful waterfalls in the historic town of Oslob.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5",
      rating: 5.0,
      highlights: ["Whale Sharks", "Waterfalls", "History"]
    },
    {
      id: 4,
      title: "Moalboal to Oslob (2 Days)",
      itinerary: [
        "Day 1: Kawasan Falls Canyoneering",
        "Day 1: Moalboal Beach Activities",
        "Day 1: Overnight Stay",
        "Day 2: Whale Shark Watching",
        "Day 2: Tumalog Falls",
        "Day 2: Return to Cebu City"
      ],
      pricing: {
        sedan: "₱12,000",
        suv: "₱15,000",
        van: "₱18,000"
      },
      duration: "2 Days",
      description: "Ultimate two-day adventure combining the best of Moalboal and Oslob with overnight accommodation.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      rating: 4.9,
      highlights: ["2-Day Adventure", "Accommodation", "Best of Both"]
    },
    {
      id: 5,
      title: "City + Moalboal + Oslob (3 Days)",
      itinerary: [
        "Day 1: Complete City Tour",
        "Day 2: Moalboal Adventure",
        "Day 2: Kawasan Falls",
        "Day 3: Oslob Whale Watching",
        "Day 3: Tumalog Falls",
        "Accommodations Included"
      ],
      pricing: {
        sedan: "₱18,000",
        suv: "₱22,000",
        van: "₱26,000"
      },
      duration: "3 Days",
      description: "Comprehensive three-day journey covering Cebu's cultural heritage, adventure activities, and marine encounters.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      rating: 4.8,
      highlights: ["3-Day Package", "All Inclusive", "Complete Experience"]
    },
    {
      id: 6,
      title: "Bohol Countryside Tour",
      itinerary: [
        "Chocolate Hills Viewing",
        "Tarsier Sanctuary",
        "Man-Made Forest",
        "Bamboo Hanging Bridge",
        "Blood Compact Monument",
        "Baclayon Church"
      ],
      pricing: {
        sedan: "₱8,500",
        suv: "₱10,000",
        van: "₱12,000"
      },
      duration: "Full Day",
      description: "Discover Bohol's natural wonders including the famous Chocolate Hills and adorable tarsiers.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      rating: 4.8,
      highlights: ["Chocolate Hills", "Tarsiers", "Natural Wonders"]
    },
    {
      id: 7,
      title: "Bohol Island Hopping",
      itinerary: [
        "Dolphin Watching",
        "Virgin Island",
        "Balicasag Island Snorkeling",
        "Beach Lunch",
        "Swimming & Relaxation",
        "Sunset Viewing"
      ],
      pricing: {
        sedan: "₱9,000",
        suv: "₱11,000",
        van: "₱13,500"
      },
      duration: "Full Day",
      description: "Island hopping adventure in Bohol with dolphin watching, snorkeling, and pristine beaches.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      rating: 4.7,
      highlights: ["Dolphin Watching", "Island Hopping", "Snorkeling"]
    },
    {
      id: 8,
      title: "Panglao Tour",
      itinerary: [
        "Alona Beach",
        "Hinagdanan Cave",
        "Bohol Bee Farm",
        "Nova Shell Museum",
        "Beach Activities",
        "Local Seafood Lunch"
      ],
      pricing: {
        sedan: "₱7,500",
        suv: "₱9,000",
        van: "₱11,000"
      },
      duration: "Full Day",
      description: "Explore the beautiful island of Panglao with its stunning beaches, caves, and local attractions.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19",
      rating: 4.6,
      highlights: ["Alona Beach", "Cave Exploration", "Local Culture"]
    },
    {
      id: 9,
      title: "Bantayan Land Tour 1",
      itinerary: [
        "Santa Fe Beach",
        "Kota Park",
        "Cliff Jumping",
        "Local Market Visit",
        "Sunset Beach Walk",
        "Traditional Lunch"
      ],
      pricing: {
        sedan: "₱6,500",
        suv: "₱8,000",
        van: "₱9,500"
      },
      duration: "Full Day",
      description: "Discover Bantayan Island's pristine beaches and local culture with exciting land-based activities.",
      image: "https://images.unsplash.com/photo-1520454974749-611b7248ffdb",
      rating: 4.6,
      highlights: ["Santa Fe Beach", "Cliff Jumping", "Local Culture"]
    },
    {
      id: 10,
      title: "Bantayan Land Tour 2",
      itinerary: [
        "Paradise Beach",
        "Virgin Island",
        "Ogtong Cave Resort",
        "Salt Making Demo",
        "Local Cuisine Tasting",
        "Beach Photography"
      ],
      pricing: {
        sedan: "₱6,800",
        suv: "₱8,300",
        van: "₱9,800"
      },
      duration: "Full Day",
      description: "Extended Bantayan exploration featuring hidden beaches, cave resorts, and traditional salt making.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      rating: 4.5,
      highlights: ["Paradise Beach", "Cave Resort", "Salt Making"]
    },
    {
      id: 11,
      title: "Bantayan Island Hopping",
      itinerary: [
        "Virgin Island",
        "Hilantagaan Island",
        "Silion Island",
        "Snorkeling Adventures",
        "Beach Picnic Lunch",
        "Swimming & Relaxation"
      ],
      pricing: {
        sedan: "₱8,000",
        suv: "₱9,500",
        van: "₱11,500"
      },
      duration: "Full Day",
      description: "Island hopping adventure around Bantayan's pristine islands with snorkeling and beach activities.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      rating: 4.7,
      highlights: ["3 Islands", "Snorkeling", "Beach Picnic"]
    }
  ];

  const tourCategories = [
    {
      icon: "🏝️",
      title: "Island Adventures",
      description: "Explore pristine islands and hidden beaches across the Philippine archipelago.",
      count: "12 Tours"
    },
    {
      icon: "🏛️",
      title: "Cultural Heritage",
      description: "Discover rich Filipino history and traditional cultural sites.",
      count: "8 Tours"
    },
    {
      icon: "🤿",
      title: "Underwater Experiences",
      description: "Dive into crystal-clear waters and encounter marine life.",
      count: "6 Tours"
    },
    {
      icon: "⛰️",
      title: "Adventure Sports",
      description: "Adrenaline-pumping activities for thrill-seekers.",
      count: "5 Tours"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3')"
          }}
        >
          <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0, 53, 95, 0.75)' }}></div>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 via-slate-800/60 to-slate-900/80"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          <div className="mb-6">
            <span 
              className="inline-block px-5 py-2 border rounded-full text-sm font-medium tracking-wide text-white"
              style={{ 
                backgroundColor: '#eec218', 
                color: '#00355f',
                border: 'none'
              }}
            >
              TOUR PACKAGES
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-normal text-white mb-8 leading-tight">
            Explore
            <span 
              className="block font-semibold"
              style={{ color: '#eec218' }}
            >
              Cebu
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto font-normal leading-relaxed text-white/95">
            Discover the beauty of the Philippines with our carefully curated tour packages. 
            From pristine beaches to cultural heritage sites.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              className="px-12 py-5 font-semibold text-lg rounded-lg hover:scale-105 transition-all duration-300 shadow-xl text-white border-0"
              style={{ 
                backgroundColor: '#eec218',
                color: '#00355f'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#d4a617';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#eec218';
              }}
            >
              Browse Tours
            </button>
            <button 
              className="px-12 py-5 bg-transparent border-2 border-white/40 text-white font-semibold text-lg rounded-lg hover:bg-white/10 hover:scale-105 transition-all duration-300"
            >
              Custom Package
            </button>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>25+</div>
              <div className="text-white/90 text-sm font-medium">Tour Options</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>1000+</div>
              <div className="text-white/90 text-sm font-medium">Happy Travelers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>5★</div>
              <div className="text-white/90 text-sm font-medium">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>Expert</div>
              <div className="text-white/90 text-sm font-medium">Local Guides</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Categories Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Tour Categories
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-normal">
              Choose from our diverse range of tour experiences tailored to every type of traveler
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tourCategories.map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: '#00355f' }}>
                    {category.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-normal mb-4">{category.description}</p>
                  <span 
                    className="text-sm font-medium px-3 py-1 rounded-lg"
                    style={{ 
                      backgroundColor: '#f8f9fa',
                      color: '#00355f'
                    }}
                  >
                    {category.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Tours Grid */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              All Tour Packages
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-normal">
              Handpicked experiences that showcase the best of Cebu and surrounding islands
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tourPackages.map((tour) => (
              <div key={tour.id} className="group">
                <div className="bg-white rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200">
                  <div className="relative overflow-hidden">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg">
                      <span className="text-sm font-medium" style={{ color: '#00355f' }}>
                        ⭐ {tour.rating}
                      </span>
                    </div>
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-lg" style={{ backgroundColor: '#eec218' }}>
                      <span className="text-sm font-semibold" style={{ color: '#00355f' }}>
                        From {tour.pricing.sedan}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold group-hover:opacity-80 transition-opacity" style={{ color: '#00355f' }}>
                        {tour.title}
                      </h3>
                      <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-lg font-medium">
                        {tour.duration}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed font-normal">
                      {tour.description}
                    </p>

                    {/* Itinerary Preview */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold mb-2" style={{ color: '#00355f' }}>Itinerary Highlights:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {tour.itinerary.slice(0, 3).map((item, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-yellow-500 mr-2">•</span>
                            {item}
                          </li>
                        ))}
                        {tour.itinerary.length > 3 && (
                          <li className="text-gray-500 italic">
                            +{tour.itinerary.length - 3} more activities
                          </li>
                        )}
                      </ul>
                    </div>

                    {/* Pricing */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold mb-2" style={{ color: '#00355f' }}>Pricing:</h4>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Sedan: <strong>{tour.pricing.sedan}</strong></span>
                        <span className="text-gray-600">SUV: <strong>{tour.pricing.suv}</strong></span>
                        <span className="text-gray-600">Van: <strong>{tour.pricing.van}</strong></span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {tour.highlights.map((highlight, index) => (
                        <span 
                          key={index} 
                          className="text-xs px-2 py-1 rounded-lg border"
                          style={{ 
                            backgroundColor: '#f8f9fa',
                            color: '#00355f',
                            borderColor: '#e9ecef'
                          }}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    
                    <button 
                      className="w-full py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300"
                      style={{ backgroundColor: '#00355f' }}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Why Book With Us
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-normal">
              Experience the difference with our professional service and local expertise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-white rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform duration-300"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '#00355f' }}>
                  Local Expertise
                </h3>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Born and raised guides who know every hidden gem and secret spot in the Philippines.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform duration-300"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '#00355f' }}>
                  Best Prices
                </h3>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Competitive pricing with no hidden fees. Get the best value for your money.
                </p>
              </div>
            </div>

            <div className="text-center group">
              <div className="bg-white rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform duration-300"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '#00355f' }}>
                  Customer Care
                </h3>
                <p className="text-gray-600 leading-relaxed font-normal">
                  24/7 support and personalized service to ensure your trip exceeds expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6" style={{ backgroundColor: '#00355f' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-normal text-white mb-6">
            Ready for Your Adventure?
          </h2>
          <p className="text-xl text-white/90 mb-12 font-normal">
            Contact us today to customize your perfect Philippine getaway. Our experienced guides are ready to make your trip unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              className="px-8 py-4 font-semibold rounded-lg transition-all duration-300 shadow-lg"
              style={{ 
                backgroundColor: '#eec218',
                color: '#00355f'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#d4a617';
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#eec218';
                e.target.style.transform = 'scale(1)';
              }}
            >
              Contact Us Now
            </button>
            <button 
              className="px-8 py-4 bg-transparent border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 hover:scale-105 transition-all duration-300"
            >
              View Custom Tours
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6" style={{ backgroundColor: '#001a2e' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-semibold text-white mb-4">
                AP Cebu Tours & Transport
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed font-normal">
                Your trusted partner for exploring the beautiful islands of Cebu and beyond. 
                We specialize in creating personalized travel experiences that showcase the best of Philippine hospitality.
              </p>
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-105"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-105"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-105"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <a 
                    href="#tours" 
                    className="text-gray-300 transition-colors font-normal"
                    style={{ color: '#a0aec0' }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#eec218';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#a0aec0';
                    }}
                  >
                    All Tours
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-gray-300 transition-colors font-normal"
                    style={{ color: '#a0aec0' }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#eec218';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#a0aec0';
                    }}
                  >
                    Book Online
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-gray-300 transition-colors font-normal"
                    style={{ color: '#a0aec0' }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#eec218';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#a0aec0';
                    }}
                  >
                    Custom Packages
                  </a>
                </li>
                <li>
                  <a 
                    href="#" 
                    className="text-gray-300 transition-colors font-normal"
                    style={{ color: '#a0aec0' }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#eec218';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#a0aec0';
                    }}
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center space-x-3">
                  <svg 
                    className="w-5 h-5" 
                    style={{ color: '#eec218' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-normal" style={{ color: '#a0aec0' }}>Cebu City, Philippines</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg 
                    className="w-5 h-5" 
                    style={{ color: '#eec218' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="font-normal" style={{ color: '#a0aec0' }}>+63 XXX XXX XXXX</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg 
                    className="w-5 h-5" 
                    style={{ color: '#eec218' }}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="font-normal" style={{ color: '#a0aec0' }}>info@apcebutours.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400 font-normal">
              © 2025 AP Cebu Tours & Transport. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Tours;