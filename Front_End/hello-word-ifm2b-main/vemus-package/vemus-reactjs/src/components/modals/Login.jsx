import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Navigation } from "swiper/modules";

export default function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    setIsLoading(true);
    
    try {
      const response = await fetch("http://localhost:8080/logins/login-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {

        throw new Error("Invalid Email Or Password");
      }

      if (data.userType === 'CUSTOMER') {
        localStorage.setItem("customerId", JSON.stringify(data));
        
        // Programmatically click the close button to dismiss the modal
        const closeButton = document.querySelector('#log [data-bs-dismiss="modal"]');
        if (closeButton) {
          closeButton.click();
        }
        
    
      } else if(data.userType === 'ADMIN') {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal modalCentered fade modal-log" id="log">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-top">
            <span className="icon-close-popup" data-bs-dismiss="modal">
              <i className="icon-close" />
            </span>
            <h3 className="title fw-normal text-uppercase" style={{ color: 'black' }}>login</h3>
          </div>
          <div className="modal-bottom">
            {/* Error message display */}
            {error && (
              <div className="alert alert-danger" role="alert">
                <i className="icon-alert-circle me-2"></i>
                {error}
              </div>
            )}
            
            <form className="form-log" onSubmit={handleSubmit}>
              <div className="form-content">
                <fieldset className="tf-field">
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    className="tf-input"
                    type="email"
                    placeholder=""
                    required
                    disabled={isLoading}
                  />
                  <label className="tf-lable" style={{ color: 'black' }}>Email *</label>
                </fieldset>
                <fieldset className="tf-field">
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    className="tf-input"
                    type="password"
                    placeholder=""
                    required
                    disabled={isLoading}
                  />
                  <label className="tf-lable" style={{ color: 'black' }}>Password *</label>
                </fieldset>
              </div>
              <div className="bottom">
                <div className="checkbox-wrap">
                </div>
                <a href="#reset" data-bs-toggle="offcanvas" className="link" style={{ color: 'black' }}>
                  Forgot password?
                </a>
              </div>
              <button
                type="submit"
                className="btn-submit tf-btn btn-fill-2 w-100"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    LOGGING IN...
                  </>
                ) : (
                  "LOG IN"
                )}
              </button>
            </form>
            <div className="text-center">
              <a
                href="#register"
                data-bs-toggle="modal"
                className="tf-btn-line"
              >
                New customer? Create your account
                <i className="icon-arrow-top-right" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}