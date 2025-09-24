import React, { useState } from "react";

export default function ResetPass() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch(`http://localhost:8080/forgotPasswords/verifyCustomer?email=${encodeURIComponent(email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const responseText = await response.text();
        setMessage(responseText);
        setIsSuccess(true);
        setShowOtpModal(true); // Show OTP modal on success
      } else {
        const errorText = await response.text();
        setMessage(errorText || "Failed to send reset email. Please try again.");
        setIsSuccess(false);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("An error occurred. Please try again later.");
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="offcanvas offcanvas-end canvas-sidebar" id="reset">
        <div className="canvas-header">
          <h3 className="title fw-normal text-uppercase" style={{color: 'black'}}>Reset password</h3>
          <span
            className="icon-close link icon-close-popup"
            data-bs-dismiss="offcanvas"
          />
        </div>
        <div className="canvas-body">
          <p className="sub-title text-main-4" style={{color: 'black'}}>
            Please enter your registered email address to receive an email to
            reset your password
          </p>
          
          {message && !showOtpModal && (
            <div className={`alert ${isSuccess ? 'alert-success' : 'alert-danger'}`}>
              {message}
            </div>
          )}
          
          <form className="form-reset" onSubmit={handleSubmit}>
            <div className="form-content">
              <fieldset className="tf-field">
                <input 
                  className="tf-input" 
                  type="email" 
                  placeholder=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
                <label className="tf-lable" style={{color: 'black'}}>Email *</label>
              </fieldset>
            </div>
            <button
              type="submit"
              className="tf-btn btn-fill w-100 fw-medium animate-btn"
              disabled={isLoading}
            >
              {isLoading ? "SENDING..." : "SUBMIT"}
            </button>
          </form>
        </div>
      </div>

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <OtpVerificationModal 
          email={email} 
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </>
  );
}

// OTP Verification Modal Component
function OtpVerificationModal({ email, onClose }) {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    // Validate passwords match
    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      // First verify OTP
      const verifyResponse = await fetch(
        `http://localhost:8080/forgotPasswords/verifyOTP?email=${encodeURIComponent(email)}&OTP=${encodeURIComponent(otp)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (verifyResponse.ok) {
        // If OTP is valid, reset the password
        const resetResponse = await fetch(
          `http://localhost:8080/forgotPasswords/resetPassword?email=${encodeURIComponent(email)}&newPassword=${encodeURIComponent(newPassword)}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (resetResponse.ok) {
          setMessage("Password reset successfully! You can now login with your new password.");
          // Close modal after 3 seconds
          setTimeout(() => {
            onClose();
            // Also close the offcanvas
            const closeButton = document.querySelector('[data-bs-dismiss="offcanvas"]');
            if (closeButton) closeButton.click();
          }, 3000);
        } else {
          setMessage("Failed to reset password. Please try again.");
        }
      } else {
        setMessage("Invalid OTP. Please check and try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal modalCentered fade modal-log show" style={{ display: 'block' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-top">
            <span className="icon-close-popup" onClick={onClose}>
              <i className="icon-close" />
            </span>
            <h3 className="title fw-normal text-uppercase">Verify OTP</h3>
          </div>
          <div className="modal-bottom">
            <p className="sub-title text-main-4 mb-3">
              Please enter the OTP sent to your email and your new password.
            </p>
            
            {message && (
              <div className={`alert ${message.includes("successfully") ? 'alert-success' : 'alert-danger'}`}>
                {message}
              </div>
            )}
            
            <form className="form-log" onSubmit={handleOtpSubmit}>
              <div className="form-content">
                <fieldset className="tf-field">
                  <input
                    className="tf-input"
                    type="text"
                    placeholder=""
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                  <label className="tf-lable" style={{color: 'black'}}>OTP *</label>
                </fieldset>
                
                <fieldset className="tf-field">
                  <input
                    className="tf-input"
                    type="password"
                    placeholder=""
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  <label className="tf-lable" style={{color: 'black'}}>New Password *</label>
                </fieldset>
                
                <fieldset className="tf-field">
                  <input
                    className="tf-input"
                    type="password"
                    placeholder=""
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <label className="tf-lable" style={{color: 'black'}}>Confirm Password *</label>
                </fieldset>
              </div>
              
              <button
                type="submit"
                className="btn-submit tf-btn btn-fill-2 w-100"
                disabled={isLoading}
              >
                {isLoading ? "PROCESSING..." : "RESET PASSWORD"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}