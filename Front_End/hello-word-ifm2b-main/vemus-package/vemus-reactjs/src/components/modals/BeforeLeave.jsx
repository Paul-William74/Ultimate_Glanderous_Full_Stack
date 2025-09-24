import { Link } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";

export default function BeforeLeave() {
  const modalElement = useRef();
  const [saleProducts, setSaleProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFirstTime, setIsFirstTime] = useState(false);

  // Check if user is a first-time visitor
  useEffect(() => {
    try {
      const customerData = localStorage.getItem('customerId');
      if (customerData) {
        const customer = JSON.parse(customerData);
        // Check if this is the customer's first visit
        if (customer.firstTimeCustomer === undefined || customer.isFirstVisit === true) {
          setIsFirstTime(true);
          // Update to mark as visited
          customer.isFirstVisit = false;
          localStorage.setItem('customerId', JSON.stringify(customer));
        }
      } else {
        // If no customer data, treat as first-time visitor
        setIsFirstTime(true);
        // Create basic customer record
        localStorage.setItem('customerId', JSON.stringify({ isFirstVisit: false }));
      }
    } catch (error) {
      console.error("Error checking first-time status:", error);
      // On error, don't show the modal
      setIsFirstTime(false);
    }
  }, []);

  const fetchSaleProducts = async () => {
    try {
      const response = await fetch('http://localhost:8080/products/get-before-you-leave');
      
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log(data);
      setSaleProducts(data);
    } catch (error) {
      console.error("Error fetching sale products:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Only show modal if it's the user's first time
    if (!isFirstTime) {
      setLoading(false);
      return;
    }

    const showModal = async () => {
      // First fetch the products
      await fetchSaleProducts();
      
      // Then import and show Bootstrap modal
      const bootstrap = await import("bootstrap");
      const myModal = new bootstrap.Modal(
        document.getElementById("beforeYouLeave"),
        {
          keyboard: false,
        }
      );

      // Show the modal after a delay
      await new Promise((resolve) => setTimeout(resolve, 2000));
      myModal.show();

      modalElement.current?.addEventListener("hidden.bs.modal", () => {
        myModal.hide();
      });
    };

    showModal();
  }, [isFirstTime]);

  // Don't render modal if not first time
  if (!isFirstTime) {
    return null;
  }

  return (
    <div
      className="modal modalCentered fade auto-popup modal-before-leave"
      id="beforeYouLeave"
      ref={modalElement}
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <div className="image-coupon flex-shrink-xl-0">
              <div className="video-container">
                <video
                  src="http://localhost:8080/videos/craftmanship.mp4" 
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-100 rounded"
                  style={{
                    objectFit: "cover",
                    borderRadius: "12px",
                    pointerEvents: "none",
                  }}
                />
              </div>
              <div className="wrap text-center">
                <p className="title text-lg fw-medium text-white">
                  WAIT! BEFORE YOU LEAVE...
                </p>
                <p className="sub-title text-white">
                  Take 20% off on first order when checkout.
                </p>
                <div className="d-flex justify-content-center">
                  <div className="coupon-copy-wrap">
                    <p className="coupon-code fw-medium">GET 20% OFF</p>
                    <i className="icon icon-clip-board" />
                  </div>
                </div>
                <Link
                  to={`/shop-default`}
                  className="tf-btn btn-fill animate-btn w-100"
                >
                  <span className="fw-medium">CONTINUE SHOPPING</span>
                </Link>
              </div>
            </div>
            <div className="content">
              <span className="icon-close-popup" data-bs-dismiss="modal">
                <i className="icon-close" />
              </span>
              <h4 className="title fw-normal text-uppercase">
                recommended products
              </h4>
              
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : error ? (
                <div className="alert alert-warning text-center">
                  <p>Could not load recommendations</p>
                  <button 
                    className="btn btn-sm btn-outline-secondary"
                    onClick={fetchSaleProducts}
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="tf-mini-cart-main wrapper-leave-main">
                  <div className="tf-mini-cart-sroll wrapper-leave-scroll p-0">
                    {saleProducts.length > 0 ? (
                      saleProducts.map((product, i) => (
                        <div key={i} className="tf-product-mini-view">
                          <a
                            href={`/product-inner-circle-zoom/${product.id}`}
                            className="prd-image"
                          >
                            <img
                              alt={product.title || "Product image"}
                              src={product.imgSrc}
                              width={714}
                              height={900}
                            />
                          </a>
                          <div className="prd-content">
                            <a
                              href={`/product-inner-circle-zoom/${product.id}`}
                              className="prd-name link"
                            >
                              {product.title}
                            </a>
                            <div className="price-wrap">
                              <span className="price-new price-on-sale fw-medium">
                                {product.price}
                              </span>
                              {product.oldPrice && (
                                <span className="price-old compare-at-price text-caption">
                                  {product.oldPrice}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center py-3">No recommended products available</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}