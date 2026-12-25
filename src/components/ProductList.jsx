import React, { useContext } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import CartContext from "../context/CartContext";
import { productsArr } from "../products";

function ProductList() {
  const cartCtx = useContext(CartContext);
  const history = useHistory();

  function addToCart(product) {
    cartCtx.addItem(product);
  }

  function showProductDetails(productId) {
    history.push("/products/" + productId);
  }

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Products</h2>

      <Row>
        {productsArr.map(function (product) {
          return (
            <Col md={6} lg={6} key={product.id} className="mb-4">
              <Card className="product-card h-100">
                <Card.Img
                  variant="top"
                  src={product.imageUrl}
                  className="product-image"
                  style={{ cursor: "pointer" }}
                  onClick={function () {
                    showProductDetails(product.id);
                  }}
                />

                <Card.Body className="d-flex justify-content-between align-items-center">
                  <div>
                    <Card.Title
                      style={{ cursor: "pointer" }}
                      onClick={function () {
                        showProductDetails(product.id);
                      }}
                    >
                      {product.title}
                    </Card.Title>

                    <Card.Text>₹{product.price}</Card.Text>

                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={function () {
                        showProductDetails(product.id);
                      }}
                    >
                      VIEW DETAILS
                    </Button>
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