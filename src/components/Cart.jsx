
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Image
} from "react-bootstrap";

const cartElements = [
  {
    title: "Colors",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%201.png",
    quantity: 2,
  },
  {
    title: "Black and white Colors",
    price: 50,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%202.png",
    quantity: 3,
  },
  {
    title: "Yellow and Black Colors",
    price: 70,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%203.png",
    quantity: 1,
  },
];

function Cart() {
  const [cartItems, setCartItems] = useState(cartElements);

  function removeItem(index) {
    const updatedCart = cartItems.filter(function (item, i) {
      return i !== index;
    });

    setCartItems(updatedCart);
  }

  const totalAmount = cartItems.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">Your Cart</h1>

      <Row className="fw-bold border-bottom py-3">
        <Col xs={5}>ITEM</Col>
        <Col xs={2}>PRICE</Col>
        <Col xs={2}>QUANTITY</Col>
        <Col xs={3}>REMOVE</Col>
      </Row>

      {cartItems.length === 0 ? (
        <h4 className="text-center my-5">
          Your cart is empty!
        </h4>
      ) : (
        cartItems.map(function (item, index) {
          return (
            <Row
              key={index}
              className="align-items-center border-bottom py-3"
            >
              <Col xs={5}>
                <Image
                  src={item.imageUrl}
                  width="65"
                  height="65"
                  className="me-2"
                />
                <span>{item.title}</span>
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
                    removeItem(index);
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
