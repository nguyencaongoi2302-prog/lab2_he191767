import { Col, Container, Row } from 'react-bootstrap';

function Footer() {
  return (
    <footer id="coming-soon" className="bg-dark text-light py-4 mt-4">
      <Container>
        <Row>
          <Col md={4} className="mb-3">
            <h5>CINEMA TICKET</h5>
            <p className="mb-1">Online Movie Ticket Booking Website</p>
            <p className="mb-0">Coming Soon: Exciting new blockbusters.</p>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Student Information</h5>
            <p className="mb-1">Student Name: Nguyen Cao Ngoi</p>
            <p className="mb-1">Student ID: HE191767</p>
            <p className="mb-0">Class Name: FER202</p>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Contact Information</h5>
            <p className="mb-1">Email: nguyencaongoi2302@gmail.com</p>
            <p className="mb-0">Phone: 0338605226</p>
          </Col>
        </Row>
        <hr className="border-secondary" />
        <p className="text-center mb-0">
          © 2026 CINEMA TICKET. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
