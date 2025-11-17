import React, { Fragment } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Navbar,
  Nav,
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
} from "react-bootstrap";

// Importing React Fragment for wrapping multiple elements without adding extra DOM nodes
// Importing Bootstrap CSS for styling
// Importing React Bootstrap components for UI elements

function App() {
  // Main App component function

  return (
    <Fragment>
      {/* Using React Fragment to wrap the app content */}
      <div className="App">
        {/* Navbar component from React Bootstrap */}
        <Navbar bg="light" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading element */}
        <h1 className="text-center mt-4">Welcome to My First React App</h1>

        {/* Simple form using React Bootstrap Form component */}
        <Container className="mt-4">
          <Form>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
              <Form.Text className="text-muted">
                We'll never share your email with anyone else.
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>

            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </Container>

        {/* Container with Row and Col for responsive cards */}
        <Container className="mt-4">
          <Row>
            <Col md={4}>
              {/* First Card */}
              <Card>
                <Card.Body>
                  <Card.Title>Card 1</Card.Title>
                  <Card.Text>
                    This is the first card. It contains some sample text.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              {/* Second Card */}
              <Card>
                <Card.Body>
                  <Card.Title>Card 2</Card.Title>
                  <Card.Text>
                    This is the second card. It contains some sample text.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              {/* Third Card */}
              <Card>
                <Card.Body>
                  <Card.Title>Card 3</Card.Title>
                  <Card.Text>
                    This is the third card. It contains some sample text.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </Fragment>
  );
}

export default App;
