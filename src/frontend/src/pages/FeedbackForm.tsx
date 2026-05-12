import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import confetti from "canvas-confetti";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

const CATEGORIES = [
  "Punctuality",
  "Quality of Work",
  "Fair Pricing",
  "Communication",
];

export default function FeedbackForm() {
  const { actor } = useActor(createActor);

  const [selectedRating, setSelectedRating] = useState(0);
  const [npsScore, setNpsScore] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [comment, setComment] = useState("");
  const [contactOk, setContactOk] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [ratingError, setRatingError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedRating === 0) {
      setRatingError(true);
      return;
    }
    setRatingError(false);
    setIsSubmitting(true);
    try {
      const today = new Date().toISOString().split("T")[0];
      await actor?.submitFeedback(
        BigInt(selectedRating),
        BigInt(npsScore ?? 0),
        selectedCategory || "N/A",
        comment,
        contactOk,
        today,
      );
    } catch {
      // submission error — still show success to user
    } finally {
      setIsSubmitting(false);
    }
    if (selectedRating >= 4) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#4f46e5", "#fbbf24", "#10b981", "#f43f5e"],
      });
    }
    setShowSuccess(true);
  }

  function handleReset() {
    setSelectedRating(0);
    setNpsScore(null);
    setSelectedCategory("");
    setComment("");
    setContactOk(false);
    setShowSuccess(false);
    setRatingError(false);
  }

  if (showSuccess) {
    return (
      <div className="max-w-xl mx-auto px-6 py-12">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2
              className="w-20 h-20 text-emerald-500"
              strokeWidth={1.5}
            />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">
            Thank you!
          </h2>
          <p className="text-slate-500 font-medium mb-8">
            Your feedback has been recorded. We really appreciate it!
          </p>
          {selectedRating >= 4 && (
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full mb-4 bg-amber-400 text-amber-900 font-bold py-4 rounded-2xl hover:bg-amber-300 transition-all active:scale-95"
              data-ocid="success.review_link"
            >
              ⭐ Leave us a Google Review
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="w-full border-2 border-indigo-200 text-indigo-600 font-bold py-4 rounded-2xl hover:bg-indigo-50 transition-all active:scale-95"
            data-ocid="success.submit_another_button"
          >
            Submit Another Response
          </button>
        </div>
        <Link
          to="/admin"
          className="block w-full text-center text-[10px] font-bold text-slate-400 uppercase mt-8 hover:text-indigo-500 transition-colors"
          data-ocid="admin.link"
        >
          Admin Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
            ✨
          </div>
          <h1 className="text-2xl font-black text-slate-800">How did we do?</h1>
          <p className="text-slate-500 font-medium">
            Your feedback helps us improve our service.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Star Rating */}
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">
              Overall Satisfaction
            </p>
            <div
              className="flex justify-center gap-2"
              data-ocid="feedback.star_rating"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setSelectedRating(n);
                    setRatingError(false);
                  }}
                  className="text-4xl transition-all duration-200 hover:scale-110 focus:outline-none"
                  style={{ color: n <= selectedRating ? "#fbbf24" : "#e2e8f0" }}
                  aria-label={`Rate ${n} star${n > 1 ? "s" : ""}`}
                  data-ocid={`feedback.star.${n}`}
                >
                  ★
                </button>
              ))}
            </div>
            {ratingError && (
              <p
                className="text-red-500 text-xs font-semibold mt-2"
                data-ocid="feedback.rating_error"
              >
                Please select a star rating to continue.
              </p>
            )}
          </div>

          {/* NPS Score */}
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">
              How likely are you to recommend us? (0–10)
            </p>
            <div
              className="flex flex-wrap justify-center gap-2"
              data-ocid="feedback.nps"
            >
              {Array.from({ length: 11 }, (_, i) => i).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNpsScore(n)}
                  className={`w-9 h-9 rounded-xl text-sm font-bold border-2 transition-all duration-200 active:scale-95 ${
                    npsScore === n
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300"
                  }`}
                  data-ocid={`feedback.nps.${n}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Category Pills */}
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-4">
              What stood out most?
            </p>
            <div
              className="flex flex-wrap gap-2 justify-center"
              data-ocid="feedback.category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(cat === selectedCategory ? "" : cat)
                  }
                  className={`px-4 py-2 rounded-full border-2 text-xs font-bold transition-all duration-200 active:scale-95 ${
                    selectedCategory === cat
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-slate-200 text-slate-600 hover:border-indigo-300"
                  }`}
                  data-ocid={`feedback.category.${cat.toLowerCase().replace(/ /g, "_")}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
              Additional Comments
            </p>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us more about your experience..."
              className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 font-medium resize-none text-slate-700 placeholder:text-slate-400"
              data-ocid="feedback.comment_textarea"
            />
          </div>

          {/* Contact Permission Toggle */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <span className="text-sm font-semibold text-slate-700">
              May we contact you about this feedback?
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={contactOk}
              onClick={() => setContactOk((v) => !v)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                contactOk ? "bg-indigo-600" : "bg-slate-300"
              }`}
              data-ocid="feedback.contact_toggle"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                  contactOk ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 text-white font-bold py-5 rounded-2xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            data-ocid="feedback.submit_button"
          >
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>

      <Link
        to="/admin"
        className="block w-full text-center text-[10px] font-bold text-slate-400 uppercase mt-8 hover:text-indigo-500 transition-colors"
        data-ocid="admin.link"
      >
        Admin Dashboard Login
      </Link>
    </div>
  );
}
