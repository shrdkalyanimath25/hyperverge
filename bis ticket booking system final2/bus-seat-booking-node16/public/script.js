const seatsDiv = document.getElementById("seats");
const historyDiv = document.getElementById("history");
const statsDiv = document.getElementById("stats");

const bookModal = new bootstrap.Modal(document.getElementById("bookModal"));
const bookForm = document.getElementById("bookForm");
const seatInput = document.getElementById("seatNumber");
const modalSeatNumber = document.getElementById("modalSeatNumber");

async function loadSeats() {
  const res = await fetch("/api/seats");
  const data = await res.json();

  // Render seats
  seatsDiv.innerHTML = "";
  data.seats.forEach(seat => {
    const btn = document.createElement("button");
    btn.className = "seat " + (seat.booked ? "booked" : "available");
    btn.textContent = seat.number;
    btn.onclick = () => seat.booked ? cancelBooking(seat.number) : openBooking(seat.number);
    seatsDiv.appendChild(btn);
  });

  // Update stats
  statsDiv.textContent = `Available: ${data.available} | Booked: ${data.booked}`;

  // Render booking history
  historyDiv.innerHTML = data.history.map(h => `
    <div class="border-bottom py-1">
      Seat ${h.seat} - ${h.name} (${h.phone})
    </div>
  `).join("");
}

// Open modal for booking
function openBooking(seatNo) {
  seatInput.value = seatNo;
  modalSeatNumber.textContent = seatNo;
  bookForm.reset();
  bookModal.show();
}

// Handle form submit
bookForm.onsubmit = async (e) => {
  e.preventDefault();

  const formData = Object.fromEntries(new FormData(bookForm).entries());

  const res = await fetch("/api/book", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData)
  });

  const data = await res.json();
  if (data.success) {
    bookModal.hide();
    loadSeats();
  } else {
    alert(data.message);
  }
};

// Cancel booking
async function cancelBooking(seatNo) {
  if (!confirm(`Cancel booking for seat ${seatNo}?`)) return;

  const res = await fetch("/api/cancel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ seatNumber: seatNo })
  });

  const data = await res.json();
  if (data.success) {
    loadSeats();
  } else {
    alert(data.message);
  }
}

// Load everything on page start
loadSeats();
setInterval(loadSeats, 5000); // refresh seats every 5s
