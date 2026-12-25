
import React from "react";
import { Switch, Route } from "react-router-dom";

import Profile from "./components/Profile";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Header from "./components/Header";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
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
        <Route path="/store" exact component={ProductList} />
        <Route
          path="/products/:productId"
          component={ProductDetails}
        />
        <Route path="/about" component={About} />
        <Route path="/contact-us" component={ContactUs} />
        <Route path="/cart" component={Cart} />
        <Route path="/login" exact component={Login} />
        <Route path="/signup" exact component={Signup} />
        <Route path="/profile" component={Profile} />
        <Route path="/movies" component={FetchData} />
      </Switch>

      <Footer />
      {/* <FetchData /> */}
    </CartProvider>
  );
}

export default App;
