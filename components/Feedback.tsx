import React, { useState } from 'react';

const StarRating: React.FC<{ rating: number; onRatingChange: (rating: number) => void }> = ({ rating, onRatingChange }) => {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex justify-center space-x-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => onRatingChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          className="focus:outline-none"
          aria-label={`Rate ${star} stars`}
        >
          <i
            className={`fa-solid fa-star text-4xl transition-colors duration-200 ${
              (hoverRating || rating) >= star ? 'text-yellow-400' : 'text-gray-500'
            }`}
          ></i>
        </button>
      ))}
    </div>
  );
};


const Feedback: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (rating === 0) {
    alert("Please select a rating before submitting.");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/feedback/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: "Pranjal",
        rating,
        comment: comment.trim(),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Failed to submit feedback");
    }

    setIsSubmitted(true);
  } catch (error) {
    alert("Server error. Please try again.");
  }
};



  if (isSubmitted) {
    return (
        <div className="w-full max-w-2xl mx-auto animate-fade-in text-center text-white">
            <div className="bg-black bg-opacity-50 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12">
                <i className="fa-solid fa-check-circle text-6xl text-green-400 mb-4"></i>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">Thank You!</h2>
                <p className="text-lg text-gray-300">Your feedback has been received and helps us make WanderWise even better.</p>
                <button
                    onClick={() => {
                        setIsSubmitted(false);
                        setRating(0);
                        setComment('');
                    }}
                    className="mt-8 bg-primary text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-secondary transform hover:scale-105 transition-all duration-300"
                >
                    Submit Another Review
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="bg-black bg-opacity-50 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12 text-white">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-2">Share Your Feedback</h2>
        <p className="text-center text-gray-300 mb-8">How was your trip? We'd love to hear about your experience!</p>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-center text-lg font-medium text-gray-200 mb-4">Your Overall Rating</label>
            <StarRating rating={rating} onRatingChange={setRating} />
          </div>
          
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-200 mb-2">Comments</label>
            <textarea
              id="comment"
              name="comment"
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="form-input"
              placeholder="Tell us what you liked or what we can improve..."
            />
          </div>

          <button
            type="submit"
            disabled={rating === 0}
            className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-secondary transform hover:scale-105 transition-all duration-300 disabled:bg-gray-500 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <i className="fa-solid fa-paper-plane mr-3"></i>
            Submit Review
          </button>
        </form>
      </div>
      <style>{`
        .form-input {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s;
        }
        .form-input:focus {
          outline: none;
          border-color: #90e0ef;
          background-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 0 3px rgba(144, 224, 239, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Feedback;
