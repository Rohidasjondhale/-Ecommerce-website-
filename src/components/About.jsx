
import React from "react";
import { Container, Image } from "react-bootstrap";

function About() {
  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">About Us</h1>

      <div className="about-content">

        <Image
          src="https://prasadyash2411.github.io/ecom-website/img/BandMembers.png"
          roundedCircle
          className="about-image"
        />

        <p>
          The Generics is a music store where you can find
          different albums and music collections.

          We believe music brings people together and makes
          every moment special.

          Our goal is to provide a great shopping experience
          for music lovers.
        </p>

        <p>
          We offer different collections of albums at
          affordable prices. Explore our store and discover
          your favourite music collections.
        </p>

      </div>
    </Container>
  );
}

export default About;
