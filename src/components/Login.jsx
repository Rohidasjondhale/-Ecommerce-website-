
import React, { useState, useContext } from "react";

import {
  Container,
  Card,
  Form,
  Button,
  Alert,
  Spinner
} from "react-bootstrap";

import firebaseApiKey from "../firebase";
import CartContext from "../context/CartContext";

function Login() {
  const cartCtx = useContext(CartContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      if (!firebaseApiKey) {
        throw new Error("Firebase API key is missing.");
      }

      const response = await fetch(
        "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + firebaseApiKey,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email,
            password: password,
            returnSecureToken: true
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error.message);
      }

      // Store token in Context and Local Storage
      cartCtx.setToken(data.idToken);

      console.log("Firebase Token:", data.idToken);

      setSuccess("Login successful!");
      setPassword("");

    } catch (error) {
      setError("Authentication failed: " + error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container className="my-5">
      <Card className="p-4 mx-auto" style={{ maxWidth: "450px" }}>
        <h2 className="text-center mb-4">Login</h2>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={function(event) {
                setEmail(event.target.value);
              }}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={function(event) {
                setPassword(event.target.value);
              }}
              required
            />
          </Form.Group>

          <Button
            type="submit"
            className="w-100"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Spinner size="sm" animation="border" className="me-2" />
                Logging In...
              </>
            ) : "Login"}
          </Button>

          {error && (
            <Alert variant="danger" className="mt-3">
              {error}
            </Alert>
          )}

          {success && (
            <Alert variant="success" className="mt-3">
              {success}
            </Alert>
          )}
        </Form>
      </Card>
    </Container>
  );
}

export default Login;
