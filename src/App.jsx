
import React from "react";
import { Switch, Route, useLocation } from "react-router-dom";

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

function AppContent() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname === "/profile";

  return (
    <>
      {!isAuthPage && <Header />}

      <Switch>
        <Route path="/" exact>
  <Home />
  <FetchData />
</Route>
        <Route path="/store" exact component={ProductList} />
        <Route path="/products/:productId" component={ProductDetails} />
        <Route path="/about" component={About} />
        <Route path="/contact-us" component={ContactUs} />
        <Route path="/cart" component={Cart} />
        <Route path="/login" exact component={Login} />
        <Route path="/signup" exact component={Signup} />
        <Route path="/profile" exact component={Profile} />
        <Route path="/movies" component={FetchData} />
      </Switch>

      {!isAuthPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
