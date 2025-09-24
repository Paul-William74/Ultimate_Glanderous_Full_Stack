// components/Analytics/Analytics.js
import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut, Pie } from 'react-chartjs-2';
import { TrendingUp, ShoppingBag, Gem, DollarSign, BarChart3, Sparkles, Crown, ThumbsDown } from 'lucide-react';
import axios from 'axios';
import '../../../public/styles/Analytics.scss';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Analytics = () => {
  const [timeFilter, setTimeFilter] = useState('3m');
  const [loading, setLoading] = useState(false);
  const [materialsData, setMaterialsData] = useState([]);
  const [bestMaterial, setBestMaterial] = useState(null);
  const [comparePrevious, setComparePrevious] = useState(true);
  const [activeMetric, setActiveMetric] = useState('revenue');
  const [categoryData, setCategoryData] = useState([]);
  const [performanceData, setPerformanceData] = useState(null);
  const [saleProducts, setSaleProducts] = useState({
    bestSelling: [],
    worstSelling: []
  });
  const [salesPerformanceData, setSalesPerformanceData] = useState({
    summary: {
      totalRevenue: 0,
      totalOrders: 0,
      averageOrderValue: 0,
      growthRate: 0
    },
    monthlyData: []
  });

  const materialColors = {
    'Gold': 'rgba(255, 215, 0, 0.8)',
    'Silver': 'rgba(192, 192, 192, 0.8)',
    'Platinum': 'rgba(146, 97, 0, 0.8)',
    'E-Waste': 'rgba(128, 128, 128, 0.8)',
    'Stainless Steel': 'rgba(168, 168, 168, 0.8)',
    'Titanium': 'rgba(135, 134, 129, 0.8)',
    'Copper': 'rgba(184, 115, 51, 0.8)',
    'Tungsten': 'rgba(62, 58, 57, 0.8)',
    'Rose Gold': 'rgba(233, 174, 166, 0.8)',
    'Rose': 'rgba(255, 105, 180, 0.8)'
  };

  const materialBorderColors = {
    'Gold': 'rgba(255, 215, 0, 1)',
    'Silver': 'rgba(192, 192, 192, 1)',
    'Platinum':'rgba(106, 72, 3, 0.8)',
    'E-Waste': 'rgba(128, 128, 128, 1)',
    'Stainless Steel': 'rgba(168, 168, 168, 1)',
    'Titanium': 'rgba(135, 134, 129, 1)',
    'Copper': 'rgba(184, 115, 51, 1)',
    'Tungsten': 'rgba(62, 58, 57, 1)',
    'Rose Gold': 'rgba(233, 174, 166, 1)',
    'Rose': 'rgba(255, 105, 180, 1)'
  };

  const timeFilterOptions = {
    '3m': 'Last 3 Months',
    '6m': 'Last 6 Months', 
    '12m': 'Last 12 Months',
    '13m': 'Last 13 Months'
  };

  // Time range labels
  const timeRangeLabel = {
    '3m': '3 Months',
    '6m': '6 Months',
    '12m': '12 Months',
    '13m': '13 Months'
  };

  // Fetch performance data when timeFilter or activeMetric changes
  useEffect(() => {
    const fetchPerformanceData = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:8080/analytics/get-performance-overview', {
          params: {
            timeStamp: timeFilter,
            metric: activeMetric
          }
        });
        setPerformanceData(response.data);
      } catch (error) {
        console.error('Error fetching performance data:', error);
        // Fallback to mock data if API fails
        setPerformanceData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPerformanceData();
  }, [timeFilter, activeMetric]);

  // Fetch other analytics data
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setLoading(true);
      try {
        const materialsResponse = await axios.get('http://localhost:8080/analytics/get-sales-by-materials', {
          params: { timeStamp: timeFilter }
        });
        
        const categoryResponse = await axios.get('http://localhost:8080/analytics/get-sales-by-categories', {
          params: { timeStamp: timeFilter }
        });

        const saleProductsResponse = await axios.get('http://localhost:8080/analytics/get-top-sale-products');

        if (saleProductsResponse.data) {
          setSaleProducts(saleProductsResponse.data);
        }
        
        if (materialsResponse.data && Array.isArray(materialsResponse.data)) {
          setMaterialsData(materialsResponse.data);
          if (materialsResponse.data.length > 0) {
            const best = materialsResponse.data.reduce((prev, current) => 
              (prev.revenueValue > current.revenueValue) ? prev : current
            );
            setBestMaterial(best);
          }
        }
        
        if (categoryResponse.data && Array.isArray(categoryResponse.data)) {
          setCategoryData(categoryResponse.data);
        }
      } catch (error) {
        console.error('Error fetching analytics data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [timeFilter]);

  useEffect(() => {
    const fetchSalesPerformance = async () => {
      try {
        const response = await axios.get('http://localhost:8080/analytics/get-sales-performance-overview');
        setSalesPerformanceData(response.data);
      } catch (error) {
        console.error('Error fetching sales performance data:', error);
      }
    };

    fetchSalesPerformance();
  }, []);

  // Function to get chart data based on selected metric
  const getPerformanceChartData = () => {
    if (!performanceData) {
      // Fallback to mock data if no API data
      const mockData = {
        revenue: {
          current: [12000, 19000, 15000, 25000, 22000, 30000, 35000, 40000, 38000, 42000, 45000, 50000],
          previous: [10000, 15000, 13000, 21000, 19000, 25000, 30000, 35000, 32000, 38000, 40000, 42000]
        },
        orders: {
          current: [45, 62, 58, 78, 72, 95, 112, 125, 118, 135, 142, 156],
          previous: [40, 55, 50, 65, 60, 80, 95, 105, 100, 115, 120, 130]
        },
        average: {
          current: [267, 306, 259, 321, 306, 316, 313, 320, 322, 311, 317, 321],
          previous: [250, 273, 260, 323, 317, 313, 316, 333, 320, 330, 333, 323]
        }
      };

      const metricData = mockData[activeMetric] || mockData.revenue;
      const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      
      return {
        labels,
        datasets: [
          {
            label: `Current ${timeRangeLabel[timeFilter] || 'Period'}`,
            data: metricData.current,
            borderColor: 'rgba(123, 220, 181, 1)',
            backgroundColor: 'rgba(123, 220, 181, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: 'rgba(123, 220, 181, 1)',
            pointBorderColor: '#000',
            pointRadius: 4,
            pointHoverRadius: 6
          },
          comparePrevious && {
            label: `Previous ${timeRangeLabel[timeFilter] || 'Period'}`,
            data: metricData.previous,
            borderColor: 'rgba(86, 171, 255, 1)',
            backgroundColor: 'rgba(86, 171, 255, 0.1)',
            fill: true,
            tension: 0.4,
            borderDash: [5, 5],
            pointBackgroundColor: 'rgba(86, 171, 255, 1)',
            pointBorderColor: '#000',
            pointRadius: 4,
            pointHoverRadius: 6
          }
        ].filter(Boolean)
      };
    }

    // Use actual API data
    const labels = performanceData.labels || [];
    let currentData = [];
    let previousData = [];

    switch (activeMetric) {
      case 'orders':
        currentData = performanceData.currentAndPreviousOrders?.current || [];
        previousData = performanceData.currentAndPreviousOrders?.previous || [];
        break;
      case 'revenue':
        currentData = performanceData.currentAndPreviousRevenue?.current || [];
        previousData = performanceData.currentAndPreviousRevenue?.previous || [];
        break;
      case 'average':
        currentData = performanceData.currentAndPreviousAOV?.current || [];
        previousData = performanceData.currentAndPreviousAOV?.previous || [];
        break;
      default:
        currentData = performanceData.currentAndPreviousRevenue?.current || [];
        previousData = performanceData.currentAndPreviousRevenue?.previous || [];
    }

    return {
      labels,
      datasets: [
        {
          label: `Current ${timeRangeLabel[timeFilter] || 'Period'}`,
          data: currentData,
          borderColor: 'rgba(123, 220, 181, 1)',
          backgroundColor: 'rgba(123, 220, 181, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: 'rgba(123, 220, 181, 1)',
          pointBorderColor: '#000',
          pointRadius: 4,
          pointHoverRadius: 6
        },
        comparePrevious && {
          label: `Previous ${timeRangeLabel[timeFilter] || 'Period'}`,
          data: previousData,
          borderColor: 'rgba(86, 171, 255, 1)',
          backgroundColor: 'rgba(86, 171, 255, 0.1)',
          fill: true,
          tension: 0.4,
          borderDash: [5, 5],
          pointBackgroundColor: 'rgba(86, 171, 255, 1)',
          pointBorderColor: '#000',
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ].filter(Boolean)
    };
  };

  // Chart options
  const performanceChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#000000ff',
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              if (activeMetric === 'revenue') {
                label += new Intl.NumberFormat('en-ZA', {
                  style: 'currency',
                  currency: 'ZAR'
                }).format(context.parsed.y);
              } else if (activeMetric === 'average') {
                label += new Intl.NumberFormat('en-ZA', {
                  style: 'currency',
                  currency: 'ZAR'
                }).format(context.parsed.y);
              } else {
                label += context.parsed.y;
              }
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: '#bdbdbd'
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: '#bdbdbd',
          callback: function(value) {
            if (activeMetric === 'revenue') {
              return 'R' + (value / 1000000) + 'M';
            } else if (activeMetric === 'average') {
              return 'R' + value;
            }
            return value;
          }
        }
      }
    },
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false
    }
  };

  const salesChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#000000ff',
          font: {
            size: 12
          }
        }
      },
      title: {
        display: true,
        text: 'Sales Performance',
        color: '#000000ff',
        font: {
          size: 16,
          weight: 'normal'
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return new Intl.NumberFormat('en-ZA', {
              style: 'currency',
              currency: 'ZAR'
            }).format(context.parsed.y);
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: '#bdbdbd'
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: '#bdbdbd',
          callback: function(value) {
            if (value >= 1000000) {
              return 'R' + (value / 1000000).toFixed(1) + 'M';
            } else if (value >= 1000) {
              return 'R' + (value / 1000).toFixed(1) + 'k';
            }
            return 'R' + value;
          }
        },
        beginAtZero: true,
        grace: '30%'
      }
    },
    maintainAspectRatio: false
  };

  const salesChartData = {
    labels: salesPerformanceData.monthlyData.map(item => item.month),
    datasets: [
      {
        label: 'Sales Revenue',
        data: salesPerformanceData.monthlyData.map(item => item.revenue),
        borderColor: 'rgba(123, 220, 181, 1)',
        backgroundColor: 'rgba(123, 220, 181, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgba(123, 220, 181, 1)',
        pointBorderColor: '#000',
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const materialsChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#000000ff',
          font: {
            size: 11
          },
          padding: 15
        }
      },
      title: {
        display: true,
        text: 'Sales by Material',
        color: '#000000ff',
        font: {
          size: 16,
          weight: 'normal'
        }
      }
    },
    maintainAspectRatio: false,
    cutout: '60%'
  };

  const materialsChartData = {
    labels: materialsData.map(item => item.material),
    datasets: [
      {
        label: 'Percentage Destribution',
        data: materialsData.map(item => parseFloat(item.percentageValue.replace(' %', ''))),
        backgroundColor: materialsData.map(item => materialColors[item.material]),
        borderColor: materialsData.map(item => materialBorderColors[item.material]),
        borderWidth: 2,
        hoverOffset: 15
      }
    ]
  };

  const categoryChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#000000ff',
          font: {
            size: 11
          },
          padding: 15
        }
      },
      title: {
        display: true,
        text: 'Sales by Category',
        color: '#000000ff',
        font: {
          size: 16,
          weight: 'normal'
        }
      }
    },
    maintainAspectRatio: false
  };

  const categoryChartData = {
    labels: categoryData.map(item => item.category),
    datasets: [
      {
        label: 'Percentage of Sales',
        data: categoryData.map(item => parseFloat(item.value.replace(' %', ''))),
        backgroundColor: [
          'rgba(123, 220, 181, 0.8)',
          'rgba(86, 171, 255, 0.8)',
          'rgba(255, 125, 206, 0.8)',
          'rgba(255, 206, 86, 0.8)',
          'rgba(186, 104, 255, 0.8)',
          'rgba(255, 159, 64, 0.8)',
          'rgba(153, 102, 255, 0.8)',
          'rgba(75, 192, 192, 0.8)'
        ],
        borderColor: [
          'rgba(123, 220, 181, 1)',
          'rgba(86, 171, 255, 1)',
          'rgba(255, 125, 206, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(186, 104, 255, 1)',
          'rgba(255, 159, 64, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(75, 192, 192, 1)'
        ],
        borderWidth: 2,
        hoverOffset: 15
      }
    ]
  };

  // Function to render metrics summary based on active metric
  const renderMetricsSummary = () => {
    if (!performanceData || !performanceData.summary) return null;

    const summary = performanceData.summary;
    
    switch (activeMetric) {
      case 'orders':
        return (
          <div className="metrics-summary">
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Total Orders</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>{summary.totalCurrent}</span>
              <span className={`change ${summary.growthRate > 0 ? 'positive' : 'negative'}`}>
                {summary.growthRate > 0 ? '+' : ''}{summary.growthRate}%
              </span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Previous Period</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>{summary.totalPrevious}</span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Average Orders</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>{summary.averageCurrent}</span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Avg Previous</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>{summary.averagePrevious}</span>
            </div>
          </div>
        );
      
      case 'revenue':
        return (
          <div className="metrics-summary">
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }} >Total Revenue</span>
              <span className="value" style={{color:'black'}}>
                {summary.formattedTotalCurrent}
              </span>
              <span className={`change ${summary.growthRate > 0 ? 'positive' : 'negative'}`}>
                {summary.growthRate > 0 ? '+' : ''}{summary.growthRate}%
              </span>
            </div>
            <div className="metric-summary">
              <span className="label"style={{color:'black', fontWeight:700 }}>Previous Period</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>
               {summary.formattedTotalPrevious}
              </span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Average Revenue</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>
                {summary.formattedAverageCurrent}
              </span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Avg Previous</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>
                {summary.formattedAveragePrevious}
              </span>
            </div>
          </div>
        );
      
      case 'average':
        return (
          <div className="metrics-summary">
            <div className="metric-summary">
              <span className="label" style={{color: 'black'}}>Average Order Value</span>
              <span className="value">
                {new Intl.NumberFormat('en-ZA', {
                  style: 'currency',
                  currency: 'ZAR'
                }).format(summary.averageCurrent)}
              </span>
              <span className={`change ${summary.growthRate > 0 ? 'positive' : 'negative'}`}>
                {summary.growthRate > 0 ? '+' : ''}{summary.growthRate}%
              </span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Previous AOV</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>
                {new Intl.NumberFormat('en-ZA', {
                  style: 'currency',
                  currency: 'ZAR'
                }).format(summary.averagePrevious)}
              </span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Total Revenue</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>
                {new Intl.NumberFormat('en-ZA', {
                  style: 'currency',
                  currency: 'ZAR'
                }).format(summary.totalCurrent)}
              </span>
            </div>
            <div className="metric-summary">
              <span className="label" style={{color:'black', fontWeight:700 }}>Total Previous</span>
              <span className="value" style={{color:'black', fontWeight:700 }}>
                {new Intl.NumberFormat('en-ZA', {
                  style: 'currency',
                  currency: 'ZAR'
                }).format(summary.totalPrevious)}
              </span>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
          <h1 style={{color: 'black'}}>
            Analytics
          </h1>
        </div>
        <div className="header-controls">
          <div className="time-filter timeFilterOptions"style={{color:'black'}} >
            <select 
              value={timeFilter} 
              onChange={(e) => setTimeFilter(e.target.value)}
            >
              {Object.entries(timeFilterOptions).map(([value, label]) => (
                <option key={value} value={value} style={{color:'black'}}>{label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3 style={{color:'black'}}>Sales by Material</h3>
            {bestMaterial && (
              <div className="best-material-badge">
                <Crown size={14} color='green' />
                <span style={{color: "black"}} >Best: {bestMaterial.material}</span>
              </div>
            )}
          </div>
          <div className="chart-container">
            {loading ? (
              <div className="chart-loading">Loading materials data...</div>
            ) : materialsData.length > 0 ? (
              <Doughnut options={materialsChartOptions} data={materialsChartData} />
            ) : (
              <div className="chart-no-data">No materials data available</div>
            )}
          </div>
          {bestMaterial && (
            <div className="material-stats">
              <div className="material-stat">
                <span className="label" style={{color: 'black'}}>Top Material:</span>
                 <span className="value"style={{color: 'black'}}> {bestMaterial.material}</span>
              </div>
              <div className="material-stat">
                <span className="label" style={{color: 'black'}}>Revenue:</span>
                <span className="value" style={{color: 'black'}}>{bestMaterial.revenue}</span>
              </div>
              <div className="material-stat">
                <span className="label" style={{color: 'black'}}>Share:</span>
                <span className="value" style={{color: 'black'}}>{bestMaterial.percentageValue}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="chart-card">
          <div className="chart-header">
            <h3 style={{color:'black'}}>Sales by Category</h3>
          </div>
          <div className="chart-container">
            {loading ? (
              <div className="chart-loading">Loading category data...</div>
            ) : categoryData.length > 0 ? (
              <Pie options={categoryChartOptions} data={categoryChartData} />
            ) : (
              <div className="chart-no-data">No category data available</div>
            )}
          </div>
        </div>

        <div className="chart-card full-width">
          <div className="chart-header">
            <h3 style={{color: 'black'}}>Sales Performance</h3>
          </div>
          <div className="chart-container">
            <Line options={salesChartOptions} data={salesChartData} />
          </div>
        </div>
        
        <div className="chart-card full-width">
          <div className="chart-header">
            <h3 style={{color: 'black'}}>Performance Overview</h3>
            <div className="chart-actions">
              <select 
                value={timeFilter} 
                onChange={(e) => setTimeFilter(e.target.value)}
                className="time-selector"
              >
                {Object.entries(timeFilterOptions).map(([value, label]) => (
                  <option key={value} value={value} style={{color: 'black'}}>{label}</option>
                ))}
              </select>
              <div className="comparison-toggle">
                <label style={{color: 'black'}}>Compare with previous period</label>
                <input 
                  type="checkbox" 
                  checked={comparePrevious} 
                  onChange={(e) => setComparePrevious(e.target.checked)} 
                />
              </div>
            </div>
          </div>
          <div className="metrics-tabs">
            <button 
              className={activeMetric === 'revenue' ? 'active' : ''}
              onClick={() => setActiveMetric('revenue')}
            >
              Revenue
            </button>
            <button 
              className={activeMetric === 'orders' ? 'active' : ''}
              onClick={() => setActiveMetric('orders')}
            >
              Orders
            </button>
            <button 
              className={activeMetric === 'average' ? 'active' : ''}
              onClick={() => setActiveMetric('average order value')}
            >
              Average Order Value
            </button>
          </div>
          <div className="chart-container">
            {loading ? (
              <div className="chart-loading">Loading {activeMetric} data...</div>
            ) : (
              <Line 
                options={performanceChartOptions} 
                data={getPerformanceChartData()} 
              />
            )}
          </div>
          {renderMetricsSummary()}
        </div>
      </div>

      {/* Additional Data Sections */}
      <div className="data-grid">
        <div className="data-card">
          <div className="data-header">
            <h3 style={{color:'black'}}>Best Selling Sale Items</h3>
          </div>
          <div className="data-content">
            {saleProducts.topSelling && saleProducts.topSelling.length > 0 ? (
              saleProducts.topSelling.map(item => (
                <div key={item.id} className="sale-item">
                  <div className="sale-image">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = '/images/placeholder-product.jpg';
                      }}
                    />
                  </div>
                  <div className="sale-info" style={{color:'black'}}>
                    <h4 style={{color:'black'}}>{item.name}</h4>
                    <span className="material-tag"style={{color:'black'}}>{item.material}</span>
                  </div>
                  <div className="sale-pricing">
                    <div className="price-comparison">
                      <span className="original-price">{item.originalPrice}</span>
                      <span className="sale-price" style={{color:'black'}}>{item.salePrice}</span>
                    </div>
                    <div className="sale-stats">
                      <span className="discount" style={{color:'black'}}>-{item.percentage}</span>
                      <span className="units-sold" style={{color:'black'}}>{item.saleVolume} sold</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data">No best selling items available</div>
            )}
          </div>
        </div>

        <div className="data-card">
          <div className="data-header">
            <h3 style={{color:'black'}}>
              <ThumbsDown size={16} style={{ marginRight: '8px' }} />
              Worst Selling Sale Items
            </h3>
          </div>
          <div className="data-content">
            {saleProducts.worstSelling && saleProducts.worstSelling.length > 0 ? (
              saleProducts.worstSelling.map(item => (
                <div key={item.id} className="sale-item">
                  <div className="sale-image">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = '/images/placeholder-product.jpg';
                      }}
                    />
                  </div>
                  <div className="sale-info">
                    <h4>{item.name}</h4>
                    <span className="material-tag">{item.material}</span>
                  </div>
                  <div className="sale-pricing">
                    <div className="price-comparison">
                      <span className="original-price">{item.originalPrice}</span>
                      <span className="sale-price">{item.salePrice}</span>
                    </div>
                    <div className="sale-stats">
                      <span className="discount">-{item.percentage}</span>
                      <span className="units-sold">{item.saleVolume} sold</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-data">No worst selling items available</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;