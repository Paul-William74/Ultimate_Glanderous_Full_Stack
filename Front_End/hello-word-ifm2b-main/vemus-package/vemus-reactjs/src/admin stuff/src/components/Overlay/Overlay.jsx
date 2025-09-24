// components/Overlay.js
import React from 'react';
import '../../../public/styles/Overlay.scss';

const Overlay = ({ isActive, closeSidebar }) => {
  return (
    <div className={`overlay ${isActive ? 'active' : ''}`} onClick={closeSidebar}></div>
  );
};

export default Overlay;