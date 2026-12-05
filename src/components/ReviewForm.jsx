import { useState } from "react";
import { FiStar, FiCheck } from "react-icons/fi";

const RATING_LABELS = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent"
};

function ReviewForm({
  initialReview = null,
  onSubmit,
  onCancel,
  compact = false,
  productName = ""
}) {
  const [rating, setRating] = useState(initialReview?.rating || 0);
  const [hoverRating, setHoverRating] = useState(0);
  const [title, setTitle] = useState(initialReview?.title || "");
  const [comment, setComment] = useState(initialReview?.comment || "");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const activeRating = hoverRating || rating;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating < 1) {
      setError("Please select a star rating from 1 to 5.");
      return;
    }

    setError("");
    const res = onSubmit({ rating, title, comment });
    if (res?.success !== false) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2500);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-[#FAF8F5] border border-[#E7DED2] rounded-xs ${
        compact ? "p-4 mt-3" : "p-6"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#171717]">
            {initialReview ? "Update Your Rating & Review" : "Rate & Review This Product"}
          </h4>
          {productName && (
            <p className="text-[11px] text-[#77716A] mt-0.5">{productName}</p>
          )}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#26734D] bg-[#26734D]/10 px-2.5 py-1 rounded-full">
          Verified Purchase
        </span>
      </div>

      {/* STAR RATING PICKER */}
      <div className="mb-3">
        <label className="block text-[11px] font-semibold text-[#171717] mb-1.5">
          Your Rating <span className="text-[#B42318]">*</span>
        </label>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => {
                  setRating(star);
                  setError("");
                }}
                aria-label={`Rate ${star} out of 5 stars`}
                className="p-0.5 transition-transform hover:scale-110"
              >
                <FiStar
                  size={compact ? 18 : 22}
                  className={
                    star <= activeRating
                      ? "fill-[#C8A97E] text-[#C8A97E]"
                      : "text-[#D4C8B8]"
                  }
                />
              </button>
            ))}
          </div>
          {activeRating > 0 && (
            <span className="text-xs font-bold text-[#8F7047] ml-1">
              {activeRating}/5 • {RATING_LABELS[activeRating]}
            </span>
          )}
        </div>
        {error && <p className="text-[11px] text-[#B42318] mt-1 font-medium">{error}</p>}
      </div>

      {/* OPTIONAL REVIEW HEADLINE & COMMENT */}
      <div className="space-y-2.5 text-xs">
        <div>
          <label className="block text-[11px] font-semibold text-[#171717] mb-1">
            Review Title <span className="text-[#77716A] font-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Summarize your experience (e.g., Great leather quality)"
            className="w-full bg-white text-[#171717] border border-[#E7DED2] rounded-xs px-3 py-2 text-xs focus:border-[#C8A97E] outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#171717] mb-1">
            Written Review <span className="text-[#77716A] font-normal">(optional)</span>
          </label>
          <textarea
            rows={compact ? 2 : 3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share what you liked about the finish, material, or fit..."
            className="w-full bg-white text-[#171717] border border-[#E7DED2] rounded-xs px-3 py-2 text-xs focus:border-[#C8A97E] outline-none resize-y"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 mt-3.5">
        <button
          type="submit"
          className="bg-[#171717] text-[#C8A97E] px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xs hover:bg-[#C8A97E] hover:text-[#171717] transition"
        >
          {initialReview ? "Update Review" : "Submit Rating & Review"}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-[#77716A] hover:text-[#171717] transition"
          >
            Cancel
          </button>
        )}

        {submitted && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#26734D]">
            <FiCheck size={14} /> Review saved
          </span>
        )}
      </div>
    </form>
  );
}

export default ReviewForm;
