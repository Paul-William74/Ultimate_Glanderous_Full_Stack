import Features from "@/components/common/Features";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
//import Categories from "@/components/shop/Categories";
import Categories from "@/components/homes/home-2/Categories";

import Products1 from "@/components/shop/Products1";
import { Link } from "react-router-dom";
import React from "react";
import MetaComponent from "@/components/common/MetaComponent";
import Footer2 from "@/components/footers/Footer2";
import Topbar2 from "@/components/headers/Topbar2";
import Header2 from "@/components/headers/Header2";

const metadata = {
  title: "Shop || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function ShopDefaultPage() {
  const scrollToComponent = () => {
    const element = document.querySelector(".tf-shop-control");

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar2 parentClass="tf-topbar bg-dark-olive" />
      <Header2 parentClass="tf-header" />
      <section className="flat-spacing-2 pb-0">
        <div className="container">
          <div className="page-title type-2">
            
            {/* <div className="breadcrumbs">
              <ul className="bread-wrap">
                <li>
                  <Link to={""} className="text-main-4 link-secondary">
                    Home
                  </Link>
                </li>
              </ul>
            </div> */}
            <div className="box-text">
  <p className="text-main-4">
    Discover our exquisite jewelry collection featuring rings,
    necklaces, earrings, and bracelets crafted in sterling silver,
    14k gold, and rose gold. Each piece is designed to elevate your
    <br className="d-none d-xxl-block" />
    style with stunning crown, heart, and floral designs adorned
    with brilliant crystals. Perfect for treating yourself or
    <br className="d-none d-xxl-block" />
    finding that special gift—explore our limited-time offers and
    find jewelry that makes every moment unforgettable.
  </p>
</div>
          </div>
        </div>
      </section>
      
      <br/>
      <br />

      <div
        style={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
          height: "600px",
        }}
      >
        <img
          alt=""
          className="logo-white"
          src="/images/demo/ShopImage6.jpg"
          width={122}
          height={31}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />

        {/* Text Overlay */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            textAlign: "center",
            color: "white",
            zIndex: 2,
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "0 20px",
            }}
          >
            <div
              style={{
                textAlign: "center",
              }}
            >
              <div className="content-sld">
                <p
                  className="title-sld lt-sp-t2 font-2"
                  style={{
                    fontSize: "60px",
                    fontWeight: "bold",
                    marginBottom: "20px",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                  }}
                >
                  <span
                    className="fst-italic"
                    style={{
                      fontSize: "40px",
                      fontStyle: "italic",
                      display: "block",
                      marginBottom: "10px",
                    }}
                  >
                    Special Offer
                  </span>
                  UP TO 25% OFF
                </p>

                <br />

                <p
                  className="sub-title-sld"
                  style={{
                    fontSize: "20px",
                    marginBottom: "30px",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                  }}
                >
                  Limited Time Only - Don't Miss Out!
                </p>

                <div>
                  <button
                    onClick={scrollToComponent}
                    className="tf-btn btn-fill-white animate-btn animate-dark fw-medium"
                    style={{
                      display: "inline-block",
                      backgroundColor: "white",
                      color: "black",
                      padding: "12px 30px",
                      textDecoration: "none",
                      fontWeight: "600",
                      borderRadius: "4px",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) => {
                      e.target.style.backgroundColor = "#f8f8f8";
                      e.target.style.transform = "translateY(-2px)";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.backgroundColor = "white";
                      e.target.style.transform = "translateY(0)";
                    }}
                  >
                    Shop Now
                    <i
                      className="icon-arrow-right fs-24"
                      style={{ marginLeft: "10px" }}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Optional Overlay for better text readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 1,
          }}
        ></div>
      </div>
      {/* <Categories /> */}

      <br />
      <br />

      <Products1 />
      <Features
        parentClass="flat-spacing-8 bg-main"
        iconColorClass="text-primary"
      />
      <Footer2 />
    </>
  );
}
