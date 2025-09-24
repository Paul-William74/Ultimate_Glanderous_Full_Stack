import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CartTestimonials from "@/components/otherPages/CartTestimonials";
import axios from "axios";
import Header3 from "@/components/headers/Header3";
import Footer2 from "@/components/footers/Footer2";
import RelatedProducts from "@/components/otherPages/RelatedProducts";

export default function ShopCart() {
  const [cartProducts, setCartProducts] = useState([]);
  const [totalPrice, setTotalPrice] = useState("R0.00");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [productPriceIds, setProductPriceIds] = useState([]);


  // Fetch cart products on component mount
  useEffect(() => {
    fetchCartProducts();
  }, []);

  const fetchCartProducts = async () => {
    const customerData = localStorage.getItem("customerId");
    if (!customerData) {
      setCartProducts([]);
      setTotalPrice("R0.00");
      return;
    }
    
    const customerId = JSON.parse(customerData).id;
    if (!customerId) {
      setCartProducts([]);
      setTotalPrice("R0.00");
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`http://localhost:8080/carts/checkout-products/${customerId}`);
      setCartProducts(response.data.products || []);
      setTotalPrice(response.data.totalPrice || "R0.00");

      const ids = response.data.products.map(product => product.productPriceId);
      setProductPriceIds(ids);
    } catch (err) {
      setError("Failed to load cart products");
      console.error("Error fetching cart products:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateCartItem = async (productPriceId, quantity) => {
    try {
      setUpdatingItem(productPriceId);
      setError(null);
      
      const customerData = localStorage.getItem("customerId");
      if (!customerData) {
        setError('Please log in to update your cart');
        return;
      }
      
      const customerId = JSON.parse(customerData).id;
      if (!customerId) {
        setError('Invalid customer data');
        return;
      }
      
      // Use the correct endpoint for updating cart items
      const response = await axios.post(`http://localhost:8080/carts/add-to-cart/${customerId}`, {
        productPriceId,
        quantity
      });
      
      // After updating, refresh the cart to get the latest data
      await fetchCartProducts();
      
    } catch (err) {
      setError("Failed to update cart");
      console.error("Error updating cart:", err);
    } finally {
      setUpdatingItem(null);
    }
  };

  const removeItem = async (productPriceId) => {
    // Set quantity to 0 to remove item
    await updateCartItem(productPriceId, 0);
  };

  const handleUpdateQuantity = async (productPriceId, newQuantity) => {
    // Don't remove if quantity is 1 and user tries to decrease
    if (newQuantity < 1) {
      // Find the current product to check its quantity
      const product = cartProducts.find(p => p.productPriceId === productPriceId);
      if (product && product.quantity === 1) {
        // If quantity is already 1, don't decrease further
        return;
      }
      removeItem(productPriceId);
      return;
    }
    await updateCartItem(productPriceId, newQuantity);
  };

  const handleAddGiftPackaging = async () => {
    // Example: Add gift packaging item to cart
    const giftItemId = 123; // Replace with actual gift packaging product price ID
    
    try {
      await updateCartItem(giftItemId, 1);
    } catch (err) {
      setError("Failed to add gift packaging");
      console.error("Error adding gift:", err);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const customerData = localStorage.getItem("customerId");
      if (!customerData) {
        setError('Please log in to modify your cart');
        return;
      }
      
      const customerId = JSON.parse(customerData).id;
      if (!customerId) {
        setError('Invalid customer data');
        return;
      }
      
      // Remove each item individually by setting quantity to 0
      for (const product of cartProducts) {
        await axios.post(`http://localhost:8080/carts/add-to-cart/${customerId}`, {
          productPriceId: product.productPriceId,
          quantity: 0
        });
      }
      
      // Clear local state
      setCartProducts([]);
      setTotalPrice("R0.00");
      
    } catch (err) {
      setError("Failed to clear cart");
      console.error("Error clearing cart:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !cartProducts.length) {
    return (
      <>
        <Header3 />
        <section className="flat-spacing s-shop-cart each-list-prd">
          <div className="container">
            <div className="row">
              <div className="col-12 text-center">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading cart...</p>
              </div>
            </div>
          </div>
        </section>
        <Footer2 />
      </>
    );
  }

  return (
    <>
      <Header3 />
      <section className="flat-spacing s-shop-cart each-list-prd">
        <div className="container">
          {/* Error message display */}
          {error && (
            <div className="alert alert-danger mb-4" role="alert">
              <i className="icon-alert-circle me-2"></i>
              {error}
              <button 
                onClick={() => setError(null)} 
                className="btn-close ms-2"
                style={{float: 'right'}}
              ></button>
            </div>
          )}
          
          <div className="row">
            <div className="col-xl-8">
              <div className="left mb-xl-0">
                <div className="table-shop-cart table-order-detail">
                  {!cartProducts.length ? (
                    <div className="text-center py-5">
                      <div className="h5 mb-3">Your Cart is Empty</div>
                      <Link to={`/shop-default`} className="tf-btn style-2">
                        <span className="fw-medium"> Explore Products </span>
                      </Link>
                    </div>
                  ) : (
                    <>
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 style={{color:'black'}}>Shopping Cart ({cartProducts.length} items)</h5>
                        <button 
                          onClick={clearCart}
                          className="tf-btn-line style-line-2"
                          disabled={loading}
                        >
                          Clear Cart
                        </button>
                      </div>
                      <table>
                        <thead>
                          <tr>
                            <th className="order_product h6 fw-normal" style={{color:'black'}}>Product</th>
                            <th className="order_price h6 fw-normal" style={{color:'black'}}>Price</th>
                            <th className="order_quantity h6 fw-normal" style={{color:'black'}}>Quantity</th>
                            <th className="order_subtotal h6 fw-normal" style={{color:'black'}}>Subtotal</th>
                          </tr>
                        </thead>
                        <tbody>
                          {cartProducts.map((product, i) => (
                            <tr key={i} className="file-delete order_item each-prd">
                              <td>
                                <div className="order_product">
                                  <a href="#" className="image">
                                    <img
                                      alt={product.title}
                                      src={product.imgSrc}
                                      width={714}
                                      height={900}
                                    />
                                  </a>
                                  <div className="infor">
                                    <Link
                                      to={`/product-default/${product.id}`}
                                      className="prd-name h6 fw-normal link" style={{color:'black'}}
                                    >
                                      {product.title}
                                    </Link>
                                    <p className="prd-type">Variant: {product.variant}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="order_price each-price" style={{color:'black'}}>
                                {product.formattedUnitPrice}
                              </td>
                              <td>
                                <div className="order_quantity">
                                  <div className="wg-quantity style-2">
                                    <button
                                      className="btn-quantity minus-quantity"
                                      onClick={() =>
                                        handleUpdateQuantity(
                                          product.productPriceId,
                                          product.quantity - 1
                                        )
                                      }
                                      disabled={updatingItem === product.productPriceId || loading || product.quantity === 1}
                                    >
                                      <i className="icon-minus" />
                                    </button>
                                    <input
                                      className="quantity-product"
                                      type="text"
                                      name="number"
                                      readOnly
                                      value={product.quantity}
                                    />
                                    <button
                                      className="btn-quantity plus-quantity"
                                      onClick={() =>
                                        handleUpdateQuantity(
                                          product.productPriceId,
                                          product.quantity + 1
                                        )
                                      }
                                      disabled={updatingItem === product.productPriceId || loading}
                                    >
                                      <i className="icon-plus" />
                                    </button>
                                  </div>
                                  {updatingItem === product.productPriceId && (
                                    <div className="mt-1">
                                      <div className="spinner-border spinner-border-sm" role="status">
                                        <span className="visually-hidden">Updating...</span>
                                      </div>
                                    </div>
                                  )}
                                  <span
                                    onClick={() => removeItem(product.productPriceId)}
                                    className="remove tf-btn-line style-line-2 fw-normal"
                                    style={{cursor: 'pointer'}}
                                  >
                                    Remove
                                  </span>
                                </div>
                              </td>
                              <td className="order_subtotal each-subtotal-price" style={{color:'black'}}>
                                {product.formattedPrice}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </>
                  )}
                </div>
                

              </div>
            </div>
            
            {cartProducts.length > 0 && (
              <div className="col-xl-4">
                <div className="right">
                  <div className="checkout-sidebar">
                    <form
                      className="form-checkout-sidebar"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <div className="form-content">
                        <h4 className="title-total" style={{color:'black'}}>
                          TOTAL: {totalPrice}
                        </h4>
                        <span className="br-line" />
                      </div>
                      <Link
                        type="button"
                        id="checkout-btn"
                        to={`/checkout`}
                        className="tf-btn btn-fill fw-medium animate-btn w-100" style={{color:'white'}}
                      >
                        CHECKOUT
                      </Link>
                    </form>
                    <p className="text-caption text-center text-we-accept">
                      We accept
                    </p>
                    <ul className="paymend-method-list justify-content-center">
                      <li>
                        <a href="#">
                          <img
                            alt="Visa"
                            src="/images/payment/visa-2.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            alt="Diners Club"
                            src="/images/payment/dinner-2.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            alt="Mastercard"
                            src="/images/payment/master-3.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            alt="Stripe"
                            src="/images/payment/stripe.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            alt="PayPal"
                            src="/images/payment/paypal.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            alt="Google Pay"
                            src="/images/payment/gg-pay-2.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            alt="Apple Pay"
                            src="/images/payment/apple-pay-2.svg"
                            width={45}
                            height={32}
                          />
                        </a>
                      </li>
                    </ul>
                  </div>
                  <CartTestimonials productPriceIds={productPriceIds} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
            <RelatedProducts/>
      <Footer2 />
    </>
  );
}