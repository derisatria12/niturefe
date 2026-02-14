import React from 'react';

interface StarRatingProps {
  rating: number; // 0-5
  maxStars?: number;
  size?: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxStars = 5,
  size = 24,
  onRatingChange,
  readonly = false,
}) => {
  const [hoverRating, setHoverRating] = React.useState<number>(0);

  const handleClick = (selectedRating: number) => {
    if (!readonly && onRatingChange) {
      onRatingChange(selectedRating);
    }
  };

  const handleMouseEnter = (star: number) => {
    if (!readonly) {
      setHoverRating(star);
    }
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const getStarColor = (star: number) => {
    const currentRating = hoverRating || rating;
    if (star <= currentRating) {
      return '#ffc107'; // Gold color for filled stars
    }
    return '#e4e5e9'; // Gray color for empty stars
  };

  return (
    <div
      className="d-inline-flex align-items-center"
      style={{ cursor: readonly ? 'default' : 'pointer' }}
      onMouseLeave={handleMouseLeave}
    >
      {[...Array(maxStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <svg
            key={starValue}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={getStarColor(starValue)}
            stroke={getStarColor(starValue)}
            strokeWidth="1"
            onMouseEnter={() => handleMouseEnter(starValue)}
            onClick={() => handleClick(starValue)}
            style={{
              marginRight: '4px',
              transition: 'fill 0.2s ease',
            }}
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        );
      })}
    </div>
  );
};

export default StarRating;
