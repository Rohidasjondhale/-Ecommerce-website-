
import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Button, Image, Spinner } from "react-bootstrap";
import CartContext from "../context/CartContext";

function Cart() {
  const cartCtx = useContext(CartContext);
  const [isLoading, setIsLoading] = useState(true);

  // Load user's cart when Cart page opens
  useEffect(function () {
    async function getCart() {
      try {
        await cartCtx.loadCart();
      } catch (error) {
        console.log("Cart loading failed:", error.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (cartCtx.email) {
      getCart();
    } else {
      setIsLoading(false);
    }
  }, [cartCtx.email]);

  // Calculate total amount
  const totalAmount = cartCtx.cartItems.reduce(
    function (total, item) {
      return total + Number(item.price) * Number(item.quantity);
    },
    0
  );

  if (isLoading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" />
        <p className="mt-2">Loading your cart...</p>
      </Container>
    );
  }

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
              key={item.id}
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

              <Col xs={2}>₹{item.price}</Col>

              <Col xs={2}>{item.quantity}</Col>

              <Col xs={3}>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={function () {
                    cartCtx.removeItem(item.id);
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
