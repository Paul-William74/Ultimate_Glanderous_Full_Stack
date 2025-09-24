import { useContextElement } from "@/context/Context";
import { useEffect, useState } from "react";
import AddtoWishlist from "../common/AddtoWishlist";
import AddtoQuickAdd from "../common/AddtoQuickAdd";
import QuickView from "../common/QuickView";
import AddtoCompare from "../common/AddtoCompare";
import CountdownTimer from "../common/Countdown";
import DiscountMarquee from "../common/DiscountMarquee";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { wishList, removeFromWishlist } = useContextElement();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
  // Fetch wishlist items from backend
  const fetchWishlistItems = async () => {
    try {
      setLoading(true);
      // In a real app, you would get customerId from authentication context
      const customerId = JSON.parse(localStorage.getItem('customerId')); // Fallback for demo
      
      const response = await fetch(`http://localhost:8080/wishlist/get-customer-list/${customerId.id}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch wishlist: ${response.status}`);
      }
      
      const wishlistData = await response.json();
      setItems(wishlistData);
    } catch (err) {
      setError(err.message);
      console.error("Failed to load wishlist:", err.message);
    } finally {
      setLoading(false);
    }
  };


  // Remove item from wishlist (both frontend and backend)
  const handleRemoveFromWishlist = async (wishlistItemId, productPriceId) => {
    try {
      // Optimistic UI update - remove from frontend immediately
      setItems(prevItems => prevItems.filter(item => item.id !== wishlistItemId));
      
      // Update context
      removeFromWishlist(productPriceId);
      
      // Call backend API
      const response = await fetch(`http://localhost:8080/wishlist/remove-item/${wishlistItemId}`, {
        method: 'POST'
      });
      

    
      if (!response.ok) {
        throw new Error(`Failed to remove item: ${response.status}`);
      }
      
      console.log("Item removed from wishlist");
    } catch (err) {
      // Revert optimistic update if API call fails
      fetchWishlistItems();
      console.error("Failed to remove item from wishlist:", err.message);
    }
  };

  useEffect(() => {
    fetchWishlistItems();
  }, []);

  if (loading) {
    return (
      <div className="flat-spacing">
        <div className="container">
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading your wishlist...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flat-spacing">
        <div className="container">
          <div className="alert alert-danger text-center">
            <h4>Error Loading Wishlist</h4>
            <p>{error}</p>
            <button 
              className="btn btn-primary mt-3"
              onClick={fetchWishlistItems}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="flat-spacing">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <span className="text-muted">{items.length} items</span>
        </div>
        
        {items.length === 0 ? (
          <div className="text-center py-5">
            <div className="mb-4">
              <i className="icon-heart-2 display-1 text-muted"></i>
            </div>
            <h3 style={{color:'black'}}>Your wishlist is empty</h3>
            <p className="text-muted mb-4" style={{color:'black'}}>Start adding items you love!</p>
             <a
             href="/shop-default"
          className="tf-btn btn-fill text-uppercase fw-medium w-100 animate-btn"
        >
         
         
          <span className="total-price"style={{color:'black'}}>
            Browse Products
          </span>
        </a>
          </div>
        ) : (
          <div className="wrapper-wishlist tf-grid-layout tf-col-2 md-col-3 xl-col-4">
            {items.map((product, i) => (
              <div key={i} className="card_product--V01">
                <div className="card_product-wrapper" style={{color:'black'}}>
                  <span
                    className="remove icon-close"
                    onClick={() => handleRemoveFromWishlist(product.id, product.productPriceId)}
                    style={{cursor: 'pointer'}}
                  />
                  <Link
                    to={`/product-inner-circle-zoom/${product.productPriceId}`}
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
                  <ul className="list-product-btn">
                    {/* <li className="wishlist">
                      <AddtoWishlist product={{ id: product.productPriceId }} />
                    </li> */}
                    <li>
                      <AddtoQuickAdd product={{ id: product.productPriceId }} />
                    </li>
                    <li>
                      <QuickView product={{ id: product.productPriceId }} />
                    </li>
                    <li className="compare">
                      <AddtoCompare product={{ id: product.productPriceId }} />
                    </li>
                  </ul>
                  {product.badge && (
                    <div className="badge-box">
                      <span className="badge-item new" >{product.badge}</span>
                    </div>
                  )}
                  {product.isOnSale && (
                    <div className="badge-box">
                      <span className="badge-item sale" style={{color:'black'}}>Sale {product.discountPercentage}% OFF</span>
                    </div>
                  )}
                  
                  {/* Variant types from the original design */}
                  {product.variantType === "text" && (
                    <div className="variant-box">
                      <p className="size-box text-center text-caption" style={{color:'black'}}>
                        {product.variantText}
                      </p>
                    </div>
                  )}
                  
                  {product.variantType === "countdown" && (
                    <div className="variant-box count-down">
                      <div className="countdown-V02">
                        <div className="js-countdown">
                          <CountdownTimer style={5} />
                        </div>
                      </div>
                    </div>
                  )}

                  {product.variantType === "marquee" && (
                    <div className="variant-box bg-primary">
                      <div
                        className="infiniteslide_wrap"
                        style={{ overflow: "hidden" }}
                      >
                        <DiscountMarquee />
                      </div>
                    </div>
                  )}
                  {product.variantType === "notify" && product.outOfStock && (
                    <a
                      href="#unavailable"
                      data-bs-toggle="modal"
                      className="variant-box stock bg-main link text-white"
                    >
                      <p className="text-center d-none d-md-block" style={{color:'black'}}>
                        {product.variantText}
                      </p>
                      <p className="text-center d-md-none">Notify Me</p>
                    </a>
                  )}
                </div>
                <div className="card_product-info">
                  <Link
                    to={`/product-inner-circle-zoom/${product.productPriceId}`}
                    className="name-product h5 fw-normal link text-line-clamp-2" style={{color:'black'}}
                  >
                    {product.title}
                  </Link>
                  <div className="price-wrap">
                    <span className="price-new h5" style={{color:'black'}}>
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
            ))}
            
  
            
            {/* Pagination - Only show if there are many items */}
            {items.length > 8 && (
              <div className="wd-full">
                <div className="wg-pagination">
                  <a href="#" className="tf-btn-line style-line-2">
                    <span className="text-body">PREV</span>
                  </a>
                  <ul className="pagition-list">
                    <li>
                      <p className="pagination-item active">1</p>
                    </li>
                    <li>
                      <a href="#" className="pagination-item link">
                        2
                      </a>
                    </li>
                    <li>
                      <a href="#" className="pagination-item link">
                        3
                      </a>
                    </li>
                  </ul>
                  <a href="#" className="tf-btn-line style-line-2">
                    <span className="text-body">NEXT</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}