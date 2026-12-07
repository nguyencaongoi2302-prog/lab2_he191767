import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuyTicket }) {
  return (
    <section id="movies" className="py-5">
      <Container id="now-showing">
        <h2 className="mb-4 text-center fw-bold">NOW SHOWING</h2>
        <Row className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id} xs={12} sm={6} md={4}>
              <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default MovieList;
