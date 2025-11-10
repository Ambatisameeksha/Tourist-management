import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 16,
  className = '',
}) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <div className={`flex items-center ${className}`}>
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`star-${i}`} size={size} className="text-yellow-400 fill-yellow-400" />
      ))}
      
      {hasHalfStar && (
        <StarHalf size={size} className="text-yellow-400 fill-yellow-400" />
      )}
      
      {Array.from({ length: maxRating - fullStars - (hasHalfStar ? 1 : 0) }).map((_, i) => (
        <Star key={`empty-star-${i}`} size={size} className="text-yellow-400" />
      ))}
      
      <span className="ml-1 text-sm font-medium text-gray-700">
        {rating.toFixed(1)}
      </span>
    </div>
  );
};

export default StarRating;