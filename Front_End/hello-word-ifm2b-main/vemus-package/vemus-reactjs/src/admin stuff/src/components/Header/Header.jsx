// components/Header.js
import React from 'react';
import '../../../public/styles/Header.scss';


const Header = ({ user }) => {
  // Default values if user data is not available
  const userName = user ? `${user.firstName} ${user.lastName}` : 'Admin User';
  
 
  return (
    <div className="header">
      <div className="search-bar">
        {/* <i className="fas fa-search"></i> */}
        {/* <input type="text" placeholder="Search..." /> */}
      </div>
      
      <div className="user-actions">

        
        <div className="user-profile">
          {/* Show user initials if no avatar image is available */}

          <img 
            src="https://tse3.mm.bing.net/th/id/OIP.3e64-xHGfPQaO4kDDx1zLAAAAA?pid=ImgDet&w=184&h=184&c=7&dpr=1,3&o=7&rm=3" 
            alt="User Avatar" 
            className="user-avatar" 
          />
          <div className="user-info">
<div className="user-name" style={{ color: "black" }}>
  {userName}
</div>

            <div className="user-role">Administrator</div>
          </div>


          

        </div>
      </div>
    </div>
  );
};

export default Header;
