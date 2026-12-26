
import React, { useState, useContext } from "react";

import {
  Container,
  Card,
  Form,
  Button,
  Alert,
  Spinner
} from "react-bootstrap";

import { useHistory, Link } from "react-router-dom";

import firebaseApiKey from "../firebase";
import CartContext from "../context/CartContext";

function Login() {
  const cartCtx = useContext(CartContext);
  const history = useHistory();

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
        "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" +
          firebaseApiKey,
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

      cartCtx.setToken(data.idToken, data.email);

      setSuccess("Login successful!");
      setPassword("");

      history.push("/store");

    } catch (error) {
      setError("Authentication failed: " + error.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <Container>
        <Card className="auth-card">

          <div className="auth-icon">
            <span>G</span>
          </div>

          <div className="auth-heading">
            <h2>Welcome Back!</h2>
            <p>Login to continue shopping with The Generics.</p>
          </div>

          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-4">
              <Form.Label>Email Address</Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={function(event) {
                  setEmail(event.target.value);
                }}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>

              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={function(event) {
                  setPassword(event.target.value);
                }}
                required
              />
            </Form.Group>

            <Button
              type="submit"
              className="auth-button w-100"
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

          <div className="auth-divider">
            <span>Don't have an account?</span>
          </div>

          <Link to="/signup" className="create-user-button">
            Create New User
          </Link>

          <p className="auth-bottom-text">
            By continuing, you agree to our Terms and Privacy Policy.
          </p>

        </Card>
      </Container>
    </div>
  );
}

export default Login;
