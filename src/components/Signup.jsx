
import React, { useState } from "react";

import {
  Container,
  Card,
  Form,
  Button,
  Alert,
  Spinner
} from "react-bootstrap";

import { Link } from "react-router-dom";

import firebaseApiKey from "../firebase";

function Signup() {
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
        throw new Error("Firebase API key is missing. Check your .env file.");
      }

      const response = await fetch(
        "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + firebaseApiKey,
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

      setSuccess("Account created successfully! You can now login.");

      setEmail("");
      setPassword("");

    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <Container>
        <Card className="auth-card">
          <div className="auth-heading">
            <h2>Create Your Account</h2>
            <p>Join The Generics and start shopping.</p>
          </div>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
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
                placeholder="Create a password"
                value={password}
                onChange={function(event) {
                  setPassword(event.target.value);
                }}
                minLength={6}
                required
              />
              <Form.Text className="text-muted">
                Password must contain at least 6 characters.
              </Form.Text>
            </Form.Group>

            <Button
              type="submit"
              className="auth-button w-100"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Spinner size="sm" animation="border" className="me-2" />
                  Creating Account...
                </>
              ) : "Create Account"}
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
            <span>Already have an account?</span>
          </div>

          <Link to="/login" className="create-user-button">
            Login
          </Link>

          <p className="auth-bottom-text">
            Your account information is securely managed by Firebase.
          </p>
        </Card>
      </Container>
    </div>
  );
}

export default Signup;
