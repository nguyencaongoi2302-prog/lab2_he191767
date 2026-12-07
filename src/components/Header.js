import { Container, Nav, Navbar } from 'react-bootstrap';
import { FaFilm, FaTicketAlt } from 'react-icons/fa';

function Header({ totalTickets }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="#home">
          <FaFilm className="me-2" />
          CINEMA TICKET
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets">
              <FaTicketAlt className="me-1" />
              My Tickets ({totalTickets})
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
