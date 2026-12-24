
import React, { useContext } from "react";

import {
  Navbar,
  Nav,
  Container,
  Button
} from "react-bootstrap";

import CartContext from "../context/CartContext";

function Header(props) {

  const cartCtx = useContext(CartContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>

        <Navbar.Brand href="#">The Generics</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="ms-auto align-items-center">

            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">Store</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>

            <Button
              variant="outline-info"
              className="ms-3"
              onClick={props.onCartClick}
            >
              🛒 Cart ({cartCtx.totalItems})
            </Button>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Header;
