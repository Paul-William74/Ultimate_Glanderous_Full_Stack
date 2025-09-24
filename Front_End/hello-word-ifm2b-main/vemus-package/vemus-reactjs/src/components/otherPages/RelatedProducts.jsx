import { products14 } from "@/data/products";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { Link } from "react-router-dom";
import AddtoWishlist from "../common/AddtoWishlist";
import AddtoCart from "../common/AddtoCart";
import QuickView from "../common/QuickView";
import AddtoCompare from "../common/AddtoCompare";
import { Navigation, Pagination } from "swiper/modules";
import { useEffect, useState } from "react";
import TrendyProducts from "../homes/home-2/TrendyProducts";


export default function RelatedProducts() {

    const [randomProducts, setRandomProducts] = useState([]);
  
  // Get the full products array

  const trendProducts = TrendyProducts({ url: "http://localhost:8080/products/all" });

  useEffect(() => {
    // Function to get random products
    const getRandomProducts = (products, count) => {
      // Create a copy of the products array to avoid mutation
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count);
    };
    
    // Set 5 random products when component mounts
    setRandomProducts(getRandomProducts(trendProducts, 5));
  }, [trendProducts]);

  return (
    <section className="flat-spacing pt-0">
      <div className="container">
        <div className="sect-top wow fadeInUp">
          <h3 className="s-title" style={{color:'black'}}>YOU MAY ALSO LIKE</h3>
          <div className="group-btn-slider">
            <div className="nav-prev-swiper tf-sw-nav snbp42">
              <i className="icon-arrow-left" />
            </div>
            <div className="nav-next-swiper tf-sw-nav snbn42">
              <i className="icon-arrow-right" />
            </div>
          </div>
        </div>
        <Swiper
          dir="ltr"
          className="swiper tf-swiper wow fadeInUp"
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
            el: ".spd42",
          }}
          navigation={{
            prevEl: ".snbp42",
            nextEl: ".snbn42",
          }}
        >
          {randomProducts.map((product) => (
              <SwiperSlide className="swiper-slide" key={product.id}>
                <div className="card_product--V01 type-space-35">
                  <div className="card_product-wrapper">
                    <Link
                      to={`/product-inner-circle-zoom/${product.id}`}
                      className="product-img"
                    >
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

                    <ul className="list-product-btn">
                      <li className="wishlist">
                        <AddtoWishlist product={product} />
                      </li>
                      <li>
                        <AddtoCart product={product} />
                      </li>
                      <li>
                        <QuickView product={product} />
                      </li>
                      <li className="compare">
                        <AddtoCompare product={product} />
                      </li>
                    </ul>

                    {product.badge && (
                      <div className="badge-box">
                        <span className={`badge-item ${product.badgeType}`} style={{color:'black'}}>
                          {product.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="card_product-info">
                    <Link
                      to={`/product-default/${product.id}`}
                      className="name-product h5 fw-normal link text-line-clamp-2" style={{color:'black'}}
                    >
                      {product.title}
                    </Link>
                    <div className="price-wrap">
                      <span className={`price-new h5 ${product.textColor}`} style={{color:'black'}}>
                        {product.price}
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

          <div className="sw-dot-default tf-sw-pagination d-xl-none spd42" />
        </Swiper>
      </div>
    </section>
  );
}
