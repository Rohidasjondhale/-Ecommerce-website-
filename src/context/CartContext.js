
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

  // Check the saved token when the application starts
  useEffect(function () {
    async function checkToken() {
      const savedToken = localStorage.getItem("token");
      const expiryTime = localStorage.getItem("tokenExpiry");

      // No token or no expiry time
      if (!savedToken || !expiryTime) {
        localStorage.removeItem("token");
        localStorage.removeItem("tokenExpiry");
        setIsCheckingAuth(false);
        return;
      }

      // Check whether 5 minutes have passed
      if (Date.now() >= Number(expiryTime)) {
        localStorage.removeItem("token");
        localStorage.removeItem("tokenExpiry");
        setIsCheckingAuth(false);
        return;
      }

      try {
        const response = await fetch(
          "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" +
            firebaseApiKey,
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
          setTokenState(savedToken);
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("tokenExpiry");
          setTokenState(null);
        }
      } catch (error) {
        console.log("Token validation failed:", error.message);
        setTokenState(null);
      } finally {
        setIsCheckingAuth(false);
      }
    }

    checkToken();
  }, []);

  // Save token and set its expiry time
  function setToken(newToken) {
    if (newToken) {
      localStorage.setItem("token", newToken);

      // Do not reset the timer when the token is updated
      // during a password change.
      let expiryTime = localStorage.getItem("tokenExpiry");

      if (!expiryTime || Date.now() >= Number(expiryTime)) {
        expiryTime = Date.now() + 5 * 60 * 1000;
        localStorage.setItem("tokenExpiry", expiryTime);
      }

      setTokenState(newToken);
    } else {
      logout();
    }
  }

  // Logout and clear saved data
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("tokenExpiry");
    setTokenState(null);
  }

  // Automatically logout after 5 minutes
  useEffect(function () {
    const interval = setInterval(function () {
      const expiryTime = localStorage.getItem("tokenExpiry");

      if (expiryTime && Date.now() >= Number(expiryTime)) {
        logout();
      }
    }, 1000);

    return function () {
      clearInterval(interval);
    };
  }, []);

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
