
import React, { useContext } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { useHistory, Redirect } from "react-router-dom";

import CartContext from "../context/CartContext";

function Profile() {
  const cartCtx = useContext(CartContext);
  const history = useHistory();

  function handleLogout() {
    cartCtx.logout();
    history.push("/login");
  }

  if (!cartCtx.token) {
    return <Redirect to="/login" />;
  }

  return (
    <Container className="my-5">
      <Card className="p-4 mx-auto text-center" style={{ maxWidth: "450px" }}>
        <h2>My Profile</h2>

        <p className="mt-3">
          You are successfully logged in!
        </p>

        <Button onClick={handleLogout} variant="danger">
          Logout
        </Button>
      </Card>
    </Container>
  );
}

export default Profile;
