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
  const [purchasedTickets, setPurchasedTickets] = useState([]);

  const totalTickets = purchasedTickets.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    document.title = `CINEMA TICKET - My Tickets (${totalTickets})`;
  }, [totalTickets]);

  function handleBuyTicket(movieId) {
    const selectedMovie = movies.find((movie) => movie.id === movieId);
    if (!selectedMovie || selectedMovie.availableTickets <= 0) {
      return;
    }

    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === movieId
          ? {
              ...movie,
              availableTickets: movie.availableTickets - 1,
              soldTickets: movie.soldTickets + 1
            }
          : movie
      )
    );

    setPurchasedTickets((prevTickets) => {
      const existingTicket = prevTickets.find((item) => item.id === movieId);
      if (existingTicket) {
        return prevTickets.map((item) =>
          item.id === movieId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevTickets,
        {
          id: selectedMovie.id,
          name: selectedMovie.name,
          price: selectedMovie.price,
          quantity: 1
        }
      ];
    });
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header totalTickets={totalTickets} />
      <main className="flex-grow-1">
        <Banner />
        <MovieList movies={movies} onBuyTicket={handleBuyTicket} />
        <MyTickets purchasedTickets={purchasedTickets} totalTickets={totalTickets} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
