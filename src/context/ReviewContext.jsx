import { createContext, useContext, useState, useEffect } from 'react'

const ReviewContext = createContext()

export const useReview = () => {
  const context = useContext(ReviewContext)
  if (!context) {
    throw new Error('useReview must be used within a ReviewProvider')
  }
  return context
}

export const ReviewProvider = ({ children }) => {
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews')
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews))
  }, [reviews])

  const addReview = (reviewData) => {
    const newReview = {
      id: Date.now().toString(),
      ...reviewData,
      createdAt: new Date().toISOString(),
      approved: false, // Admin needs to approve
    }
    setReviews((prevReviews) => [newReview, ...prevReviews])
    return newReview
  }

  const getReviewsByProduct = (productId) => {
    return reviews.filter((review) => review.productId === productId && review.approved)
  }

  const approveReview = (reviewId) => {
    setReviews((prevReviews) =>
      prevReviews.map((review) =>
        review.id === reviewId ? { ...review, approved: true } : review
      )
    )
  }

  const deleteReview = (reviewId) => {
    setReviews((prevReviews) => prevReviews.filter((review) => review.id !== reviewId))
  }

  const getAverageRating = (productId) => {
    const productReviews = getReviewsByProduct(productId)
    if (productReviews.length === 0) return 0
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0)
    return sum / productReviews.length
  }

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        addReview,
        getReviewsByProduct,
        approveReview,
        deleteReview,
        getAverageRating,
      }}
    >
      {children}
    </ReviewContext.Provider>
  )
}

