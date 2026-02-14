import React from 'react';
import StarRating from '../StarRating/StarRating';
import { ReviewItem } from '../../pb/review/review';

interface ReviewListProps {
  reviews: ReviewItem[];
  loading?: boolean;
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews, loading = false }) => {
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">Belum ada review untuk produk ini.</p>
      </div>
    );
  }

  const formatDate = (timestamp: string | undefined) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return new Intl.DateTimeFormat('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  return (
    <div className="review-list">
      {reviews.map((review) => (
        <div key={review.id} className="card mb-3 shadow-sm">
          <div className="card-body">
            <div className="row">
              <div className="col">
                <div className="d-flex align-items-center mb-2">
                  <StarRating rating={review.rating} readonly size={20} />
                  <span className="ms-2 text-muted small">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
                <h6 className="mb-2">{review.userName || 'Pengguna'}</h6>
                <p className="mb-0 text-secondary">{review.comment}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
