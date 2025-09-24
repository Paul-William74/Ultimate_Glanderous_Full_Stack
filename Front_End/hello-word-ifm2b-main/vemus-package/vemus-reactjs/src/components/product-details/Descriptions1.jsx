import React from "react";
import { useEffect, useState } from "react";
import ReviewForm from "./ReviewForm";

export default function Descriptions1() {
    const [reviews, setReviews] = useState([]);
    const [filteredReviews, setFilteredReviews] = useState([]);
    const [reviewAnalytics, setReviewAnalytics] = useState();
    const [totalRating, setTotalRating] = useState(0.0);
    const [deletingReviewId, setDeletingReviewId] = useState(null);
    const [resetForm, setResetForm] = useState(0);
    const [activeFilter, setActiveFilter] = useState(null); // Track active star filter

    useEffect(() => {
        fetchReviews();
    }, []);

    useEffect(() => {
        // Initially show all reviews
        setFilteredReviews(reviews);
    }, [reviews]);

    const fetchReviews = () => {
        const productId = localStorage.getItem("productId");
        fetch(`http://localhost:8080/reviews/All/${productId}`)
            .then((res) => res.json())
            .then((data) => {
                console.log("Fetched reviews:", data.reviewList);
                setReviews(data.reviewList || []);
                setReviewAnalytics(data.ratingsCount || {});
                setTotalRating(data.totalRating);
            })
            .catch((err) => console.error("Error fetching reviews:", err));
    };

    // Filter reviews by star rating
    const filterReviewsByStars = (starRating) => {
        if (activeFilter === starRating) {
            // If clicking the same filter again, reset to show all reviews
            setFilteredReviews(reviews);
            setActiveFilter(null);
        } else {
            // Filter reviews by the selected star rating
            const filtered = reviews.filter(review => 
                Math.floor(review.rating) === parseInt(starRating)
            );
            setFilteredReviews(filtered);
            setActiveFilter(starRating);
        }
    };

    const handleReviewAdded = (newReview, isUpdate) => {
        if (isUpdate) {
            setReviews(prevReviews => 
                prevReviews.map(review => 
                    review.id === newReview.id ? newReview : review
                )
            );
        } else {
            setReviews(prevReviews => [newReview, ...prevReviews]);
        }
        
        fetchReviews();
    };

    const handleDeleteReview = async (reviewId) => {
        setDeletingReviewId(reviewId);
        
        try {
            const customerJson = localStorage.getItem("customerId");
            const productId = localStorage.getItem("productId");
            
            if (!customerJson || !productId) {
                throw new Error("Customer or product information not found");
            }
            
            const customerData = JSON.parse(customerJson);
            const customerId = customerData.id;
            
            const response = await fetch(
                `http://localhost:8080/reviews/removeReview/${customerId}/${productId}/${reviewId}`, 
                {
                    method: 'DELETE',
                }
            );
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to delete review');
            }
            
            const deletedReviewId = await response.json();
            
            setReviews(prevReviews => prevReviews.filter(review => review.id !== deletedReviewId));
            fetchReviews();
            
            // Trigger form reset after successful deletion
            setResetForm(prev => prev + 1);
            
            alert("Review deleted successfully!");
            
        } catch (error) {
            console.error("Error deleting review:", error);
            alert(error.message || "Failed to delete review. Please try again.");
        } finally {
            setDeletingReviewId(null);
        }
    };

    // Enhanced function to check if the current user is the author of a review
    const isCurrentUsersReview = (review) => {
        try {
            const customerJson = localStorage.getItem("customerId");
            if (!customerJson) {
                console.log("No customer found in localStorage");
                return false;
            }
            
            const customerData = JSON.parse(customerJson);
            const customerId = customerData.id;
            
            // Check multiple possible properties that might contain the customer ID
            const reviewCustomerId = review.customerId || review.customerID || review.userId || review.userID;
            
            if (reviewCustomerId && customerId === reviewCustomerId) {
                return true;
            }
            
            return false;
        } catch (error) {
            console.error("Error checking review ownership:", error);
            return false;
        }
    };

    // Function to render stars for the filter buttons
    const renderFilterStars = (count) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <i 
                    key={i} 
                    className={`icon-star ${i < count ? 'active' : ''}`}
                />
            );
        }
        return stars;
    };

    return (
        <div className="flat-spacing-3">
            <div className="container">

                <div className="widget-accordion wd-product-descriptions">
                    <div
                        className="accordion-title collapsed"
                        data-bs-target="#review"
                        data-bs-toggle="collapse"
                        aria-expanded="true"
                        aria-controls="review"
                        role="button"
                    >
                        <span className="icon icon-arrow-right-down" style={{color:'black'}}/>
                        <span style={{color:'black'}}>reviews</span>
                    </div>
                    <div id="review" className="collapse widget-review">
                        <div className="accordion-body">
                            <div className="wd-rating-review">
                                <div className="rate-head">
                                    <ul className="rate-wrap align-items-center">
                                        <li>
                                            <i className="icon-star" />
                                        </li>
                                        <li>
                                            <i className="icon-star" />
                                        </li>
                                        <li>
                                            <i className="icon-star" />
                                        </li>
                                        <li>
                                            <i className="icon-star" />
                                        </li>
                                        <li>
                                            <i className="icon-star" />
                                        </li>
                                        <li style={{color:'black'}}>({reviewAnalytics ? Object.values(reviewAnalytics).reduce((a, b) => a + b, 0) : 0})</li>
                                    </ul>
                                    <p style={{color:'black'}}>{totalRating} /5.0</p>
                                </div>
                                <ul className="rating-progress" >
                                    {reviewAnalytics &&
                                        Object.keys(reviewAnalytics)
                                            .sort((a, b) => b - a)
                                            .map((star) => {
                                                const count = reviewAnalytics[star];
                                                const totalReviews = Object.values(reviewAnalytics).reduce(
                                                    (a, b) => a + b,
                                                    0
                                                );
                                                const widthPercent = totalReviews ? (count / totalReviews) * 100 : 0;

                                                return (
                                                    <li 
                                                        key={star} 
                                                        className={`star-filter ${activeFilter === star ? 'active' : ''}`}
                                                        onClick={() => filterReviewsByStars(star)} style={{color:'black'}}
                                                    >
                                                        <div className="rate-number" style={{color:'black'}}>
                                                            <span style={{color:'black'}}>{star}</span>
                                                            <i className="icon-star" style={{color:'black'}} />
                                                        </div>
                                                        <span
                                                            className="line-progress-rate progress"
                                                            role="progressbar"
                                                            aria-valuenow={widthPercent}
                                                            aria-valuemin={0}
                                                            aria-valuemax={100}
                                                        >
                                                            <span
                                                                className="progress-bar"
                                                                style={{ width: `${widthPercent}%` }}
                                                            />
                                                        </span>
                                                        <span className="rate-count" style={{color:'black'}}>{count}</span>
                                                    </li>
                                                );
                                            })}
                                </ul>
                                <a href="#write-review" className="tf-btn fw-medium">
                                    write a review
                                </a>
                            </div>
                            <div className="box-preview-wrapper">
                                <div className="review-post-list">
                                    <div className="review-header-section">
                                        <h5 className="title" >
                                            {filteredReviews.length} {filteredReviews.length === 1 ? "Review" : "Reviews"}
                                            {activeFilter && ` (Filtered: ${activeFilter} star)`}
                                        </h5>
                                        {activeFilter && (
                                            <button 
                                                className="clear-filter-btn"
                                                onClick={() => {
                                                    setFilteredReviews(reviews);
                                                    setActiveFilter(null);
                                                }}
                                            >
                                                Clear filter
                                            </button>
                                        )}
                                    </div>
                                    <ul>
                                        {filteredReviews.map((review) => {
                                            const isUsersReview = isCurrentUsersReview(review);
                                            console.log(`Review ${review.id} is user's review: ${isUsersReview}`); // Debugging
                                            
                                            return (
                                                <li key={review.id} className="post-review-item">
                                                    <div className="rv-image">
                                                        <img
                                                            src={review.customerImgUrl || 'https://www.creativefabrica.com/wp-content/uploads/2021/07/01/Customer-icon-Graphics-14108905-1.jpg'}
                                                            alt={review.customerImgUrl}
                                                            width={150}
                                                            height={150}
                                                        />
                                                    </div>
                                                    <div className="rv-content">
                                                        <div className="review-header">
                                                            <ul className="meta">
                                                                <li className="entry_name h6" style={{color:'black'}}>{review.customerNameInitials}</li>
                                                                <li className="entry_date"style={{color:'black'}} >{review.updatedAt}</li>
                                                                <li className="entry_rating">
                                                                    {renderFilterStars(Math.floor(review.rating))}
                                                                    <span className="rating-value">({review.rating})</span>
                                                                </li>
                                                            </ul>
                                                            {isUsersReview && (
                                                                <button
                                                                    className="delete-review-btn"
                                                                    onClick={() => handleDeleteReview(review.id)}
                                                                    disabled={deletingReviewId === review.id}
                                                                    title="Delete review"
                                                                >
                                                                    {deletingReviewId === review.id ? (
                                                                        <i className="icon-spinner animation-spin" />
                                                                    ) : (
                                                                        <i className="icon-bin" />
                                                                    )}
                                                                </button>
                                                            )}
                                                        </div>
                                                        <h6 className="rv-header" style={{color:'black'}}>{review.header}</h6>
                                                        <p className="rv-text" style={{color:'black'}}>{review.reviewText}</p>
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                    {filteredReviews.length === 0 && (
                                        <div className="no-reviews-message">
                                            {activeFilter 
                                                ? `No ${activeFilter} star reviews yet.`
                                                : "No reviews yet. Be the first to leave one!"}
                                        </div>
                                    )}
                                </div>
                                <div className="review-post-comment" id="write-review">
                                    <ReviewForm onReviewAdded={handleReviewAdded} reviews={reviews} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .review-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 10px;
                }
                
                .review-header-section {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }
                
                .clear-filter-btn {
                    background: none;
                    border: 1px solid #ddd;
                    padding: 5px 10px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 14px;
                    color: #666;
                    transition: all 0.3s ease;
                }
                
                .clear-filter-btn:hover {
                    background-color: #f5f5f5;
                    color: #333;
                }
                
                .delete-review-btn {
                    background: none;
                    border: none;
                    color: #901d28ff;
                    cursor: pointer;
                    padding: 5px;
                    border-radius: 4px;
                    transition: all 0.3s ease;
                    font-size: 16px;
                }
                
                .delete-review-btn:hover {
                    background-color: rgba(220, 53, 69, 0.1);
                }
                
                .delete-review-btn:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }
                
                .icon-spinner {
                    display: inline-block;
                    width: 16px;
                    height: 16px;
                }
                
                .animation-spin {
                    animation: spin 1s linear infinite;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                .post-review-item {
                    position: relative;
                    margin-bottom: 20px;
                    padding-bottom: 20px;
                    border-bottom: 1px solid #eee;
                }
                
                .star-filter {
                    cursor: pointer;
                    transition: all 0.3s ease;
                    padding: 5px 0;
                }
                
                .star-filter:hover {
                    background-color: #f9f9f9;
                }
                
                .star-filter.active {
                    background-color: #f0f7ff;
                }
                
                .entry_rating {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }
                
                .rating-value {
                    margin-left: 5px;
                    color: #ffc107;
                    font-weight: bold;
                }
                
                .rv-header {
                    font-weight: bold;
                    margin-bottom: 8px;
                    color: #333;
                }
                
                .rv-text {
                    color: #666;
                    line-height: 1.6;
                    margin: 0;
                }
                
                .no-reviews-message {
                    text-align: center;
                    padding: 30px;
                    color: #888;
                    font-style: italic;
                }
                
                .icon-bin:before {
                    content: "🗑️"; /* Using emoji as fallback */
                    font-size: 16px;
                }
                
                .icon-star.active {
                    color: #ffc107;
                }
            `}</style>
        </div>
    );
}