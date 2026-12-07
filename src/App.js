import { useEffect, useState } from 'react';
import moviesData from './data/movies';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [tickets, setTickets] = useState({});
  const ticketCount = Object.values(tickets).reduce((sum, quantity) => sum + quantity, 0);

  useEffect(() => {
    document.title = `Cinema Ticket | My Tickets (${ticketCount})`;
  }, [ticketCount]);

  function buyTicket(movieId) {
    const movie = movies.find((item) => item.id === movieId);
    if (!movie || movie.availableTickets <= 0) return;

    setMovies((current) => current.map((item) => item.id === movieId
      ? { ...item, availableTickets: item.availableTickets - 1, soldTickets: item.soldTickets + 1 }
      : item));
    setTickets((current) => ({ ...current, [movieId]: (current[movieId] || 0) + 1 }));
  }

  return (
    <>
      <Header ticketCount={ticketCount} />
      <main>
        <Banner />
        <MovieList movies={movies} onBuy={buyTicket} />
        <MyTickets movies={movies} tickets={tickets} ticketCount={ticketCount} />
      </main>
      <Footer />
    </>
  );
}

export default App;
