import React, { useState, useRef, useEffect } from "react";

export default function ReviewForm({ onReviewAdded, reviews = [] }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [summary, setSummary] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [materials, setMaterials] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [existingReview, setExistingReview] = useState(null);
  const sliderRef = useRef(null);

  // Fetch available materials for this product
  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        const productId = localStorage.getItem("productId");
        if (!productId) return;
        
        const response = await fetch(`http://localhost:8080/reviews/product-materials/${productId}`);
        if (response.ok) {
          const materialsData = await response.json();
          setMaterials(materialsData);
        }
      } catch (error) {
        console.error("Error fetching materials:", error);
      }
    };
    
    fetchMaterials();
  }, []);

  // Check if customer already has a review
  useEffect(() => {
    const customerJson = localStorage.getItem("customerId");
    if (customerJson && reviews.length > 0) {
      try {
        const customerData = JSON.parse(customerJson);
        const customerId = customerData.id;
        
        // Find if this customer has already submitted a review
        const customerReview = reviews.find(review => {
          const reviewCustomerId = review.customerId || review.customerID || review.userId || review.userID;
          return reviewCustomerId === customerId;
        });
        
        if (customerReview) {
          setExistingReview(customerReview);
          // Pre-fill the form with existing review data
          setRating(customerReview.rating);
          setSummary(customerReview.header);
          setReviewText(customerReview.reviewText);
          setSelectedMaterial(customerReview.material || "");
        } else {
          setExistingReview(null);
          // Reset form if no existing review
          setRating(0);
          setSummary("");
          setReviewText("");
          setSelectedMaterial("");
        }
      } catch (error) {
        console.error("Error parsing customer data:", error);
        // Reset form on error
        setExistingReview(null);
        setRating(0);
        setSummary("");
        setReviewText("");
        setSelectedMaterial("");
      }
    } else {
      // Reset form if no customer or reviews
      setExistingReview(null);
      setRating(0);
      setSummary("");
      setReviewText("");
      setSelectedMaterial("");
    }
  }, [reviews]);

  // Handle mouse and touch events for the slider
  const handlePointerDown = (e) => {
    setIsDragging(true);
    updateRatingFromPosition(e.clientX || e.touches[0].clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updateRatingFromPosition(e.clientX || e.touches[0].clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Calculate rating based on pointer position
  const updateRatingFromPosition = (clientX) => {
    if (!sliderRef.current) return;
    
    const rect = sliderRef.current.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const rawRating = position * 5;
    // Round to nearest 0.25
    const roundedRating = Math.round(rawRating * 4) / 4;
    setRating(roundedRating);
  };

  // Handle star clicks for precise rating
  const handleStarClick = (value) => {
    setRating(value);
  };

  // Handle hover effects for stars
  const handleStarHover = (value) => {
    setHoverRating(value);
  };

  const handleStarLeave = () => {
    setHoverRating(0);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (rating === 0) {
      setSubmitError("Please provide a rating");
      return;
    }
    
    if (!summary.trim()) {
      setSubmitError("Please provide a summary");
      return;
    }
    
    if (!reviewText.trim()) {
      setSubmitError("Please provide a review");
      return;
    }
    
    setIsSubmitting(true);
    setSubmitError("");
    
    try {
      // Get customer and product IDs from localStorage
      const customerJson = localStorage.getItem("customerId");
      const productId = localStorage.getItem("productId");
      
      if (!customerJson || !productId) {
        throw new Error("Customer or product information not found");
      }
      
      const customerData = JSON.parse(customerJson);
      const customerId = customerData.id;
      
      // Prepare the review data with material
      const reviewData = {
        text: reviewText,
        rating: rating,
        header: summary,
        material: selectedMaterial || null // Include material if selected
      };
      
      // API call to add or update the review
      let endpoint, method;
      
      if (existingReview) {
        // Use the edit review endpoint
        endpoint = `http://localhost:8080/reviews/editReview/${customerId}/${productId}/${existingReview.id}`;
        method = 'PUT';
      } else {
        // Use the add review endpoint
        endpoint = `http://localhost:8080/reviews/addReview/${customerId}/${productId}`;
        method = 'POST';
      }
      
      const response = await fetch(endpoint, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData)
      });
      
      if (!response.ok) {
        throw new Error('You can Only add a review if you purchased any variant of this product');
      }
      
      const result = await response.json();
      
      // Reset form on success if it was a new review
      if (!existingReview) {
        setRating(0);
        setSummary("");
        setReviewText("");
        setSelectedMaterial("");
      }
      
      // Notify parent component about the updated review
      if (onReviewAdded) {
        onReviewAdded(result, !!existingReview);
      }
       
    } catch (error) {
      console.error("Error submitting review:", error);
      setSubmitError(error.message || "Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate star display based on current rating
  const renderStars = () => {
    const displayRating = hoverRating || rating;
    const stars = [];
    
    for (let i = 1; i <= 5; i++) {
      let fillPercentage = 0;
      
      if (displayRating >= i) {
        fillPercentage = 100;
      } else if (displayRating > i - 1) {
        fillPercentage = (displayRating - (i - 1)) * 100;
      }
      
      stars.push(
        <div 
          key={i}
          className="star-container"
          onClick={() => handleStarClick(i)}
          onMouseEnter={() => handleStarHover(i)}
          onMouseLeave={handleStarLeave}
        >
          <div className="star-background">
            <i className="icon-star" />
          </div>
          <div 
            className="star-fill" 
            style={{ width: `${fillPercentage}%` }}
          >
            <i className="icon-star" />
          </div>
        </div>
      );
    }
    
    return stars;
  };

  // Add event listeners for dragging
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) setIsDragging(false);
    };
    
    const handleGlobalMouseMove = (e) => {
      if (isDragging) handlePointerMove(e);
    };
    
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('mousemove', handleGlobalMouseMove);
    window.addEventListener('touchmove', handleGlobalMouseMove);
    window.addEventListener('touchend', handleGlobalMouseUp);
    
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('touchmove', handleGlobalMouseMove);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, [isDragging]);

  return (
    <>
      <h5 className="title">{existingReview ? "Edit your review" : "Write a review"}</h5>

      
      {submitError && (
        <div className="error-message" style={{ color: 'red', marginBottom: '15px' }}>
          {submitError}
        </div>
      )}
      
      {existingReview && (
        <div className="info-message" style={{ color: '#17a2b8', marginBottom: '15px', fontStyle: 'italic' }}>
          You've already submitted a review for this product. You can edit it below.
        </div>
      )}
      
      {/* Material Selection Field - Only show if multiple materials available */}
      {materials.length > 0 && (
        <div className="form-review style-border" style={{ marginBottom: '20px' }}>
          <div className="form-content">
            <select
              required ={true}
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                fontSize: '16px',
                backgroundColor: 'white'
              }}
            >
              <option value="">Select material</option>
              {materials.map((material) => (
                <option key={material} value={material}>
                  {material}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
      
      {/* Summary Input Field */}
      <div className="form-review style-border" style={{ marginBottom: '20px' }}>
        <div className="form-content">
          <input
            type="text"
            placeholder="Summary of your experience *"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '10px', 
              border: '1px solid #ddd', 
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
        </div>
      </div>
      
      <div className="your-rate">
        <h6 className="fw-normal">Your rating *</h6>
        <div className="rating-display">
          <span className="rating-value">{rating.toFixed(2)}</span>
          <span className="rating-max">/5.00</span>
        </div>
        
        {/* Interactive star rating */}
        <div 
          className="star-rating-container"
          ref={sliderRef}
          onMouseDown={handlePointerDown}
          onTouchStart={handlePointerDown}
          onMouseMove={handlePointerMove}
          onTouchMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onTouchEnd={handlePointerUp}
        >
          <div className="stars-wrapper">
            {renderStars()}
          </div>
          
          {/* Slider for precise control */}
          <div className="rating-slider-container">
            <input 
              type="range" 
              min="0" 
              max="5" 
              step="0.25"
              value={rating}
              onChange={(e) => setRating(parseFloat(e.target.value))}
              className="rating-slider"
            />
          </div>
        </div>
      </div>
      
      <form
        className="form-review style-border"
        onSubmit={handleSubmit}
      >
        <div className="form-content">
          <textarea
            placeholder="Your review *"
            style={{ height: 150, width: 550 }}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="tf-btn btn-fill-2 fw-medium animate-btn"
          disabled={isSubmitting}
        >
          {isSubmitting 
            ? "Processing..." 
            : existingReview 
              ? "Edit Review" 
              : "Submit"
          }
        </button>
      </form>

      <style jsx>{`
        .your-rate {
          margin-bottom: 20px;
        }
        
        .rating-display {
          margin-bottom: 10px;
          font-size: 18px;
        }
        
        .rating-value {
          font-weight: bold;
          color: #ffc107;
        }
        
        .rating-max {
          color: #666;
        }
        
        .star-rating-container {
          position: relative;
          padding: 10px 0;
          cursor: pointer;
          user-select: none;
        }
        
        .stars-wrapper {
          display: flex;
          margin-bottom: 15px;
        }
        
        .star-container {
          position: relative;
          margin-right: 5px;
          font-size: 24px;
          color: #ddd;
        }
        
        .star-background, .star-fill {
          display: inline-block;
          overflow: hidden;
        }
        
        .star-fill {
          position: absolute;
          top: 0;
          left: 0;
          color: #ffc107;
          white-space: nowrap;
        }
        
        .rating-slider-container {
          width: 100%;
        }
        
        .rating-slider {
          width: 100%;
          height: 8px;
          -webkit-appearance: none;
          background: #f0f0f0;
          border-radius: 4px;
          outline: none;
        }
        
        .rating-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #ffc107;
          cursor: pointer;
        }
        
        .rating-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #ffc107;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </>
  );
}