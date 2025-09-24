import Features from "@/components/common/Features";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";
import Descriptions1 from "@/components/product-details/Descriptions1";
import RecentProducts from "@/components/product-details/RecentProducts";
import RelatedProducts from "@/components/product-details/RelatedProducts";
import React from "react";
import { Link, useParams } from "react-router-dom";
import { allProducts } from "@/data/products";
import TextSlider from "@/components/common/TextSlider3";
import Details10 from "@/components/product-details/Details10";
import MetaComponent from "@/components/common/MetaComponent";
import Footer2 from "@/components/footers/Footer2";
import Header2 from "@/components/headers/Header2";
import { useEffect, useState } from "react";
import Footer3 from "@/components/footers/Footer3";
import Topbar2 from "@/components/headers/Topbar2";



const metadata = {
  title: "Product Details || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};

export default function ProductDetailPageInnerCirZoom() {
  let params = useParams();
  const id = params.id;
  
  const [product_, setProduct_] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Save productId in localStorage
  useEffect(() => {
    localStorage.setItem("productId", id);
  }, [id]);

  
  // Function to fetch product
  async function fetchProduct(productId) {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/products/getProduct/${productId}`);
      if (!response.ok) throw new Error("Failed to fetch product");

      const data = await response.json();
      setProduct_(data);
      console.log("Fetched product:", data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Run on mount / when id changes
  useEffect(() => {
    if (id) {
      fetchProduct(id);
    } else {
      setLoading(false);
    }
  }, [id]);

  // Show loading state while fetching product
  if (loading) {
    return (
      <>
        <MetaComponent meta={metadata} />
        <Topbar2 parentClass="tf-topbar bg-dark-olive" />
        <Header2 parentClass="tf-header" />
        <div className="container">
          <div className="text-center py-5">
            <p>Loading product...</p>
          </div>
        </div>
      </>
    );
  }

  // Show error state if fetch failed
  if (error) {
    return (
      <>
        <MetaComponent meta={metadata} />
        <Topbar1 parentClass="tf-topbar bg-dark-olive" />
        <Header2 parentClass="tf-header" />
        <div className="container">
          <div className="text-center py-5">
            <p>Error: {error}</p>
          </div>
        </div>
      </>
    );
  }

  // Show message if no product found
  if (!product_) {
    return (
      <>
        <MetaComponent meta={metadata} />
        <Topbar2 parentClass="tf-topbar bg-dark-olive" />
        <Header2 parentClass="tf-header" />
        <div className="container">
          <div className="text-center py-5">
            <p>Product not found</p>
          </div>
        </div>
      </>
    );
  }

  // Render full page only after product is loaded
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar2 parentClass="tf-topbar bg-dark-olive" />
      <Header2  />
      <div className="flat-spacing-16 pb-0">
        <div className="container">
          <div className="page-title border-0">
            <div className="breadcrumbs">
              <ul className="bread-wrap mb-0">
                <li>
                  <Link to={`/`} className="text-main-4 link">
                    Home
                  </Link>
                </li>
                <li className="br-line w-12 bg-main" />
                <li>
                  <p style={{color:'black'}}>Shop</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Details10 product={product_} />
      <Descriptions1 />
      <RelatedProducts productId={id} />
      <Footer2 />
    </>
  );
}