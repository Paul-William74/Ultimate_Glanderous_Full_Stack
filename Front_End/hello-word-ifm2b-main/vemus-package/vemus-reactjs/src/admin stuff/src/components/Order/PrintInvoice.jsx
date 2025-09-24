

import React from 'react';
import '../../../public/Styles/PrintInvoice.scss';

const PrintInvoice = ({ order, onClose }) => {
  // This would be the printable version of the invoice
  return (
    <div className="print-container">
      <div className="print-header">
        <button className="btn btn-secondary" onClick={onClose}>
          <i className="fas fa-arrow-left"></i> Back to Orders
        </button>
        <button className="btn btn-primary" onClick={() => window.print()}>
          <i className="fas fa-print"></i> Print
        </button>
      </div>
      
      <div className="invoice-print">
        <div className="invoice-header">
          <h1>Jewelry Store</h1>
          <p>123 Luxury Lane, Precious City, PC 12345</p>
          <p>Phone: (555) 123-4567 | Email: sales@jewelrystore.com</p>
        </div>
        
        <div className="invoice-details">
          <div className="invoice-id">INVOICE: {order.id}</div>
          <div className="invoice-date">DATE: {new Date(order.date).toLocaleDateString()}</div>
        </div>
        
        <div className="customer-details">
          <h3>Bill To:</h3>
          <p>{order.customer}</p>
        </div>
        
        <table className="invoice-items">
          <thead>
            <tr>
              <th>Item</th>
              <th>Material</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map(item => (
              <tr key={item.id}>
                <td>
                  <div className="item-name">{item.name}</div>
                  {item.onSale && (
                    <div className="discount-note">{item.discountPercent}% discount applied</div>
                  )}
                </td>
                <td>{item.material}</td>
                <td>{item.salePrice}</td>
                <td>{item.quantity}</td>
                <td>{item.salePrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <div className="invoice-total">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>{order.total}</span>
          </div>
          <div className="total-row">
            <span>Tax:</span>
            <span>$0.00</span>
          </div>
          <div className="total-row grand-total">
            <span>Total:</span>
            <span>{order.total}</span>
          </div>
        </div>
        
        <div className="invoice-footer">
          <p>Thank you for your business!</p>
        </div>
      </div>
    </div>
  );
};

export default PrintInvoice;