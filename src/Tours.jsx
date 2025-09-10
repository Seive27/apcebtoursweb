import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Tours = () => {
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
        "Fort San Pedro",
      ],
      pricing: { sedan: "₱3,500", suv: "₱4,500", van: "₱5,500" },
      duration: "Full Day",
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
        "Swimming & Snorkeling",
      ],
      pricing: { sedan: "₱6,000", suv: "₱7,500", van: "₱9,000" },
      duration: "Full Day",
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
        "Beach Time",
      ],
      pricing: { sedan: "₱7,000", suv: "₱8,500", van: "₱10,000" },
      duration: "Full Day",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* Header Section */}
      <div
        className="relative text-white py-20 w-full bg-blue-900"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-blue-900 bg-opacity-70"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Explore <span className="text-yellow-400">Cebu</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover the beauty of the Philippines with our carefully curated
            tour packages.
          </p>
        </div>
      </div>

      {/* Tours Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {tourPackages.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden group"
            >
              {/* Image Placeholder */}
              <div className="h-64 bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center border-b border-gray-100">
                <div className="text-center text-gray-400">
                  <svg
                    className="w-16 h-16 mx-auto mb-2"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 .9 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                  </svg>
                  <p className="text-sm font-medium">Tour Image</p>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-900 transition-colors duration-300">
                    {tour.title}
                  </h3>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                    {tour.duration}
                  </span>
                </div>

                {/* Itinerary */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3 text-lg">
                    Itinerary
                  </h4>
                  <ul className="space-y-2">
                    {tour.itinerary.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start text-gray-600"
                      >
                        <svg
                          className="w-5 h-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing */}
                <div className="border-t border-gray-100 pt-6">
                  <h4 className="font-semibold text-gray-800 mb-4 text-lg">
                    Vehicle Pricing
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Sedan
                      </div>
                      <div className="text-lg font-bold text-blue-900">
                        {tour.pricing.sedan}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        SUV
                      </div>
                      <div className="text-lg font-bold text-blue-900">
                        {tour.pricing.suv}
                      </div>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                        Van
                      </div>
                      <div className="text-lg font-bold text-blue-900">
                        {tour.pricing.van}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Book Now Button (Link) */}
                <Link
                  to={`/booking?tour=${encodeURIComponent(tour.title)}`}
                  className="w-full block text-center py-3 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300 mt-6"
                  style={{ backgroundColor: "#00355f" }}
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tours;
