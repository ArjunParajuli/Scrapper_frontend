import { Review } from '@/types';

export function ReviewList({ reviews }: { reviews?: Review[] }) {
  if (!reviews || reviews.length === 0) {
    return <p className="text-sm text-gray-500">No reviews yet.</p>;
  }

  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li key={review.id} className="border-b pb-3">
          <div className="flex items-center gap-2">
            <span className="font-medium">{review.author}</span>
            <span className="text-sm">⭐ {review.rating}</span>
          </div>
          <p className="text-sm mt-1">{review.text}</p>
        </li>
      ))}
    </ul>
  );
}
