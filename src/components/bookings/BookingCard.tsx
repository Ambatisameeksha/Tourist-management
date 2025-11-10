import React from 'react';
import { Calendar, User, Tag } from 'lucide-react';
import { Booking } from '../../types';
import Button from '../ui/Button';

interface BookingCardProps {
  booking: Booking;
  onCancel: (bookingId: string) => void;
}

const BookingCard: React.FC<BookingCardProps> = ({ booking, onCancel }) => {
  const { id, packageDetails, travelDate, travelers, status, totalAmount, bookingDate } = booking;
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };
  
  const getStatusClass = () => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative h-40">
        <img 
          src={packageDetails.imageUrl} 
          alt={packageDetails.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white font-bold text-xl truncate">{packageDetails.title}</h3>
          <p className="text-white/90 text-sm">{packageDetails.destination}</p>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass()}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
          <span className="text-gray-500 text-sm">
            Booked on {formatDate(bookingDate)}
          </span>
        </div>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 text-teal-600 mr-2" />
            <span className="text-gray-700">Travel Date: <span className="font-medium">{formatDate(travelDate)}</span></span>
          </div>
          
          <div className="flex items-center">
            <User className="h-4 w-4 text-teal-600 mr-2" />
            <span className="text-gray-700">Travelers: <span className="font-medium">{travelers}</span></span>
          </div>
          
          <div className="flex items-center">
            <Tag className="h-4 w-4 text-teal-600 mr-2" />
            <span className="text-gray-700">Total: <span className="font-medium">${totalAmount.toFixed(2)}</span></span>
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {}}
          >
            View Details
          </Button>
          
          {status !== 'cancelled' && (
            <Button 
              variant="danger" 
              size="sm"
              onClick={() => onCancel(id)}
            >
              Cancel Booking
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;