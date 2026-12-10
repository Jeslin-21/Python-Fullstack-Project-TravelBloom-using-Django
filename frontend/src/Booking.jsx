import API from './api/axios';
import { useState } from "react";
import "./Booking.css";

function Booking() {

    const [place, setPlace] = useState("Taj Mahal");
    const [persons, setPersons] = useState(1);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [date, setDate] = useState("");
    const [loading, setLoading] = useState(false);
    const [receipt, setReceipt] = useState(null);

    const places = [
        "Taj Mahal",
        "Manali",
        "Jaipur",
        "Goa",
        "Alappuzha",
        "Golden Temple",
        "Ooty",
        "Mysore Palace"
    ];

    const prices = {
        "Taj Mahal": 2500,
        "Manali": 5000,
        "Jaipur": 3000,
        "Goa": 4000,
        "Alappuzha": 3500,
        "Golden Temple": 2000,
        "Ooty": 3000,
        "Mysore Palace": 2500
    };

    const total = prices[place] * persons;

    async function handleBooking(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await API.post("bookings/", {
                name: name,
                email: email,
                date: date,
                destination: place,
                persons: persons,
                total_price: total
            });

            // Save successful booking details
            setReceipt({
                ...response.data,
                name,
                email,
                date,
                destination: place,
                persons,
                total_price: total
            });

        } catch (error) {
            console.error("Booking Error:", error);
            console.log("Server Response:", error.response?.data);

            alert(
                error.response?.data
                    ? JSON.stringify(error.response.data)
                    : "Unable to connect to the server."
            );

        } finally {
            setLoading(false);
        }
    }

    function printReceipt() {
        window.print();
    }

    function newBooking() {
        setReceipt(null);
        setName("");
        setEmail("");
        setDate("");
        setPlace("Taj Mahal");
        setPersons(1);
    }

    return (
        <div className="booking">

            {!receipt ? (

                <>
                    <h1>TravelBloom</h1>
                    <h2>Book Your Trip</h2>

                    <form onSubmit={handleBooking}>

                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Select Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            min={new Date().toISOString().split("T")[0]}
                            required
                        />

                        <label>Select Destination</label>

                        <select
                            value={place}
                            onChange={(e) => setPlace(e.target.value)}
                        >
                            {places.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>

                        <label>Number of Persons</label>

                        <input
                            type="number"
                            min="1"
                            value={persons}
                            onChange={(e) =>
                                setPersons(Math.max(1, Number(e.target.value)))
                            }
                            required
                        />

                        <h3>Price per Person: ₹{prices[place]}</h3>

                        <h4>Total Amount: ₹{total}</h4>

                        <button type="submit" disabled={loading}>
                            {loading ? "Booking..." : "Confirm Booking"}
                        </button>

                    </form>
                </>

            ) : (

                <div className="receipt" id="receipt">

                    <div className="receipt-header">
                        <h1>TravelBloom</h1>
                        <h2>TRIP BOOKING RECEIPT</h2>
                        <p>Thank you for choosing TravelBloom!</p>
                    </div>

                    <hr />

                    <div className="receipt-details">

                        <p>
                            <strong>Booking ID:</strong>{" "}
                            #{receipt.id ?? "Not provided"}
                        </p>

                        <p>
                            <strong>Customer Name:</strong> {receipt.name}
                        </p>

                        <p>
                            <strong>Email:</strong> {receipt.email}
                        </p>

                        <p>
                            <strong>Destination:</strong> {receipt.destination}
                        </p>

                        <p>
                            <strong>Travel Date:</strong> {receipt.date}
                        </p>

                        <p>
                            <strong>Number of Persons:</strong> {receipt.persons}
                        </p>

                        <p>
                            <strong>Price Per Person:</strong> ₹
                            {prices[receipt.destination]}
                        </p>

                    </div>

                    <hr />

                    <div className="receipt-total">
                        <h2>
                            Total Amount: ₹{receipt.total_price}
                        </h2>
                    </div>

                    <p className="receipt-status">
                        Booking Status: Confirmed
                    </p>

                    <p className="receipt-note">
                        This receipt confirms that your booking was
                        successfully saved.
                    </p>

                    <div className="receipt-buttons">
                        <button onClick={printReceipt}>
                            Print Receipt
                        </button>

                        <button onClick={newBooking}>
                            Book Another Trip
                        </button>
                    </div>

                </div>

            )}

        </div>
    );
}

export default Booking;