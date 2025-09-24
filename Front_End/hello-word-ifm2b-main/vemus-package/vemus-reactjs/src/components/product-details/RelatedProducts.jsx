import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import { Navigation, Pagination } from "swiper/modules";

import AddtoWishlist from "../common/AddtoWishlist";
import AddtoCart from "../common/AddtoCart";
import QuickView from "../common/QuickView";
import AddtoCompare from "../common/AddtoCompare";

export default function RelatedProducts({ productId, containerFull = false }) {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) return;

    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8080/products/getRecommendedProducts/${productId}`);
        if (!response.ok) {
          throw new Error("Failed to fetch related products");
        }
        const data = await response.json();
        setRelatedProducts(data);
      } catch (error) {
        console.error("Error fetching related products:", error);
        setRelatedProducts([]); // fallback to empty list
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedProducts();
  }, [productId]);

  return (
    <section className="flat-spacing-3">
      <div className={`container${containerFull ? "-full" : ""}`}>
        <div className="sect-top wow fadeInUp">
          <h3 className="s-title" style={{color:'black'}}>YOU MAY ALSO LIKE</h3>
          <div className="group-btn-slider">
            <div className="nav-prev-swiper tf-sw-nav snbp46">
              <i className="icon-arrow-left"style={{color:'black'}} />
            </div>
            <div className="nav-next-swiper tf-sw-nav snbn46">
              <i className="icon-arrow-right" style={{color:'black'}}/>
            </div>
          </div>
        </div>

        {loading ? (
          <p>Loading related products...</p>
        ) : relatedProducts.length === 0 ? (
          <p>No related products found.</p>
        ) : (
          <Swiper
            dir="ltr"
            className="swiper tf-swiper wow fadeInUp"
            breakpoints={{
              0: { slidesPerView: 2 },
              575: { slidesPerView: 2 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1200: { slidesPerView: 4, spaceBetween: 30 },
            }}
            spaceBetween={15}
            modules={[Navigation, Pagination]}
            pagination={{ clickable: true, el: ".spd46" }}
            navigation={{ prevEl: ".snbp46", nextEl: ".snbn46" }}
          >
            {relatedProducts.map((product) => (
              <SwiperSlide className="swiper-slide" key={product.id}>
                <div className="card_product--V01">
                  <div className="card_product-wrapper">
                    <Link to={`/product-inner-circle-zoom/${product.id}`} className="product-img">
                      <img
                        src={product.imgSrc}
                        alt="Image Product"
                        className="lazyload img-product"
                        width={714}
                        height={900}
                      />
                      <img
                        src={product.hoverImgSrc}
                        alt="Image Product"
                        className="lazyload img-hover"
                        width={714}
                        height={900}
                      />
                    </Link>

                  </div>
                  <div className="card_product-info">
                    <Link
                      to={`/product-inner-circle-zoom/${product.id}`}
                      className="name-product h5 fw-normal link text-line-clamp-2" style={{color:'black'}}
                    >
                      {product.title}
                    </Link>
                    <div className="price-wrap">
                      <span className="price-new h5 " style={{color:'black'}}>
                        {product.oldPrice}
                      </span>
                      {product.oldPrice && (
                        <span className="price-old fw-normal" style={{color:'black'}}>
                          {product.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
            <div className="sw-dot-default tf-sw-pagination d-xl-none spd46" />
          </Swiper>
        )}
      </div>
    </section>
  );
}
