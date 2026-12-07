import { Carousel } from 'react-bootstrap';

const slides = [
  {
    title: 'DISCOVER YOUR MOVIE',
    description: 'Enjoy the latest movies and exciting cinema experiences.',
  },
  {
    title: 'SPECIAL MOVIE TICKET',
    description: 'Get special offers when booking your favorite movie tickets.',
  },
  {
    title: 'BOOK YOUR TICKETS NOW',
    description: 'Choose your favorite movie and book your tickets today.',
  },
];

function Banner() {
  return (
    <section id="home" aria-label="Movie promotions">
      <Carousel controls indicators interval={4000}>
        {slides.map((slide) => (
          <Carousel.Item key={slide.title}>
            <div className="banner-content">
              <h1>{slide.title}</h1>
              <p>{slide.description}</p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}

export default Banner;
