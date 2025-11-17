import React from "react";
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

function App() {
  // Product data with online image URLs
  const products = [
    {
      title: "Sneakers",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
      description: "Stylish sneakers for everyday comfort.",
    },
    {
      title: "Sunglasses",
      img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      description: "Trendy sunglasses for sunny days.",
    },
    {
      title: "Handbag",
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80",
      description: "Elegant handbag for your essentials.",
    },
  ];

  return (
    <React.Fragment>
      <div className="App">
        {/* NAVBAR */}
        <Navbar bg="dark" variant="dark" expand="lg" className="py-3 shadow-sm">
          <Container>
            <Navbar.Brand href="#home">Fashion Store</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#products">Products</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* HEADING */}
        <h1 className="text-center mt-4">Welcome to Fashion Store</h1>

        {/* HORIZONTAL PRODUCT CARDS */}
        <Container id="products" className="mt-4">
          <Row className="g-4">
            {products.map((product, idx) => (
              <Col md={4} key={idx}>
                <Card className="shadow-sm h-100">
                  <Card.Img
                    variant="top"
                    src={product.img}
                    alt={product.title}
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>{product.description}</Card.Text>
                    <Button variant="primary">Shop Now</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>

        {/* CONTACT FORM */}
        <Container className="mt-5 mb-5">
          <Card className="p-4 shadow-sm">
            <h3 className="mb-3 text-center">Contact Us</h3>
            <Form>
              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
                <Form.Text className="text-muted">
                  We'll never share your email with anyone else.
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Write your message"
                />
              </Form.Group>

              <Button variant="success" type="submit" className="w-100">
                Submit
              </Button>
            </Form>
          </Card>
        </Container>
      </div>
    </React.Fragment>
  );
}

export default App;
