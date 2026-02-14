import React, { useState } from 'react';
import StarRating from '../StarRating/StarRating';

interface ReviewFormProps {
  productId: string;
  onSubmitSuccess: () => void;
  onSubmit: (rating: number, comment: string) => Promise<void>;
}

const ReviewForm: React.FC<ReviewFormProps> = ({
  onSubmitSuccess,
  onSubmit,
}) => {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    // Validation
    if (rating === 0) {
      setError('Silakan pilih rating 1-5 bintang');
      return;
    }

    if (comment.trim().length < 10) {
      setError('Komentar minimal 10 karakter');
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit(rating, comment);
      setSuccess(true);
      setRating(0);
      setComment('');
      
      // Call success callback after short delay
      setTimeout(() => {
        onSubmitSuccess();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Gagal mengirim review. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="mb-4">Tulis Review Anda</h5>
        
        {error && <div className="alert alert-danger">{error}</div>}
        {success && (
          <div className="alert alert-success">Review berhasil dikirim! Terima kasih.</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="form-label">Rating</label>
            <div>
              <StarRating
                rating={rating}
                onRatingChange={setRating}
                size={32}
              />
              {rating > 0 && (
                <span className="ms-2 text-muted">
                  {rating} dari 5 bintang
                </span>
              )}
            </div>
          </div>

          <div className="form-group mb-3">
            <label className="form-label">Komentar</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Ceritakan pengalaman Anda dengan produk ini..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              disabled={submitting}
              maxLength={500}
            />
            <small className="form-text text-muted">
              {comment.length}/500 karakter
            </small>
          </div>

          <button
            className="btn btn-primary"
            type="submit"
            disabled={submitting || rating === 0 || comment.trim().length < 10}
          >
            {submitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Mengirim...
              </>
            ) : (
              'Kirim Review'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewForm;
