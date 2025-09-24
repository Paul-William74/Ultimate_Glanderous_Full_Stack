// components/InvoiceModal/InvoiceModal.js
import React from 'react';
import '../../../public/Styles/InvoiceModal.scss';

const InvoiceModal = ({ order, onClose, onPrint }) => {


  const customerInfo =  {
    email: order.customerEmail,
    address: order.shippingAddress,
    phone: 'Phone not available'
  };



  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Invoice Details - {order.id}</h2>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="modal-body">
          {/* Company and Customer Information */}
          <div className="info-sections">
            <div className="company-info">
              <h3 style={{color:'black'}}>Luxury Jewelers</h3>
              <p style={{color:'black'}}>123 Diamond District</p>
              <p style={{color:'black'}}>Gauteng Byrnston 54th erb</p>
            
              <p style={{color:'black'}}>Email: sales@luxuryjewelers.com</p>
            </div>
            
            <div className="customer-info">
              <h3 style={{color:'black'}}>Bill To:</h3>
              <p><strong style={{color:'black'}}>{order.customer}</strong></p>
              <p style={{color:'black'}}>{customerInfo.email}</p>
              <p style={{color:'black'}}>{customerInfo.phone}</p>
              <p style={{color:'black'}}>{customerInfo.address}</p>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="invoice-details-grid">
            <div className="detail-row">
              <div className="detail-label"style={{color:'black'}}>Invoice Number:</div>
              <div className="detail-value" style={{color:'black'}}>{order.id}</div>
            </div>
            <div className="detail-row">
              <div className="detail-label" style={{color:'black'}}>Invoice Date:</div>
              <div className="detail-value" style={{color:'black'}}>{new Date(order.date).toLocaleDateString()}</div>
            </div>
            <div className="detail-row">
              <div className="detail-label"style={{color:'black'}}>Due Date:</div>
              <div className="detail-value" style={{color:'black'}}>{new Date(new Date(order.date).setDate(new Date(order.date).getDate() + 30)).toLocaleDateString()}</div>
            </div>
            <div className="detail-row">
              <div className="detail-label"style={{color:'black'}}>Status:</div>
              <div className="detail-value">
                <span className={`status status-${order.status}`} style={{color:'black'}}>{order.status}</span>
              </div>
            </div>
            <div className="detail-row">
              <div className="detail-label" style={{color:'black'}}>Payment Method:</div>
              <div className="detail-value" style={{color:'black'}}>Credit Card</div>
            </div>
          </div>
          
          {/* Items Table */}
          <div className="items-section">
            <h3 style={{color:'black'}}>Order Items</h3>
            <table className="items-table">
              <thead>
                <tr>
                  <th style={{color:'black'}}>Product</th>
                  <th style={{color:'black'}}>Material</th>
                  <th style={{color:'black'}}>Price</th>
                  <th style={{color:'black'}}>Qty</th>
                  <th style={{color:'black'}}>Discount</th>
                  <th style={{color:'black'}}>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="product-cell">
                        <div className="product-image">
                          <img src={item.image} alt={item.name} />
                        </div>
                        <div className="product-details">
                          <div className="product-name" style={{color:'black'}}>{item.name}</div>
                          <div className="product-id"></div>
                        </div>
                      </div>
                    </td>
                    <td style={{color:'black'}}>{item.material}</td>
                    <td>
                      <div className="price-details">
                        {item.onSale ? (
                          <>
                            <span className="original-price" style={{color:'black'}}>{item.originalPrice}</span>
                            <span className="sale-price" style={{color:'black'}}>{item.salePrice}</span>
                          </>
                        ) : (
                          <span className="regular-price" style={{color:'black'}}>{item.originalPrice}</span>
                        )}
                      </div>
                    </td>
                    <td style={{color:'black'}}>{item.quantity}</td>
                    <td>
                      {item.onSale ? (
                        <span className="discount-badge" style={{color:'black'}}>-{item.discountPercent}%</span>
                      ) : (
                        <span className="no-discount" style={{color:'black'}}>-</span>
                      )}
                    </td>
                    <td style={{color:'black'}}>{item.subtotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Totals Section */}
          <div className="totals-section">
            <div className="totals-grid">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>{order.subtotal}</span>
              </div>
              <div className="total-row">
                <span>Tax (15%):</span>
                <span>{order.tax}</span>
              </div>
              <div className="total-row">
                <span>Shipping:</span>
                <span>{order.shipping}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total:</span>
                <span>{order.total}</span>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="additional-info">
            <h3 style={{color:'black'}}>Additional Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <h4>Shipping Method</h4>
                <p style={{color:'black'}}> Express Shipping (2-3 business days)</p>
                <p style={{color:'black'}}>Tracking Number: LJ{order.id.replace('INV-', '')}US</p>
              </div>
              <div className="info-item">
                <h4 style={{color:'black'}}>Notes</h4>
                <p style={{color:'black'}}>Thank you for your purchase! Each piece comes with a certificate of authenticity and a 2-year warranty.</p>
              </div>
              <div className="info-item">
                <h4 style={{color:'black'}}>Return Policy</h4>
                <p style={{color:'black'}}>Returns accepted within 30 days of purchase. Items must be in original condition with all tags attached.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn btn-secondary"style={{color:'black'}} onClick={onClose}>
            <i className="fas fa-times"></i> Close
          </button>
          <button className="btn btn-primary" style={{color:'black'}} onClick={onPrint}>
            <i className="fas fa-print"></i> Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;