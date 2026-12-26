
import React, { createContext, useState, useEffect } from "react";

import firebaseApiKey from "../firebase";

const CartContext = createContext({
  cartItems: [],
  totalItems: 0,
  addItem: function () {},
  removeItem: function () {},
  token: null,
  setToken: function () {},
  logout: function () {},
  isCheckingAuth: true
});

export function CartProvider(props) {
  const [cartItems, setCartItems] = useState([]);

  const [token, setTokenState] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Validate saved token when the application starts
  useEffect(function () {
    async function checkToken() {
      const savedToken = localStorage.getItem("token");

      if (!savedToken) {
        setIsCheckingAuth(false);
        return;
      }

      try {
        const response = await fetch(
          "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseApiKey,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              idToken: savedToken
            })
          }
        );

        const data = await response.json();

        if (response.ok && data.users && data.users.length > 0) {
          // Token is valid
          setTokenState(savedToken);
          console.log("Token is valid");
        } else {
          // Token is invalid or expired
          localStorage.removeItem("token");
          setTokenState(null);
          console.log("Token is invalid. Please login again.");
        }

      } catch (error) {
        console.log("Token validation failed:", error.message);

        // Do not trust an unvalidated token.
        // Keep the saved token so validation can be retried later.
        setTokenState(null);
      } finally {
        setIsCheckingAuth(false);
      }
    }

    checkToken();
  }, []);

  // Save token in Context and Local Storage
  function setToken(newToken) {
    if (newToken) {
      localStorage.setItem("token", newToken);
    } else {
      localStorage.removeItem("token");
    }

    setTokenState(newToken);
  }

  // Logout
  function logout() {
    setToken(null);
  }

  function addItem(product) {
    const existingItem = cartItems.find(function (item) {
      return item.title === product.title;
    });

    if (existingItem) {
      const updatedCart = cartItems.map(function (item) {
        if (item.title === product.title) {
          return {
            ...item,
            quantity: item.quantity + 1
          };
        }

        return item;
      });

      setCartItems(updatedCart);
    } else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1
        }
      ]);
    }
  }

  function removeItem(title) {
    const updatedCart = cartItems.filter(function (item) {
      return item.title !== title;
    });

    setCartItems(updatedCart);
  }

  const totalItems = cartItems.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  const contextValue = {
    cartItems: cartItems,
    totalItems: totalItems,
    addItem: addItem,
    removeItem: removeItem,
    token: token,
    setToken: setToken,
    logout: logout,
    isCheckingAuth: isCheckingAuth
  };

  return (
    <CartContext.Provider value={contextValue}>
      {props.children}
    </CartContext.Provider>
  );
}

export default CartContext;
