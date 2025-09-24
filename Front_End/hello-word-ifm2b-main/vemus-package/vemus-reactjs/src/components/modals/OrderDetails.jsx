import React from "react";

export default function OrderDetails({ order }) {
  if (!order) {
    return (
      <div className="modal modalCentered fade modal-order-detail" id="orderDetail">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <span className="icon-close-popup" data-bs-dismiss="modal">
              <i className="icon-close" />
            </span>
            <div className="modal-top">
              <h3 className="title fw-normal text-uppercase">Order Detail</h3>
            </div>
            <div className="modal-body">
              <div className="loading">Loading order details...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal modalCentered fade modal-order-detail" id="orderDetail">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <span className="icon-close-popup" data-bs-dismiss="modal">
            <i className="icon-close" />
          </span>
          <div className="modal-top">
            <h3 className="title fw-normal text-uppercase">Order Detail</h3>
          </div>
          <div className="modal-body">
            <ul className="list-infor">
              <li className="order_id"  style={{color:'black'}}>#{order.OrderId}</li>
              <li className="br-line" />
              <li className="order_date"  style={{color:'black'}}>{formatDate(order.date)}</li>
              <li className="br-line" />
              <li className="order_item"  style={{color:'black'}}>{order.orderItems?.length || 0} items</li>
              <li className="br-line" />
              <li className="order_status"  style={{color:'black'}}>{order.status}</li>
            </ul>
            <div className="table-order-detail">
              <table>
                <thead>
                  <tr>
                    <th className="order_product h6 fw-normal"  style={{color:'black'}}>Product</th>
                    <th className="order_price h6 fw-normal"  style={{color:'black'}}>Price</th>
                    <th className="order_quantity h6 fw-normal"  style={{color:'black'}}>Quantity</th>
                    <th className="order_subtotal h6 fw-normal"  style={{color:'black'}}>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {order.orderItems?.map((item, index) => (
                    <tr key={index}>
                      <td className="order_product">
                      <a href="#" className="image">
                        <img
                          alt="Product"
                          src= {item.imgUrl}
                          width={714}
                          height={900}
                        />
                      </a>
                      <div className="infor">
                        <a href="#" className="prd-name h6 fw-normal link"  style={{color:'black'}}>
                          Crystal Birthstone Eternity Circle Charm
                        </a>
                        <p className="prd-type">{item.material}</p>
                      </div>
                    </td>
                      <td className="order_price"  style={{color:'black'}}>{item.formattedPrice}</td>
                      <td className="order_quantity"  style={{color:'black'}}>{item.quantity}</td>
                      <td className="order_subtotal"  style={{color:'black'}}>{item.formattedSubtotal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="order-total-wrap">
              <h5 className="text fw-normal text-uppercase" style={{color: 'black'}}>Total:</h5>
              <h5 className="order-total fw-normal" style={{color: 'black'}}>{order.invoiceTotal}</h5>
            </div>
            <p className="privacy text-main-4 text-center">
              Not happy with the order? You can
              <a href="#" className="tf-btn-line style-line-2">
                <span className="text-body"> Request a free return </span>
              </a>
              in 14 days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to format material display
function formatMaterial(material) {
  if (!material) return '';
  return material.toLowerCase().replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
}

// Helper function to format date
function formatDate(dateString) {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  } catch (error) {
    return dateString;
  }
}