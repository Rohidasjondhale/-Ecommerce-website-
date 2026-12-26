
import React, { useContext } from "react";
import {
  Switch,
  Route,
  Redirect,
  useLocation
} from "react-router-dom";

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
import CartContext from "./context/CartContext";

import "./App.css";

// Protect pages from users who are not logged in
function PrivateRoute(props) {
  const cartCtx = useContext(CartContext);

  return (
    <Route
      path={props.path}
      exact={props.exact}
      render={function (routeProps) {
        if (cartCtx.isCheckingAuth) {
          return <h3 className="text-center mt-5">Checking login...</h3>;
        }

        if (cartCtx.token) {
          return <props.component {...routeProps} />;
        }

        return <Redirect to="/login" />;
      }}
    />
  );
}

function AppContent() {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login";

  return (
    <>
      {!isAuthPage && <Header />}

      <Switch>
        <Route path="/" exact>
          <Home />
          <FetchData />
        </Route>

        <PrivateRoute
          path="/store"
          exact
          component={ProductList}
        />

        <PrivateRoute
          path="/products/:productId"
          component={ProductDetails}
        />

        <Route path="/about" component={About} />
        <Route path="/contact-us" component={ContactUs} />
        <Route path="/login" exact component={Login} />
        <Route path="/signup" exact component={Signup} />

        <PrivateRoute
          path="/cart"
          exact
          component={Cart}
        />

        <Route path="/profile" exact component={Profile} />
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
