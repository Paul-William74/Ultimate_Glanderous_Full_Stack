

// components/Dashboard/Dashboard.js
import React from 'react';
import StatsGrid from '../StatsGrid/StatsGrid';
import JewelrySales from '../ChartsTables/JewelrySales';
import TransactionTable from '../TransactionTable/TransactionTable';
import Footer from '../Footer/Footer';


const Dashboard = () => {
  return (
    <>
      <div className="dashboard-app">
        <StatsGrid />
        <JewelrySales />
        <TransactionTable />
        <Footer />
      </div>
    </>
  );
};

export default Dashboard;