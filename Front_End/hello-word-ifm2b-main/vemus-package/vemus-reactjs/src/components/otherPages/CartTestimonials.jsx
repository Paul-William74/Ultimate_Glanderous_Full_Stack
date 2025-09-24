import React, { useState, useEffect } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";

export default function CartTestimonials({ productPriceIds = [] }) {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      // Don't fetch if no product IDs
      if (productPriceIds.length === 0) {
        setTestimonials([]);
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);

        const customerData = JSON.parse(localStorage.getItem('customerId') || '{}');
        const customerId = customerData.id;
        
        // Make POST request with product IDs in the body
        const response = await fetch(`http://localhost:8080/carts/get-cart-testimonials/${customerId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(productPriceIds)
        });
        
        if (!response.ok) {
          throw new Error('Failed to fetch testimonials');
        }
        
        const data = await response.json();
        setTestimonials(data); 
        console.log(data , "fverfef");
      } catch (err) {
        setError(err.message);
        console.error('Error fetching testimonials:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, [productPriceIds]); // Add productIds as dependency

  if (loading) {
    return (
      <div className="tes-slider tf-btn-swiper-item">
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading testimonials...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tes-slider tf-btn-swiper-item">
        <div className="alert alert-warning text-center">
          Unable to load testimonials
        </div>
      </div>
    );
  }

  if (testimonials.length === 0) {
    return null; ls
  }

  return (
    <div className="tes-slider tf-btn-swiper-item">
      <h5 className="mb-3"style={{color:'black'}}>Customers Love These Products</h5>
      <Swiper
        dir="ltr"
        className="swiper tf-swiper"
        data-space-lg={30}
        data-space-md={20}
        data-space={15}
        spaceBetween={15}
        breakpoints={{
          768: {
            spaceBetween: 20,
          },
          1200: { spaceBetween: 30 },
        }}
        modules={[Navigation]}
        navigation={{
          prevEl: ".snbp40",
          nextEl: ".snbn40",
        }}
      >
        {testimonials.map((item) => (
          <SwiperSlide className="swiper-slide" key={item.id}>
            <div className="box_testimonial--V04 with-product">
              {/* Product Preview */}
              {item.cartTestimonialProduct && (
                <div className="tes-product-preview mb-3">
                  <div className="product-image">
                    <img 
                      alt={item.cartTestimonialProduct.name} 
                      src={item.cartTestimonialProduct.image} 
                      width={80} 
                      height={80} 
                      className="rounded"
                    />
                  </div>
                  <div className="product-info ms-3">
                    <Link 
                      to={`/product-inner-circle-zoom/${item.cartTestimonialProduct.id}`}
                      className="product-name fw-medium d-block" stlye={{color:'black'}}
                    >
                      {item.cartTestimonialProduct.name}
                    </Link>
                    <div className="product-price text-primary">
                      {item.cartTestimonialProduct.price}
                    </div>
                    <div className="product-category small text-muted">
                      {item.cartTestimonialProduct.category}
                    </div>
                  </div>
                </div>
              )}
              
              {/* Testimonial Content */}
              <div className="tes-top">
                <i className="icon icon-quote-3 text-primary" />
                <ul className="rate-wrap" stlye={{color:'black'}}>
                  {[...Array(item.rating || 5)].map((_, i) => (
                    <li key={i}>
                      <i className="icon-star" stlye={{color:'black'}}/>
                    </li>
                  ))}
                </ul>
                {item.verifiedPurchase && (
                  <span className="badge bg-success ms-2">Verified Purchase</span>
                )}
              </div>
              
              <p className="tes-text" style={{color:'black'}}>"{item.text}"</p>
              
              <div className="tes-author">
                <div className="author-avt">
                  <img alt={item.author} src={"https://tse3.mm.bing.net/th/id/OIP.md5VRSJtPjw93z8wYfj2YwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"} width={50} height={50} />
                </div>
                <div className="author-info">
                  <span className="author-name fw-medium d-block" style={{color:'black'}}>{item.author}</span>
                  {item.date && (
                    <span className="author-date text-muted small">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        
        <div className="group-btn-slider">
          <i className="tf-sw-nav icon-arrow-left nav-prev-swiper snbp40" />
          <i className="tf-sw-nav icon-arrow-right nav-next-swiper snbn40" />
        </div>
      </Swiper>
    </div>
  );
}