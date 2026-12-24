
import React from "react";

import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import About from "./components/About";
import Footer from "./components/Footer";
import FetchData from "./FetchData";

import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  return (
    <CartProvider>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/store" element={<ProductList />} />

        <Route path="/about" element={<About />} />

        <Route path="/cart" element={<Cart />} />

      </Routes>

      <Footer />
      <FetchData />

    </CartProvider>
  );
}

export default App;
