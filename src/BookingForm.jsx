import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';

function BookingForm() {
  const location = useLocation();
  const selectedTour = location.state?.tour || {};
  
  const [formData, setFormData] = useState({
    tourPackage: selectedTour.title || '',
    customerName: '',
    email: '',
    phone: '',
    tourDate: '',
    numberOfGuests: 1,
    vehicleType: 'sedan',
    specialRequests: '',
    emergencyContact: '',
    emergencyPhone: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form after success message
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        tourPackage: selectedTour.title || '',
        customerName: '',
        email: '',
        phone: '',
        tourDate: '',
        numberOfGuests: 1,
        vehicleType: 'sedan',
        specialRequests: '',
        emergencyContact: '',
        emergencyPhone: ''
      });
    }, 3000);
  };

  const getSelectedPrice = () => {
    if (!selectedTour.pricing) return 'Contact for pricing';
    return selectedTour.pricing[formData.vehicleType] || 'Contact for pricing';
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh] px-6">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center max-w-md mx-auto">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ backgroundColor: '#eec218' }}
            >
              <svg className="w-8 h-8" style={{ color: '#00355f' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-4" style={{ color: '#00355f' }}>
              Booking Confirmed!
            </h2>
            <p className="text-gray-600 mb-6">
              Thank you for your booking. We'll contact you shortly with confirmation details and payment instructions.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: '#00355f', color: 'white' }}
            >
              Book Another Tour
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Navbar />
      
      <div className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#00355f' }}>
              Book Your Adventure
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Complete the form below to secure your spot on this amazing journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Tour Information Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div 
                className="px-8 py-6 border-b border-gray-100"
                style={{ backgroundColor: '#f8f9fa' }}
              >
                <h2 className="text-2xl font-semibold" style={{ color: '#00355f' }}>
                  Tour Information
                </h2>
              </div>
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Selected Tour Package
                    </label>
                    <input
                      type="text"
                      name="tourPackage"
                      value={formData.tourPackage}
                      readOnly
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl font-medium text-gray-700 cursor-not-allowed transition-all duration-300"
                      style={{ backgroundColor: '#f8f9fa' }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Tour Duration
                    </label>
                    <input
                      type="text"
                      value={selectedTour.duration || 'Full Day'}
                      readOnly
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl font-medium text-gray-700 cursor-not-allowed transition-all duration-300"
                      style={{ backgroundColor: '#f8f9fa' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Information Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div 
                className="px-8 py-6 border-b border-gray-100"
                style={{ backgroundColor: '#f8f9fa' }}
              >
                <h2 className="text-2xl font-semibold" style={{ color: '#00355f' }}>
                  Customer Information
                </h2>
              </div>
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: formData.customerName ? '#eec218' : '#e5e7eb'
                      }}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: formData.email ? '#eec218' : '#e5e7eb'
                      }}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: formData.phone ? '#eec218' : '#e5e7eb'
                      }}
                      placeholder="+63 XXX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Emergency Contact Phone
                    </label>
                    <input
                      type="tel"
                      name="emergencyPhone"
                      value={formData.emergencyPhone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: formData.emergencyPhone ? '#eec218' : '#e5e7eb'
                      }}
                      placeholder="+63 XXX XXX XXXX"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Details Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div 
                className="px-8 py-6 border-b border-gray-100"
                style={{ backgroundColor: '#f8f9fa' }}
              >
                <h2 className="text-2xl font-semibold" style={{ color: '#00355f' }}>
                  Booking Details
                </h2>
              </div>
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Preferred Tour Date *
                    </label>
                    <input
                      type="date"
                      name="tourDate"
                      value={formData.tourDate}
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: formData.tourDate ? '#eec218' : '#e5e7eb'
                      }}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Number of Guests *
                    </label>
                    <select
                      name="numberOfGuests"
                      value={formData.numberOfGuests}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 border-2 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: '#eec218'
                      }}
                    >
                      {[1,2,3,4,5,6,7,8,9,10].map(num => (
                        <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Vehicle Type *
                    </label>
                    <select
                      name="vehicleType"
                      value={formData.vehicleType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-4 border-2 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700"
                      style={{ 
                        backgroundColor: 'white',
                        borderColor: '#eec218'
                      }}
                    >
                      <option value="sedan">Sedan</option>
                      <option value="suv">SUV</option>
                      <option value="van">Van</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                      Estimated Price
                    </label>
                    <div 
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl font-bold text-lg"
                      style={{ 
                        backgroundColor: '#f0f9ff',
                        color: '#00355f',
                        borderColor: '#eec218'
                      }}
                    >
                      {getSelectedPrice()}
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <label className="block text-sm font-semibold mb-3" style={{ color: '#00355f' }}>
                    Special Requests or Notes
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 transition-all duration-300 text-gray-700 resize-none"
                    style={{ 
                      backgroundColor: 'white',
                      borderColor: formData.specialRequests ? '#eec218' : '#e5e7eb'
                    }}
                    placeholder="Any dietary restrictions, accessibility needs, or special occasions we should know about..."
                  />
                </div>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-blue-50 rounded-2xl border-2 border-blue-100 p-6">
              <div className="flex items-start space-x-4">
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: '#00355f' }}
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#00355f' }}>
                    Important Booking Information
                  </h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• This is a booking request. Final confirmation will be sent via email within 24 hours.</li>
                    <li>• Payment instructions will be provided upon confirmation.</li>
                    <li>• Cancellation policy applies as per our terms and conditions.</li>
                    <li>• Weather conditions may affect tour schedules.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-12 py-5 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ 
                  backgroundColor: isSubmitting ? '#94a3b8' : '#eec218',
                  color: '#00355f',
                  minWidth: '200px'
                }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  'Submit Booking Request'
                )}
              </button>
              <p className="text-sm text-gray-500 mt-4">
                By submitting this form, you agree to our terms and conditions
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;