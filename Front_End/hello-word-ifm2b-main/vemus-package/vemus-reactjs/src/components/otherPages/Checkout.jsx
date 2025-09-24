import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useContextElement } from "@/context/Context";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartProducts, totalPrice } = useContextElement();
  const [cartProductsState, setCartProducts] = useState([]);
  const [totalCartPrice, setTotalPrice] = useState("R0.00");
  const [vat, setVat] = useState("R0.0");
  const [shipping, setShipping] = useState("R0.00");
  const [discount, setDiscount] = useState("R0.00");
  const [customerAddresses, setCustomerAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);
  const [saveAsDefault, setSaveAsDefault] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipcode: "",
    phone: ""
  });

  const navigate = useNavigate();

  async function fetchCartProducts() {
    try {
      const customerData = localStorage.getItem('customerId');
      const id = customerData ? JSON.parse(customerData).id : null;
      
      const response = await fetch(`http://localhost:8080/carts/checkout-products/${id}`);
      if (!response.ok) throw new Error('Failed to fetch cart items');
      
      const data = await response.json();
      setCartProducts(data.products);
      setTotalPrice(data.totalPrice);
      setVat(data.vat);
      setDiscount(data.discount);
      setShipping(data.shipping);
    } catch (error) {
      console.error('Error fetching cart products:', error);
      setCartProducts([]);
      setTotalPrice("R0.00");
    }
  }

  async function fetchCustomerAddresses() {
    try {
      const customerData = localStorage.getItem('customerId');
      const id = customerData ? JSON.parse(customerData).id : null;
      
      const response = await fetch(`http://localhost:8080/carts/get-customer-addresses/${id}`);
      if (!response.ok) throw new Error('Failed to fetch customer addresses');
      
      const addresses = await response.json();
      setCustomerAddresses(addresses);
      
      // If there are addresses, select the first one by default
      if (addresses.length > 0) {
        handleAddressSelect(addresses[0]);
      } else {
        // Show address form if no addresses exist
        setShowAddressForm(true);
      }
    } catch (error) {
      console.error('Error fetching customer addresses:', error);
      // Show address form if there's an error fetching addresses
      setShowAddressForm(true);
    }
  }

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
    // Map the API response properties to form data properties
    setFormData({
      firstName: address.firstName || "",
      lastName: address.lastName || "",
      country: address.country || "",
      address: address.street || address.address || "",
      apartment: address.apartment || "",
      city: address.city || "",
      state: address.state || address.province || "",
      zipcode: address.zipcode || address.postalCode || "",
      phone: address.phone || ""
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setIsSavingAddress(true);
    
    try {
      const customerData = localStorage.getItem('customerId');
      const customerId = customerData ? JSON.parse(customerData).id : null;
      
      const response = await fetch(`http://localhost:8080/addresses/createAddress/${customerId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          street: formData.address,
          city: formData.city,
          province: formData.state,
          postalCode: formData.zipcode,
          phone: formData.phone,
          firstName: formData.firstName,
          lastName: formData.lastName,
          country: formData.country,
          apartment: formData.apartment,
          isDefault: saveAsDefault
        })
      });
      
      if (!response.ok) throw new Error('Failed to save address');
      
      const savedAddress = await response.json();
      
      // Add the new address to the list and select it
      const updatedAddresses = [...customerAddresses, savedAddress];
      setCustomerAddresses(updatedAddresses);
      setSelectedAddress(savedAddress);
      setShowAddressForm(false);
      setSaveAsDefault(false);

    } catch (error) {
      console.error('Error saving address:', error);
      alert('Failed to save address. Please try again.');
    } finally {
      setIsSavingAddress(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select or add a delivery address");
      return;
    }

    setIsPlacingOrder(true);
    
    try {
      const customerData = localStorage.getItem('customerId');
      const customerId = customerData ? JSON.parse(customerData).id : null;

      if (!customerId) {
        alert("Please log in to place an order");
        return;
      }

      const invoiceRequest = {
        shippingFee: 0.0,
        packagingFee: 0.0
      };

      const response = await fetch(`http://localhost:8080/invoices/create-invoice?customerId=${customerId}&addressId=${selectedAddress.id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceRequest)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to place order');
      }

   
      navigate('/thank-you');
    } catch (error) {
      console.error('Error placing order:', error);
      alert(`Failed to place order: ${error.message}`);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  // Reset form when showing address form
  const handleAddNewAddress = () => {
    setFormData({
      firstName: "",
      lastName: "",
      country: "",
      address: "",
      apartment: "",
      city: "",
      state: "",
      zipcode: "",
      phone: ""
    });
    setSelectedAddress(null);
    setShowAddressForm(true);
  };

  useEffect(() => {
    fetchCartProducts();
    fetchCustomerAddresses();
  }, []);

  // Generate display name for address
  const getAddressDisplayName = (address) => {
    if (address.nickname) return address.nickname;
    return `${address.street || address.address}, ${address.city}`;
  };

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="s-checkout flex-xl-nowrap">
          <div className="left-col">
            <div className="s-wrap">
              <form
                className="form-checkout-cart-main style-border"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="box-ip-checkout">
                  <h4 className="checkout-title"  style={{color:'black'}}>DELIVERY</h4>
                  
                  {/* Address Selection Dropdown */}
                  {customerAddresses.length > 0 && !showAddressForm && (
                    <div className="mb-3">
                      <label htmlFor="address-select" className="form-label" style={{color:'black'}}>Select Address</label>
                      <select 
                        id="address-select" 
                        className="form-select"
                        value={selectedAddress ? selectedAddress.id : ""}
                        onChange={(e) => {
                          const addressId = e.target.value;
                          if (addressId === "new") {
                            handleAddNewAddress();
                          } else {
                            const address = customerAddresses.find(addr => addr.id == addressId);
                            if (address) handleAddressSelect(address);
                          }
                        }}
                      >
                        <option value=""  style={{color:'black'}}>Select an address</option>
                        {customerAddresses.map((address) => (
                          <option key={address.id} value={address.id}>
                            {getAddressDisplayName(address)}
                          </option>
                        ))}
                        <option value="new"  style={{color:'black'}}>+ Add New Address</option>
                      </select>
                    </div>
                  )}
                  
                  {/* Show address form if no addresses or user wants to add new */}
                  {(showAddressForm || customerAddresses.length === 0) && (
                    <div className="address-form-container">
                      <h5 className="mb-3"  style={{color:'black'}}>{customerAddresses.length === 0 ? "Add Your Address" : "Add New Address"}</h5>
                      <div className="form-content-2">
                        
                        <fieldset className="tf-field-2">
                          <input 
                            className="tf-input" 
                            type="text" 
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            placeholder=""
                            required
                          />
                          <label className="tf-lable">Street Address *</label>
                        </fieldset>


                        
                        <div className="cols tf-grid-layout sm-col-2 md-col-3">
                          <fieldset className="tf-field-2">
                            <input
                              className="tf-input"
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              placeholder=""
                              required
                            />
                            <label className="tf-lable">City *</label>
                          </fieldset>

                          <fieldset className="tf-field-2">
                            <input
                              className="tf-input"
                              type="text"
                              name="state"
                              value={formData.state}
                              onChange={handleInputChange}
                              placeholder=""
                              required
                            />
                            <label className="tf-lable">Province *</label>
                          </fieldset>

                          <fieldset className="tf-field-2">
                            <input
                              className="tf-input"
                              type="text"
                              name="zipcode"
                              value={formData.zipcode}
                              onChange={handleInputChange}
                              placeholder=""
                              required
                            />
                            <label className="tf-lable">Zipcode/Postal *</label>
                          </fieldset>
                        </div>
                        


                        
                        <div className="checkbox-wrap mb-3">
                          <input
                            id="save-as-default"
                            type="checkbox"
                            className="tf-check style-4 p-0"
                            checked={saveAsDefault}
                            onChange={(e) => setSaveAsDefault(e.target.checked)}
                          />
                          <label htmlFor="save-as-default"  style={{color:'black'}}>
                            Set as default address
                          </label>
                        </div>
                        
                        <div className="d-flex gap-2">
                          <button 
                            type="button" 
                            className="tf-btn btn-fill"
                            onClick={handleSaveAddress}
                            disabled={isSavingAddress}
                          >
                            {isSavingAddress ? "Saving..." : "Save Address"}
                          </button>
                          
                          {customerAddresses.length > 0 && (
                            <button 
                              type="button" 
                              className="tf-btn btn-fill"
                              onClick={() => {
                                setShowAddressForm(false);
                                if (customerAddresses.length > 0) {
                                  handleAddressSelect(customerAddresses[0]);
                                }
                              }}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Show selected address details if an address is selected */}
                  {selectedAddress && !showAddressForm && (
                    <div className="selected-address">
                      <h6 style={{color:'black'}}>Selected Address:</h6>
                      <p  style={{color:'black', lineHeight: '1.5', marginBottom: '10px', whiteSpace: 'pre-line'}}>
                        {selectedAddress.firstName && `${selectedAddress.firstName} `}
                        {selectedAddress.lastName && `${selectedAddress.lastName}`}
                        {(selectedAddress.firstName || selectedAddress.lastName) && <br />}
                        {selectedAddress.street || selectedAddress.address}<br />
                        {selectedAddress.apartment && `${selectedAddress.apartment}, `}
                        {selectedAddress.city}, {selectedAddress.state || selectedAddress.province} {selectedAddress.zipcode || selectedAddress.postalCode}<br />
                        {selectedAddress.country && `${selectedAddress.country}<br />`}
                        {selectedAddress.phone && `Phone: ${selectedAddress.phone}`}
                        <br />
                      </p>
                      <button 
                        type="button" 
                         className="tf-btn btn-fill"
                        onClick={handleAddNewAddress}
                      >
                        Change Address
                      </button>
                    </div>
                  )}
                </div>
                
                <div className="box-ip-payment">
                  <h4 className="checkout-title mb_12"  style={{color:'black'}}>PAYMENT</h4>
                  <p className="sub-title text-main-4">
                    All transactions are secure and encrypted.
                  </p>

                  <p className="mb_15 text-main-4">
                    Make your payment directly into our bank account. Please use
                    your Order ID as the payment reference. Your order will not
                    be shipped until the funds have cleared in our account.
                  </p>
                  <div className="payment-method-box" id="payment-method-box">

                    <div className="payment-item">
                      <label
                        htmlFor="credit-card"
                        className="check-payment"
                        data-bs-toggle="collapse"
                        data-bs-target="#credit-card-payment"
                        aria-controls="credit-card-payment"
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          className="tf-check-rounded"
                          id="credit-card"
                          defaultChecked=""
                        />
                        <span className="pay-title">Credit card</span>
                      </label>
                      <div
                        id="credit-card-payment"
                        className="collapse show"
                        data-bs-parent="#payment-method-box"
                      >
                        <div className="payment-body form-content-2">
                          <fieldset className="tf-field-2 ip-card">
                            <input
                              className="tf-input"
                              type="text"
                              placeholder=""
                            />
                            <label className="tf-lable">Card number</label>
                            <img
                              className="card-logo"
                              width={41}
                              height={12}
                              alt="card"
                              src="/images/payment/visa-3.svg"
                            />
                          </fieldset>
                          <div className="cols tf-grid-layout sm-col-2">
                            <fieldset className="tf-field-2">
                              <input
                                className="tf-input"
                                type="text"
                                placeholder=""
                              />
                              <label className="tf-lable">
                                Expiration date (MM/YY)
                              </label>
                            </fieldset>
                            <fieldset className="tf-field-2">
                              <input
                                className="tf-input"
                                type="text"
                                placeholder=""
                              />
                              <label className="tf-lable">Security code</label>
                            </fieldset>
                          </div>
                          <fieldset className="tf-field-2">
                            <input
                              className="tf-input"
                              type="text"
                              placeholder=""
                            />
                            <label className="tf-lable">Name on card</label>
                          </fieldset>
                          <div className="checkbox-wrap">
                            <input
                              id="this-address"
                              type="checkbox"
                              className="tf-check style-4 p-0"
                              required
                            />
                            <label htmlFor="this-address">
                              Use shipping address as billing address
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="payment-item">
                      <label
                        htmlFor="paypal"
                        className="check-payment collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#paypal-payment"
                        aria-controls="paypal-payment"
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          className="tf-check-rounded"
                          id="paypal"
                        />
                        <span className="pay-title">
                          PayPal
                          <img
                            className="card-logo"
                            width={78}
                            height={20}
                            alt="apple"
                            src="/images/payment/paypal-2.svg"
                          />
                        </span>
                      </label>
                      <div
                        id="paypal-payment"
                        className="collapse"
                        data-bs-parent="#payment-method-box"
                      />
                    </div>
                  </div>
                  <p className="text-main-4">
                    Your personal data will be used to process your order,
                    support your experience throughout this website, and for
                    other purposes described in our{" "}
                    <Link
                      to={`/privacy`}
                      className="fw-medium text-decoration-underline link"
                    >
                      privacy policy.
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
          <div className="right-col sticky-top">
            <div className="tf-page-cart-sidebar">
              <h4 className="checkout-title">YOUR CART</h4>
              {!cartProductsState.length ? (
                <>
                  <div>Your Cart is Empty</div>
                  <Link to={`/shop-default`} className="tf-btn w-100 style-2">
                    <span className="fw-medium" style={{color:'black'}}> Explore Products </span>
                  </Link>
                </>
              ) : (
                <ul className="list-order-product">
                  {cartProductsState.map((product, i) => (
                    <li key={i} className="order-item">
                      <div className="content">
                        <div className="img-product">
                          <img
                            alt=""
                            className="prd"
                            src={product.imgSrc}
                            width={714}
                            height={900}
                          />
                          <span className="text-caption quantity">
                            {" "}
                            {product.quantity} 
                          </span>
                        </div>
                        <div className="info">
                          <p className="name"style={{color:'black'}}>{product.title}</p>
                          <span className="variant" style={{color:'black'}}>{product.variant}</span>
                        </div>
                      </div>
                      <h6 className="price" style={{color:'black'}}>
                        {" "}
                        {product.formattedPrice}
                      </h6>
                    </li>
                  ))}
                </ul>
              )}
              <span className="br-line" />
              <ul className="list-total">
                <li className="total-item">
                  <span style={{color:'black'}}>SUBTOTAL:</span>
                  <span style={{color:'black'}}>{totalCartPrice}</span>
                </li>
                <li className="total-item">
                  <span style={{color:'black'}}>DISCOUNT:</span>
                  <span style={{color:'black'}}>-{discount}</span>
                </li>
                <li className="total-item">
                  <span style={{color:'black'}}>SHIPPING:</span>
                  <span style={{color:'black'}}>{shipping}</span>
                </li>
                <li className="total-item">
                  <span style={{color:'black'}}>TAXES:</span>
                  <span style={{color:'black'}}>{vat}</span>
                </li>
              </ul>
              <span className="br-line" />
              <h4 className="last-total d-flex justify-content-between">
                <span style={{color:'black'}}>SUBTOTAL:</span>
                <span className="total-price-order" style={{color:'black'}}>
                  {totalCartPrice}
                </span>
              </h4>
              <button
                className="tf-btn btn-fill fw-medium animate-btn w-100"
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder || !selectedAddress || cartProductsState.length === 0}
              >
                {isPlacingOrder ? "Processing..." : "Place Order"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}