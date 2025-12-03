import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Star,
  MoreHorizontal,
  CheckCircle2,
  SlidersHorizontal,
  ChevronDown,
  Trash2,
  Edit,
} from "lucide-react";
import { getReviews, createReview, updateReview, deleteReview } from "../api";
import { useAuth } from "../context/AuthContext";

const ReviewCard = ({
  id,
  user,
  rating,
  comment,
  createdAt,
  isOwner,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="border border-gray-200 rounded-2xl p-6 relative">
      <div className="flex justify-between items-start mb-3">
        <div className="flex text-yellow-400 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={18}
              fill={i < Math.floor(rating) ? "currentColor" : "none"}
              className={
                i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
              }
            />
          ))}
        </div>
        {isOwner && (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit({ id, rating, comment })}
              className="text-gray-400 hover:text-blue-600"
            >
              <Edit size={18} />
            </button>
            <button
              onClick={() => onDelete(id)}
              className="text-gray-400 hover:text-red-600"
            >
              <Trash2 size={18} />
            </button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span className="font-bold text-lg">{user?.name || "Anonymous"}</span>
        <CheckCircle2
          size={16}
          className="text-green-500 fill-green-500 text-white"
        />
      </div>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed">"{comment}"</p>
      <p className="text-gray-500 text-sm font-medium">
        Posted on {new Date(createdAt).toLocaleDateString()}
      </p>
    </div>
  );
};

const ReviewForm = ({ onSubmit, onCancel, initialData }) => {
  const [rating, setRating] = useState(initialData?.rating || 5);
  const [comment, setComment] = useState(initialData?.comment || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ rating, comment });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-2xl mb-8">
      <h3 className="text-lg font-bold mb-4">
        {initialData ? "Edit Review" : "Write a Review"}
      </h3>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Rating</label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`${
                star <= rating ? "text-yellow-400" : "text-gray-300"
              }`}
            >
              <Star size={24} fill="currentColor" />
            </button>
          ))}
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-3 border border-gray-200 rounded-lg"
          rows="4"
          required
        ></textarea>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="px-6 py-2 bg-black text-white rounded-full font-medium hover:bg-gray-800"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-200 rounded-full font-medium hover:bg-gray-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

const ReviewsSection = () => {
  const { id: productId } = useParams();
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    try {
      const { data } = await getReviews(productId);
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await createReview({ ...formData, productId });
      fetchReviews();
      setIsFormOpen(false);
    } catch (error) {
      console.error("Error creating review:", error);
      alert("Failed to create review. Please try again.");
    }
  };

  const handleUpdate = async (formData) => {
    try {
      await updateReview(editingReview.id, formData);
      fetchReviews();
      setIsFormOpen(false);
      setEditingReview(null);
    } catch (error) {
      console.error("Error updating review:", error);
      alert("Failed to update review.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        await deleteReview(id);
        fetchReviews();
      } catch (error) {
        console.error("Error deleting review:", error);
        alert("Failed to delete review.");
      }
    }
  };

  return (
    <div className="mt-16">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold">All Reviews</h3>
          <span className="text-gray-500 text-sm">({reviews.length})</span>
        </div>
        <div className="flex gap-3">
          {user && !isFormOpen && (
            <button
              onClick={() => {
                setEditingReview(null);
                setIsFormOpen(true);
              }}
              className="px-6 py-2 bg-black text-white rounded-full font-medium hover:bg-gray-800"
            >
              Write a Review
            </button>
          )}
        </div>
      </div>

      {isFormOpen && (
        <ReviewForm
          onSubmit={editingReview ? handleUpdate : handleCreate}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingReview(null);
          }}
          initialData={editingReview}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            {...review}
            isOwner={user && user.id === review.userId}
            onEdit={(review) => {
              setEditingReview(review);
              setIsFormOpen(true);
            }}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {reviews.length === 0 && !isFormOpen && (
        <p className="text-center text-gray-500">
          No reviews yet. Be the first to write one!
        </p>
      )}
    </div>
  );
};

export default ReviewsSection;
