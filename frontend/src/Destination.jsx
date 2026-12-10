
import React from 'react'
import "./Destination.css"

import tajmahal from "./Images/Taj Mahal.jpg";
import jaipur from "./Images/jaipur.webp";
import golden from "./Images/Golden-Temple.jpg";
import goa from "./Images/goa.jpeg";
import allapuzha from "./Images/allepey kerala.jpeg";
import manali from "./Images/manali 2.webp";
import mysore from "./Images/mysore.jpeg";
import ooty from "./Images/ooty.jpg";

import { Link } from "react-router-dom";

function Destination() {
  return (
    <div className="destination-page">

      <div className='dest-head'>
        <div className='dest'>Our Destination</div>
        <div className='exp'>
          Explore the most beautiful Places in India.
        </div>
      </div>

      <div className="gallery">

        <div className="place">
          <img src={tajmahal} alt="taj" />
          <h3 className="name">Taj Mahal <br />Agra.</h3>
          <Link to="/Tajmahal">
            <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={jaipur} alt="jaipur" />
          <h3 className="name">Jaipur <br />Rajasthan</h3>
          <Link to ="/Jaipur">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={golden} alt="Golden Temple" />
          <h3 className="name">Golden Temple <br />Amritsar, Punjab.</h3>
          <Link to ="/Golden">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={goa} alt="goa" />
          <h3 className="name">Beach Paradise <br />Goa</h3>
          <Link to ="/Goa">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={allapuzha} alt="allepey" />
          <h3 className="name">Allepey <br />Kerala</h3>
          <Link to ="/Allapuzha">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={manali} alt="manali" />
          <h3 className="name">Manali <br />Himachal Pradesh</h3>
          <Link to="/Manali">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={mysore} alt="mysore" />
          <h3 className="name">Mysore Palace <br />Karnataka</h3>
          <Link to="/Mysore">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

        <div className="place">
          <img src={ooty} alt="Ooty" />
          <h3 className="name">Ooty <br />Tamil Nadu</h3>
          <Link to ="/Ooty">
          <button className="btn2">Explore more</button>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Destination;
