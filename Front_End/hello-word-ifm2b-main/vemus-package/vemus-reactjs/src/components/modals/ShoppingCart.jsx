import { Link } from "react-router-dom";
import ProgressBarComponent from "../common/Progressbar";
import { useState, useEffect } from "react";

export default function ShoppingCart() {
  const [openTool, setOpenTool] = useState(-1);
  const [cartProducts, setCartProducts] = useState([]);
  const [totalPrice, setTotalPrice] = useState("R0.00");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Function to update item quantity
  const updateQuantity = async (productPriceId, newQuantity) => {
    try {
      // Ensure quantity is at least 1
      if (newQuantity < 1) return;
      
      setLoading(true);
      setError("");
      
      const customerData = localStorage.getItem('customerId');
      if (!customerData) {
        setError('Please log in to update your cart');
        return;
      }
      
      const customer = JSON.parse(customerData);
      const customerId = customer.id;
      
      // Prepare the request body
      const cartItemToAdd = {
        productPriceId: productPriceId,
        quantity: newQuantity
      };
      
      // Send request to update quantity
      const response = await fetch(`http://localhost:8080/carts/add-to-cart/${customerId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cartItemToAdd),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update item quantity');
      }
      
      const updateInfo = await response.json();
      
      // Update the specific product in the cart
      setCartProducts(prev => 
        prev.map(product => 
          product.productPriceId === productPriceId 
            ? { 
                ...product, 
                quantity: newQuantity,
                formattedPrice: updateInfo.formattedProductPrice || product.formattedPrice
              } 
            : product
        )
      );
      
      // Update the total price
      setTotalPrice(updateInfo.formattedPrice || updateInfo.updatedCartTotal || totalPrice);
      
    } catch (error) {
      console.error('Error updating item quantity:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  const removeItem = async (productPriceId) => {
    try {
      setLoading(true);
      setError("");
      
      const customerData = localStorage.getItem('customerId');
      if (!customerData) {
        setError('Please log in to modify your cart');
        return;
      }
      
      const customer = JSON.parse(customerData);
      const customerId = customer.id;
      
      const response = await fetch(`http://localhost:8080/carts/remove-from-cart/${customerId}/${productPriceId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to remove item from cart');
      }
      
      const cartUpdateInfo = await response.json();
      
      // Update the local state by filtering out the removed item
      setCartProducts(prev => prev.filter(product => product.productPriceId !== productPriceId));
      
      // Update the total price
      setTotalPrice(cartUpdateInfo.updatedCartTotal || cartUpdateInfo.formattedPrice || "R0.00");
      
    } catch (error) {
      console.error('Error removing item from cart:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch initially
    fetchCartProducts();

    // Set interval for polling - increased to 5 seconds to reduce load
    const interval = setInterval(() => {
      fetchCartProducts();
    }, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  async function fetchCartProducts() {
    try {
      // Get customer ID from localStorage
      const customerData = localStorage.getItem('customerId');
      if (!customerData) {
        // Not an error - just means user isn't logged in
        setCartProducts([]);
        setTotalPrice("R0.00");
        return;
      }
      
      const customer = JSON.parse(customerData);
      const customerId = customer.id;
      
      const response = await fetch(`http://localhost:8080/carts/checkout-products/${customerId}`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch cart items');
      }
      
      const data = await response.json();
      setCartProducts(data.products || []); // Set the products array
      setTotalPrice(data.totalPrice || "R0.00"); // Set the total price string
      
    } catch (error) {
      console.error('Error fetching cart products:', error);
      setError(error.message);
    }
  }

  const clearCart = async () => {
    try {
      setLoading(true);
      setError("");
      
      const customerData = localStorage.getItem('customerId');
      if (!customerData) {
        setError('Please log in to modify your cart');
        return;
      }
      
      const customer = JSON.parse(customerData);
      const customerId = customer.id;
      
      // Remove each item individually
      for (const product of cartProducts) {
        const response = await fetch(`http://localhost:8080/carts/remove-from-cart/${customerId}/${product.id}`, {
          method: 'DELETE',
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to clear cart');
        }
      }
      
      // Clear local state
      setCartProducts([]);
      setTotalPrice("R0.00");
      
    } catch (error) {
      console.error('Error clearing cart:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="offcanvas offcanvas-end popup-shopping-cart"
      id="shoppingCart"
    >
      <div className="canvas-wrapper">
        <div className="canvas-header">
          <h3 className="title fw-normal text-uppercase">shopping cart</h3>
          <span
            className="icon-close link icon-close-popup"
            data-bs-dismiss="offcanvas"
          />
        </div>
        <div className="wrap list-file-delete">
          {/* Error message display */}
          {error && (
            <div className="">
            </div>
          )}
          
          {/* Loading indicator */}
          {loading && (
            <div className="text-center py-3">
              <div className="spinner-border spinner-border-sm me-2" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              Updating cart...
            </div>
          )}
          
          <div className="tf-mini-cart-threshold">
            <h6 className="text fw-normal text-uppercase">
              Spend <span className="fw-medium">R5 500</span> more to get
              <span className="fw-medium">Free Shipping</span>
            </h6>
            <div className="tf-progress-bar tf-progress-ship">
              <ProgressBarComponent max={90}>
                <i className="icon icon-delivery" />
              </ProgressBarComponent>
            </div>
            <div className="tf-number-count">
              <p className="text-uppercase">
                <span className="prd-count">{cartProducts.length}</span>{" "}
                products
              </p>
              {cartProducts.length > 0 && (
                <a
                  href="#"
                  onClick={clearCart}
                  className="tf-btn-line style-line-2 clear-file-delete"
                >
                  <span className="text-caption"> Empty cart </span>
                </a>
              )}
            </div>
          </div>
          <div className="tf-mini-cart-wrap">
            <div className="tf-mini-cart-main">
              <div className="tf-mini-cart-sroll">
                <ul className="tf-mini-cart-items">
                  {!cartProducts.length ? (
                    <>
                      <div className="text-center py-4">Your Cart is Empty</div>
                      <Link
                        to={`/shop-default`}
                        className="tf-btn w-100 style-2"
                      >
                        <span className="fw-medium"> Explore Products</span>
                      </Link>
                    </>
                  ) : (
                    cartProducts.map((product, i) => (
                      <li key={i} className="tf-mini-cart-item file-delete">
                        <div className="tf-mini-cart-image">
                          <img
                            alt={product.title}
                            width={714}
                            height={900}
                            src={product.imgSrc}
                          />
                        </div>
                        <div className="tf-mini-cart-info">
                          <Link
                            to={`/product-inner-circle-zoom/${product.id}`}
                            className="prd-name link"
                          >
                            {product.title}
                          </Link>
                          <p className="type-select text-main-4">
                            {product.variant || 'Rose Gold / 50'}
                          </p>
                          <div className="prd-quantity">
                            <p className="text-caption">Qty:</p>
                            <div className="wg-quantity style-2">
                              <button
                                className="btn-quantity minus-quantity"
                                onClick={() =>
                                  updateQuantity(product.productPriceId, product.quantity - 1)
                                }
                                disabled={loading}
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
                                  updateQuantity(product.productPriceId, product.quantity + 1)
                                }
                                disabled={loading}
                              >
                                <i className="icon-plus" />
                              </button>
                            </div>
                          </div>
                          <a
                            href="#"
                            className="tf-btn-line style-line-2 remove"
                            onClick={() => removeItem(product.productPriceId)}
                          >
                            <span className="text-caption"> Remove </span>
                          </a>
                        </div>
                        <p className="tf-mini-card-price h6 fw-normal">
                          {product.formattedPrice}
                        </p>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
            <div className="tf-mini-cart-bottom">
              {/* <div className="tf-mini-cart-tool">
                <div
                  className="tf-mini-cart-tool-btn btn-add-gift"
                  onClick={() => setOpenTool((pre) => (pre == 1 ? -1 : 1))}
                >
                  <i className="icon icon-box" />
                  <p className="text-caption">Add gift wrap</p>
                </div>
                <div
                  className="tf-mini-cart-tool-btn btn-add-note"
                  onClick={() => setOpenTool((pre) => (pre == 2 ? -1 : 2))}
                >
                  <i className="icon icon-note" />
                  <p className="text-caption">Order note</p>
                </div>
                <div
                  className="tf-mini-cart-tool-btn btn-estimate-shipping"
                  onClick={() => setOpenTool((pre) => (pre == 3 ? -1 : 3))}
                >
                  <i className="icon icon-delivery-3" />
                  <p className="text-caption">Shipping</p>
                </div>
              </div> */}
              <div className="tf-mini-cart-bottom-wrap">
                <div className="tf-cart-totals-discounts">
                  <h6 className="tf-cart-total-text fw-normal text-uppercase">
                    total:
                  </h6>
                  <div className="tf-totals-total-value h6 fw-normal">
                    {totalPrice}
                  </div>
                </div>
                <div className="tf-mini-cart-view-checkout">
                  <Link to={`/shop-cart`} className="tf-btn w-100 style-2">
                    <span className="fw-medium"> GO TO CART </span>
                  </Link>
                  <Link
                    to={`/checkout`}
                    className="tf-btn btn-fill animate-btn w-100"
                  >
                    <span className="fw-medium"> CHECKOUT </span>
                  </Link>
                </div>
              </div>
            </div>
            <div
              className={`tf-mini-cart-tool-openable add-gift  ${
                openTool == 1 ? "open" : ""
              }`}
            >
              <div className="overlay tf-mini-cart-tool-close" />
              <form
                action="#"
                className="tf-mini-cart-tool-content"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="tf-mini-cart-tool-text h5 fw-normal text-uppercase">
                  Add gift wrap
                </div>
                <div className="tf-mini-cart-tool-text1">
                  The product will be wrapped carefully. Fee is only
                  <span className="text text-main">$10.00</span>. Do you want a
                  gift wrap?
                </div>
                <div className="tf-cart-tool-btns">
                  <button
                    className="subscribe-button tf-btn w-100 btn-fill animate-btn"
                    type="submit"
                  >
                    Add a Gift Wrap
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenTool(-1)}
                    className="tf-btn w-100 tf-mini-cart-tool-close"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
            <div
              className={`tf-mini-cart-tool-openable add-note   ${
                openTool == 2 ? "open" : ""
              }`}
            >
              <div className="overlay tf-mini-cart-tool-close" />
              <form
                action="#"
                onSubmit={(e) => e.preventDefault()}
                className="tf-mini-cart-tool-content style-border"
              >
                <label
                  htmlFor="Cart-note"
                  className="tf-mini-cart-tool-text h5 fw-normal text-uppercase"
                >
                  Order note
                </label>
                <textarea
                  name="note"
                  id="Cart-note"
                  placeholder="Instruction for seller..."
                  className="d-flex"
                  defaultValue={""}
                />
                <div className="tf-cart-tool-btns">
                  <button
                    className="subscribe-button tf-btn w-100 btn-fill animate-btn"
                    type="submit"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenTool(-1)}
                    className="tf-btn w-100 tf-mini-cart-tool-close"
                  >
                    Close
                  </button>
                </div>
              </form>
            </div>
            <div
              className={`tf-mini-cart-tool-openable estimate-shipping   ${
                openTool == 3 ? "open" : ""
              }`}
            >
              <div className="overlay tf-mini-cart-tool-close" />
              <form
                id="shipping-form"
                onSubmit={(e) => e.preventDefault()}
                className="tf-mini-cart-tool-content style-border"
              >
                <div className="tf-mini-cart-tool-text h5 fw-normal text-uppercase">
                  Shipping estimates
                </div>
                <div className="field">
                  <p className="text-sm">Country</p>
                  <div className="tf-select">
                    <select
                      className="w-100"
                      id="shipping-country-form"
                      name="address[country]"
                      data-default=""
                    >
                      <option
                        value="Australia"
                        data-provinces='[["Australian Capital Territory","Australian Capital Territory"],["New South Wales","New South Wales"],["Northern Territory","Northern Territory"],["Queensland","Queensland"],["South Australia","South Australia"],["Tasmania","Tasmania"],["Victoria","Victoria"],["Western Australia","Western Australia"]]'
                      >
                        Australia
                      </option>
                      <option value="Austria" data-provinces="[]">
                        Austria
                      </option>
                      <option value="Belgium" data-provinces="[]">
                        Belgium
                      </option>
                      <option
                        value="Canada"
                        data-provinces='[["Ontario","Ontario"],["Quebec","Quebec"]]'
                      >
                        Canada
                      </option>
                      <option value="Czech Republic" data-provinces="[]">
                        Czechia
                      </option>
                      <option value="Denmark" data-provinces="[]">
                        Denmark
                      </option>
                      <option value="Finland" data-provinces="[]">
                        Finland
                      </option>
                      <option value="France" data-provinces="[]">
                        France
                      </option>
                      <option value="Germany" data-provinces="[]">
                        Germany
                      </option>
                      <option
                        value="United States"
                        data-provinces='[["Alabama","Alabama"],["California","California"],["Florida","Florida"]]'
                      >
                        United States
                      </option>
                      <option
                        value="United Kingdom"
                        data-provinces='[["England","England"],["Scotland","Scotland"],["Wales","Wales"],["Northern Ireland","Northern Ireland"]]'
                      >
                        United Kingdom
                      </option>
                      <option value="India" data-provinces="[]">
                        India
                      </option>
                      <option value="Japan" data-provinces="[]">
                        Japan
                      </option>
                      <option value="Mexico" data-provinces="[]">
                        Mexico
                      </option>
                      <option value="South Korea" data-provinces="[]">
                        South Korea
                      </option>
                      <option value="Spain" data-provinces="[]">
                        Spain
                      </option>
                      <option value="Italy" data-provinces="[]">
                        Italy
                      </option>
                      <option
                        value="Vietnam"
                        data-provinces='[["Ha Noi","Ha Noi"],["Da Nang","Da Nang"],["Ho Chi Minh","Ho Chi Minh"]]'
                      >
                        Vietnam
                      </option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <p className="text-sm">State/Province</p>
                  <div className="tf-select">
                    <select
                      id="shipping-province-form"
                      name="address[province]"
                      data-default=""
                    />
                  </div>
                </div>
                <div className="field">
                  <p className="text-sm">Zipcode</p>
                  <input
                    type="number"
                    data-opend-focus=""
                    placeholder={41000}
                    id="zipcode"
                    name="address[zip]"
                    defaultValue=""
                  />
                </div>
                <div
                  id="zipcode-message"
                  className="error"
                  style={{ display: "none" }}
                >
                  We found one shipping rate available for undefined.
                </div>
                <div
                  id="zipcode-success"
                  className="success"
                  style={{ display: "none" }}
                >
                  <p>We found one shipping rate available for your address:</p>
                  <p className="standard">
                    Standard at <span>$0.00</span> USD
                  </p>
                </div>
                <div className="tf-cart-tool-btns">
                  <button
                    className="tf-btn w-100 btn-fill animate-btn"
                    type="submit"
                    onClick={() => setOpenTool(-1)}
                  >
                    Estimate
                  </button>
                  <div className="tf-mini-cart-tool-primary tf-btn btn-out-line-dark2 w-100 tf-mini-cart-tool-close">
                    Close
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}