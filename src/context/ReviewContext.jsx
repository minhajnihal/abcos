/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from "react";

export const ReviewContext = createContext(null);

const REVIEWS_KEY = "abcos_reviews";

export function ReviewProvider({ children }) {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  const getProductReviews = (productId) => {
    const id = Number(productId);
    return reviews.filter((r) => Number(r.productId) === id);
  };

  const getUserReviewForProduct = (productId, orderId = null) => {
    const id = Number(productId);
    if (orderId) {
      return reviews.find(
        (r) => Number(r.productId) === id && r.orderId === orderId
      ) || null;
    }
    return reviews.find((r) => Number(r.productId) === id) || null;
  };

  const submitReview = ({
    productId,
    orderId = null,
    authorName = "Verified Customer",
    authorEmail = "",
    rating,
    title = "",
    comment = ""
  }) => {
    const numericProductId = Number(productId);
    const numericRating = Math.min(5, Math.max(1, Number(rating) || 0));
    if (!numericProductId || numericRating < 1) {
      return { success: false, message: "Please select a star rating." };
    }

    const cleanTitle = title.trim();
    const cleanComment = comment.trim();
    const today = new Date().toISOString().split("T")[0];

    let savedReview = null;

    setReviews((prev) => {
      const existingIndex = prev.findIndex((r) =>
        orderId
          ? Number(r.productId) === numericProductId && r.orderId === orderId
          : Number(r.productId) === numericProductId
      );

      if (existingIndex !== -1) {
        const updated = {
          ...prev[existingIndex],
          rating: numericRating,
          title: cleanTitle,
          comment: cleanComment,
          authorName: authorName.trim() || prev[existingIndex].authorName,
          updatedAt: today
        };
        savedReview = updated;
        const copy = [...prev];
        copy[existingIndex] = updated;
        return copy;
      }

      savedReview = {
        id: "rev-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
        productId: numericProductId,
        orderId,
        authorName: authorName.trim() || "Verified Customer",
        authorEmail,
        rating: numericRating,
        title: cleanTitle,
        comment: cleanComment,
        createdAt: today,
        verifiedPurchase: true
      };

      return [savedReview, ...prev];
    });

    return { success: true, review: savedReview };
  };

  const getRatingStats = (product) => {
    if (!product) {
      return { averageRating: 0, totalReviews: 0 };
    }

    const baseCount = Number(product.reviewsCount) || 0;
    const baseRating = Number(product.rating) || 0;
    const productReviews = getProductReviews(product.id);

    if (productReviews.length === 0) {
      return { averageRating: baseRating, totalReviews: baseCount };
    }

    const customerSum = productReviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    const totalReviews = baseCount + productReviews.length;
    const averageRating = Number(
      ((baseRating * baseCount + customerSum) / totalReviews).toFixed(1)
    );

    return { averageRating, totalReviews };
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        getProductReviews,
        getUserReviewForProduct,
        submitReview,
        getRatingStats
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
}

export default ReviewContext;
