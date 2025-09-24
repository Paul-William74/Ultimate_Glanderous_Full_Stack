import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContextElement } from "@/context/Context";

export default function Compare() {
  const { removeFromCompareItem, compareItem, setCompareItem } =
    useContextElement();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchModalProducts = async () => {
      try {
        const response = await fetch("http://localhost:8080/products/showcase-allProducts");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const allProducts = await response.json();
        
        const modalProducts = allProducts.filter((product) => 
          compareItem.includes(product.id)
        );
        
        setItems(modalProducts);
      } catch (error) {
        console.error("Error fetching modal products:", error);
      }
    };

    if (compareItem.length > 0) {
      fetchModalProducts();
    } else {
      setItems([]);
    }
  }, [compareItem]);

  // ✅ CORRECT: Return statement should be OUTSIDE useEffect
  return (
    <div className="modal modalCentered fade modal-compare" id="compare">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <span className="icon-close-popup" data-bs-dismiss="modal">
            <i className="icon-close" />
          </span>
          <div className="modal-heading">
            <h3 className="title fw-normal text-uppercase">compare products</h3>
          </div>
          <div className="modal-body main-list-clear">
            <div className="tf-compare-inner">
              <div className="tf-compare-list list-empty">
                {!compareItem.length ? (
                  <p className="text-empty">Your compare is currently empty</p>
                ) : (
                  ""
                )}
                {items.map((product, i) => (
                  <div
                    key={i}
                    className="tf-compare-item card_product--V01 file-delete"
                  >
                    <div className="card_product-wrapper aspect-ratio-1">
                      <span
                        className="remove icon-close"
                        onClick={() => removeFromCompareItem(product.id)}
                      />
                      <Link
                        to={`/product-default/${product.id}`}
                        className="product-img"
                      >
                        <img
                          src={product.imgSrc}
                          alt={product.title}
                          className="lazyload img-product"
                          width={714}
                          height={900}
                        />
                        {product.hoverImgSrc && (
                          <img
                            src={product.hoverImgSrc}
                            alt={product.title}
                            className="lazyload img-hover"
                            width={714}
                            height={900}
                          />
                        )}
                      </Link>
                    </div>
                    <div className="card_product-info text-center">
                      <Link
                        to={`/product-default/${product.id}`}
                        className="name-product link text-line-clamp-2"
                      >
                        {product.title}
                      </Link>
                      <div className="price-wrap justify-content-center">
                        <span className="price-new">
                          R{product.priceValue ? product.priceValue.toFixed(2) : "Price on request"}
                        </span>
                        {product.oldPriceValue && (
                          <span className="price-old fw-normal text-caption">
                            R{product.oldPriceValue.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="group-btn">
              <Link
                to={`/compare`}
                className="tf-btn btn-fill animate-btn fw-medium"
              >
                COMPARE{" "}
                <span className="count-item-compare">({items.length})</span>
              </Link>
              <button
                type="button"
                onClick={() => setCompareItem([])}
                className="tf-btn fw-medium clear-list-empty"
              >
                <span >CLEAR ALL</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}