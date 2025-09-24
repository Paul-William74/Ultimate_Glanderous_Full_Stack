import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch("http://localhost:8080/registrations/register-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          password,
          phoneNumber,
          userType: "CUSTOMER",
          type: "CUSTOMER",
        }),
      });

      if (!response.ok) {
        throw new Error("Registration failed");
      }

      const data = await response.json(); 
      localStorage.setItem("customerId", JSON.stringify(data));
      
      // Show success animation
      setShowSuccess(true);
      
      // Wait for animation to complete then close modal
      setTimeout(() => {
        const closeButton = document.querySelector('#register [data-bs-dismiss="modal"]');
        if (closeButton) {
          closeButton.click();
        }
        setShowSuccess(false);
        navigate("/");
      }, 5000); // 5 seconds duration
      
      console.log("Registration successful:", data);
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <>
      {/* Success Animation Overlay */}
      {showSuccess && (
        <div className="success-animation-overlay">
          <div className="success-content">
            <div className="diamond-animation">
              <div className="diamond-shape"></div>
              <div className="sparkle s1"></div>
              <div className="sparkle s2"></div>
              <div className="sparkle s3"></div>
              <div className="sparkle s4"></div>
            </div>
            <h2>Welcome to Glanderous Jewellery!</h2>
            <p>As a thank you for joining our exclusive community,</p>
            <p className="gift-message">we've gifted you 25% Off for your first Order</p>
          </div>
        </div>
      )}

      <div className="modal modalCentered fade modal-log" id="register">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-top">
              <span className="icon-close-popup" data-bs-dismiss="modal">
                <i className="icon-close" />
              </span>
              <h3 className="title fw-normal text-uppercase"style={{color:'black'}} >create account</h3>
            </div>
            <div className="modal-bottom">
              <form className="form-log" onSubmit={handleSubmit}>
                <div className="form-content">
                  <fieldset className="tf-field">
                    <input
                      onChange={(e) => setFirstName(e.target.value)}
                      className="tf-input"
                      type="text"
                      placeholder=""
                      required
                    />
                    <label className="tf-lable" style={{ color: 'black' }}>First name *</label>
                  </fieldset>
                  <fieldset className="tf-field">
                    <input
                      onChange={(e) => setLastName(e.target.value)}
                      className="tf-input"
                      type="text"
                      placeholder=""
                      required
                    />
                    <label className="tf-lable" style={{ color: 'black' }}>Last name *</label>
                  </fieldset>
                  <fieldset className="tf-field">
                    <input
                      onChange={(e) => setEmail(e.target.value)}
                      className="tf-input"
                      type="email"
                      placeholder=""
                      required
                    />
                    <label className="tf-lable" style={{ color: 'black' }}>Email *</label>
                  </fieldset>
                  <fieldset className="tf-field">
                    <input
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="tf-input"
                      type="tel"
                      placeholder=""
                      required
                    />
                    <label className="tf-lable" style={{ color: 'black' }}>Phone Number *</label>
                  </fieldset>
                  <fieldset className="tf-field">
                    <input
                      onChange={(e) => setPassword(e.target.value)}
                      className="tf-input"
                      type="password"
                      placeholder=""
                      required
                    />
                    <label className="tf-lable" style={{ color: 'black' }}>Password *</label>
                  </fieldset>
                </div>
                <div className="bottom">
                  <div className="checkbox-wrap align-items-start">

                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-submit tf-btn btn-fill-2 w-100"
                >
                  CREATE ACCOUNT
                </button>
              </form>
              <div className="text-center">
                <a
                  href="#log"
                  data-bs-toggle="modal"
                  className="tf-btn-line"
                >
                  Already have an account? Login
                  <i className="icon-arrow-top-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .success-animation-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          animation: fadeIn 0.5s ease;
        }
        
        .success-content {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          border: 1px solid #d4af37;
          border-radius: 15px;
          padding: 40px;
          text-align: center;
          max-width: 500px;
          width: 90%;
          color: white;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          animation: scaleIn 0.5s ease;
        }
        
        .diamond-animation {
          position: relative;
          width: 100px;
          height: 100px;
          margin: 0 auto 30px;
        }
        
        .diamond-shape {
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ffffff, #d4af37, #ffffff);
          transform: rotate(45deg);
          margin: 10px auto;
          position: relative;
          animation: pulse 2s infinite;
          box-shadow: 0 0 20px rgba(212, 175, 55, 0.7);
        }
        
        .sparkle {
          position: absolute;
          width: 10px;
          height: 10px;
          background: #fff;
          border-radius: 50%;
          opacity: 0;
        }
        
        .s1 {
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          animation: sparkle 2s infinite 0.5s;
        }
        
        .s2 {
          top: 50%;
          right: 0;
          transform: translateY(-50%);
          animation: sparkle 2s infinite 1s;
        }
        
        .s3 {
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          animation: sparkle 2s infinite 1.5s;
        }
        
        .s4 {
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          animation: sparkle 2s infinite 2s;
        }
        
        .success-content h2 {
          font-size: 28px;
          margin-bottom: 15px;
          color: #d4af37;
          font-weight: 300;
          letter-spacing: 1px;
        }
        
        .success-content p {
          margin: 10px 0;
          font-size: 16px;
          line-height: 1.5;
        }
        
        .gift-message {
          font-size: 18px !important;
          font-weight: 500;
          color: #d4af37;
          margin-top: 20px !important;
        }
        
        .points-badge {
          display: inline-block;
          background: linear-gradient(135deg, #d4af37, #f5d76e);
          color: #1a1a1a;
          padding: 10px 20px;
          border-radius: 50px;
          font-weight: 600;
          margin-top: 20px;
          animation: bounce 2s infinite;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        
        @keyframes pulse {
          0% { transform: rotate(45deg) scale(1); box-shadow: 0 0 20px rgba(212, 175, 55, 0.7); }
          50% { transform: rotate(45deg) scale(1.1); box-shadow: 0 0 40px rgba(212, 175, 55, 0.9); }
          100% { transform: rotate(45deg) scale(1); box-shadow: 0 0 20px rgba(212, 175, 55, 0.7); }
        }
        
        @keyframes sparkle {
          0% { opacity: 0; transform: translateX(-50%) scale(0); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.5); }
          100% { opacity: 0; transform: translateX(-50%) scale(0); }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
      `}</style>
    </>
  );
}
