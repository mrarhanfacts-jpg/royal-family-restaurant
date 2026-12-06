import { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, Info } from 'lucide-react';
import type { Testimonial } from '../data/restaurantData';

interface ReviewsPageProps {
  testimonials: Testimonial[];
  onAddReview: (review: Testimonial) => void;
}

export function ReviewsPage({ testimonials, onAddReview }: ReviewsPageProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState('Family Dinner');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (comment.trim().length < 10) {
      setError('Please share at least a short sentence about your experience.');
      return;
    }

    const newReview: Testimonial = {
      id: `rev-${Date.now()}`,
      name: name.trim(),
      occasion: occasion.trim() || 'Guest Visit',
      rating,
      date: 'Demo Submission · Just now',
      comment: comment.trim(),
      isDemo: true,
    };

    onAddReview(newReview);
    setName('');
    setOccasion('Family Dinner');
    setRating(5);
    setComment('');
    setShowForm(false);
    setSubmittedNotice(true);
  };

  return (
    <div className="bg-[#0F0B08] text-[#F6F0E6] min-h-screen">
      <section className="border-b border-[#C99E46]/20 bg-[#140F0B] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Customer Reviews · Demo Placeholder Content
              </p>
              <h1 className="font-display text-4xl font-semibold sm:text-5xl">
                Guest Feedback &amp; Dining Stories
              </h1>
              <p className="text-sm sm:text-base text-[#CBBBA6] leading-relaxed">
                Read sample guest impressions and test sharing your own experience below.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setSubmittedNotice(false);
              }}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#C99E46] px-6 py-3 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>Share Your Experience</span>
            </button>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#C99E46]/25 bg-[#1A130E] px-4 py-3 text-xs sm:text-sm text-[#CBBBA6]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
            <p>
              Note: The testimonials below are realistic demo placeholders for preview purposes
              until verified customer reviews from Royal Family Restaurant guests are added.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {submittedNotice && (
            <div
              role="status"
              className="flex items-center gap-3 rounded-xl border border-[#C99E46]/40 bg-[#1C140E] p-4 text-sm text-[#F6F0E6]"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C99E46]" aria-hidden="true" />
              <p>
                Thank you! Your demo review has been added to the preview list below (stored
                locally in this browser session).
              </p>
            </div>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#C99E46]/30 bg-[#1A130E] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Share Your Experience (Demo Form)
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs text-[#CBBBA6] hover:text-[#F6F0E6] cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="review-name" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Ritu Sharma"
                    className="w-full rounded-lg border border-[#C99E46]/25 bg-[#0F0B08] px-3.5 py-2.5 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="review-occasion" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                    Dining Occasion
                  </label>
                  <select
                    id="review-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-lg border border-[#C99E46]/25 bg-[#0F0B08] px-3.5 py-2.5 text-sm text-[#F6F0E6] focus:border-[#C99E46] focus:outline-none"
                  >
                    <option value="Family Dinner">Family Dinner</option>
                    <option value="Weekend Lunch">Weekend Lunch</option>
                    <option value="Birthday / Celebration">Birthday / Celebration</option>
                    <option value="Friends & Coffee">Friends &amp; Coffee</option>
                    <option value="Couple Evening">Couple Evening</option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                    Rating
                  </span>
                  <div className="flex items-center gap-1.5 py-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`h-6 w-6 transition-colors ${
                            star <= rating
                              ? 'fill-[#C99E46] text-[#C99E46]'
                              : 'text-[#524335] hover:text-[#C99E46]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-xs font-medium text-[#CBBBA6] mb-1.5">
                  Your Feedback
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share what you enjoyed about the food, atmosphere, or service..."
                  className="w-full rounded-lg border border-[#C99E46]/25 bg-[#0F0B08] px-3.5 py-2.5 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-xs text-red-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#C99E46] px-6 py-2.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
              >
                Post Demo Review
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {testimonials.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-7 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? 'fill-[#C99E46] text-[#C99E46]'
                              : 'text-[#524335]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#9E8B74]">{review.date}</span>
                  </div>
                  <p className="text-base leading-relaxed text-[#E2D6C5]">
                    “{review.comment}”
                  </p>
                </div>
                <div className="border-t border-[#C99E46]/15 pt-4 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#F6F0E6]">{review.name}</span>
                  <span className="text-xs text-[#C99E46]">{review.occasion}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
