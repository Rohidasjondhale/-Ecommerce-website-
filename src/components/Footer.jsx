
import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-info text-white py-4 mt-5">
      <Container className="d-flex justify-content-between align-items-center">

        <h2 className="mb-0">The Generics</h2>

        <div>
          <a href="https://www.youtube.com/" className="text-white mx-2">
            YouTube
          </a>

          <a href="https://spotify.com/" className="text-white mx-2">
            Spotify
          </a>

          <a href="https://facebook.com/" className="text-white mx-2">
            Facebook
          </a>
        </div>

      </Container>
    </footer>
  );
}

export default Footer;
