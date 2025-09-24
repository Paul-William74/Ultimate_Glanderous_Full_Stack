import { categories } from "@/data/categories";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // Added useLocation
import { Pagination } from "swiper/modules";

export default function Categories() {
  const [categories_, setCategories_] = useState([]);
  const navigate = useNavigate();
  const location = useLocation(); // Hook to get current URL
  

  async function fetchCategories(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const data = await res.json();
      return Array.isArray(data) && data.length ? data : categories;
    } catch (err) {
      console.warn("Falling back to static categories:", err.message);
      return categories;
    }
  }

  useEffect(() => {
    async function loadCategories() {
      const data = await fetchCategories("http://localhost:8080/products/showcase-jewelleryTypes");
      setCategories_(data);
    }
    loadCategories();
  }, []);

  const handleCategoryClick = (category) => {
    // Store selected category
    localStorage.setItem('selectedCategory', JSON.stringify(category));

    // Only navigate if we are not already on /shop-default
    if (location.pathname !== "/shop-default") {
      navigate("/shop-default");
    }

    console.log("Category clicked:", category);

  };

  

  const reloadPage = () => {
    navigate(location.pathname, { replace: true });
  };

  return (
    <section className="flat-spacing-3">
      <div className="container">
        <div className="sect-top center text-center wow fadeInUp">
          <h2 className="s-title font-2"  style={{color:'black'}}>
            <span className="fst-italic" style={{color:'black'}}>Our</span> Categories
          </h2>
          <p className="s-sub-title">
            Explore our collection of sophisticated, modern designs that make a
            statement without saying a word.
            <br className="d-none d-xl-block" />
            Find your signature look today.
          </p>
        </div>
        <Swiper
          dir="ltr"
          className="swiper tf-swiper max-width_1 wow fadeInUp"
          spaceBetween={15}
          breakpoints={{
            0: { slidesPerView: 2 },
            575: { slidesPerView: 3 },
            768: { slidesPerView: 4, spaceBetween: 30 },
            1200: { slidesPerView: 6, spaceBetween: 64 },
          }}
          modules={[Pagination]}
          pagination={{ clickable: true, el: ".spd4" }}
        >
          {categories_.map((item, index) => (
            <SwiperSlide className="swiper-slide" key={index}>
              <div
                className="box_collection--V01 style_2 hover-img"
                onClick={() => handleCategoryClick(item)}
                style={{ cursor: "pointer" }}
              >
                <div className="image img-style">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="ls-is-cached lazyloaded"
                    width={item.width}
                    height={item.height}
                  />
                </div>
                <h5 className="name-cls link fw-normal"  style={{color:'black'}}>{item.label}</h5>
              </div>
            </SwiperSlide>
          ))}
          <div className="sw-dot-default tf-sw-pagination spd4" />
        </Swiper>
      </div>
    </section>
  );
}