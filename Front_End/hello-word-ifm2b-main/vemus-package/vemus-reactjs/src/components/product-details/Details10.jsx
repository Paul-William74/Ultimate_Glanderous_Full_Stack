import React, { useState, useEffect } from "react";
import ProgressBarComponent from "../common/Progressbar";
import { Link } from "react-router-dom";
import BoughtTogther from "./BoughtTogther";
import ColorSelect from "./ColorSelect";
import QuantitySelect from "../common/QuantitySelect";
import AddtoWishlist from "../common/AddtoWishlist";
import AddtoCompare from "../common/AddtoCompare";
import Slider5 from "./sliders/Slider5";
import { Modal } from 'bootstrap';






export default function Details10({ product }) {
  const [activeColor, setActiveColor] = useState("");
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (product?.materialSelectionList?.length > 0) {
      const firstMaterial = product.materialSelectionList[0];
      setActiveColor(firstMaterial.colorKey);
      setActiveMaterial(firstMaterial);
    }
  }, [product]);

  // Update active material when color changes
  useEffect(() => {
    if (activeColor && product?.materialSelectionList) {
      const material = product.materialSelectionList.find(
        mat => mat.colorKey === activeColor
      );
      setActiveMaterial(material);
    }
  }, [activeColor, product]);

  const handleAddToCart = async () => {
    if (!activeMaterial) {
      alert("Please select a material first");
      return;
    }

    setIsLoading(true);
    
    try {
      // Get customer ID from localStorage
      const customerData = localStorage.getItem('customerId');
      if (!customerData) {
        const modalElement = document.getElementById('log');
        const loginModal = new Modal(modalElement);
        loginModal.show();
        return;
      }

      const customer = JSON.parse(customerData);
      const customerId = customer.id;

      // Prepare the cart item data
      const cartItemToAdd = {
        productPriceId: activeMaterial.id, // Using the material id as productPriceId
        isOnSale: activeMaterial.onSale,
        quantity: quantity
      };

      // Make API call to add to cart
      const response = await fetch(`http://localhost:8080/carts/add-to-cart/${customerId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(cartItemToAdd)
      });

      if (response.ok) {

        const offcanvas = new window.bootstrap.Offcanvas(document.getElementById('shoppingCart'));
        offcanvas.show();

      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="themesFlat">
      <div className="tf-main-product section-image-zoom">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="tf-product-media-wrap sticky-top">
                <div className="thumbs-slider" >
                 <Slider5
                    firstItem={product.imgSrc}
                    activeColor={activeColor}
                    setActiveColor={setActiveColor}
                    slideItems={product.slides || []}
                    materialSelectionList={product.materialSelectionList || []}
                  />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="tf-product-info-wrap">
                <div className="tf-zoom-main sticky-top" />
                <div className="tf-product-info-list other-image-zoom">
                  <div className="tf-product-info-heading">

                    <h3 className="product-info-name fw-normal" style={{color:'black'}}>
                      {product.name}
                    </h3>
                    <div className="product-info-price">
                      <div className="price-wrap">
                        <span className="price-new price-on-sale h4" style={{color:'black'}}>
                          {activeMaterial?.onSale ? activeMaterial.discountPrice : activeMaterial?.price || product.price}
                        </span>
                        
                        {activeMaterial?.onSale && activeMaterial?.price && (
                          <span className="price-old compare-at-price fw-normal h6" style={{color:'black'}}>
                            {activeMaterial.price}
                          </span>
                        )}
                        
                        {activeMaterial?.onSale && activeMaterial?.discountPercentage && (
                          <p className="badges-on-sale " style={{color:'black'}}>
                            <i className="icon-tag"></i>
                            <span className="number-sale" data-person-sale={activeMaterial.discountPercentage.replace('%', '')} style={{color:'black'}}>
                              {activeMaterial.discountPercentage} OFF
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="product-infor-sub h6 fw-normal text-main-4" style={{color:'black'}}>
                      {product.description}
                    </p>
                    <div className="product-info-progress-sale">
                      <div className="tf-progress-bar tf-progress-ship">
                          <ProgressBarComponent max={65}>
                            <i className="icon icon-delivery" />
                          </ProgressBarComponent>
                      </div>
                    </div>
                  </div>
                  <div className="tf-product-info-variant">
                    <div className="variant-picker-item variant-color">
                      <div className="variant-picker-label h6 fw-normal"style={{color:'black'}}>
                        Material:
                        <span className="variant-picker-label-value value-currentColor">
                          {activeMaterial?.name || activeColor}
                        </span>
                      </div>
                      <div className="variant-picker-values">
                        <ColorSelect
                          activeColor={activeColor}
                          setActiveColor={setActiveColor}
                          materialSelectionImages={product?.materialSelectionList || []}
                        />
                      </div>
                    </div>

                    <div className="variant-picker-item">
                      <div className="variant-picker-label h6 fw-normal">
                        Quantity
                      </div>
                      <div className="variant-picker-values">
                        <QuantitySelect
                          quantity={quantity}
                          setQuantity={setQuantity}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="tf-product-total-quantity">
                    <div className="group-btn">
                      <a
                        href="#shoppingCart"
                        data-bs-toggle=""
                        onClick={handleAddToCart}
                        className="tf-btn btn-fill-2 text-uppercase fw-medium animate-btn"
                      >
                        {isLoading ? "Adding..." : "add to bag"}
                        <i className="icon-minus d-none d-sm-block" />
                        <span className="price-add d-none d-sm-block">
                          {activeMaterial?.onSale ? activeMaterial.discountPrice : activeMaterial?.price || product.price}
                        </span>
                      </a>                      <div className="group-btn-action">
                        <AddtoWishlist
                          additionalClass="tf-btn-icon btn-add-wishlist"
                          product={product}
                          tooltipDirection="top"
                        />

                        <AddtoCompare
                          tooltipDirection="top"
                          product={product}
                          additionalClass="tf-btn-icon"
                        />
                      </div>
                    </div>
                    <Link
                      to={`/checkout`}
                      className="tf-btn w-100 text-uppercase fw-medium"
                    >
                      buy it now
                    </Link>
                  </div>
                </div>
                <BoughtTogther productPriceId={activeMaterial?.id} /> 
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}