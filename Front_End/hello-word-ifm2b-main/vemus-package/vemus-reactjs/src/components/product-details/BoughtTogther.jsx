import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

export default function BoughtTogether({ productPriceId }) {
  const [bundleData, setBundleData] = useState({
    products: [],
    totalPrice: "R0.00",
    discountedPrice: "R0.00"
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBundleProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8080/products/get-products-sold-with-item/${productPriceId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result) {
          setBundleData({
            products: result.products || [],
            totalPrice: result.totalPrice || "R0.00",
            discountedPrice: result.discountedPrice || "R0.00"
          });
        } else {
          setBundleData({
            products: [],
            totalPrice: "R0.00",
            discountedPrice: "R0.00"
          });
        }
      } catch (error) {
        console.error('Error fetching bundle products:', error);
        setError(error.message);
        setBundleData({
          products: [],
          totalPrice: "$0.00",
          discountedPrice: "$0.00"
        });
      } finally {
        setLoading(false);
      }
    };

    if (productPriceId) {
      fetchBundleProducts();
    }
  }, [productPriceId]);

  // Helper function to convert formatted string to number for calculations
  const parsePriceString = (priceString) => {
    if (!priceString) return 0;
    
    // Remove currency symbols, commas, and any other non-numeric characters except decimal point
    const numericString = priceString.replace(/[^\d.]/g, '');
    return parseFloat(numericString) || 0;
  };

  // Check if there's a discount (discountedPrice is different from totalPrice)
  const hasDiscount = () => {
    const total = parsePriceString(bundleData.totalPrice);
    const discounted = parsePriceString(bundleData.discountedPrice);
    return discounted > 0 && discounted !== total;
  };

  if (loading) {
    return <div className="tf-product-fbt">Loading frequently bought together items...</div>;
  }

  if (error) {
    return <div className="tf-product-fbt">Error loading products: {error}</div>;
  }

  if (!bundleData.products || bundleData.products.length === 0) {
    return null;
  }

  return (
    <div className="tf-product-fbt">
      <h4 className="title fw-normal text-uppercase"  style={{color:'black'}}>
        Frequently Bought together
      </h4>
      <form
        className="tf-product-form-bundle"
        onSubmit={(e) => e.preventDefault()}
      >
        <ul className="tf-bundle-products">
          {bundleData.products.map((product) => (
            <li key={product.id} className="tf-bundle-product-item">
              <div className="bundle-check">
                <input
                  type="checkbox"
                  className="tf-check style-2"
                  defaultChecked={true} // All products are selected by default from backend
                  disabled={false} // Not sure if you want some required, adjust as needed
                />
              </div>
              <Link to={`/product-inner-circle-zoom/${product.id}`} className="bundle-image">
                <img
                  alt={product.name}
                  src={product.image}
                  width={714}
                  height={900}
                  onError={(e) => {
                    e.target.src = "/images/placeholder-product.jpg";
                  }}
                />
              </Link>
              <div className="bundle-info">
                <Link to={`/product-inner-circle-zoom/${product.id}`} className="name link h5 fw-normal"  style={{color:'black'}}>
                  {product.name}
                </Link>
                <div className="bundle-price price-wrap">
                  <span className="price-new h5"  style={{color:'black'}}>
                    {product.priceNew || 'R0.00'}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="bundle-total-price">
          {hasDiscount() ? (
            <>
              <span className="price-old fw-normal"  style={{color:'black'}}>
                {bundleData.totalPrice}
              </span>
              <span className="price-new h5"  style={{color:'black'}}>
                {bundleData.discountedPrice}
              </span>
            </>
          ) : (
            <span className="price-new h5"  style={{color:'black'}}>
            
            </span>
          )}
        </div>
        <a
          href="#shoppingCart"
          data-bs-toggle="offcanvas"
          className="tf-btn btn-fill text-uppercase fw-medium w-100 animate-btn" 
        >
          add to bag
          <i className="icon-minus" />
          <span className="total-price" >
            {hasDiscount() ? bundleData.discountedPrice : bundleData.totalPrice}
          </span>
        </a>
      </form>
    </div>
  );
}