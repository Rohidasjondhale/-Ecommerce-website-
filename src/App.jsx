
import React, { useState } from "react";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  const [showCart, setShowCart] = useState(false);

  function handleCartClick() {
    setShowCart(!showCart);
  }

  return (
    <CartProvider>
      <Header onCartClick={handleCartClick} />

      {showCart ? (
        <Cart />
      ) : (
        <ProductList />
      )}

      <Footer />
    </CartProvider>
  );
}

export default App;
