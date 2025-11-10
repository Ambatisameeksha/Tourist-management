import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, Users, MapPin, Check, X, Info, Star } from 'lucide-react';
import { usePackageStore } from '../store/packageStore';
import { useBookingStore } from '../store/bookingStore';
import { useAuthStore } from '../store/authStore';
import Button from '../components/ui/Button';
import StarRating from '../components/ui/StarRating';

const PackageDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPackageById, packages, fetchPackages } = usePackageStore();
  const { createBooking } = useBookingStore();
  const { isAuthenticated } = useAuthStore();
  
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [travelers, setTravelers] = useState<number>(2);
  const [isBooking, setIsBooking] = useState<boolean>(false);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  
  useEffect(() => {
    if (packages.length === 0) {
      fetchPackages();
    }
  }, [fetchPackages, packages.length]);
  
  const packageData = getPackageById(id || '');
  
  if (!packageData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Package Not Found</h2>
          <p className="text-gray-600 mb-8">The package you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/packages')}>
            View All Packages
          </Button>
        </div>
      </div>
    );
  }
  
  const { 
    title, 
    description, 
    destination, 
    imageUrl, 
    price, 
    duration, 
    rating,
    inclusions 
  } = packageData;
  
  const handleBookNow = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (!selectedDate) {
      alert('Please select a travel date');
      return;
    }
    
    setIsBooking(true);
    
    try {
      await createBooking(packageData, selectedDate, travelers);
      setBookingSuccess(true);
      
      // Reset after success
      setTimeout(() => {
        setBookingSuccess(false);
        navigate('/my-bookings');
      }, 3000);
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Failed to create booking. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };
  
  const totalPrice = price * travelers;
  
  // Calculate minimum date (tomorrow)
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];
  
  // Calculate maximum date (1 year from now)
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 1);
  const maxDateStr = maxDate.toISOString().split('T')[0];
  
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      {/* Hero Image */}
      <div className="relative h-80 md:h-96 lg:h-[500px] bg-gray-200">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-black/80 to-transparent">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{title}</h1>
            <div className="flex items-center text-white mb-2">
              <MapPin className="h-5 w-5 mr-1" />
              <span>{destination}</span>
            </div>
            <div className="flex items-center">
              <StarRating rating={rating} className="text-white" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Overview</h2>
              <p className="text-gray-700 mb-6">{description}</p>
              
              <div className="flex flex-wrap gap-6 mb-6">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-teal-600 mr-2" />
                  <span className="text-gray-700">{duration}</span>
                </div>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 mr-2" />
                  <span className="text-gray-700">{rating} Rating</span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">What's Included</h3>
              <ul className="space-y-2 mb-6">
                {inclusions.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-teal-600 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Itinerary Section - Example */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Itinerary</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Day 1: Arrival</h3>
                  <p className="text-gray-700">
                    Arrive at your destination where our representative will greet you. Transfer to your hotel and check-in. Rest of the day at leisure to explore the surroundings.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Day 2-3: Exploration</h3>
                  <p className="text-gray-700">
                    Guided tours of the main attractions with an experienced local guide. Experience the local culture, cuisine, and hidden gems.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Day 4-5: Adventure</h3>
                  <p className="text-gray-700">
                    Exciting activities specific to the destination. May include hiking, snorkeling, city tours, or cultural experiences depending on the location.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Final Day: Departure</h3>
                  <p className="text-gray-700">
                    After breakfast, check-out from the hotel. Transfer to the airport for your departure flight.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Reviews Section - Example */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Traveler Reviews</h2>
              
              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Sarah Johnson</h3>
                    <StarRating rating={5} size={14} />
                  </div>
                  <p className="text-sm text-gray-500 mb-2">Traveled in June 2024</p>
                  <p className="text-gray-700">
                    Amazing experience! Everything was perfectly organized, from accommodations to tours. Our guide was knowledgeable and friendly. Highly recommend this package.
                  </p>
                </div>
                
                <div className="border-b border-gray-200 pb-6">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Michael Torres</h3>
                    <StarRating rating={4.5} size={14} />
                  </div>
                  <p className="text-sm text-gray-500 mb-2">Traveled in May 2024</p>
                  <p className="text-gray-700">
                    Great value for money. The accommodation was comfortable and the included activities were fantastic. Only small issue was with the airport transfer timing.
                  </p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Emily Chen</h3>
                    <StarRating rating={5} size={14} />
                  </div>
                  <p className="text-sm text-gray-500 mb-2">Traveled in April 2024</p>
                  <p className="text-gray-700">
                    This trip exceeded all my expectations! The destinations were breathtaking and the itinerary was well-paced. I'll definitely book with TravelEase again.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              {bookingSuccess ? (
                <div className="rounded-md bg-green-50 p-4 mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <Check className="h-5 w-5 text-green-400" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-green-800">Booking Successful!</h3>
                      <div className="mt-2 text-sm text-green-700">
                        <p>Your trip has been booked successfully. Redirecting to your bookings...</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Book This Package</h2>
                  
                  <div className="mb-4">
                    <p className="text-3xl font-bold text-gray-900">${price}</p>
                    <p className="text-gray-600">per person</p>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Travel Date
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          type="date"
                          min={minDate}
                          max={maxDateStr}
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Number of Travelers
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Users className="h-5 w-5 text-gray-400" />
                        </div>
                        <select
                          value={travelers}
                          onChange={(e) => setTravelers(parseInt(e.target.value))}
                          className="pl-10 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                        >
                          {[1, 2, 3, 4, 5, 6].map(num => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Person' : 'People'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Price per person</span>
                      <span className="text-gray-900">${price}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Travelers</span>
                      <span className="text-gray-900">{travelers}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span className="text-gray-900">Total</span>
                      <span className="text-gray-900">${totalPrice}</span>
                    </div>
                  </div>
                  
                  <Button
                    fullWidth
                    size="lg"
                    onClick={handleBookNow}
                    loading={isBooking}
                  >
                    Book Now
                  </Button>
                </>
              )}
              
              <div className="mt-6 bg-teal-50 p-4 rounded-md">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Info className="h-5 w-5 text-teal-500" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-teal-800">Free Cancellation</h3>
                    <div className="mt-2 text-sm text-teal-700">
                      <p>Cancel up to 7 days before your trip for a full refund.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetail;