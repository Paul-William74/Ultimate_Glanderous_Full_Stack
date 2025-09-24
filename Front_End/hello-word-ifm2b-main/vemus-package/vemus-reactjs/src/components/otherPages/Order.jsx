import { useContextElement } from "@/context/Context";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import OrderPageTestimonials from "./OrderPageTestimonials";

export default function Order() {
  const { totalPrice } = useContextElement();
  const [loading, setLoading] = useState(true);
  const [orderData, setOrderData] = useState(null);
  const [customerInfo, setCustomerInfo] = useState(null);


  useEffect(() => {
    fetchOrderData();
  }, []);

  const fetchOrderData = async () => {
    try {
      setLoading(true);
      const customerData = localStorage.getItem("customerId");
      

      if (!customerData) {
        console.error("No customer ID found in localStorage");
        setLoading(false);
        return;
      }
      
      const customer = JSON.parse(customerData);
      setCustomerInfo(customer);
      

      // Fetch orders for the customer
      const response = await fetch(`http://localhost:8080/invoices/get-orders/${customer.id}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch orders: ${response.status}`);
      }
      
      const ordersData = await response.json();
      
      // Find the latest invoice (most recent one)
      let latestOrder = null;
      if (ordersData && ordersData.length > 0) {
        // Sort by date to get the latest one
        const sortedOrders = ordersData.sort((a, b) => new Date(b.date) - new Date(a.date));
        latestOrder = sortedOrders[0];
      }
      
      setOrderData(latestOrder);
      
    } catch (error) {
      console.error("Error fetching order data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Function to extract address information
  const getPrimaryAddress = () => {
    if (!customerInfo || !customerInfo.addressList || customerInfo.addressList.length === 0) {
      return null;
    }
    return customerInfo.addressList[0];
  };


  const primaryAddress = getPrimaryAddress();

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-GB', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
      });
    } catch (error) {
      return dateString;
    }
  };

  if (loading) {
    return (
      <section className="flat-spacing">
        <div className="container">
          <div className="loading">Loading order details...</div>
        </div>
      </section>
    );
  }

  if (!orderData) {
    return (
      <section className="flat-spacing">
        <div className="container">
          <div className="thank-wrap flat-spacing pt-0">
            <h2 className="title">No Order Found</h2>
            <p className="sub-title">
              We couldn't find any recent orders for your account.
            </p>
            <Link to="/shop-default" className="tf-btn btn-fill fw-medium animate-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Calculate estimated delivery dates based on order date
  const getEstimatedDates = () => {
    const orderDate = new Date(orderData.date);
    return {
      shipped: new Date(orderDate.getTime() + 10 * 24 * 60 * 60 * 1000),
      delivered: new Date(orderDate.getTime() + 12 * 24 * 60 * 60 * 1000)
    };
  };

  const estimatedDates = getEstimatedDates();

  return (
    <section className="flat-spacing">
      <div className="container">
        <div className="thank-wrap flat-spacing pt-0">
          <span className="icon d-block">
            <i className="icon-check-3" />
          </span>
          <h2 className="title"  style={{color:'black'}}>THANK YOU FOR YOUR ORDER!</h2>
          <p className="sub-title"  style={{color:'black'}}>
            You are awesome, {customerInfo?.firstName}! Thank you so much for your purchase.
          </p>
        </div>
        <div className="s-checkout place-order-wrap">
          <div className="left-col">
            <div className="table-order-finish">
              <table>
                <thead>
                  <tr>
                    <th className="order_product h6 fw-normal"  style={{color:'black'}}>order number</th>
                    <th className="order_price h6 fw-normal"  style={{color:'black'}}>order date</th>
                    <th className="order_quantity h6 fw-normal"  style={{color:'black'}}>order total</th>
                    <th className="order_subtotal h6 fw-normal"  style={{color:'black'}}>
                      payment method
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="order_item">
                    <td className="order_number" style={{color:'black'}}>{orderData.OrderId}</td>
                    <td className="order_date" style={{color:'black'}}>{formatDate(orderData.date)}</td>
                    <td className="order_total"  style={{color:'black'}}>{orderData.invoiceTotal}</td>
                    <td className="order_payment"  style={{color:'black'}}>Credit Card</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flat-spacing">
              <div className="delivery-progress">
                <span className="checkout-bar" />
                <div className="delivery-step confirmed">
                  <div className="box-icon">
                    <i className="icon-check" />
                  </div>
                  <h6 className="title"  style={{color:'black'}}>Confirmed</h6>
                  <p className="date text-caption"  style={{color:'black'}}>{formatDate(orderData.date)}</p>
                </div>
                <div className="delivery-step">
                  <div className="box-icon">
                    <i className="icon-box" />
                  </div>
                  <h6 className="title"  style={{color:'black'}}>Shipped</h6>
                  <p className="date text-caption">
                    {estimatedDates.shipped.toLocaleDateString('en-GB', { 
                      day: '2-digit', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
                <div className="delivery-step">
                  <div className="box-icon">
                    <i className="icon-location-2" />
                  </div>
                  <h6 className="title"  style={{color:'black'}}>Delivered</h6>
                  <p className="date text-caption">
                    {estimatedDates.delivered.toLocaleDateString('en-GB', { 
                      day: '2-digit', 
                      month: 'short', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
            </div>
            <div className="map d-flex">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.5857104277184!2d151.04672747646993!3d-33.92606072202828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12bbff3cb96e71%3A0xad3243fb988463dc!2s15%20Yarran%20St%2C%20Punchbowl%20NSW%202196%2C%20Australia!5e0!3m2!1sen!2s!4v1745205637101!5m2!1sen!2s"
                width="100%"
                height={499}
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flat-spacing-11">
              <div className="box-ship-address s-wrap flex-sm-nowrap">
                <div className="ship-address-item">
                  <h6 className="address-title">Shipping address</h6>
                  <ul className="list-address">
                    {primaryAddress ? (
                      <>
                        <li>{customerInfo.firstName} {customerInfo.lastName}</li>
                        <li>{primaryAddress.street}</li>
                        <li>{primaryAddress.city}, {primaryAddress.province}</li>
                        <li>South Africa</li>
                        <li>{primaryAddress.postalCode}</li>
                        <li>{customerInfo.email}</li>
                      </>
                    ) : (
                      <>
                        <li>No address available</li>
                        <li>Please update your profile</li>
                      </>
                    )}
                  </ul>
                </div>
                <div className="ship-address-item">
                  <h6 className="address-title">Billing address</h6>
                  <ul className="list-address">
                    {primaryAddress ? (
                      <>
                        <li>{customerInfo.firstName} {customerInfo.lastName}</li>
                        <li>{primaryAddress.street}</li>
                        <li>{primaryAddress.city}, {primaryAddress.province}</li>
                        <li>South Africa</li>
                        <li>{primaryAddress.postalCode}</li>
                      </>
                    ) : (
                      <>
                        <li>No address available</li>
                        <li>Please update your profile</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </div>
            <div className="tes-slider-2 bg-linear-golden-cream">
              <OrderPageTestimonials />
            </div>
          </div>
          <div className="right-col">
            <div className="tf-page-cart-sidebar">
              <h4 className="checkout-title"  style={{color:'black'}}>ORDER DETAIL</h4>
              <ul className="list-order-product">
                {orderData.orderItems?.map((item, i) => (
                  <li key={i} className="order-item">
                    <div className="content">
                      <div className="img-product">
                        <img
                          alt={item.name}
                          className="prd"
                          src={item.imgUrl || "/images/products/product-default.jpg"}
                          width={714}
                          height={900}
                          onError={(e) => {
                            e.target.src = "/images/products/product-default.jpg";
                          }}
                        />
                        <span className="text-caption quantity">
                          {item.quantity || 1}
                        </span>
                      </div>
                      <div className="info">
                        <p className="name"  style={{color:'black'}}>{item.name}</p>
                        <span className="variant"  style={{color:'black'}}>
                          {item.material || 'Default'}
                        </span>
                      </div>
                    </div>
                    <h6 className="price"  style={{color:'black'}}>
                      CONFIRMED
                    </h6>
                  </li>
                ))}
              </ul>
              <span className="br-line" />
              {/* <ul className="list-total">
                <li className="total-item">
                  <span  style={{color:'black'}}>SUBTOTAL:</span>
                  <span  style={{color:'black'}}>{orderData.invoiceTotal}</span>
                </li>
                <li className="total-item">
                  <span  style={{color:'black'}}>DISCOUNT:</span>
                  <span  style={{color:'black'}}>R0.00</span>
                </li>
                <li className="total-item">
                  <span  style={{color:'black'}}>SHIPPING:</span>
                  <span  style={{color:'black'}}>R0.00</span>
                </li>
                <li className="total-item">
                  <span  style={{color:'black'}}>TAXES:</span>
                  <span  style={{color:'black'}}>Included</span>
                </li>
              </ul> */}
              <span className="br-line" />
              <h4 className="last-total d-flex justify-content-between">
                <span  style={{color:'black'}}>TOTAL:</span>
                <span className="total-price-order"  style={{color:'black'}}>
                  {orderData.invoiceTotal}
                </span>
              </h4>
              <Link
                to="/shop-default"
                className="tf-btn btn-fill fw-medium animate-btn w-100"
              >
                Continue Shopping
              </Link>
            </div>
            <div className="feedback-sidebar s-wrap">
              <h4 className="checkout-title">GIVE US A FEEDBACK</h4>
              <p className="checkout-subtitle">
                Let us know what you think about the shopping experience, and
                get a gift coupon for the next shopping.
              </p>
              <form
                className="form-feedback style-border"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="form-content-2 mb_32">
                  <fieldset className="tf-field-2">
                    <input
                      className="tf-input"
                      type="text"
                      placeholder=""
                      required
                      value={customerInfo?.firstName || ""}
                      onChange={(e) => {}}
                    />
                    <label className="tf-lable">Name</label>
                  </fieldset>
                  <fieldset className="tf-field-2">
                    <input
                      className="tf-input"
                      type="email"
                      placeholder=""
                      required
                      value={customerInfo?.email || ""}
                      readOnly
                    />
                    <label className="tf-lable">Email</label>
                  </fieldset>
                  <div className="check-wrapper">
                    <p className="text-main-6">How was your experience?</p>
                    <div className="check-wrap-list">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <div key={num} className="checkbox-wrap type-2">
                          <input
                            type="radio"
                            id={`exp-${num}`}
                            className="tf-check-rounded"
                            name="experienceRating"
                          />
                          <label htmlFor={`exp-${num}`}>{num}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <fieldset className="tf-field-2">
                    <textarea
                      className="tf-input d-flex"
                      placeholder=""
                      style={{ height: 139 }}
                      defaultValue={""}
                    />
                    <label className="tf-lable type-2">
                      Share your experience...
                    </label>
                  </fieldset>
                </div>
                <button
                  type="submit"
                  className="tf-btn btn-fill fw-medium animate-btn w-100"
                >
                  SEND
                </button>
              </form>
              <h4 className="checkout-title">SHARE THE LOVE</h4>
              <ul className="tf-social-icon style-large">
                <li>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    className="social-facebook"
                  >
                    <span className="icon">
                      <i className="icon-facebook" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    className="social-instagram"
                  >
                    <span className="icon">
                      <i className="icon-instagram" />
                    </span>
                  </a>
                </li>
                <li>
                  <a href="https://x.com/" target="_blank" className="social-x">
                    <span className="icon">
                      <i className="icon-x" />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.snapchat.com/"
                    target="_blank"
                    className="social-snapchat"
                  >
                    <span className="icon">
                      <i className="icon-snapchat" />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}