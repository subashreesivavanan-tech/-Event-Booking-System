// Selected event details
let selectedEvent = "";
let selectedPrice = 0;

// Open booking modal
function bookEvent(eventName, price) {
    selectedEvent = eventName;
    selectedPrice = price;

    document.getElementById("bookingModal").style.display = "block";
}

// Close booking modal
function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
    document.getElementById("bookingForm").reset();
}

// Close modal when clicking outside
window.onclick = function (event) {
    const modal = document.getElementById("bookingModal");

    if (event.target === modal) {
        closeModal();
    }
};

// Booking form
document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const tickets = Number(document.getElementById("tickets").value);

    if (name === "" || phone === "" || tickets <= 0) {
        alert("Please fill all fields correctly.");
        return;
    }

    const booking = {
        id: "BK" + Date.now(),
        event: selectedEvent,
        price: selectedPrice,
        name: name,
        phone: phone,
        tickets: tickets,
        total: selectedPrice * tickets
    };

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("🎉 Booking Successful!");

    closeModal();

    displayBookings();
});

// Display bookings
function displayBookings() {

    const bookingList = document.getElementById("bookingList");

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    if (bookings.length === 0) {
        bookingList.innerHTML = "<p>No bookings yet.</p>";
        return;
    }

    bookingList.innerHTML = "";

    bookings.forEach((booking, index) => {

        bookingList.innerHTML += `
            <div class="booking-item">

                <h3>${booking.event}</h3>

                <p><strong>Booking ID:</strong> ${booking.id}</p>

                <p><strong>Name:</strong> ${booking.name}</p>

                <p><strong>Phone:</strong> ${booking.phone}</p>

                <p><strong>Tickets:</strong> ${booking.tickets}</p>

                <p><strong>Total:</strong> ₹${booking.total}</p>

                <button onclick="cancelBooking(${index})">
                    Cancel Booking
                </button>

            </div>
        `;
    });
}

// Cancel booking
function cancelBooking(index) {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    const confirmDelete = confirm("Cancel this booking?");

    if (!confirmDelete) return;

    bookings.splice(index, 1);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    displayBookings();
}

// Search events
document.getElementById("search").addEventListener("keyup", function () {

    const searchText = this.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const title = card.querySelector("h2").textContent.toLowerCase();

        if (title.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// Load bookings when page opens
displayBookings();