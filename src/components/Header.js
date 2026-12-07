import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

function Header({ ticketCount }) {
  return (
    <Navbar bg="white" variant="light" expand="sm" className="site-header" sticky="top">
      <Container>
        <Navbar.Brand href="#home"><FaFilm className="me-2" /> CINEMA TICKET <span className="brand-name">| Student Name</span></Navbar.Brand>
        <Navbar.Toggle aria-controls="cinema-nav" />
        <Navbar.Collapse id="cinema-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets"><FaTicketAlt className="me-1" /> My Tickets ({ticketCount})</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
