import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin } from 'lucide-react';
import { Package } from '../../types';
import StarRating from '../ui/StarRating';
import Button from '../ui/Button';

interface PackageCardProps {
  packageData: Package;
  featured?: boolean;
}

const PackageCard: React.FC<PackageCardProps> = ({ packageData, featured = false }) => {
  const { id, title, destination, imageUrl, price, duration, rating } = packageData;

  return (
    <div 
      className={`bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1 group ${
        featured ? 'lg:flex' : ''
      }`}
    >
      <div className={`relative ${featured ? 'lg:w-1/2' : ''}`}>
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-64 object-cover transition-transform group-hover:scale-105"
        />
        {featured && (
          <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </div>
        )}
      </div>
      
      <div className={`p-6 ${featured ? 'lg:w-1/2' : ''}`}>
        <div className="flex items-center mb-2">
          <MapPin className="h-4 w-4 text-teal-600 mr-1" />
          <span className="text-sm text-gray-600">{destination}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        
        <div className="flex items-center mb-4">
          <StarRating rating={rating} />
        </div>
        
        <div className="flex items-center mb-4">
          <Clock className="h-4 w-4 text-gray-500 mr-1" />
          <span className="text-sm text-gray-600">{duration}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">${price}</span>
            <span className="text-gray-600">/person</span>
          </div>
          
          <Link to={`/packages/${id}`}>
            <Button variant="primary" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;