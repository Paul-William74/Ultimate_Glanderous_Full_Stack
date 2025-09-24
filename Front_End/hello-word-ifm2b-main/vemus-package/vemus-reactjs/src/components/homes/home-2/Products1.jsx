import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import AddtoWishlist from "@/components/common/AddtoWishlist";
import AddtoQuickAdd from "@/components/common/AddtoQuickAdd";
import QuickView from "@/components/common/QuickView";
import AddtoCompare from "@/components/common/AddtoCompare";
import DiscountMarquee from "@/components/common/DiscountMarquee";
import { Navigation, Pagination } from "swiper/modules";
import CountdownTimer from "@/components/common/Countdown";
import { Link } from "react-router-dom";

export default function Products1() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Calculate since date (e.g., last 30 days)
      const sinceDate = new Date();
      sinceDate.setDate(sinceDate.getDate() - 90);
      
      const params = new URLSearchParams({
        since: sinceDate.toISOString(),
        limit: '10'
      });
      
      const response = await fetch(`http://localhost:8080/dashboards/best-sellers/balanced?${params}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status--: ${response.status}`);
      }
      
      const data = await response.json();

      console.log(data, "rrrr");
      // Transform the API response to match your product structure
      const transformedProducts = data.map((item, index) => ({
        id: item.id || index,
        productPriceId: item.productPriceId,
        title: item.name,
        imgSrc: item.image,
        hoverImgSrc: item.image, // Use same image for hover if not available
        price: item.totalRevenue || "$0.00",
        material: item.material,
        totalSales: item.totalSales || 0,
        // Add default values for other required fields
        outOfStock: false,
        badge: "Best Seller",
        badgeType: "bg-primary",
        variantType: "text",
        variantText: `${item.totalSales} sold`
      }));
      
      setProducts(transformedProducts); 
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="flat-spacing-6 bg-dark-brown">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-light" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-white mt-3">Loading best sellers...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flat-spacing-6 bg-dark-brown">
        <div className="container">
          <div className="text-center py-5">
            <i className="fas fa-exclamation-triangle text-warning" style={{fontSize: '2rem'}}></i>
            <p className="text-white mt-3">Error loading products: {error}</p>
            <button onClick={fetchProducts} className="btn btn-primary mt-2">
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="flat-spacing-6 bg-dark-brown">
      <div className="container">
        <div className="sect-top center text-center wow fadeInUp">
          <h2 className="s-title font-2 text-white">
            SHOP OUR BEST <span className="fst-italic">SELLERS</span>
          </h2>
          <p className="s-sub-title text-white">
            Discover the pieces our customers adore – from timeless everyday
            jewelry to bold statement designs that shine. These are the
            <br className="d-none d-xl-block" />
            tried-and-true favorites you'll want in your collection."
          </p>
        </div>
        <div className="tf-btn-swiper-item wow fadeInUp">
          {products.length > 0 ? (
            <Swiper
              dir="ltr"
              className="swiper tf-swiper"
              breakpoints={{
                0: { slidesPerView: 2 },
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
                el: ".spd9",
              }}
              navigation={{
                prevEl: ".snbp9",
                nextEl: ".snbn9",
              }}
            >
              {products.map((product) => (
                <SwiperSlide className={`swiper-slide`} key={product.id}>
                  <div
                    className={`card_product--V01 type-space-35 ${
                      product.outOfStock ? "out-of-stock" : ""
                    }`}
                  >
                    <div className="card_product-wrapper">
                      <Link
                        to={`/product-inner-circle-zoom/${product.id}`}
                        className="product-img"
                      >
                        <img
                          src={product.imgSrc}
                          alt={product.title}
                          className="lazyload img-product"
                          width={714}
                          height={900}
                        />
                        <img
                          src={product.hoverImgSrc}
                          alt={product.title}
                          className="lazyload img-hover"
                          width={714}
                          height={900}
                        />
                      </Link>

                      {!product.outOfStock && (
                        <ul className="list-product-btn">
                          <li className="wishlist">
                            <AddtoWishlist product={product} />
                          </li>
                          <li>
                            <AddtoQuickAdd product={product} />
                          </li>
                          {/* <li>
                            <QuickView product={product} />
                          </li> */}
                          {/* <li className="compare">
                            <AddtoCompare product={product} />
                          </li> */}
                        </ul>
                      )}

                      {product.badge && (
                        <div className="badge-box">
                          <span className={`badge-item ${product.badgeType}`}>
                            {product.badge}
                          </span>
                        </div>
                      )}

                      {product.variantType === "text" && (
                        <div className="variant-box">
                          <p className="size-box text-center text-caption">
                            {/* {product.variantText} */}
                          </p>
                        </div>
                      )}

                      {product.variantType === "countdown" && (
                        <div className="variant-box count-down">
                          <div className="countdown-V02">
                            <div className="js-countdown">
                              <CountdownTimer style={5} />
                            </div>
                          </div>
                        </div>
                      )}

                      {product.variantType === "marquee" && (
                        <div className="variant-box bg-primary">
                          <div
                            className="infiniteslide_wrap"
                            style={{ overflow: "hidden" }}
                          >
                            <DiscountMarquee />
                          </div>
                        </div>
                      )}

                      {product.variantType === "notify" && product.outOfStock && (
                        <a
                          href="#unavailable"
                          data-bs-toggle="modal"
                          className="variant-box stock bg-main link text-white"
                        >
                          <p className="text-center d-none d-md-block">
                            {product.variantText}
                          </p>
                          <p className="text-center d-md-none">Notify Me</p>
                        </a>
                      )}
                    </div>

                    <div className="card_product-info">
                      <Link
                        to={`/product-inner-circle-zoom/${product.id}`}
                        className={`name-product h5 fw-normal text-white link text-line-clamp-2`}
                      >
                        {product.title}
                      </Link>
                      <div className="price-wrap style-white">
                        <span className={`price-new h5`}>
                          {product.price}
                        </span>
                        {product.material && (
                          <span className="material-text d-block text-white-50">
                            {product.material}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}

              <div className="sw-dot-default tf-sw-pagination style-white d-xl-none spd9" />
            </Swiper>
          ) : (
            <div className="text-center py-5">
              <p className="text-white">No best sellers available</p>
            </div>
          )}
          <div className="nav-swiper nav-prev-swiper d-none d-xl-flex snbp9">
            <i className="icon-arrow-left" />
          </div>
          <div className="nav-swiper nav-next-swiper d-none d-xl-flex snbn9">
            <i className="icon-arrow-right" />
          </div>
        </div>
      </div>
    </section>
  );
}