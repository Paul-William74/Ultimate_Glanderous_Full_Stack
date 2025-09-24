// components/TransactionsTable.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../../public/styles/TransactionTable.scss';

const TransactionTable = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:8080/dashboards/get-recent-transactions')
      .then((response) => setTransactions(response.data))
      .catch((error) => console.error('Error fetching transactions:', error));
  }, []);

  return (
    <div className="card card-full">
      <h3>Recent Transactions</h3>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length > 0 ? (
              transactions.map((tx, index) => (
                <tr key={index}>
                  <td>{tx.id}</td>
                  <td>{tx.customer}</td>
                  <td>{tx.date}</td>
                  <td>{tx.amount}</td>
                  <td>
                    <span className={`status status-${tx.status.toLowerCase()}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>
                  No recent transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
