const moviesList = [
  { movieName: "Flash", price: 150 },
  { movieName: "Spiderman", price: 125 },
  { movieName: "Batman", price: 400 },
  { movieName: "yakka", price:200},
  { movieName: "kantara-2", price:300}
];

// Application of  DOM Elements
const seatContainer = document.getElementById("seatCont");
const selectMovie = document.getElementById("selectMovie");
const movieNameEl = document.getElementById("movieName");
const moviePriceEl = document.getElementById("moviePrice");
const selectedSeatsHolder = document.getElementById("selectedSeatsHolder");
const numberOfSeat = document.getElementById("numberOfSeat");
const totalPriceEl = document.getElementById("totalPrice");
const proceedBtn = document.getElementById("proceedBtn");
const cancelBtn = document.getElementById("cancelBtn");

// State of the movie list
let selectedMovieIndex = 0;
let selectedSeats = [];

// Populate dropdown
moviesList.forEach((movie, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = `${movie.movieName} (Rs.${movie.price})`;
  selectMovie.appendChild(option);
});

// Update Movie Info
function updateMovieInfo() {
  const movie = moviesList[selectedMovieIndex];
  movieNameEl.textContent = movie.movieName;
  moviePriceEl.textContent = `Rs. ${movie.price}`;
  updateTotalPrice();
}

// Update Total Price
function updateTotalPrice() {
  const moviePrice = moviesList[selectedMovieIndex].price;
  totalPriceEl.textContent = `rs. ${selectedSeats.length * moviePrice}`;
}

// Update Selected Seats UI
function updateSelectedSeatsUI() {
  selectedSeatsHolder.innerHTML = "";

  if (selectedSeats.length === 0) {
    selectedSeatsHolder.innerHTML = '<span class="noSelected">NO SEAT SELECTED</span>';
  } else {
    selectedSeats.forEach((seatIndex) => {
      const seat = document.createElement("div");
      seat.classList.add("selectedSeat");
      seat.textContent = `Seat ${seatIndex + 1}`;
      selectedSeatsHolder.appendChild(seat);
    });
  }
  numberOfSeat.textContent = selectedSeats.length;
}

// Handle Seat Clicks (inside container using event delegation)
seatContainer.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("seat") &&
    !e.target.classList.contains("occupied")
  ) {
    const allSeats = Array.from(seatContainer.querySelectorAll(".seat:not(.occupied)"));
    const index = allSeats.indexOf(e.target);

    if (e.target.classList.contains("selected")) {
      e.target.classList.remove("selected");
      selectedSeats = selectedSeats.filter((i) => i !== index);
    } else {
      e.target.classList.add("selected");
      selectedSeats.push(index);
    }

    updateSelectedSeatsUI();
    updateTotalPrice();
  }
});

// Movie dropdown change
selectMovie.addEventListener("change", (e) => {
  selectedMovieIndex = +e.target.value;
  updateMovieInfo();
  updateTotalPrice();
});

// Continue button
proceedBtn.addEventListener("click", () => {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
  } else {
    alert(
      `You have booked ${selectedSeats.length} seat(s) for "${moviesList[selectedMovieIndex].movieName}".`
    );
  }
});

// Cancel button
cancelBtn.addEventListener("click", () => {
  selectedSeats = [];
  const allSeats = seatContainer.querySelectorAll(".seat");
  allSeats.forEach((seat) => seat.classList.remove("selected"));
  updateSelectedSeatsUI();
  updateTotalPrice();
});

// On Load
updateMovieInfo();
updateSelectedSeatsUI();

proceedBtn.addEventListener("click", () => {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
  } else {
    const allSeats = Array.from(seatContainer.querySelectorAll(".seat:not(.occupied)"));
    selectedSeats.forEach((index) => {
      const seat = allSeats[index];
      seat.classList.remove("selected");
      seat.classList.add("occupied");
    });

    alert(
      `You have successfully booked ${selectedSeats.length} seat(s) for "${moviesList[selectedMovieIndex].movieName}".`
    );

    // Clear selection
    selectedSeats = [];
    updateSelectedSeatsUI();
    updateTotalPrice();
  }
});