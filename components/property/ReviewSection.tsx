import axios from "axios";
import { useState, useEffect } from "react";

type Review = {
  id: number | string;
  comment: string;
  rating?: number;
};

type ReviewSectionProps = {
  propertyId: number | string;
};

const ReviewSection = ({ propertyId }: ReviewSectionProps) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await axios.get(`/api/properties/${propertyId}/reviews`);
        setReviews(response.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [propertyId]);

  if (loading) {
    return <p>Loading reviews...</p>;
  }

  return (
    <div>
      {reviews.map((review) => (
        <div key={review.id} className="border p-3 rounded-md mb-2">
          <p className="text-gray-700">{review.comment}</p>
          {review.rating && (
            <p className="text-yellow-500 font-semibold">⭐ {review.rating}/5</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewSection;
