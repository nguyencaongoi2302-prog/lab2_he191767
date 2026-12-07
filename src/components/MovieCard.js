import { Badge, Button, Card } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

const formatPrice = (price) => `${price.toLocaleString('vi-VN')} ₫`;

function MovieCard({ movie, onBuy }) {
  const soldOut = movie.availableTickets === 0;

  return (
    <Card className="movie-card h-100">
      <Card.Body className="d-flex flex-column align-items-center">
        <Card.Title as="h3" className="movie-title">{movie.name}</Card.Title>
        <Card.Text className="movie-genre mb-2">{movie.genre}</Card.Text>
        <div className="mb-2"><Badge bg={soldOut ? 'dark' : 'light'} text={soldOut ? 'light' : 'dark'}>{soldOut ? 'OUT OF STOCK' : 'AVAILABLE'}</Badge></div>
        <div className="small text-muted">Available: {movie.availableTickets} · Sold: {movie.soldTickets}</div>
        <strong className="ticket-price my-2">{formatPrice(movie.price)}</strong>
        <Button className="mt-auto" variant="dark" disabled={soldOut} onClick={() => onBuy(movie.id)}>
          <FaTicketAlt className="me-1" /> Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
