
import React, { useContext, useState } from "react";

import {
  Container,
  Card,
  Form,
  Button,
  Alert
} from "react-bootstrap";

import { Redirect, useHistory } from "react-router-dom";

import CartContext from "../context/CartContext";
import firebaseApiKey from "../firebase";

function Profile() {
  const cartCtx = useContext(CartContext);
  const history = useHistory();

  const [newPassword, setNewPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleLogout() {
    cartCtx.logout();
    history.push("/login");
  }

  async function handleChangePassword(event) {
    event.preventDefault();

    setSuccess("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "https://identitytoolkit.googleapis.com/v1/accounts:update?key=" + firebaseApiKey,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            idToken: cartCtx.token,
            password: newPassword,
            returnSecureToken: true
          })
        }
      );

      const data = await response.json();

      console.log("Firebase response:", data);

      if (!response.ok) {
        throw new Error(data.error.message);
      }

      if (!data.idToken) {
        throw new Error("Firebase did not return a new token.");
      }

      // Update token in Context and Local Storage
      cartCtx.setToken(data.idToken);

      setSuccess("Password updated successfully!");
      setNewPassword("");

      console.log("Password updated successfully");

    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  if (cartCtx.isCheckingAuth) {
  return (
    <Container className="my-5 text-center">
      <h4>Checking authentication...</h4>
    </Container>
  );
}

if (!cartCtx.token) {
  return <Redirect to="/login" />;
}

  return (
    <Container className="my-5">
      <Card className="p-4 mx-auto" style={{ maxWidth: "450px" }}>
        <h2 className="text-center mb-4">My Profile</h2>

        <h5 className="mb-3">Update Your Password</h5>

        <Form onSubmit={handleChangePassword}>
          <Form.Group className="mb-3">
            <Form.Label>New Password</Form.Label>

            <Form.Control
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={function(event) {
                setNewPassword(event.target.value);
              }}
              minLength={6}
              required
            />
          </Form.Group>

          <Button
            type="submit"
            className="w-100"
            disabled={isLoading}
          >
            {isLoading ? "Updating..." : "Update Password"}
          </Button>

          {success && (
            <Alert variant="success" className="mt-3">
              {success}
            </Alert>
          )}

          {error && (
            <Alert variant="danger" className="mt-3">
              {error}
            </Alert>
          )}
        </Form>

        <Button
          variant="danger"
          className="w-100 mt-3"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Card>
    </Container>
  );
}

export default Profile;
