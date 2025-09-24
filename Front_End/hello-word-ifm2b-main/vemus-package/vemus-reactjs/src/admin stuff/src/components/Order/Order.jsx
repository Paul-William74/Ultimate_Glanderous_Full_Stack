// components/Orders/Orders.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import InvoiceModal from './InvoiceModal';
import PrintInvoice from './PrintInvoice';
import '../../../public/styles/Order.scss';
import { ArrowRightLeft } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [materials, setMaterials] = useState([]); // Added materials state
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showPrintView, setShowPrintView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [topProductsLoading, setTopProductsLoading] = useState(true);
  const [materialsLoading, setMaterialsLoading] = useState(false); // Added materials loading state
  const [error, setError] = useState(null);
  const [topProductsError, setTopProductsError] = useState(null);
  const [materialsError, setMaterialsError] = useState(null); // Added materials error state
  // Add state for margin controls
  const [profitMargin, setProfitMargin] = useState(50);
  const [popularityMargin, setPopularityMargin] = useState(50);

  const API_BASE_URL = "http://localhost:8080";

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/admins/get-all-invoices`);
        
        // Transform API data to match our component structure
        const transformedOrders = response.data.map(invoice => ({
          id: invoice.invoiceNumber || `${invoice.id}`,
          customer: invoice.customer || 'Unknown Customer',
          date: invoice.date || new Date().toISOString().split('T')[0],
          status: invoice.status || 'completed',
          total: invoice.total || 0,
          tax: invoice.tax,
          customerEmail: invoice.customerEmail,
          shippingAddress: invoice.shippingAddress,
          shipping: invoice.shipping,
          subtotal: invoice.subtotal,
          items: invoice.orderItems ? invoice.orderItems.map(item => ({
            id: item.productId || `JR-${Math.floor(100 + Math.random() * 900)}`,
            name: item.name || 'Unknown Product', 
            image: item.image || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.' +
                                    '3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
            material: item.material || 'Unknown Material',
            originalPrice: item.price,
            salePrice: item.discountPrice,
            quantity: item.quantity || 1,
            onSale: item.onSale || false,
            discountPercent: item.discountPercentage || 0,
            subtotal: item.subtotal
          })) : []
        }));
        
        setOrders(transformedOrders);
        setFilteredOrders(transformedOrders);
        setError(null);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to load orders. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [API_BASE_URL]);

  // Fetch materials from API
  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        setMaterialsLoading(true);
        const response = await axios.get(`${API_BASE_URL}/admins/get-materials`);
        setMaterials(response.data);
        setMaterialsError(null);
      } catch (err) {
        console.error('Error fetching materials:', err);
        setMaterialsError('Failed to load materials. Using order-based materials instead.');
        // Fallback to extracting materials from orders
        const orderMaterials = [...new Set(orders.flatMap(order => 
          order.items.map(item => item.material)
        ))].filter(material => material && material !== 'Unknown Material');
        setMaterials(orderMaterials);
      } finally {
        setMaterialsLoading(false);
      }
    };

    fetchMaterials();
  }, [API_BASE_URL, orders]);

  // Fetch top products with margin parameters
  const fetchTopProducts = async (profit = 50, popularity = 50) => {
    try {
      setTopProductsLoading(true);
      const response = await axios.get(`${API_BASE_URL}/admins/get-top-3-best-products?profitMargin=${profit}&popularityMargin=${popularity}`);
      
      // Transform API data to match our component structure
      const transformedProducts = response.data.map(product => ({
        id: product.productId || `PROD-${Math.floor(1000 + Math.random() * 9000)}`,
        name: product.name || 'Unknown Product',
        image: product.image || 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.' +
                                '3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80',
        material: product.material || 'Unknown Material',
        totalRevenue: product.totalRevenue || 0,
        totalSales: product.totalSales || 0,
        totalRevenuePercentage: product.totalRevenuePercentage || 0
      }));
      
      setTopProducts(transformedProducts);
      setTopProductsError(null);
    } catch (err) {
      console.error('Error fetching top products:', err);
      setTopProductsError('Failed to load top products. Please try again later.');
    } finally {
      setTopProductsLoading(false);
    }
  };

  // Initial fetch of top products
  useEffect(() => {
    fetchTopProducts(profitMargin, popularityMargin);
  }, [API_BASE_URL]);

  // Filter orders based on search and filters
  useEffect(() => {
    let result = orders;

    // Search filter
    if (searchTerm) {
      result = result.filter(order => 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Date filter
    if (dateFilter !== 'all') {
      const today = new Date();
      result = result.filter(order => {
        const orderDate = new Date(order.date);
        
        switch(dateFilter) {
          case 'today':
            return orderDate.toDateString() === today.toDateString();
          case 'week':
            const weekAgo = new Date();
            weekAgo.setDate(today.getDate() - 7);
            return orderDate >= weekAgo;
          case 'month':
            const monthAgo = new Date();
            monthAgo.setMonth(today.getMonth() - 1);
            return orderDate >= monthAgo;
          default:
            return true;
        }
      });
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(order => order.status === statusFilter);
    }

    // Material filter
    if (materialFilter !== 'all') {
      result = result.filter(order => 
        order.items.some(item => item.material === materialFilter)
      );
    }

    setFilteredOrders(result);
  }, [searchTerm, dateFilter, statusFilter, materialFilter, orders]);

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const printInvoice = (order) => {
    setSelectedOrder(order);
    setShowPrintView(true);
  };

  const closePrintView = () => {
    setShowPrintView(false);
  };

  const handleApplyMargins = () => {
    fetchTopProducts(profitMargin, popularityMargin);
  };

  const handleResetMargins = () => {
    setProfitMargin(50);
    setPopularityMargin(50);
    fetchTopProducts(50, 50);
  };

  const handleRetryMaterials = () => {
    setMaterialsError(null);
    // Re-fetch materials
    const fetchMaterials = async () => {
      try {
        setMaterialsLoading(true);
        const response = await axios.get(`${API_BASE_URL}/admins/get-materials`);
        setMaterials(response.data);
        setMaterialsError(null);
      } catch (err) {
        console.error('Error fetching materials:', err);
        setMaterialsError('Failed to load materials again.');
      } finally {
        setMaterialsLoading(false);
      }
    };
    fetchMaterials();
  };

  if (showPrintView && selectedOrder) {
    return <PrintInvoice order={selectedOrder} onClose={closePrintView} />;
  }

  return (
    <div className="orders-page">
      <div className="page-header">
        <h2 style={{color: 'black'}} ><ArrowRightLeft size={32} />  Orders</h2>
        <p>--------</p>
      </div>

      {/* Loading and Error States */}
      {loading && (
        <div className="card loading-state">
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading orders...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="card error-state">
          <div className="error-message">
            <i className="fas fa-exclamation-triangle"></i>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              <i className="fas fa-sync-alt"></i> Try Again
            </button>
          </div>
        </div>
      )}

      {/* Top Performing Products */}
      <div className="card top-products" >
        <div className="top-products-header">
  <h3 style={{ color: "rgba(0, 0, 0, 0.863)" }}>
  Top Performing Products
</h3>

          <div className="margin-controls">
            <div className="margin-control">
              <label>Profit Margin: {profitMargin}%</label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={profitMargin}
                onChange={(e) => setProfitMargin(parseInt(e.target.value))}
              />
            </div>
            <div className="margin-control">
              <label>Popularity Margin: {popularityMargin}%</label>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={popularityMargin}
                onChange={(e) => setPopularityMargin(parseInt(e.target.value))}
              />
            </div>
            <div className="margin-buttons">
              <button className="btn-primary"  onClick={handleApplyMargins}>
                Apply Margins
              </button>
              <button className="btn-secondary" onClick={handleResetMargins}>
                Reset to 50%
              </button>
            </div>
          </div>
        </div>
        
        {topProductsLoading ? (
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading top products...</p>
          </div>
        ) : topProductsError ? (
          <div className="error-message">
            <i className="fas fa-exclamation-triangle"></i>
            <p>{topProductsError}</p>
            <button className="btn btn-primary" onClick={() => fetchTopProducts(profitMargin, popularityMargin)}>
              <i className="fas fa-sync-alt"></i> Try Again
            </button>
          </div>
        ) : topProducts.length > 0 ? (
          <div className="products-grid">
            {topProducts.map((product, index) => (
              <div key={product.id} className="product-card">
                <div className="product-rank">{index + 1}</div>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-details">
                  <h4 style={{color: 'white'}}>{product.name}</h4>
                  <p>{product.material}</p>
                  <div className="sales-stats">
                    <span className="revenue">{product.totalRevenue}</span>
                    <span className="percentage">
                     {product.totalRevenuePercentage} of Revenue
                    </span>
                  </div>
                  <div className="units-sold">
                    {product.totalSales} units sold
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <i className="fas fa-chart-line"></i>
            <p>No top products data available</p>
          </div>
        )}
      </div>

      {/* Filters Section */}
      <div className="card filters-card">
        <h3 style={{color: 'black'}}>Filter Orders</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label style={{color: 'black'}}>Search</label>
            <div className="search-filter">
              <i className="fas fa-search"></i>
              <input 
                type="text" 
                placeholder="Search by invoice ID or customer..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div className="filter-group">
            <label style={{color: 'white'}}>Date Range</label>
            <select 
              value={dateFilter} 
              onChange={(e) => setDateFilter(e.target.value)}
              disabled={loading}
            >
              <option value="all" style={{color:'black'}}>All Dates</option>
              <option value="today" style={{color:'black'}}>Today</option>
              <option value="week" style={{color:'black'}}>Last 7 Days</option>
              <option value="month"style={{color:'black'}}>Last 30 Days</option>
            </select>
          </div>

          <div className="filter-group">
            <label style={{color: 'black'}}>Status</label>
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              disabled={loading}
            >
              <option value="all"style={{color:'black'}}>All Statuses</option>
              <option value="completed" style={{color:'black'}}>Completed</option>
              <option value="pending" style={{color:'black'}}>Pending</option>
              <option value="cancelled" style={{color:'black'}}>Cancelled</option>
            </select>
          </div>

          <div className="filter-group">
            <label style={{color: 'white'}}>Material</label>
            {materialsError ? (
              <div className="material-error">
                <select disabled>
                  <option value="all">Failed to load materials</option>
                </select>
                <button 
                  className="btn-retry" 
                  onClick={handleRetryMaterials}
                  title="Retry loading materials"
                >
                  <i className="fas fa-sync-alt"></i>
                </button>
              </div>
            ) : (
              <select 
                value={materialFilter} 
                onChange={(e) => setMaterialFilter(e.target.value)}
                disabled={loading || materialsLoading || materials.length === 0}
              >
                <option value="all">All Materials</option>
                {materials.map(material => (
                  <option key={material} value={material} style={{color:'black'}}>
                    {material}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card">
        <h3>All Orders ({filteredOrders.length})</h3>
        <div className="table-container">
          {!loading && filteredOrders.length > 0 ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th  style={{color:'black'}}>Invoice ID</th>
                  <th style={{color:'black'}}>Customer</th>
                  <th style={{color:'black'}}>Date</th>
                  <th style={{color:'black'}}>Items</th>
                  <th style={{color:'black'}}>Materials</th>
                  <th style={{color:'black'}}>Total</th>
                  <th style={{color:'black'}}>Status</th>
                  <th style={{color:'black'}}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                    <td>{order.items.length} item(s)</td>
                    <td>
                      {[...new Set(order.items.map(item => item.material))].join(', ')}
                    </td>
                    <td>{order.total}</td>
                    <td>
                      <span className={`status status-${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon" 
                          title="View Details"
                          onClick={() => viewOrderDetails(order)}
                        >
                          <i className="fas fa-eye"></i>
                        </button>
                        <button 
                          className="btn-icon" 
                          title="Print Invoice"
                          onClick={() => printInvoice(order)}
                        >
                          <i className="fas fa-print"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="no-results">
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  <p>Loading orders...</p>
                </>
              ) : (
                <>
                  <i className="fas fa-search"></i>
                  <p>No orders found matching your filters</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Invoice Modal */}
      {showModal && selectedOrder && (
        <InvoiceModal 
          order={selectedOrder} 
          onClose={() => setShowModal(false)} 
          onPrint={() => {
            setShowModal(false);
            printInvoice(selectedOrder);
          }}
        />
      )}
    </div>
  );
};

export default Orders;