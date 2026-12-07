import { Badge, Button, Card } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MovieCard({ movie, onBuyTicket }) {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        className="movie-poster"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text className="text-muted mb-2">{movie.genre}</Card.Text>
        <div className="mb-2">
          <Badge bg={isOutOfStock ? 'danger' : 'success'}>
            {isOutOfStock ? 'OUT OF STOCK' : 'AVAILABLE'}
          </Badge>
        </div>
        <Card.Text className="mb-1">
          <strong>Price:</strong> {movie.price.toLocaleString('vi-VN')} VND
        </Card.Text>
        <Card.Text className="mb-1">
          <strong>Available:</strong> {movie.availableTickets}
        </Card.Text>
        <Card.Text className="mb-3">
          <strong>Sold:</strong> {movie.soldTickets}
        </Card.Text>
        <Button
          variant="primary"
          className="mt-auto"
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(movie.id)}
        >
          <FaTicketAlt className="me-1" />
          Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
