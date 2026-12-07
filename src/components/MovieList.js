import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuy }) {
  return (
    <section id="now-showing" className="section-block">
      <Container>
        <h2 className="section-title">Now Showing</h2>
        <Row className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id} sm={6} lg={4}>
              <MovieCard movie={movie} onBuy={onBuy} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default MovieList;
