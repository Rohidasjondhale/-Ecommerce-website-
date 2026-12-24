
import React from "react";
import {
  Container,
  Row,
  Col,
  Button
} from "react-bootstrap";

const tourDetails = [
  {
    date: "JUL 16",
    city: "DETROIT, MI",
    venue: "DTE ENERGY MUSIC THEATRE"
  },
  {
    date: "JUL 19",
    city: "TORONTO, ON",
    venue: "BUDWEISER STAGE"
  },
  {
    date: "JUL 22",
    city: "BRISTOW, VA",
    venue: "JIGGY LUBE LIVE"
  },
  {
    date: "JUL 29",
    city: "PHOENIX, AZ",
    venue: "AK-CHIN PAVILION"
  },
  {
    date: "AUG 2",
    city: "LAS VEGAS, NV",
    venue: "T-MOBILE ARENA"
  },
  {
    date: "AUG 7",
    city: "CONCORD, CA",
    venue: "CONCORD PAVILION"
  }
];

function Home() {
  return (
    <>
      <div className="home-header">
        <h1>The Generics</h1>

        <Button
          variant="outline-light"
          size="lg"
          className="album-button"
        >
          Get our Latest Album ▶
        </Button>
      </div>

      <Container className="my-5">
        <h2 className="text-center mb-4">TOURS</h2>

        <div className="tour-container">

          {tourDetails.map(function (tour, index) {
            return (
              <Row
                key={index}
                className="tour-row align-items-center py-3"
              >

                <Col xs={3} md={2}>
                  <strong>{tour.date}</strong>
                </Col>

                <Col xs={3} md={2}>
                  {tour.city}
                </Col>

                <Col xs={4} md={5}>
                  {tour.venue}
                </Col>

                <Col xs={2} md={3}>
                  <Button
                    variant="info"
                    size="sm"
                    className="ticket-button"
                  >
                    BUY TICKETS
                  </Button>
                </Col>

              </Row>
            );
          })}

        </div>
      </Container>
    </>
  );
}

export default Home;
