import React, { useState, useMemo, useEffect } from 'react';
import '../../../public/styles/SalesManagement.scss';

const SalesManagement = () => {
  // API endpoints
  const API_BASE_URL = 'http://localhost:8080';
  const PRODUCTS_API_URL = `${API_BASE_URL}/admins/sale-management-/all`;
  const PLACE_ON_SALE_API_URL = `${API_BASE_URL}/admins/place-product-material-onSale`;
  const REMOVE_FROM_SALE_API_URL = `${API_BASE_URL}/admins/place-product-materials-off-sale`;

  // State for products and UI
  const [products, setProducts] = useState([]);
  const [notifiedCustomers, setNotifiedCustomers] = useState([]);
  const [wishlistCustomers, setWishlistCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalProducts, setTotalProducts] = useState(0);
  
  // UI state
  const [activeTab, setActiveTab] = useState('products');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [saleStatusFilter, setSaleStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  
  // Sale configuration
  const [saleConfig, setSaleConfig] = useState({
    type: 'percentage',
    value: 15
  });

  // Fetch products from backend API
  const fetchProducts = async (page, limit) => {
    setLoading(true);
    try {
      const response = await fetch(`${PRODUCTS_API_URL}?page=${page - 1}&limit=${limit}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();

      if (data.products) {
        setProducts(data.products);
        setTotalProducts(data.totalCount || data.products.length);
      } else if (Array.isArray(data)) {
        // Fallback if API returns just an array
        setProducts(data);
        setTotalProducts(data.length);
      } else {
        // Handle other response formats
        setProducts(data.content || data.items || []);
        setTotalProducts(data.totalElements || data.totalCount || 0);
      }
      
      setError(null);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
      
      // Fallback to sample data if API fails
      generateSampleProducts();
    } finally {
      setLoading(false);
    }
  };

  // API function to place products on sale
  const placeProductsOnSale = async (productPriceIds, percentOff) => {
    try {
      const url = new URL(PLACE_ON_SALE_API_URL);
      url.searchParams.append('percentOff', percentOff/100);
     
      const response = await fetch(url.toString(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productPriceIds)
      });

      if (!response.ok) {
        throw new Error(`Failed to place products on sale: ${response.status}`);
      }

      const result = await response.json();
      setNotifiedCustomers(result.cartInfo || []);
      setWishlistCustomers(result.wishlistInfo || []);
      console.log('Products placed on sale successfully:', result);
      return result;
    } catch (error) {
      console.error('Error placing products on sale:', error);
      throw error;
    }
  };

  // API function to remove products from sale and get cart/wishlist data
  const removeProductsFromSale = async (productPriceIds) => {
    try {
      const response = await fetch(REMOVE_FROM_SALE_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productPriceIds)
      });

      if (!response.ok) {
        throw new Error(`Failed to remove products from sale: ${response.status}`);
      }

      const result = await response.json();
      console.log('Products removed from sale successfully:', result);
      
      // Process the response data to populate cart and wishlist notifications
      if (result) {
        processCartAndWishlistData(result);
      }
      
      return result;
    } catch (error) {
      console.error('Error removing products from sale:', error);
      throw error;
    }
  };

  // Process the cart and wishlist data from the API response
  const processCartAndWishlistData = (apiResponse) => {
    // Extract cart notifications data
    const cartNotifications = apiResponse.cartNotifications || [];
    const processedCartCustomers = cartNotifications.map((notification, index) => ({
      id: index + 1,
      name: notification.customerName || `Customer ${index + 1}`,
      email: notification.customerEmail || `customer${index + 1}@example.com`,
      product: notification.productName || `Product ${index + 1}`,
      notified: notification.notificationDate || new Date().toISOString().split('T')[0],
      status: notification.status || 'Notified',
      customerId: notification.customerId,
      productId: notification.productId
    }));
    setNotifiedCustomers(processedCartCustomers);

    // Extract wishlist notifications data
    const wishlistNotifications = apiResponse.wishlistNotifications || [];
    const processedWishlistCustomers = wishlistNotifications.map((notification, index) => ({
      id: index + 1,
      name: notification.customerName || `Customer ${index + 1}`,
      email: notification.customerEmail || `customer${index + 1}@example.com`,
      product: notification.productName || `Product ${index + 1}`,
      added: notification.addedDate || new Date().toISOString().split('T')[0],
      status: 'Wishlisted',
      customerId: notification.customerId,
      productId: notification.productId
    }));
    setWishlistCustomers(processedWishlistCustomers);
  };

  // Fetch cart and wishlist data separately
  const fetchCartAndWishlistData = async () => {
    try {
      // You might need to adjust this endpoint based on your API
      const response = await fetch(`${API_BASE_URL}/admins/sale-notifications`);
      
      if (response.ok) {
        const data = await response.json();
        processCartAndWishlistData(data);
      }
    } catch (error) {
      console.error('Error fetching cart and wishlist data:', error);
      // Fallback to sample data if API fails
      generateSampleCustomerData();
    }
  };

  // Generate sample products for demo purposes
  const generateSampleProducts = () => {
    const sampleProducts = [];
    const categories = ["Electronics", "Clothing", "Home & Garden", "Books", "Sports"];
    
    for (let i = 1; i <= 50; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const price = Math.floor(Math.random() * 1000) + 10;
      const onSale = Math.random() > 0.7;
      
      sampleProducts.push({
        id: i,
        name: `Sample Product ${i}`,
        category,
        price,
        percentOff,
        onSale,
        salePrice: onSale ? Math.round(price * 0.8) : null,
        customersNotified: Math.floor(Math.random() * 20),
        wishlistCount: Math.floor(Math.random() * 15),
        image: `/images/product${Math.floor(Math.random() * 5) + 1}.jpg`,
        productPriceId: Math.floor(Math.random() * 1000) + 1000
      });
    }
    
    setProducts(sampleProducts);
    setTotalProducts(sampleProducts.length);
  };

  // Generate sample customer data for fallback
  const generateSampleCustomerData = () => {
    const sampleNotifiedCustomers = [];
    const sampleWishlistCustomers = [];
    const names = ["Sarah Johnson", "Michael Chen", "Emma Wilson", "Olivia Martinez", 
                  "David Kim", "Sophia Williams", "James Brown", "Emily Davis"];
    const statuses = ["Viewed", "Purchased", "Notified", "Wishlisted"];
    
    for (let i = 1; i <= 20; i++) {
      const name = names[Math.floor(Math.random() * names.length)];
      const email = name.toLowerCase().replace(' ', '.') + "@example.com";
      const product = `Sample Product ${Math.floor(Math.random() * 50) + 1}`;
      const date = `2023-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`;
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      sampleNotifiedCustomers.push({
        id: i,
        name,
        email,
        product,
        notified: date,
        status
      });
      
      sampleWishlistCustomers.push({
        id: i,
        name,
        email,
        product,
        added: date,
        status: "Wishlisted"
      });
    }
    
    setNotifiedCustomers(sampleNotifiedCustomers);
    setWishlistCustomers(sampleWishlistCustomers);
  };

  // Fetch products when page or itemsPerPage changes
  useEffect(() => {
    fetchProducts(currentPage, itemsPerPage);
  }, [currentPage, itemsPerPage]);

  // Fetch cart and wishlist data when component mounts or when active tab changes to customers/wishlist
  useEffect(() => {
    if (activeTab === 'customers' || activeTab === 'wishlist') {
      fetchCartAndWishlistData();
    }
  }, [activeTab]);

  // Calculate sale price
  const calculateSalePrice = (originalPrice) => {
    if (saleConfig.type === 'percentage') {
      return Math.round(originalPrice * (1 - saleConfig.value / 100));
    }
    return Math.max(0, originalPrice - saleConfig.value);
  };

  // Get all unique categories
  const categories = useMemo(() => {
    return ['all', ...new Set(products.map(product => product.category))];
  }, [products]);

  // Sorting function
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (categoryFilter !== 'all' && product.category !== categoryFilter) {
        return false;
      }
      
      // Sale status filter
      if (saleStatusFilter !== 'all') {
        if (saleStatusFilter === 'onSale' && !product.onSale) return false;
        if (saleStatusFilter === 'notOnSale' && product.onSale) return false;
      }
      
      // Search term
      if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !product.category.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      return true;
    });

    // Sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [products, searchTerm, categoryFilter, saleStatusFilter, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  // Apply sale to selected products via API
  const applySaleToSelection = async () => {
    try {
      const selectedProductPriceIds = products
        .filter(product => selectedProducts.includes(product.id))
        .map(product => product.productPriceId || product.id);
      
      const percentOff = saleConfig.type === 'percentage' ? saleConfig.value : 
                        Math.round((saleConfig.value / products.find(p => selectedProducts.includes(p.id))?.price) * 100);
      
      await placeProductsOnSale(selectedProductPriceIds, percentOff);
      
      // Refresh the products after successful sale application
      await fetchProducts(currentPage, itemsPerPage);
      
      setSelectedProducts([]);
    } catch (error) {
      console.error('Failed to apply sale:', error);
    }
  };

  // Remove sale from selected products via API
  const removeSaleFromSelection = async () => {
    try {
      const selectedProductPriceIds = products
        .filter(product => selectedProducts.includes(product.id))
        .map(product => product.productPriceId || product.id);
      
      await removeProductsFromSale(selectedProductPriceIds);
      
      // Refresh the products after successful sale removal
      await fetchProducts(currentPage, itemsPerPage);
      
      setSelectedProducts([]);
    } catch (error) {
      console.error('Failed to remove sale:', error);
    }
  };

  // Toggle selection of a product
  const toggleProductSelection = (productId) => {
    if (selectedProducts.includes(productId)) {
      setSelectedProducts(selectedProducts.filter(id => id !== productId));
    } else {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  // Select all filtered products
  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredAndSortedProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredAndSortedProducts.map(p => p.id));
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Search functionality for customer tables
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');
  const [wishlistSearchTerm, setWishlistSearchTerm] = useState('');

  // Filter customers based on search term
  const filteredNotifiedCustomers = useMemo(() => {
    return notifiedCustomers.filter(customer => 
      customer.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
      customer.product.toLowerCase().includes(customerSearchTerm.toLowerCase())
    );
  }, [notifiedCustomers, customerSearchTerm]);

  const filteredWishlistCustomers = useMemo(() => {
    return wishlistCustomers.filter(customer => 
      customer.name.toLowerCase().includes(wishlistSearchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(wishlistSearchTerm.toLowerCase()) ||
      customer.product.toLowerCase().includes(wishlistSearchTerm.toLowerCase())
    );
  }, [wishlistCustomers, wishlistSearchTerm]);

  if (loading) {
    return (
      <div className="sales-management">
        <div className="loading-spinner">
          <i className="icon-spinner"></i>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="sales-management">
        <div className="error-state">
          <i className="icon-error"></i>
          <h3>Error Loading Products</h3>
          <p>{error}</p>
          <button className="btn-primary" onClick={() => fetchProducts(currentPage, itemsPerPage)}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sales-management">
      <div className="page-header">
        <h2>Sales Management</h2>
        <p>Manage product sales and customer notifications</p>
      </div>

      <div className="tabs">
        <button 
          className={activeTab === 'products' ? 'active' : ''} 
          onClick={() => setActiveTab('products')}
        >
          <i className="icon-products"></i>
          Products
        </button>
        <button 
          className={activeTab === 'customers' ? 'active' : ''} 
          onClick={() => setActiveTab('customers')}
        >
          <i className="icon-customers"></i>
          Cart Notifications
        </button>
        <button 
          className={activeTab === 'wishlist' ? 'active' : ''} 
          onClick={() => setActiveTab('wishlist')}
        >
          <i className="icon-wishlist"></i>
          Wishlist Notifications
        </button>
      </div>

      {activeTab === 'products' && (
        <div className="products-section">
          <div className="controls-panel">
            <div className="filters-row">
              <div className="search-box">
                <i className="icon-search"></i>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className="filter-group">
                <label>Category</label>
                <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="filter-group">
                <label>Sale Status</label>
                <select value={saleStatusFilter} onChange={(e) => setSaleStatusFilter(e.target.value)}>
                  <option value="all">All Statuses</option>
                  <option value="onSale">On Sale</option>
                  <option value="notOnSale">Not On Sale</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Items per page</label>
                <select value={itemsPerPage} onChange={(e) => setItemsPerPage(parseInt(e.target.value))}>
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
            </div>
            
            <div className="selection-info">
              <div className="selection-header">
                <span className="selection-count">
                  <p style={{color:'yellowgreen'}}>{selectedProducts.length}</p> of {filteredAndSortedProducts.length} products selected
                </span>
                <button 
                  className="btn-select-all"
                  onClick={toggleSelectAll}
                >
                  {selectedProducts.length === filteredAndSortedProducts.length ? 'Deselect All' : 'Select All'}
                </button>
              </div>
              
              {selectedProducts.length > 0 && (
                <div className="selection-actions">
                  <button 
                    className="btn-primary"
                    onClick={applySaleToSelection}
                  >
                    <i className="icon-sale"></i>
                    Put on Sale
                  </button>
                  <button 
                    className="btn-secondary"
                    onClick={removeSaleFromSelection}
                  >
                    <i className="icon-remove"></i>
                    Remove Sale
                  </button>
                </div>
              )}
            </div>
            
            <div className="sale-configuration">
              <div className="config-header">
                <h4>Sale Settings</h4>
                <p>Configure discount for selected products</p>
              </div>
              
              <div className="config-fields">
                <div className="field-group">
                  <label>Discount Type</label>
                  <select 
                    value={saleConfig.type} 
                    onChange={(e) => setSaleConfig({...saleConfig, type: e.target.value, value: 15})}
                  >
                    <option value="percentage">Percentage Off</option>
                    <option value="fixed">Fixed Amount Off</option>
                  </select>
                </div>
                
                <div className="field-group">
                  <label>
                    {saleConfig.type === 'percentage' ? 'Discount Percentage' : 'Discount Amount'}
                  </label>
                  <div className={saleConfig.type === 'percentage' ? "input-with-suffix" : "input-with-prefix"}>
                    {saleConfig.type === 'fixed' && <span>R</span>}
                    <input 
                      type="number" 
                      min="0" 
                      max={saleConfig.type === 'percentage' ? "100" : ""}
                      value={saleConfig.value} 
                      onChange={(e) => setSaleConfig({...saleConfig, value: parseInt(e.target.value) || 0})}
                    />
                    {saleConfig.type === 'percentage' && <span>%</span>}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="products-grid">
            <div className="grid-header">
              <h3>Products ({totalProducts})</h3>
              {totalProducts > 0 && (
                <div className="pagination-controls">
                  <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </button>
                  <span>Page {currentPage} of {totalPages}</span>
                  <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
            
            <div className="products-list">
              {products.map(product => (
                <div key={product.id} className={`product-card ${product.onSale ? 'on-sale' : ''}`}>
                  <div className="product-select">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleProductSelection(product.id)}
                    />
                  </div>
                  
                  <div className="product-image">
                    <img src={product.image || '/images/placeholder.jpg'} alt={product.name} />
                    {product.onSale && <div className="sale-badge">SALE</div>}
                  </div>
                  
                  <div className="product-details">
                    <h4>{product.name}</h4>
                    <div className="product-meta">
                      <span className="category">{product.category}</span>
                      <span className={`stock ${product.stock > 5 ? 'in-stock' : 'low-stock'}`}>
                                             </span>
                    </div>
                    
                    <div className="price-info">
                      <span className={product.onSale ? 'original-price' : 'current-price'}>
                        {product.price}
                      </span>
                      {product.onSale && (
                        <span className="sale-price">
                          {product.salePrice} 
                          <span className="discount-badge">
                            {product.percentageOff}% off
                          </span>
                        </span>
                      )}
                    </div>
                    
                    <div className="notification-info">
                      <div className="info-item">
                        <i className="icon-cart"></i>
                        <span>In {product.cartCount || 0} carts</span>
                      </div>
                      <div className="info-item">
                        <i className="icon-wishlist"></i>
                        <span>In {product.wishlistCount || 0} wishlists</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="product-actions">
                    <div className="sale-toggle">
                      <label className="toggle-switch">
                        <input 
                          type="checkbox" 
                          checked={product.onSale} 
                          onChange={() => toggleProductSelection(product.id)}
                        />
                        <span className="slider"></span>
                      </label>
                      <span className="status-label">
                        {product.onSale ? 'On Sale' : 'Regular Price'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {products.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">
                  <i className="icon-search"></i>
                </div>
                <h4>No products found</h4>
                <p>Try adjusting your search or filters</p>
                <button className="btn-secondary" onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('all');
                  setSaleStatusFilter('all');
                }}>
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      {activeTab === 'customers' && (
        <div className="customers-section">
          <div className="section-header">
            <h3>Cart Notifications ({filteredNotifiedCustomers.length})</h3>
            <p>Customers notified about products in their cart going on sale</p>
          </div>
          
          <div className="table-container">
            <div className="table-actions">
              <div className="table-search">
                <i className="icon-search"></i>
                <input 
                  type="text" 
                  placeholder="Search customers..." 
                  value={customerSearchTerm}
                  onChange={(e) => setCustomerSearchTerm(e.target.value)}
                />
              </div>
              <button 
                className="btn-secondary"
                onClick={fetchCartAndWishlistData}
              >
                <i className="icon-refresh"></i>
                Refresh Data
              </button>
            </div>
            
            <div className="customers-table">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Notified</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredNotifiedCustomers.map(customer => (
                    <tr key={customer.id}>
                      <td>
                        <div className="customer-info">
                          <div className="avatar">
                            {customer.name.charAt(0)}
                          </div>
                          <div>
                            <div className="customer-name">{customer.fullName}</div>
                            <div className="customer-email">{customer.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>{customer.productName}</td>
                      <td>NOTIFIED</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredNotifiedCustomers.length === 0 && (
                <div className="empty-table-state">
                  <div className="empty-icon">
                    <i className="icon-users"></i>
                  </div>
                  <h4>No cart notifications found</h4>
                  <p>Try adjusting your search or check back later</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div className="wishlist-section">
          <div className="section-header">
            <h3>Wishlist Notifications ({filteredWishlistCustomers.length})</h3>
            <p>Customers who wishlisted products that went on sale</p>
          </div>
          
          <div className="table-container">
            <div className="table-actions">
              <div className="table-search">
                <i className="icon-search"></i>
                <input 
                  type="text" 
                  placeholder="Search customers..." 
                  value={wishlistSearchTerm}
                  onChange={(e) => setWishlistSearchTerm(e.target.value)}
                />
              </div>
              <button 
                className="btn-secondary"
                onClick={fetchCartAndWishlistData}
              >
                <i className="icon-refresh"></i>
                Refresh Data
              </button>
            </div>
            
            <div className="wishlist-table">
              <table>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Product</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWishlistCustomers.map(customer => (
                    <tr key={customer.id}>
                      <td>
                        <div className="customer-info">
                          <div className="avatar">
                            {customer.name.charAt(0)}
                          </div>
                          <div>
                            <div className="customer-name">{customer.name}</div>
                            <div className="customer-email">{customer.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>{customer.productName}</td>

                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredWishlistCustomers.length === 0 && (
                <div className="empty-table-state">
                  <div className="empty-icon">
                    <i className="icon-heart"></i>
                  </div>
                  <h4>No wishlist notifications found</h4>
                  <p>Try adjusting your search or check back later</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesManagement;