import React, { useState } from "react";

export default function Feedback() {
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.length < 10) {
      alert("Nội dung phải có ít nhất 10 ký tự");
      return;
    }
    if (!rating) {
      alert("Vui lòng chọn số sao đánh giá");
      return;
    }
    console.log({ comment, rating });
    alert("Gửi feedback thành công!");
    setComment("");
    setRating(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Feedback TA</h1>
        <p className="text-lg mb-4">Thầy Phú dạy có hay không???</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Rating */}
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl ${
                  rating && rating >= star ? "text-yellow-400" : "text-gray-300"
                }`}
              >
                ★
              </button>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Nhập đánh giá của bạn (tối thiểu 10 ký tự)"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-sky-400"
            rows={4}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Gửi Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
