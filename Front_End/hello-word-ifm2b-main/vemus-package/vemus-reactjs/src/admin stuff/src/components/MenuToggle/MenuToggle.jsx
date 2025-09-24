// components/MenuToggle.js
import React from 'react';
import '../../../public/styles/MenuToggle.scss';

const MenuToggle = ({ toggleSidebar }) => {
  return (
    <div className="menu-toggle" onClick={toggleSidebar}>
      <i className="fas fa-bars"></i>
    </div>
  );
};


export default MenuToggle;