import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../../public/styles/JewelrySales.scss';

const JewelrySales = () => {
  const [bestSellers, setBestSellers] = useState([]);
  const [worstSellers, setWorstSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('3months');
  const [error, setError] = useState(null);

  // Calculate date based on selected time range
  const getSinceDate = () => {
    const now = new Date();
    switch(timeRange) {
      case '1month':
        return new Date(now.setMonth(now.getMonth() - 1));
      case '3months':
        return new Date(now.setMonth(now.getMonth() - 3));
      case '6months':
        return new Date(now.setMonth(now.getMonth() - 6));
      case '12months':
        return new Date(now.setFullYear(now.getFullYear() - 1));
      default:
        return new Date(now.setMonth(now.getMonth() - 3));
    }
  };

  // Fetch both best and worst sellers from API
  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const sinceDate = getSinceDate();
        // Format date to ISO string as required by the API
        const since = sinceDate.toISOString();
        
        // Create requests for both best and worst sellers
        const bestSellersRequest = axios.get(
          `http://localhost:8080/dashboards/best-sellers/balanced?since=${since}&limit=6`
        );
        
        const worstSellersRequest = axios.get(
          `http://localhost:8080/dashboards/worst-sellers/balanced?since=${since}&limit=6`
        );

        // Execute both requests in parallel
        const [bestSellersResponse, worstSellersResponse] = await Promise.all([
          bestSellersRequest,
          worstSellersRequest
        ]);

        setBestSellers(bestSellersResponse.data);
        setWorstSellers(worstSellersResponse.data);
      } catch (err) {
        console.error('Error fetching sales data:', err);
        
        // Fallback to mock data if API fails
        if (err.response) {
          // Server responded with error status
          setError(`Server error: ${err.response.status}. Using sample data.`);
        } else if (err.request) {
          // Request was made but no response received
          setError('Network error. Using sample data.');
        } else {
          // Something else happened
          setError('Unexpected error. Using sample data.');
        }
        
      } finally {
        setLoading(false);
      }
    };

    fetchSalesData();
  }, [timeRange]);

  if (loading) {
    return (
      <div className="jewelry-sales-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <span>Loading sales data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="jewelry-sales-container">
      <div className="sales-header">
        <h2>Jewelry Performance</h2>
        <div className="time-filter">
    
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <i className="fas fa-exclamation-triangle"></i>
          <span>{error}</span>
        </div>
      )}

      <div className="sales-panels" style={{color: 'grey'}}>
        <div className="sales-panel best-sellers">
          <div className="panel-header">
            <i className="fas fa-trophy"></i>
            <h3>Best Sellers</h3>
          </div>
          <div className="items-list">
            {bestSellers.map(item => (
              <div key={item.id} className="sales-item">
                <div className="item-image">
                  <img src={item.image || "/placeholder-image.jpg"} alt={item.name} />
                </div>
                <div className="item-details">
                  <h4 className="item-name">{item.name}</h4>
                  <div className="item-material">{item.material}</div>
                  <div className="sales-stats">
                    <div className="sold-count">
                      <i className="fas fa-shopping-bag"></i>
                      {item.totalSales} sold
                    </div>
                    <div className="revenue">
                      {item.totalRevenue} revenue
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sales-panel worst-sellers">
          <div className="panel-header">
            <i className="fas fa-exclamation-triangle"></i>
            <h3>Worst Sellers</h3>
          </div>
          <div className="items-list">
            {worstSellers.map(item => (
              <div key={item.id} className="sales-item">
                <div className="item-image">
                  <img src={item.image || "/placeholder-image.jpg"} alt={item.name} />
                </div>
                <div className="item-details">
                  <h4 className="item-name">{item.name}</h4>
                  <div className="item-material">{item.material}</div>
                  <div className="sales-stats">
                    <div className="sold-count">
                      <i className="fas fa-shopping-bag"></i>
                      {item.totalSales} sold
                    </div>
                    <div className="revenue">
                      
                      {item.totalRevenue} revenue
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JewelrySales;