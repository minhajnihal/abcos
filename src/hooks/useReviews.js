import { useContext } from "react";
import ReviewContext from "../context/ReviewContext";

export function useReviews() {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error("useReviews must be used within a ReviewProvider");
  }
  return context;
}

export default useReviews;
