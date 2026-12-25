
import React, { useContext } from "react";

import {
  Navbar,
  Nav,
  Container
} from "react-bootstrap";

import { NavLink, useHistory } from "react-router-dom";

import CartContext from "../context/CartContext";

function Header() {
  const cartCtx = useContext(CartContext);
  const history = useHistory();

  function handleLogout() {
    cartCtx.logout();
    history.push("/login");
  }

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          The Generics
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">

            {!cartCtx.token && (
              <Nav.Link as={NavLink} to="/login">
                Login
              </Nav.Link>
            )}

            {cartCtx.token && (
              <>
                <Nav.Link as={NavLink} to="/" exact>
                  Home
                </Nav.Link>

                <Nav.Link as={NavLink} to="/store">
                  Store
                </Nav.Link>

                <Nav.Link as={NavLink} to="/about">
                  About
                </Nav.Link>

                <Nav.Link as={NavLink} to="/contact-us">
                  Contact Us
                </Nav.Link>

                <Nav.Link as={NavLink} to="/cart">
                  🛒 Cart ({cartCtx.totalItems})
                </Nav.Link>

                <Nav.Link as={NavLink} to="/profile">
                  Profile
                </Nav.Link>

                <Nav.Link onClick={handleLogout}>
                  Logout
                </Nav.Link>
              </>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
