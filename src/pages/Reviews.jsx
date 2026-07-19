import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/reviews-blog.css";

import Heading from "../components/layout/heading";
import { getReviews, createReview } from "../services/api";
import { useAuth } from "../context/AuthContext";

const StarRating = ({ count }) => (
  <span className="review-stars">
    {"★".repeat(count)}
    {"☆".repeat(5 - count)}
  </span>
);

const Reviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ rating: 5, dish: "", comment: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  useEffect(() => {
    getReviews().then((data) => {
      setReviews(data.filter((r) => r.status === "approved"));
      setLoading(false);
    });
  }, []);

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "—";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.comment.trim()) return;
    await createReview({
      name: user?.name || "Guest Diner",
      rating: Number(form.rating),
      dish: form.dish || "General Experience",
      comment: form.comment,
      avatar: null,
    });
    setForm({ rating: 5, dish: "", comment: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="reviews-page page-container">
      <div className="reviews-header" data-aos="fade-up">
        <Heading text="Customer " Regheading="Reviews" />
        <p>Real feedback from real diners — here's what people are saying.</p>
        <div className="rating-summary">
          <span className="rating-summary-value">{avgRating}</span>
          <div>
            <StarRating count={Math.round(Number(avgRating) || 0)} />
            <p>{reviews.length} verified reviews</p>
          </div>
        </div>
      </div>

      <div className="reviews-grid">
        {loading ? (
          <p className="loading-text">Loading reviews...</p>
        ) : (
          reviews.map((review, i) => (
            <div
              className="review-card"
              key={review.id}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 100}
            >
              <div className="review-card-top">
                <div className="review-avatar">
                  {review.avatar ? (
                    <img src={review.avatar} alt={review.name} />
                  ) : (
                    review.name.charAt(0)
                  )}
                </div>
                <div>
                  <h4>{review.name}</h4>
                  <span className="review-dish">{review.dish}</span>
                </div>
              </div>
              <StarRating count={review.rating} />
              <p className="review-comment">"{review.comment}"</p>
              <span className="review-date">{review.date}</span>
            </div>
          ))
        )}
      </div>

      <div className="review-form-section" data-aos="fade-up">
        <h3>Share Your Experience</h3>
        <form className="review-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Dish Name
              <input
                type="text"
                placeholder="e.g. Chicken Burger"
                value={form.dish}
                onChange={(e) => setForm({ ...form, dish: e.target.value })}
              />
            </label>
            <label>
              Rating
              <select
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option value={n} key={n}>
                    {n} Star{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Your Review
            <textarea
              rows={4}
              placeholder="Tell us about your experience..."
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              required
            />
          </label>
          <button type="submit" className="submit-review-btn">
            Submit Review
          </button>
          {submitted && (
            <p className="review-success-msg">
              Thanks! Your review will appear once approved by our team.
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Reviews;
