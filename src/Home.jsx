import React from "react";
import Navbar from "./Navbar";

function Home() {
  const featuredTours = [
    {
      id: 1,
      title: "Island Hopping Adventure",
      description: "Discover pristine beaches and crystal-clear waters across Cebu's most beautiful islands.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      price: "₱2,500",
      duration: "Full Day",
      rating: 4.8,
      highlights: ["3 Islands", "Lunch Included", "Snorkeling"]
    },
    {
      id: 2,
      title: "Temple & Heritage Tour",
      description: "Explore Cebu's rich history and stunning temples including the famous Temple of Leah.",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada",
      price: "₱1,800",
      duration: "Half Day",
      rating: 4.9,
      highlights: ["Cultural Sites", "Photo Stops", "Local Guide"]
    },
    {
      id: 3,
      title: "Oslob Whale Shark Experience",
      description: "Swimming with gentle giants in their natural habitat - an unforgettable experience.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5",
      price: "₱3,200",
      duration: "Full Day",
      rating: 5.0,
      highlights: ["Whale Sharks", "Transportation", "Breakfast"]
    },
    {
      id: 4,
      title: "Siquijor Mystical Island",
      description: "Uncover the mysteries and natural beauty of the enchanting Siquijor Island.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      price: "₱2,800",
      duration: "2 Days",
      rating: 4.7,
      highlights: ["Overnight Stay", "Waterfalls", "Local Culture"]
    },
    {
      id: 5,
      title: "Canyoneering Adventure",
      description: "Thrill-seeking adventure through Kawasan Falls with jumps, slides, and rappelling.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256",
      price: "₱2,200",
      duration: "Full Day",
      rating: 4.6,
      highlights: ["Rappelling", "Cliff Jumping", "Equipment"]
    },
    {
      id: 6,
      title: "Bohol Countryside Tour",
      description: "Visit the famous Chocolate Hills and meet adorable tarsiers in their natural habitat.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      price: "₱2,900",
      duration: "Full Day",
      rating: 4.8,
      highlights: ["Chocolate Hills", "Tarsier Sanctuary", "River Cruise"]
    }
  ];

  const featuredContent = [
    {
      id: 1,
      type: "Travel Guide",
      title: "Best Time to Visit Cebu",
      description: "Essential information about weather, seasons, and peak travel times for your perfect Cebu vacation.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      readTime: "5 min read"
    },
    {
      id: 2,
      type: "Local Tips",
      title: "Filipino Cuisine Must-Try",
      description: "Discover authentic local dishes and the best restaurants to experience Philippine flavors.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
      readTime: "7 min read"
    },
    {
      id: 3,
      type: "Adventure",
      title: "Safety Tips for Island Hopping",
      description: "Important safety guidelines and what to expect during your island hopping adventures.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400",
      readTime: "4 min read"
    },
    {
      id: 4,
      type: "Culture",
      title: "Philippine Festivals & Events",
      description: "Plan your visit around vibrant local festivals and cultural celebrations throughout the year.",
      image: "https://images.unsplash.com/photo-1533094602577-198d32995651?w=400",
      readTime: "6 min read"
    }
  ];

  const services = [
    {
      icon: "🚐",
      title: "Airport Transfers",
      description: "Comfortable and reliable transportation from Cebu Airport to your hotel or destination."
    },
    {
      icon: "🏝️",
      title: "Island Tours",
      description: "Expertly guided tours to the most beautiful islands and beaches in the region."
    },
    {
      icon: "🎯",
      title: "Custom Packages",
      description: "Tailored itineraries designed around your interests and travel preferences."
    },
    {
      icon: "🏨",
      title: "Hotel Booking",
      description: "Assistance with accommodation booking at the best rates and locations."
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
              DISCOVER THE PHILIPPINES
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-normal text-white mb-8 leading-tight">
            Explore Cebu's
            <span 
              className="block font-semibold"
              style={{ color: '#eec218' }}
            >
              Hidden Paradise
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto font-normal leading-relaxed text-white/95">
            Professional tours and transportation services that showcase the breathtaking beauty of Cebu Islands. 
            From pristine beaches to cultural treasures, create memories that last a lifetime.
          </p>
          
          <div className="flex justify-center items-center">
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
              Book Now
            </button>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>1000+</div>
              <div className="text-white/90 text-sm font-medium">Happy Travelers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>15+</div>
              <div className="text-white/90 text-sm font-medium">Tour Packages</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>5★</div>
              <div className="text-white/90 text-sm font-medium">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold" style={{ color: '#eec218' }}>24/7</div>
              <div className="text-white/90 text-sm font-medium">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Our Services
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-normal">
              Comprehensive travel solutions for your perfect Philippine adventure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: '#00355f' }}>
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-normal">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Featured Tours
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-normal">
              Handpicked experiences that showcase the best of Cebu and surrounding islands
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredTours.map((tour) => (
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
                        {tour.price}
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
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button 
              className="px-8 py-4 font-semibold rounded-lg transition-all duration-300 border-2"
              style={{ 
                backgroundColor: 'transparent',
                color: '#00355f',
                borderColor: '#00355f'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#00355f';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent';
                e.target.style.color = '#00355f';
              }}
            >
              View All Tours
            </button>
          </div>
        </div>
      </section>

      {/* Featured Content Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Travel Insights
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-normal">
              Expert guides and local insights to help you make the most of your Philippine adventure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredContent.map((content) => (
              <article key={content.id} className="group cursor-pointer">
                <div className="bg-white rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-200">
                  <div className="relative overflow-hidden">
                    <img
                      src={content.image}
                      alt={content.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div 
                      className="absolute top-3 left-3 text-xs px-2 py-1 rounded-lg font-medium"
                      style={{ 
                        backgroundColor: '#00355f',
                        color: 'white'
                      }}
                    >
                      {content.type}
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <h3 className="text-lg font-semibold mb-3 group-hover:opacity-80 transition-opacity" style={{ color: '#00355f' }}>
                      {content.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 font-normal">
                      {content.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">{content.readTime}</span>
                      <span 
                        className="text-sm font-medium group-hover:translate-x-1 transition-transform"
                        style={{ color: '#00355f' }}
                      >
                        Read More →
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Why Choose Us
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
                  Safety First
                </h3>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Professional equipment and certified guides ensure your safety on every adventure.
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
                  Memorable Experiences
                </h3>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Creating lifelong memories with personalized service and attention to detail.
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
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl text-white/90 mb-12 font-normal">
            Let us help you create unforgettable memories in the beautiful Philippines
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
              Book Your Tour Now
            </button>
            <button 
              className="px-8 py-4 bg-transparent border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 hover:scale-105 transition-all duration-300"
            >
              Get Custom Quote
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
                    Popular Tours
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
                    Travel Tips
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
                    Reviews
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

export default Home;
