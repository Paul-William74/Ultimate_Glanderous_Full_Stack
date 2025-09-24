// components/Sidebar/Sidebar.js
import React from 'react';
import '../../../public/Styles/Sidebar.scss';

const Sidebar = ({ isActive, currentView, changeView, onLogout, isLoading, activeMaterial, product }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fas fa-home', label: 'Dashboard', category: 'Main' },
    { id: 'analytics', icon: 'fas fa-chart-line', label: 'Analytics', category: 'Main' },
    { id: 'orders', icon: 'fas fa-shopping-cart', label: 'Orders', category: 'Main' },
    { id: 'users', icon: 'fas fa-users', label: 'Users', category: 'Management' },
    { id: 'products', icon: 'fas fa-box', label: 'Products', category: 'Management' },
    { id: 'sales management', icon: 'fas fa-layer-group', label: 'Sales Management', category: 'Management' }
  ];

  const categories = [...new Set(menuItems.map(item => item.category))];

  return (
    <div className={`sidebar ${isActive ? 'active' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <i className="fas fa-cube"></i>
          <span style={{color:'black'}}>Glanderous<span>OS</span></span>
        </div>
      </div>

      <div className="sidebar-menu">
        {categories.map(category => (
          <div key={category}>
            <div className="menu-category" style={{color:'black'}}>{category}</div>
            {menuItems
              .filter(item => item.category === category)
              .map(item => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-bs-toggle=""
                  onClick={() => changeView(item.id)}
                  className={`tf-btn btn-fill-2  fw-medium animate-btn menu-item ${currentView === item.id ? 'active' : ''}`}
                  style={{width:"250px", height:"50px"}}
                >
                  <i className={item.icon}></i>
                  <span>{isLoading && currentView === item.id ? "Loading..." : item.label}</span>

                </a>
              ))
            }
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="menu-category" style={{color:'black'}}>Account</div>
        <a
          href="#logout"
          data-bs-toggle=""
          onClick={onLogout}
          className="tf-btn btn-fill-2  fw-medium animate-btn  menu-item"
        >
          <i className="fas fa-sign-out-alt"></i>
          <span>{isLoading ? "Logging out..." : "Logout"}</span>

        </a>
      </div>
    </div>
  );
};

export default Sidebar;


{/* <div className={`sidebar ${isActive ? 'active' : ''}`}>
      <div className="sidebar-header">
        <div className="logo">
          <i className="fas fa-cube"></i>
          <span style={{color:'black'}}>Glanderous<span>OS</span></span>
        </div>
      </div>

      <div className="sidebar-menu">
        {categories.map(category => (
          <div key={category}>
            <div className="menu-category" style={{color:'black'}}>{category}</div>
            {menuItems
              .filter(item => item.category === category)
              .map(item => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-bs-toggle=""
                  onClick={() => changeView(item.id)}
                  className={`tf-btn btn-fill-2  fw-medium animate-btn menu-item ${currentView === item.id ? 'active' : ''}`}
                  style={{width:"250px", height:"50px"}}
                >
                  <i className={item.icon}></i>
                  <span>{isLoading && currentView === item.id ? "Loading..." : item.label}</span>

                </a>
              ))
            }
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="menu-category" style={{color:'black'}}>Account</div>
        <a
          href="#logout"
          data-bs-toggle=""
          onClick={onLogout}
          className="tf-btn btn-fill-2  fw-medium animate-btn  menu-item"
        >
          <i className="fas fa-sign-out-alt"></i>
          <span>{isLoading ? "Logging out..." : "Logout"}</span>

        </a>
      </div>
    </div> */}