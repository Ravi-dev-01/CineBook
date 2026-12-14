
import React, { useState } from "react";
import "./App.css";

// 9 MOVIES

const movies = [
  {
    id: 1,
    title: "Spider-Man: Across the Spider-Verse",
    genre: "Animation / Action",
    rating: "8.6/10",
    image: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    description: "Miles Morales returns for an epic adventure across the multiverse.",
    price: 220,
  },
  {
    id: 2,
    title: "Avengers: Endgame",
    genre: "Action / Sci-Fi",
    rating: "8.4/10",
    image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "The Avengers assemble for one final battle.",
    price: 250,
  },
  {
    id: 3,
    title: "The Batman",
    genre: "Action / Crime",
    rating: "7.8/10",
    image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    description: "Batman investigates corruption in Gotham City.",
    price: 200,
  },
  {
    id: 4,
    title: "Interstellar",
    genre: "Sci-Fi / Adventure",
    rating: "8.7/10",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A journey beyond this world to save humanity.",
    price: 240,
  },
  {
    id: 5,
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    rating: "8.8/10",
    image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "Enter the world where dreams become reality.",
    price: 220,
  },
  {
    id: 6,
    title: "Dune: Part Two",
    genre: "Sci-Fi / Adventure",
    rating: "8.5/10",
    image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    description: "Paul Atreides joins the Fremen on an epic journey.",
    price: 260,
  },
  {
    id: 7,
    title: "Joker",
    genre: "Crime / Drama",
    rating: "8.4/10",
    image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "The story of Arthur Fleck and his transformation.",
    price: 210,
  },
  {
    id: 8,
    title: "Top Gun: Maverick",
    genre: "Action / Drama",
    rating: "8.2/10",
    image: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    description: "Maverick returns to train a new generation of pilots.",
    price: 230,
  },
  {
    id: 9,
    title: "Oppenheimer",
    genre: "Drama / History",
    rating: "8.3/10",
    image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg",
    description: "The story behind the creation of the atomic bomb.",
    price: 250,
  },
];

const cinemas = [
  "CineBook Central",
  "CineBook Pavilion",
  "CineBook Downtown",
];

const showtimes = [
  "10:00 AM",
  "1:30 PM",
  "4:45 PM",
  "7:30 PM",
  "10:15 PM",
];

const rows = ["A", "B", "C", "D", "E", "F"];
const reservedSeats = ["A3", "A4", "B5", "C2", "D7", "E4"];

function App() {
  const [page, setPage] = useState("home");

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCinema, setSelectedCinema] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);

  const [booking, setBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  // LOAD SIGNED-IN USER FROM LOCAL STORAGE

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cinebookUser")) || null;
    } catch {
      return null;
    }
  });

  const [showLogin, setShowLogin] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");

  const [search, setSearch] = useState("");

  const dates = [
    "Today",
    "Tomorrow",
    "Day After Tomorrow",
  ];

  const total = selectedSeats.length * (selectedMovie?.price || 220);

  // SIGN IN

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginName.trim() || !loginEmail.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    const newUser = {
      name: loginName.trim(),
      email: loginEmail.trim().toLowerCase(),
    };

    localStorage.setItem("cinebookUser", JSON.stringify(newUser));

    setUser(newUser);
    setShowLogin(false);
    setLoginName("");
    setLoginEmail("");
  };

  // SIGN OUT

  const handleLogout = () => {
    localStorage.removeItem("cinebookUser");
    setUser(null);
    alert("You have signed out successfully!");
  };

  // START BOOKING

  const startBooking = (movie) => {
    setSelectedMovie(movie);
    setSelectedDate("");
    setSelectedCinema("");
    setSelectedTime("");
    setSelectedSeats([]);
    setBooking(null);
    setPage("details");
    window.scrollTo(0, 0);
  };

  // SEAT SELECTION

  const toggleSeat = (seat) => {
    if (reservedSeats.includes(seat)) return;

    setSelectedSeats((previous) =>
      previous.includes(seat)
        ? previous.filter((item) => item !== seat)
        : [...previous, seat]
    );
  };

  // CHECKOUT

  const proceedToCheckout = () => {
    if (!selectedSeats.length) {
      alert("Please select at least one seat!");
      return;
    }

    const newBooking = {
      id: "CB" + Date.now().toString().slice(-8),
      movie: selectedMovie.title,
      movieImage: selectedMovie.image,
      date: selectedDate,
      cinema: selectedCinema,
      time: selectedTime,
      seats: [...selectedSeats],
      total,
      customer: user?.name || "Guest",
    };

    setBooking(newBooking);

    localStorage.setItem(
      "cinebookBooking",
      JSON.stringify(newBooking)
    );

    setPage("checkout");
    window.scrollTo(0, 0);
  };

  // DEMO PAYMENT

  const completePayment = () => {
    const updatedBooking = {
      ...booking,
      paymentStatus: "Demo Payment",
      paymentMethod,
    };

    setBooking(updatedBooking);

    localStorage.setItem(
      "cinebookBooking",
      JSON.stringify(updatedBooking)
    );

    setPage("confirmation");
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setPage("home");
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    const previous = {
      details: "home",
      seats: "details",
      checkout: "seats",
    };

    setPage(previous[page] || "home");
    window.scrollTo(0, 0);
  };

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="logo" onClick={goHome}>
          🎬 CINEBOOK
        </div>

        <div className="nav-right">
          <span>📍 Ludhiana</span>

          {user ? (
            <div className="user-menu">
              <span className="user-greeting">
                👤 {user.name}
              </span>

              <button className="signin-button" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          ) : (
            <button
              className="signin-button"
              onClick={() => setShowLogin(true)}
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* SIGN IN MODAL */}

      {showLogin && (
        <div
          className="login-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLogin(false);
          }}
        >
          <div className="login-modal">
            <button
              className="close-login"
              onClick={() => setShowLogin(false)}
            >
              ✕
            </button>

            <div className="login-logo">🎬</div>

            <h2>Welcome to CineBook</h2>
            <p>Sign in to continue your movie experience.</p>

            <form onSubmit={handleLogin}>
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />

              <button type="submit" className="primary-button full-button">
                Continue →
              </button>
            </form>

            <p className="login-disclaimer">
              Demo sign-in. No password or real account authentication.
            </p>
          </div>
        </div>
      )}

      {/* HOME PAGE */}

      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <span className="hero-tag">
                YOUR CINEMA EXPERIENCE
              </span>

              <h1>
                Movies are better on the
                <span> BIG SCREEN.</span>
              </h1>

              <p>
                Book your favourite movies, choose your seats
                and enjoy the ultimate cinema experience.
              </p>

              <button
                className="primary-button"
                onClick={() =>
                  document.getElementById("movies")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Explore Movies →
              </button>
            </div>
          </section>

          <section className="movies-section" id="movies">
            <div className="section-heading">
              <div>
                <span className="small-tag">NOW SHOWING</span>
                <h2>Explore Movies</h2>
              </div>

              <span className="movie-count">
                {filteredMovies.length} Movies
              </span>
            </div>

            <input
              className="movie-search"
              type="search"
              placeholder="🔍 Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <div className="movie-card" key={movie.id}>
                  <img src={movie.image} alt={movie.title} />

                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.genre}</p>
                    <p className="rating">⭐ {movie.rating}</p>
                    <p>From ₹{movie.price}</p>

                    <button
                      className="book-button"
                      onClick={() => startBooking(movie)}
                    >
                      Book Tickets →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredMovies.length === 0 && (
              <p className="no-movies">
                No movies found. Try another search.
              </p>
            )}
          </section>
        </>
      )}

      {/* MOVIE DETAILS */}

      {page === "details" && selectedMovie && (
        <main className="booking-page">
          <button className="back-button" onClick={goBack}>
            ← Back to Movies
          </button>

          <div className="movie-detail-card">
            <img src={selectedMovie.image} alt={selectedMovie.title} />

            <div>
              <span className="small-tag">NOW SHOWING</span>
              <h2>{selectedMovie.title}</h2>
              <p>{selectedMovie.description}</p>
              <p>{selectedMovie.genre}</p>
              <p className="rating">⭐ {selectedMovie.rating}</p>
              <p>Ticket price: ₹{selectedMovie.price}</p>
            </div>
          </div>

          <section className="selection-section">
            <h3>1. Select Date</h3>
            <div className="option-list">
              {dates.map((date) => (
                <button
                  key={date}
                  className={`option-button ${selectedDate === date ? "active" : ""}`}
                  onClick={() => setSelectedDate(date)}
                >
                  {date}
                </button>
              ))}
            </div>
          </section>

          <section className="selection-section">
            <h3>2. Select Cinema</h3>
            <div className="option-list">
              {cinemas.map((cinema) => (
                <button
                  key={cinema}
                  className={`option-button ${selectedCinema === cinema ? "active" : ""}`}
                  onClick={() => setSelectedCinema(cinema)}
                >
                  {cinema}
                </button>
              ))}
            </div>
          </section>

          <section className="selection-section">
            <h3>3. Select Showtime</h3>
            <div className="option-list">
              {showtimes.map((time) => (
                <button
                  key={time}
                  className={`option-button ${selectedTime === time ? "active" : ""}`}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </section>

          <div className="continue-area">
            <button
              className="primary-button"
              disabled={!selectedDate || !selectedCinema || !selectedTime}
              onClick={() => {
                setPage("seats");
                window.scrollTo(0, 0);
              }}
            >
              Select Your Seats →
            </button>
          </div>
        </main>
      )}

      {/* SEAT SELECTION */}

      {page === "seats" && (
        <main className="booking-page">
          <button className="back-button" onClick={goBack}>
            ← Back to Showtimes
          </button>

          <div className="seat-movie-info">
            <h2>{selectedMovie.title}</h2>
            <p>{selectedDate} | {selectedTime}</p>
            <p>{selectedCinema}</p>
          </div>

          <h1 className="page-title">Select Your Seats</h1>
          <p className="muted">Choose your favourite seats.</p>

          <div className="cinema-screen">
            <div className="screen-shape"></div>
            <p>SCREEN THIS WAY</p>
          </div>

          <div className="seat-legend">
            <span><i className="legend-available"></i> Available</span>
            <span><i className="legend-selected"></i> Selected</span>
            <span><i className="legend-reserved"></i> Booked</span>
          </div>

          <div className="seat-layout">
            {rows.map((row) => (
              <div className="seat-row" key={row}>
                <span className="row-label">{row}</span>

                {Array.from({ length: 8 }, (_, index) => {
                  const seat = `${row}${index + 1}`;
                  const reserved = reservedSeats.includes(seat);
                  const selected = selectedSeats.includes(seat);

                  return (
                    <button
                      key={seat}
                      disabled={reserved}
                      onClick={() => toggleSeat(seat)}
                      className={`seat ${
                        reserved ? "reserved" : selected ? "selected" : "available"
                      }`}
                    >
                      {index + 1}
                    </button>
                  );
                })}

                <span className="row-label">{row}</span>
              </div>
            ))}
          </div>

          <div className="selected-seat-info">
            <h3>Selected Seats</h3>

            {selectedSeats.length ? (
              <div className="selected-seat-list">
                {selectedSeats.map((seat) => (
                  <span key={seat}>{seat}</span>
                ))}
              </div>
            ) : (
              <p>No seats selected yet.</p>
            )}
          </div>

          <div className="seat-summary">
            <div>
              <span>Price per seat</span>
              <strong>₹{selectedMovie.price}</strong>
            </div>

            <div>
              <span>Number of seats</span>
              <strong>{selectedSeats.length}</strong>
            </div>

            <div className="total-price">
              <span>Total Amount</span>
              <strong>₹{total}</strong>
            </div>

            <button
              className="primary-button full-button"
              disabled={!selectedSeats.length}
              onClick={proceedToCheckout}
            >
              Proceed to Checkout →
            </button>
          </div>
        </main>
      )}

      {/* CHECKOUT */}

      {page === "checkout" && booking && (
        <main className="booking-page checkout-page">
          <button className="back-button" onClick={goBack}>
            ← Back to Seats
          </button>

          <span className="small-tag">FINAL STEP</span>
          <h1 className="page-title">Complete Your Booking</h1>

          <div className="checkout-card">
            <h2>Booking Summary</h2>

            <div className="checkout-movie">
              <img src={booking.movieImage} alt={booking.movie} />
              <div>
                <h3>{booking.movie}</h3>
                <p>{booking.date} | {booking.time}</p>
                <p>{booking.cinema}</p>
              </div>
            </div>

            <div className="checkout-line">
              <span>Customer</span>
              <strong>{booking.customer}</strong>
            </div>

            <div className="checkout-line">
              <span>Seats</span>
              <strong>{booking.seats.join(", ")}</strong>
            </div>

            <div className="checkout-line">
              <span>Tickets</span>
              <strong>{booking.seats.length}</strong>
            </div>

            <div className="checkout-line total-price">
              <span>Total</span>
              <strong>₹{booking.total}</strong>
            </div>

            <h3 className="payment-heading">Payment Method</h3>

            <div className="payment-options">
              {["UPI", "Credit / Debit Card", "Net Banking"].map((method) => (
                <button
                  key={method}
                  className={`option-button ${paymentMethod === method ? "active" : ""}`}
                  onClick={() => setPaymentMethod(method)}
                >
                  {method}
                </button>
              ))}
            </div>

            <p className="demo-notice">
              Demo payment only. No real money will be charged.
            </p>

            <button
              className="primary-button full-button"
              onClick={completePayment}
            >
              Confirm Demo Payment · ₹{booking.total}
            </button>
          </div>
        </main>
      )}

      {/* CONFIRMATION */}

      {page === "confirmation" && booking && (
        <main className="booking-page confirmation-page">
          <div className="success-icon">✓</div>

          <span className="small-tag">BOOKING CONFIRMED</span>
          <h1>Your movie night is ready!</h1>

          <div className="ticket-card">
            <div className="ticket-header">
              <h2>CINEBOOK</h2>
              <span>ADMIT ONE</span>
            </div>

            <img
              className="ticket-poster"
              src={booking.movieImage}
              alt={booking.movie}
            />

            <h2>{booking.movie}</h2>
            <p>📍 {booking.cinema}</p>
            <p>📅 {booking.date}</p>
            <p>🕒 {booking.time}</p>
            <p>💺 {booking.seats.join(", ")}</p>

            <div className="ticket-total">
              <span>Total</span>
              <strong>₹{booking.total}</strong>
            </div>

            <div className="ticket-id">
              Booking ID: {booking.id}
            </div>

            <div className="demo-notice">
              Demo booking – no payment collected.
            </div>
          </div>

          <button className="primary-button" onClick={goHome}>
            ← Back to Movies
          </button>
        </main>
      )}

      {/* FOOTER */}

      <footer className="footer">
        <div className="logo">🎬 CINEBOOK</div>
        <p>Experience movies like never before.</p>
        <p>© 2026 CineBook. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
