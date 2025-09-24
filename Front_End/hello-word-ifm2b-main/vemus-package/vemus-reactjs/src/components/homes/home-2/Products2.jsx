import { products5 } from "@/data/products";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";

import AddtoWishlist from "@/components/common/AddtoWishlist";
import AddtoCart from "@/components/common/AddtoCart";
import QuickView from "@/components/common/QuickView";
import AddtoCompare from "@/components/common/AddtoCompare";
import { Navigation, Pagination } from "swiper/modules";
import TrendyProducts from "./TrendyProducts";




export default function Products2() {

  const trendProducts = TrendyProducts({ url: "http://localhost:8080/products/trendy-collection" });
  return (



    <section className="flat-spacing-6 pt-0">
      <div className="container">
        <div className="sect-top center text-center wow fadeInUp">
          <h2 className="s-title font-2" style={{color:'black'}}>
            <span className="fst-italic" style={{color:'black'}}>Trendy</span> COLLECTION
          </h2>
          <p className="s-sub-title">
            Discover the pieces our customers love most – from everyday
            essentials to statement styles that stand out. These are the
            <br className="d-none d-xl-block" />
            tried-and-true picks you’ll want in your wardrobe."
          </p>
        </div>
        <div className="tf-btn-swiper-item wow fadeInUp">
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
              el: ".spd10",
            }}
            navigation={{
              prevEl: ".snbp10",
              nextEl: ".snbn10",
            }}
          >
            {trendProducts.map((product) => (
              <SwiperSlide className="swiper-slide" key={product.id}>
                <div className="card_product--V01 type-space-35">
                  <div className="card_product-wrapper">
                    <Link
                      to={`product-inner-circle-zoom/${product.id}`}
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

                    {/* <ul className="list-product-btn">
                      {/* <li className="wishlist">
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
                    </ul>*/}

                    {product.badge && (
                      <div className="badge-box">
                        <span className={`badge-item ${product.badgeType}`} >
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
            <div className="sw-dot-default tf-sw-pagination d-xl-none spd10" />
          </Swiper>
          <div className="nav-swiper style-2 nav-prev-swiper d-xl-flex d-none snbp10">
            <i className="icon-arrow-left" />
          </div>
          <div className="nav-swiper style-2 nav-next-swiper d-xl-flex d-none snbn10">
            <i className="icon-arrow-right" />
          </div>
        </div>
      </div>
    </section>
  );
}
