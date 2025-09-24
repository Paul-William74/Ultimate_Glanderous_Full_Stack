import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Star Rating Component for precise double values
const StarRating = ({ rating = 5, maxStars = 5 }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.3; // Show half star if remainder is 0.3 or more
  const emptyStars = maxStars - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <ul className="rate-wrap">
      {/* Full Stars */}
      {[...Array(fullStars)].map((_, i) => (
        <li key={`full-${i}`}>
          <i className="icon-star text-star full-star" />
        </li>
      ))}
      
      {/* Half Star */}
      {hasHalfStar && (
        <li key="half">
          <i className="icon-star text-star half-star" />
        </li>
      )}
      
      {/* Empty Stars */}
      {[...Array(emptyStars)].map((_, i) => (
        <li key={`empty-${i}`}>
          <i className="icon-star empty-star" />
        </li>
      ))}
    </ul>
  );
};

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/products/showcase-products-with-high-rated-reviews?sizeAmount=5"
        );
        
        if (!response.ok) {
          throw new Error("Failed to fetch testimonials");
        }
        
        const data = await response.json();
        setTestimonials(data);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching testimonials:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) {
    return (
      <section className="themesFlat">
        <div
          className="flat-spacing-7 parallaxie"
          style={{ backgroundImage: 'url("/images/section/bg-3.jpg")' }}
        >
          <div className="container">
            <div className="text-center py-5">
              <div className="spinner-border text-light" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-white mt-3">Loading testimonials...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="themesFlat">
        <div
          className="flat-spacing-7 parallaxie"
          style={{ backgroundImage: 'url("/images/section/bg-3.jpg")' }}
        >
          <div className="container">
            <div className="text-center py-5">
              <p className="text-white">Error: {error}</p>
              <button 
                className="btn btn-primary mt-3"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="themesFlat">
      <div
        className="flat-spacing-7 parallaxie"
        style={{ backgroundImage: 'url("/images/section/bg-3.jpg")' }}
      >
        <div className="container">
          <div className="sect-top align-items-end wow fadeInUp">
            <h2 className="s-title font-2 text-white text-capitalize">
              Customer <span className="fst-italic">Reviews</span>
            </h2>
            <div className="group-btn-slider style-white">
              <div className="nav-prev-swiper tf-sw-nav snbp38">
                <i className="icon-arrow-left" />
              </div>
              <div className="nav-next-swiper tf-sw-nav snbn38">
                <i className="icon-arrow-right" />
              </div>
            </div>
          </div>
          <Swiper
            className="swiper tf-swiper"
            breakpoints={{
              0: { slidesPerView: 1 },
              575: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            spaceBetween={15}
            modules={[Navigation, Pagination]}
            pagination={{
              clickable: true,
              el: ".spd38",
            }}
            navigation={{
              prevEl: ".snbp38",
              nextEl: ".snbn38",
            }}
          >
            {testimonials.map((item, index) => (
              <SwiperSlide className="swiper-slide" key={index}>
                <div
                  className="box_testimonial--V02 wow fadeInLeft"
                  data-wow-delay={`${0.1 * index}s`}
                >
                  <div className="box_testimonial-content">
                    <div className="tes-head">
                      <StarRating rating={item.rating || 5}  />
                      <div className="author-info">
                        <p className="name"  style={{color: 'black'}}>{item.name || "Customer"}</p>
                        <p className="verify">  
                          <svg
                            width={14}
                            height={14}
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g>
                              <path
                                d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14Z"
                                fill="#48B02C"
                              />
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M5.30268 8.96231L10.2357 4.02924C10.306 3.95923 10.4011 3.91992 10.5003 3.91992C10.5995 3.91992 10.6946 3.95923 10.7649 4.02924L11.2444 4.50877C11.3144 4.57902 11.3537 4.67416 11.3537 4.77334C11.3537 4.87251 11.3144 4.96765 11.2444 5.0379L6.30583 9.97097C6.23582 10.0393 6.14186 10.0776 6.04402 10.0776C5.94618 10.0776 5.85222 10.0393 5.78221 9.97097L5.30268 9.49145C5.23267 9.42119 5.19336 9.32606 5.19336 9.22688C5.19336 9.1277 5.23267 9.03256 5.30268 8.96231Z"
                                fill="white"
                              />
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M3.76447 5.95293L6.7684 8.96238C6.83841 9.03263 6.87772 9.12776 6.87772 9.22694C6.87772 9.32612 6.83841 9.42126 6.7684 9.49151L6.29439 9.96553C6.22413 10.0355 6.129 10.0748 6.02982 10.0748C5.93064 10.0748 5.8355 10.0355 5.76525 9.96553L2.75580 6.96159C2.68579 6.89134 2.64648 6.79620 2.64648 6.69702C2.64648 6.59784 2.68579 6.50271 2.75580 6.43246L3.23533 5.95844C3.30558 5.88843 3.40072 5.84912 3.49990 5.84912C3.59908 5.84912 3.69421 5.88292 3.76447 5.95293Z"
                                fill="white"
                              />
                            </g>
                          </svg>
                          Verified
                        </p>
                      </div>
                    </div>
                    <div className="tes-text">
                      <h5  style={{color: 'black'}}>{item.title || "Great Product"}</h5>
                      <p className="text">{item.text || "Excellent product quality and service."}</p>
                    </div>
                  </div>
                  <div className="box_testimonial-item">
                    <div className="image-item">
                      <img 
                        alt={item.productName || "Product"} 
                        src={item.image || "/images/placeholder.jpg"} 
                        width={714} 
                        height={900} 
                      />
                    </div>
                    <div className="info-item">
                      <a
                        href={`product-inner-circle-zoom/${item.productId || "#"}`}
                        className="link text-caption text-line-clamp-1 fw-medium" style={{color: 'black'}}
                      >
                        {item.productName || "Product Name"}
                      </a>
                      <p className="fw-medium"  style={{color: 'black'}}>{item.price || "R0.00"}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}

            <div className="sw-dot-default style-white tf-sw-pagination spd38" />
          </Swiper>
        </div>
      </div>

      <style jsx>{`
        .spinner-border {
          width: 3rem;
          height: 3rem;
        }
        
        .btn-primary {
          background-color: #48B02C;
          border-color: #48B02C;
        }
        
        .btn-primary:hover {
          background-color: #3a8e23;
          border-color: #3a8e23;
        }
        
        .text-line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .box_testimonial--V02 {
          background: #fff;
          border-radius: 12px;
          padding: 20px;
          height: 100%;
          transition: transform 0.3s ease;
        }
        
        .box_testimonial--V02:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        
        .tes-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 15px;
        }
        
        .rate-wrap {
          display: flex;
          list-style: none;
          padding: 0;
          margin: 0;
          gap: 2px;
        }
        
        .rate-wrap li {
          display: flex;
          align-items: center;
        }
        
        .icon-star {
          font-size: 16px;
          color: #e0e0e0; /* Default empty star color */
        }
        
        .text-star {
          color: #FFC107; /* Gold color for filled stars */
        }
        
        .full-star {
          color: #FFC107;
        }
        
        .half-star {
          position: relative;
          color: #e0e0e0;
        }
        
        .half-star::before {
          content: "★";
          position: absolute;
          left: 0;
          width: 50%;
          overflow: hidden;
          color: #FFC107;
        }
        
        .empty-star {
          color: #e0e0e0;
        }
        
        .author-info {
          text-align: right;
        }
        
        .name {
          font-weight: 600;
          margin: 0;
          font-size: 14px;
        }
        
        .verify {
          display: flex;
          align-items: center;
          font-size: 12px;
          color: #48B02C;
          margin: 0;
        }
        
        .verify svg {
          margin-right: 5px;
        }
        
        .tes-text h5 {
          font-size: 16px;
          margin-bottom: 10px;
        }
        
        .tes-text .text {
          font-size: 14px;
          color: #666;
          line-height: 1.5;
        }
        
        .box_testimonial-item {
          margin-top: 15px;
          border-top: 1px solid #eee;
          padding-top: 15px;
        }
        
        .image-item {
          width: 60px;
          height: 60px;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 10px;
        }
        
        .image-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .info-item a {
          color: #333;
          text-decoration: none;
          font-size: 14px;
        }
        
        .info-item a:hover {
          color: #48B02C;
        }
        
        .info-item p {
          margin: 5px 0 0;
          color: #48B02C;
          font-size: 16px;
        }
        
        @media (max-width: 768px) {
          .box_testimonial--V02 {
            padding: 15px;
          }
          
          .tes-head {
            flex-direction: column;
          }
          
          .author-info {
            text-align: left;
            margin-top: 10px;
          }
          
          .rate-wrap {
            margin-bottom: 10px;
          }
        }
      `}</style>
    </section>
  );
}