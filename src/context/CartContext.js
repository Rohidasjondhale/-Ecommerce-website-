
import React, { createContext, useState, useEffect } from "react";
import firebaseApiKey from "../firebase";

const CartContext = createContext({
  cartItems: [],
  totalItems: 0,
  addItem: function () {},
  removeItem: function () {},
  loadCart: function () {},
  token: null,
  email: null,
  setToken: function () {},
  logout: function () {},
  isCheckingAuth: true
});

const API_URL = "https://6b2fbc15042ffe1cab2fe7b1.mockapi.io/cart";

export function CartProvider(props) {
  const [cartItems, setCartItems] = useState([]);
  const [token, setTokenState] = useState(null);
  const [email, setEmail] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Validate Firebase token when application starts
  useEffect(function () {
    async function checkToken() {
      const savedToken = localStorage.getItem("token");
      const expiryTime = localStorage.getItem("tokenExpiry");

      if (!savedToken || !expiryTime) {
        logout();
        setIsCheckingAuth(false);
        return;
      }

      if (Date.now() >= Number(expiryTime)) {
        logout();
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
          const userEmail = data.users[0].email;

          setTokenState(savedToken);
          setEmail(userEmail);
          localStorage.setItem("email", userEmail);
        } else {
          logout();
        }
      } catch (error) {
        console.log("Token validation failed:", error.message);
        logout();
      } finally {
        setIsCheckingAuth(false);
      }
    }

    checkToken();
  }, []);

  // Save token and email after login
  function setToken(newToken, userEmail) {
    if (newToken) {
      localStorage.setItem("token", newToken);
      localStorage.setItem("email", userEmail);

      const expiryTime = Date.now() + 5 * 60 * 1000;

      localStorage.setItem("tokenExpiry", expiryTime);

      setTokenState(newToken);
      setEmail(userEmail);
    } else {
      logout();
    }
  }

  // Logout user
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("tokenExpiry");
    localStorage.removeItem("email");

    setTokenState(null);
    setEmail(null);
    setCartItems([]);
  }

  // Automatic logout after five minutes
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

  // Load only the logged-in user's cart
  async function loadCart() {
    if (!email) {
      setCartItems([]);
      return;
    }

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load cart");
      }

      const data = await response.json();

      const userItems = data.filter(function (item) {
        return item.userEmail === email;
      });

      setCartItems(userItems);
    } catch (error) {
      console.log("Load cart error:", error.message);
      throw error;
    }
  }

  // Add product to MockAPI cart
  async function addItem(product) {
    if (!email) {
      alert("Please login first!");
      return;
    }

    try {
      // Get all cart items
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to check existing cart");
      }

      const allItems = await response.json();

      // Get only the logged-in user's cart items
      const existingItems = allItems.filter(function (item) {
        return item.userEmail === email;
      });

      const existingItem = existingItems.find(function (item) {
        return item.productId === String(product.id);
      });

      if (existingItem) {
        // Increase quantity if product already exists
        const updateResponse = await fetch(
          API_URL + "/" + existingItem.id,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              userEmail: email,
              productId: String(product.id),
              title: product.title,
              price: product.price,
              imageUrl: product.imageUrl,
              quantity: Number(existingItem.quantity) + 1
            })
          }
        );

        if (!updateResponse.ok) {
          throw new Error("Unable to update cart item");
        }
      } else {
        // Create a new cart record
        const addResponse = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            userEmail: email,
            productId: String(product.id),
            title: product.title,
            price: product.price,
            imageUrl: product.imageUrl,
            quantity: 1
          })
        });

        if (!addResponse.ok) {
          throw new Error("Unable to add product");
        }
      }

      await loadCart();

      alert("Product added to cart!");
    } catch (error) {
      console.log("Add to cart error:", error.message);
      alert("Unable to add product. Please try again.");
    }
  }

  // Remove product from MockAPI
  async function removeItem(itemId) {
    try {
      const response = await fetch(API_URL + "/" + itemId, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to remove product");
      }

      await loadCart();
    } catch (error) {
      console.log("Remove cart error:", error.message);
      alert("Unable to remove product.");
    }
  }

  const totalItems = cartItems.reduce(function (total, item) {
    return total + Number(item.quantity);
  }, 0);

  const contextValue = {
    cartItems: cartItems,
    totalItems: totalItems,
    addItem: addItem,
    removeItem: removeItem,
    loadCart: loadCart,
    token: token,
    email: email,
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
