
import React, { useContext } from "react";

import {
  Container,
  Row,
  Col,
  Button,
  Image
} from "react-bootstrap";

import CartContext from "../context/CartContext";

function Cart() {

  const cartCtx = useContext(CartContext);

  const totalAmount = cartCtx.cartItems.reduce(
    function (total, item) {
      return total + item.price * item.quantity;
    },
    0
  );

  return (
    <Container className="my-5">

      <h1 className="text-center mb-4">Your Cart</h1>

      <Row className="fw-bold border-bottom py-3">
        <Col xs={5}>ITEM</Col>
        <Col xs={2}>PRICE</Col>
        <Col xs={2}>QUANTITY</Col>
        <Col xs={3}>REMOVE</Col>
      </Row>

      {cartCtx.cartItems.length === 0 ? (

        <h4 className="text-center my-5">
          Your cart is empty!
        </h4>

      ) : (

        cartCtx.cartItems.map(function (item) {

          return (
            <Row
              key={item.title}
              className="align-items-center border-bottom py-3"
            >

              <Col xs={5}>
                <Image
                  src={item.imageUrl}
                  width="65"
                  height="65"
                  className="me-2"
                  style={{ objectFit: "contain" }}
                />

                {item.title}
              </Col>

              <Col xs={2}>
                ₹{item.price}
              </Col>

              <Col xs={2}>
                {item.quantity}
              </Col>

              <Col xs={3}>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={function () {
                    cartCtx.removeItem(item.title);
                  }}
                >
                  Remove
                </Button>
              </Col>

            </Row>
          );

        })

      )}

      <div className="text-end mt-4">
        <h4>Total: ₹{totalAmount}</h4>
      </div>

    </Container>
  );
}

export default Cart;
