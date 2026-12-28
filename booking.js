
const bookingForm = document.getElementById("bookingForm");
const serviceIdInput = document.getElementById("serviceId");
const serviceNameInput = document.getElementById("serviceName");
const bookingSlot = document.getElementById("bookingSlot");
const bookingDate = document.getElementById("bookingDate");
const bookingMessage = document.getElementById("bookingMessage");
const durationInput = document.getElementById("duration");
const priceInput = document.getElementById("price");
const STORAGE_KEY = "globalServiceHubBookings";

// Display category names
const categoryNames = {
    "Sample A": "Home Services",
    "Sample B": "Appliance Services",
    "Sample C": "Maintenance Services"
};

// Get today's local date
const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localToday;

// Read selected service from URL
const params = new URLSearchParams(window.location.search);
const selectedServiceId = params.get("service_id");

// Generate unique booking ID
function generateBookingId() {
    return "GSH-" + Date.now().toString(36).toUpperCase()
        + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
}

// Read saved bookings
function getBookings() {
    try {
        const bookings = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        return Array.isArray(bookings) ? bookings : [];
    } catch (error) {
        console.error("Booking storage error:", error);
        return [];
    }
}

// Save bookings
function saveBookings(bookings) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(bookings)
        );

        return true;
    } catch (error) {
        console.error("Unable to save bookings:", error);
        bookingMessage.textContent =
            "Unable to save booking. Browser storage may be unavailable.";
        return false;
    }
}

// Load original service data
async function loadBookingService() {
    try {
        const response = await fetch("practice-data.csv");

        if (!response.ok) {
            throw new Error("Could not load service data.");
        }

        const csvText = await response.text();
        const rows = csvText.trim().split(/\r?\n/);
        const headers = rows[0].split(",");

        const services = rows.slice(1).map(row => {
            const values = row.split(",");
            const service = {};

            headers.forEach((header, index) => {
                service[header.trim()] = values[index]?.trim() || "";
            });

            return service;
        });

        const selectedService = services.find(
            service => service.service_id === selectedServiceId
        );

        if (!selectedService) {
            bookingMessage.textContent =
                "Please select a valid service from the Services page.";

            bookingForm.querySelectorAll(
                "input, select, textarea, button"
            ).forEach(element => element.disabled = true);

            return;
        }

        serviceIdInput.value = selectedService.service_id;
        durationInput.value = selectedService.duration_min + " minutes";
priceInput.value = selectedService.price;

        const category =
            categoryNames[selectedService.name] || selectedService.name;

        serviceNameInput.value =
            `${category} (${selectedService.name})`;

        // Preserve the original CSV time slot
        bookingSlot.innerHTML = "";

        const option = document.createElement("option");
        option.value = selectedService.available_slot;
        option.textContent = selectedService.available_slot;

        bookingSlot.appendChild(option);

        bookingMessage.textContent =
            "Selected service loaded successfully.";

    } catch (error) {
        console.error("Service loading error:", error);

        bookingMessage.textContent =
            "Unable to load service details. Please refresh.";
    }
}

// Check whether this service slot is already booked
function isSlotBooked(serviceId, date, slot) {
    return getBookings().some(booking =>
        booking.serviceId === serviceId &&
        booking.date === date &&
        booking.slot === slot &&
        booking.status === "Confirmed"
    );
}

// Create My Bookings section
function createBookingHistorySection() {
    if (document.getElementById("myBookingsSection")) return;

    const section = document.createElement("section");
    section.id = "myBookingsSection";
    section.className = "my-bookings-section";

    const heading = document.createElement("h2");
    heading.textContent = "My Bookings";

    const description = document.createElement("p");
    description.textContent =
        "View and manage your saved booking requests.";

    const list = document.createElement("div");
    list.id = "myBookingsList";

    section.append(heading, description, list);

    bookingForm.parentElement.insertAdjacentElement(
        "afterend",
        section
    );
}

// Display saved bookings
function displayBookings() {
    const list = document.getElementById("myBookingsList");
    if (!list) return;

    list.innerHTML = "";

    const bookings = getBookings();

    if (bookings.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No bookings available yet.";
        list.appendChild(emptyMessage);
        return;
    }

    bookings.slice().reverse().forEach(booking => {
        const card = document.createElement("article");
        card.className = "booking-history-card";

        const title = document.createElement("h3");
        title.textContent = booking.serviceName;

        const details = document.createElement("p");
        details.textContent =
            `Booking ID: ${booking.id} | Date: ${booking.date} | Slot: ${booking.slot}`;
            const durationText = booking.duration || "Not recorded";
const priceText = booking.price || "Not recorded";

details.textContent =
    `Booking ID: ${booking.id} | Date: ${booking.date} | Slot: ${booking.slot} | Duration: ${durationText} | Price: ${priceText}`;

        const customer = document.createElement("p");
        customer.textContent = `Customer: ${booking.customerName}`;

        const status = document.createElement("p");
        status.textContent = `Status: ${booking.status}`;
        status.className =
            booking.status === "Confirmed"
                ? "booking-confirmed"
                : "booking-cancelled";

        card.append(title, details, customer, status);

        if (booking.status === "Confirmed") {
            const cancelButton = document.createElement("button");

            cancelButton.type = "button";
            cancelButton.textContent = "Cancel Booking";

            cancelButton.addEventListener("click", () => {
                cancelBooking(booking.id);
            });

            card.appendChild(cancelButton);
        }

        list.appendChild(card);
    });
}

// Cancel booking
function cancelBooking(bookingId) {
    const bookings = getBookings();

    const booking = bookings.find(item => item.id === bookingId);

    if (!booking || booking.status !== "Confirmed") return;

    const confirmed = window.confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    booking.status = "Cancelled";

    if (saveBookings(bookings)) {
        displayBookings();

        bookingMessage.textContent =
            `Booking ${bookingId} has been cancelled.`;
    }
}

// Handle booking submission
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const selectedDate = bookingDate.value;
    const serviceId = serviceIdInput.value;
    const serviceName = serviceNameInput.value;
    const slot = bookingSlot.value;

    if (
        !customerName ||
        !customerEmail ||
        !/^[0-9]{10}$/.test(customerPhone)
    ) {
        bookingMessage.textContent =
            "Please enter valid customer details.";
        return;
    }

    if (!serviceId || !slot) {
        bookingMessage.textContent =
            "Please select a valid service and time slot.";
        return;
    }

    if (selectedDate < localToday) {
        bookingMessage.textContent =
            "Please select today or a future date.";
        return;
    }

    // Prevent duplicate confirmed bookings
    if (isSlotBooked(serviceId, selectedDate, slot)) {
        bookingMessage.textContent =
            "This service slot is already booked for the selected date.";
        return;
    }

    const newBooking = {
    id: generateBookingId(),
    serviceId,
    serviceName,
    duration: durationInput.value,
    price: priceInput.value,
    customerName,
    customerEmail,
    customerPhone,
    date: selectedDate,
    slot,
    status: "Confirmed",
    createdAt: new Date().toISOString()
};

    const bookings = getBookings();
    bookings.push(newBooking);

    if (!saveBookings(bookings)) return;

    bookingMessage.textContent =
        `Booking confirmed! Your Booking ID is ${newBooking.id}.`;

    displayBookings();

    bookingForm.reset();

    // Restore selected service details after resetting
    serviceIdInput.value = serviceId;
    serviceNameInput.value = serviceName;

    const option = document.createElement("option");
    option.value = slot;
    option.textContent = slot;

    bookingSlot.innerHTML = "";
    bookingSlot.appendChild(option);
});

// Initialize booking page
createBookingHistorySection();
displayBookings();
loadBookingService();
