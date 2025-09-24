import { allProducts } from "@/data/products";
import React, { useEffect } from "react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const dataContext = React.createContext();
export const useContextElement = () => {
  return useContext(dataContext);
};

export default function Context({ children }) {
  const [cartProducts, setCartProducts] = useState([]);
  const [wishList, setWishList] = useState([]); // Start with empty array
  const [compareItem, setCompareItem] = useState([1, 2, 3, 4]);
  const [quickViewItem, setQuickViewItem] = useState(allProducts[0]);
  const [quickAddItem, setQuickAddItem] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);

  
  const navigate = useNavigate();
  // Calculate total price whenever cart products change
  useEffect(() => {
    const subtotal = cartProducts.reduce((accumulator, product) => {
      return accumulator + product.quantity * product.price;
    }, 0);
    setTotalPrice(subtotal);
  }, [cartProducts]);

  // Fetch wishlist from backend on component mount
  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        setIsWishlistLoading(true);
        const customerId = JSON.parse(localStorage.getItem('customerId'));
        
        const response = await fetch(`http://localhost:8080/wishlist/get-customer-list/${customerId.id}`);
        
        if (response.ok) {
          const wishlistData = await response.json();
          // Extract productPriceIds from the wishlist data
          const productIds = wishlistData.map(item => item.productPriceId);
          setWishList(productIds);
        }
      } catch (error) {
        console.error("Failed to fetch wishlist:", error);
      } finally {
        setIsWishlistLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const isAddedToCartProducts = (id) => {
    if (cartProducts.filter((elm) => elm.id == id)[0]) {
      return true;
    }
    return false;
  };

  const addProductToCart = (id, qty, isModal = true) => {
    if (!isAddedToCartProducts(id)) {
      const item = {
        ...allProducts.filter((elm) => elm.id == id)[0],
        quantity: qty ? qty : 1,
      };
      setCartProducts((pre) => [...pre, item]);
      if (isModal) {
        // openCartModal();
      }
    }
  };

  const updateQuantity = (id, qty) => {
    if (isAddedToCartProducts(id) && qty >= 1) {
      let item = cartProducts.filter((elm) => elm.id == id)[0];
      let items = [...cartProducts];
      const itemIndex = items.indexOf(item);

      item.quantity = qty / 1;
      items[itemIndex] = item;
      setCartProducts(items);
    }
  };

  // Updated addToWishlist to call backend API
  const addToWishlist = async (productPriceId) => {
    try {
      // Optimistic UI update - add to frontend immediately
      setWishList(prev => [...prev, productPriceId]);
      
      const customerId = JSON.parse(localStorage.getItem('customerId'));
      
      const response = await fetch(`http://localhost:8080/wishlist/add-to-wishlist/${customerId.id}/${productPriceId}`, {
        method: 'POST'
      });
      
      if (!response.ok) {
        // Revert optimistic update if API call fails
        setWishList(prev => prev.filter(id => id !== productPriceId));
        throw new Error('Failed to add to wishlist');
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
    }
  };

  // Updated removeFromWishlist to call backend API
  const removeFromWishlist = async (productPriceId) => {
    try {
      // Optimistic UI update - remove from frontend immediately
      setWishList(prev => prev.filter(id => id !== productPriceId));
      
      // First get the wishlist item ID from the backend
      const customerId = JSON.parse(localStorage.getItem('customerId'));
      const response = await fetch(`http://localhost:8080/wishlist/get-customer-list/${customerId.id}`);
      
      if (response.ok) {
        const wishlistData = await response.json();
        const itemToRemove = wishlistData.find(item => item.productPriceId === productPriceId);
        
        if (itemToRemove) {
          // Call remove API
          const removeResponse = await fetch(`http://localhost:8080/wishlist/remove-item/${itemToRemove.id}`, {
            method: 'POST'
          });
          
          if (!removeResponse.ok) {
            // Revert optimistic update if API call fails
            setWishList(prev => [...prev, productPriceId]);
            throw new Error('Failed to remove from wishlist');
          }
        }
      }
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };

  const addToCompareItem = (id) => {
    if (!compareItem.includes(id)) {
      setCompareItem((pre) => [...pre, id]);
      //navigate('/compare');
    }

  };

  const removeFromCompareItem = (id) => {
    if (compareItem.includes(id)) {
      setCompareItem((pre) => [...pre.filter((elm) => elm != id)]);
    }
  };

  const isAddedtoWishlist = (id) => {
    return wishList.includes(id);
  };

  const isAddedtoCompareItem = (id) => {
    if (compareItem.includes(id)) {
      return true;
    }
    return false;
  };


  // Load cart and wishlist from localStorage on component mount
  useEffect(() => {
    const cartItems = JSON.parse(localStorage.getItem("cartList"));
    if (cartItems?.length) {
      setCartProducts(cartItems);
    }
    
    const wishlistItems = JSON.parse(localStorage.getItem("wishlist"));
    if (wishlistItems?.length) {
      setWishList(wishlistItems);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartList", JSON.stringify(cartProducts));
  }, [cartProducts]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishList));
  }, [wishList]);

  const contextElement = {
    cartProducts,
    setCartProducts,
    totalPrice,
    addProductToCart,
    isAddedToCartProducts,
    removeFromWishlist,
    addToWishlist,
    isAddedtoWishlist,
    quickViewItem,
    wishList,
    setQuickViewItem,
    quickAddItem,
    setQuickAddItem,
    addToCompareItem,
    isAddedtoCompareItem,
    removeFromCompareItem,
    compareItem,
    setCompareItem,
    updateQuantity,
    isWishlistLoading
  };

  
  return (
    <dataContext.Provider value={contextElement}>
      {children}
    </dataContext.Provider>
  );
}
