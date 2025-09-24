// components/StatsGrid.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../../public/styles/StatsGrid.scss';

const StatsGrid = () => {
  const [cards, setCards] = useState([]);

  useEffect(() => {
  
    axios
      .get('http://localhost:8080/dashboards/get-cards-With-Filter', { params: { timeStamp: null } })
      .then((response) => setCards(response.data))
      .catch((error) => console.error('Error fetching cards:', error));
  }, []);

  return (
    <div className="dashboard-grid">
      {cards.map((card, index) => (
        <div key={index} className="stat-card">
          <div className="card-header">
            <div className="card-title" style={{color: 'black'}}>{card.title}</div>
            <div className="card-icon">
              <i className={card.icon}></i>
            </div>
          </div>
          <div className="stat-value">{card.value}</div>
          <div className={`stat-difference ${card.trend}`}>
            <i className={`fas fa-arrow-${card.trend === 'up' ? 'up' : 'down'}`}></i>
            <span>{card.trendValue} from last month</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
