import React, { useState, useEffect } from "react";
import OrderDetails from "../modals/OrderDetails";


export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Get customer ID
  const customerData = localStorage.getItem("customerId");
  const customer = customerData ? JSON.parse(customerData) : null;
  const customerId = customer?.id;

  useEffect(() => {
    if (!customerId) {
      setError("No customer ID found. Please log in.");
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8080/invoices/get-orders/${customerId}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch orders: ${response.status}`);
        }
        
        const ordersData = await response.json();
        setOrders(ordersData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching orders:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [customerId]);

  const openOrderDetails = (order) => {
    setSelectedOrder(order);
    // Trigger Bootstrap modal
    const modal = new window.bootstrap.Modal(document.getElementById('orderDetail'));
    modal.show();
  };

  if (!customerId) {
    return (
      <div className="my-acount-content account-order">
        <h4 className="heading fw-normal"style={{color: 'black'}}>Order History</h4>
        <div className="error">Please log in to view your orders.</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="my-acount-content account-order">
        <h4 className="heading fw-normal">Order History</h4>
        <div className="loading">Loading orders...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-acount-content account-order">
        <h4 className="heading fw-normal">Order History</h4>
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <>
      <div className="my-acount-content account-order">
        <h4 style={{color: 'black'}}>Order History</h4>
        
        {orders.length === 0 ? (
          <div className="no-orders">No orders found.</div>
        ) : (
          <div className="table-order-history">
            <table>
              <thead>
                <tr>
                  <th className="title-case order_code" style={{color: 'black'}}>ORDER ID</th>
                  <th className="title-case order_date" style={{color: 'black'}}>ORDER DATE</th>
                  <th className="title-case order_status" style={{color: 'black'}}>STATUS</th>
                  <th className="title-case order_total" style={{color: 'black'}}>TOTAL</th>
                  <th className="title-case order_action" style={{color: 'black'}}>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.OrderId || index}>
                    <td style={{color: 'black'}}>#{order.OrderId}</td>
                    <td style={{color: 'black'}}>{formatDate(order.date)}</td>
                    <td style={{color: 'black'}}>
                      <span className={`status-${order.status.toLowerCase()}`} style={{color: 'black'}}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{color: 'black'}}>{order.invoiceTotal} / {order.orderItems?.length || 0} items</td>
                    <td>
                      <button
                        onClick={() => openOrderDetails(order)}
                        className="btn-action link"
                        style={{ border: 'none', background: 'none', cursor: 'pointer' }}
                        data-bs-toggle="modal"
                        data-bs-target="#orderDetail"
                      >
                        <i className="icon icon-view-2" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal - Pass the selected order data */}
      <OrderDetails order={selectedOrder} />
    </>
  );
}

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