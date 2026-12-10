
import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import "./Packages.css";
import API from './api/axios';

import tajmahal from "./Images/Taj Mahal.jpg";
import jaipur from "./Images/jaipur.webp";
import golden from "./Images/Golden-Temple.jpg";
import goa from "./Images/Goa.jpg";
import allapuzha from "./Images/allepey kerala.jpeg";
import manali from "./Images/manali 2.webp";
import mysore from "./Images/mysore.jpeg";
import ooty from "./Images/ooty.jpg";

function Packages() {

    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const packagesImages = {
        "Taj Mahal": tajmahal,
        "Jaipur": jaipur,
        "Golden Temple": golden,
        "Goa": goa,
        "Allapuzha": allapuzha,
        "Alappuzha": allapuzha,
        "Mysore": mysore,
        "Manali": manali,
        "Ooty": ooty
    };

    useEffect(() => {
        const getPackages = async () => {
            try {
                const response = await API.get('packages/');

                setPackages(response.data);
            }
            catch (error) {
                console.error("Error loading packages:", error);
                setError("Unable to load packages. Please try again.");
            }
            finally {
                setLoading(false);
            }
        };

        getPackages();
    }, []);

    if (loading) {
        return <h3>Loading Packages...</h3>;
    }

    if (error) {
        return <h3>{error}</h3>;
    }

    return (
        <div>
            <div className="packages">
                Our Packages
            </div>

            <div className="packages-content">

                {packages.length === 0 ? (
                    <h3>No packages available.</h3>
                ) : (

                    packages.map((item) => {
                        const place = item.destination;

                        return (
                            <div className="package-card" key={item.id}>
                                <img
                                    src={packagesImages[place] || tajmahal}
                                    alt={place}
                                />

                                <div className="package-details">

                                    <h4>{place}</h4>

                                    <h5>
                                        ₹{item.price}/person
                                    </h5>

                                   

                                    <Link
                                        to="/Booking"
                                        state={{
                                            destination: place,
                                            price: item.price,
                                           
                                        }}
                                    >
                                        <button className="book">
                                            Book Now
                                        </button>
                                    </Link>

                                </div>
                            </div>
                        );
                    })
                )}

            </div>
        </div>
    );
}

export default Packages;
