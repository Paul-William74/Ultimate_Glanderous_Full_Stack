import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function MyAccount() {
  const navigate = useNavigate();
  
  // Safely get customer data from localStorage
  const getCustomerData = () => {
    try {
      const data = localStorage.getItem("customerId");
      if (!data) return null;
      
      // Check if it's a JSON object or just an ID
      if (data.startsWith('{') || data.startsWith('[')) {
        return JSON.parse(data);
      } else {
        // If it's just an ID string, return basic customer object
        return { id: data, firstName: "Customer" };
      }
    } catch (error) {
      console.error("Error parsing customer data:", error);
      return null;
    }
  };

const RefreshPage = () => {

 // Redirect to home after logout
    window.location.reload();
}

  const customer = getCustomerData();

  const handleLogout = () => {
    localStorage.removeItem("customerId");
    // Optional: Clear other user-related data
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    
    navigate(" "); // Redirect to home after logout
    window.location.reload(); // Refresh to update UI state
  }

  // Apply consistent text color style
  const textStyle = { color: 'black' };

  if (customer !== null) {
    return (
      <div className="my-acount-content account-dashboard">
        <div className="heading">
          <p className="hello-name" style={textStyle}>
            <span className="hello fw-normal h4" style={textStyle}>Hello</span> {customer.firstName || "Customer"}!{" "}
            <button onClick={handleLogout} className="btn btn-sm btn-outline-danger ms-2">
              Logout
            </button>
          </p>
        </div>
        
        <p className="notice" style={textStyle}>
          Today is a great day to check your account page. You can check{" "}
          <Link to="/account-orders" className="text-primary text-decoration-underline">
            your last orders
          </Link>{" "}
          or have a look to{" "}
          <Link to="/wishlist" className="text-primary text-decoration-underline">
            your wishlist
          </Link>{" "}
          . Or maybe you can start to shop{" "}
          <Link to="/shop-default" className="text-primary text-decoration-underline">
            our latest offers
          </Link>
          ?
        </p>
        
        <ul className="box-check-list">
          <li>
            <Link to="/account-orders" className="box-check">
              <span className="icon">
                <i className="icon-dou-bag" />
              </span>
              <div className="text">
                <h4 className="link name-type" style={textStyle}>
                  Orders
                  <span className="count-number"></span>
                </h4>
                <p className="sub-type" style={textStyle}>Check the history of all your orders</p>
              </div>
            </Link>
          </li>
          <li>
            <Link to="/wishlist" className="box-check">
              <span className="icon">
                <i className="icon-hearth-2" />
              </span>
              <div className="text">
                <h4 className="link name-type" style={textStyle}>
                  Wishlist
                  <span className="count-number">1</span>
                </h4>
                <p className="sub-type" style={textStyle}>Check your wishlist</p>
              </div>
            </Link>
          </li>
        </ul>
        
        <div className="banner_V02 hover-img flex-wrap-reverse">
          <div className="bn-content bg-linear-golden-cream-2">
            <h2 className="title font-2 fw-normal" style={textStyle}>
              <span className="fst-italic" style={textStyle}>Unveil</span> Your Sparkle
            </h2>
            <p className="sub-title" style={textStyle}>
              Enjoy exclusive deals and limited-time offers—your moment to shine
              is now!
            </p>
            <Link to="/shop-default" className="tf-btn type-large">
              Shop Now
              <i className="icon-arrow-right-2 fs-24" />
            </Link>
          </div>
          <div className="bn-image img-style">
            <img
              src="images/banner/banner-1.jpg"
              alt="Unveil Your Sparkle"
              className="lazyload"
              width={1914}
              height={1436}
            />
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="my-acount-content account-dashboard">
        <div className="heading">
          <p className="hello-name" style={textStyle}>
            <span className="hello fw-normal h4" style={textStyle}>Please Log In</span>
          </p>
        </div>
        
        <p className="notice" style={textStyle}>
          You need to be logged in to view your account details.
        </p>
        
        <ul className="box-check-list">
          <li>
            <a
              href="#log"
              data-bs-toggle="modal"
              className="box-check nav-icon-item text-black link"
              style={{textDecoration: 'none', cursor: 'pointer'}}
            >
              <span className="icon">
                <i className="icon-user" style={textStyle} />
              </span>
              <div className="text">
                <h4 className="link name-type" style={textStyle}>
                  Login
                </h4>
                <p className="sub-type" style={textStyle}>Sign in to your account</p>

              </div>
            </a>
          </li>
        </ul>
      </div>
    );
  }
}