import React from 'react';
import { Link } from "react-router-dom";
import "./Packages.css";

import tajmahal from "./Images/Taj Mahal.jpg";
import jaipur from "./Images/jaipur.webp";
import golden from "./Images/Golden-Temple.jpg";
import goa from "./Images/Goa.jpg";
import allapuzha from "./Images/allepey kerala.jpeg";
import manali from "./Images/manali 2.webp";
import mysore from "./Images/mysore.jpeg";
import ooty from "./Images/ooty.jpg";

function Packages() {

    const packages = [
        {
            id: 1,
            destination: "Taj Mahal",
            price: 1900,
            image: tajmahal
        },
        {
            id: 2,
            destination: "Jaipur",
            price: 2500,
            image: jaipur
        },
        {
            id: 3,
            destination: "Golden Temple",
            price: 2200,
            image: golden
        },
        {
            id: 4,
            destination: "Goa",
            price: 3000,
            image: goa
        },
        {
            id: 5,
            destination: "Alappuzha",
            price: 2800,
            image: allapuzha
        },
        {
            id: 6,
            destination: "Manali",
            price: 3500,
            image: manali
        },
        {
            id: 7,
            destination: "Mysore",
            price: 2000,
            image: mysore
        },
        {
            id: 8,
            destination: "Ooty",
            price: 1800,
            image: ooty
        }
    ];

    return (
        <div>
            <div className="packages">
                Our Packages
            </div>

            <div className="packages-content">

                {packages.map((item) => (

                    <div className="package-card" key={item.id}>

                        <img
                            src={item.image}
                            alt={item.destination}
                        />

                        <div className="package-details">

                            <h4>{item.destination}</h4>

                            <h5>
                                ₹{item.price}/person
                            </h5>

                            <Link
                                to="/Booking"
                                state={{
                                    destination: item.destination,
                                    price: item.price
                                }}
                            >
                                <button className="book">
                                    Book Now
                                </button>
                            </Link>

                        </div>

                    </div>

                ))}

            </div>
        </div>
    );
}
export default Packages;