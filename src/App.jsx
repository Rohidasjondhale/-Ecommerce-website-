
import React from "react";

import { Switch, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import FetchData from "./FetchData";

import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  return (
    <CartProvider>

      <Header />

      <Switch>
        <Route path="/" exact component={Home} />

        <Route path="/store" component={ProductList} />

        <Route path="/about" component={About} />

        <Route path="/contact-us" component={ContactUs} />

        <Route path="/cart" component={Cart} />
      </Switch>

      <Footer />

      <FetchData />

    </CartProvider>
  );
}

export default App;
