
import React, { createContext, useState } from "react";

const CartContext = createContext({
  cartItems: [],
  totalItems: 0,
  addItem: function () {},
  removeItem: function () {},
  token: null,
  setToken: function () {},
  logout: function () {}
});

export function CartProvider(props) {
  const [cartItems, setCartItems] = useState([]);

  // Load token from Local Storage when the app starts
  const [token, setTokenState] = useState(function () {
    return localStorage.getItem("token");
  });

  // Save or remove token
  function setToken(newToken) {
    if (newToken) {
      localStorage.setItem("token", newToken);
    } else {
      localStorage.removeItem("token");
    }

    setTokenState(newToken);
  }

  // Logout function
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
    logout: logout
  };

  return (
    <CartContext.Provider value={contextValue}>
      {props.children}
    </CartContext.Provider>
  );
}

export default CartContext;
