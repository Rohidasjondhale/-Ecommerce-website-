
import React, { useContext } from "react";

import {
  Container,
  Row,
  Col,
  Card,
  Button
} from "react-bootstrap";

import CartContext from "../context/CartContext";

const productsArr = [
  {
    title: "Colors",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%201.png"
  },
  {
    title: "Black and white Colors",
    price: 50,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%202.png"
  },
  {
    title: "Yellow and Black Colors",
    price: 70,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%203.png"
  },
  {
    title: "Blue Color",
    price: 100,
    imageUrl: "https://prasadyash2411.github.io/ecom-website/img/Album%204.png"
  }
];

function ProductList() {

  const cartCtx = useContext(CartContext);

  function addToCart(product) {
    cartCtx.addItem(product);
  }

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Products</h2>

      <Row>
        {productsArr.map(function (product, index) {
          return (
            <Col md={6} lg={6} key={index} className="mb-4">

              <Card className="product-card h-100">

                <Card.Img
                  variant="top"
                  src={product.imageUrl}
                  className="product-image"
                />

                <Card.Body className="d-flex justify-content-between align-items-center">

                  <div>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>₹{product.price}</Card.Text>
                  </div>

                  <Button
                    variant="primary"
                    onClick={function () {
                      addToCart(product);
                    }}
                  >
                    ADD TO CART
                  </Button>

                </Card.Body>

              </Card>

            </Col>
          );
        })}
      </Row>
    </Container>
  );
}

export default ProductList;
