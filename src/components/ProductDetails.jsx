
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { productsArr } from "../products";

function ProductDetails() {
  const params = useParams();

  const product = productsArr.find(function (item) {
    return item.id === params.productId;
  });

  const [selectedImage, setSelectedImage] = useState(
    product ? product.imageUrl : ""
  );

  if (!product) {
    return (
      <Container className="my-5">
        <h2>Product not found!</h2>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Product Details</h2>

      <Row>
        <Col md={6}>
          <Card className="p-3">
            <img
              src={selectedImage}
              alt={product.title}
              className="img-fluid"
              style={{
                width: "100%",
                maxHeight: "400px",
                objectFit: "contain",
                cursor: "zoom-in"
              }}
              onClick={function (event) {
                if (event.target.style.transform === "scale(1.5)") {
                  event.target.style.transform = "scale(1)";
                } else {
                  event.target.style.transform = "scale(1.5)";
                }
              }}
            />

            <div className="d-flex justify-content-center gap-3 mt-3">
              {product.images.map(function (image, index) {
                return (
                  <img
                    key={index}
                    src={image}
                    alt="Product view"
                    onClick={function () {
                      setSelectedImage(image);
                    }}
                    style={{
                      width: "70px",
                      height: "70px",
                      objectFit: "contain",
                      border: "1px solid gray",
                      cursor: "pointer"
                    }}
                  />
                );
              })}
            </div>
          </Card>
        </Col>

        <Col md={6}>
          <h3>{product.title}</h3>
          <h4 className="text-success">₹{product.price}</h4>

          <Button variant="primary" className="mb-4">
            Product Information
          </Button>

          <h4>Customer Reviews</h4>

          <Card className="p-3 mb-3">
            <h5>⭐⭐⭐⭐⭐ Excellent Product</h5>
            <p>Very good product. I really like the quality.</p>
            <small>Customer: Rahul</small>
          </Card>

          <Card className="p-3">
            <h5>⭐⭐⭐⭐ Good Product</h5>
            <p>Nice product and good value for money.</p>
            <small>Customer: Amit</small>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default ProductDetails;
