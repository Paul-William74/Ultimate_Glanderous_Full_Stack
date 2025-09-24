import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContextElement } from "@/context/Context";

export default function Compare() {
  const {
    compareItem,
    removeFromCompareItem,
    addProductToCart,
    isAddedToCartProducts,
  } = useContextElement();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchCompareProducts = async () => {
      try {
        const response = await fetch("http://localhost:8080/products/showcase-allProducts");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const allProducts = await response.json();
        
        const compareProducts = allProducts.filter((product) => 
          compareItem.includes(product.id)
        );
        
        setItems(compareProducts);
      } catch (error) {
        console.error("Error fetching compare products:", error);
      }
    };

    if (compareItem.length > 0) {
      fetchCompareProducts();
    } else {
      setItems([]);
    }
  }, [compareItem]);

  // ✅ Return statement OUTSIDE useEffect
  return (
    <div className="flat-spacing-10">
      <div className="container">
        <div className="tf-table-compare">
          <table>
            <thead>
              <tr className="compare-row">
                <th className="compare-col" />
                {items.map((product, i) => (
                  <th key={i} className="compare-col compare-head">
                    <div className="compare-item">
                      <div className="item_image">
                        <img
                          src={product.imgSrc}
                          alt={product.title}
                          className="lazyload"
                          width={714}
                          height={900}
                        />
                        <span
                          className="remove icon-close" style={{color: 'black'}}
                          onClick={() => removeFromCompareItem(product.id)}
                        />
                      </div>
                      <Link
                        to={`/product-inner-circle-zoom/${product.id}`}
                        className="item_name link"
                      >
                        {product.title}
                      </Link>
                      <div className="item_price price-wrap">
                        <span className="price-new fw-medium" style={{color: 'black'}}>
                          {product.priceValue ? product.price : "Price on request"}
                        </span>
                        {product.oldPriceValue && (
                          <span className="price-old text-caption" style={{color: 'black'}}>
                            {product.oldPrice}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => addProductToCart(product.productPriceId)}
                        className="item_btn tf-btn btn-fill animate-btn w-100"
                        disabled={isAddedToCartProducts(product.productPriceId)}
                      >
                        {isAddedToCartProducts(product.productPriceId)
                            ? "ALREADY ADDED"
                            : "ADD TO CART"}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
         
              

              <tr className="compare-row">
                <td className="compare-col compare-title" style={{color: 'black'}}>Material</td>
                {items.map((product, i) => (
                  <td key={i} className="compare-col compare-value">
                    <span style={{color: 'black'}}>{product.material}</span>
                  </td>
                ))}
              </tr>
              <tr className="compare-row">
                <td className="compare-col compare-title" style={{color: 'black'}}>Category</td>
                {items.map((product, i) => (
                  <td key={i} className="compare-col compare-value">
                    <span style={{color: 'black'}}>{product.category || "----"}</span>
                  </td>
                ))}
              </tr>
              <tr className="compare-row">
                <td className="compare-col compare-title" style={{color: 'black'}}>Price</td>
                {items.map((product, i) => (
                  <td key={i} className="compare-col compare-value">
                    <span style={{color: 'black'}}>{product.priceValue ? product.price : "On Request"}</span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}