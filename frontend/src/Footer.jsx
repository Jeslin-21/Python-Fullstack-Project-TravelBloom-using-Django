import React from 'react';
import "./Footer.css";
import {Link} from "react-router-dom";

function Footer() {
  return (
    <div>

       <div className='footer'>
        <div className='container'>
          <div className='row-1'>
            <div className='logo'> 🛩️Travel<span>Bloom</span></div>
            <h3>Explore beautiful destinations and<br/>create unforgettable memories.</h3>
          </div>
          </div>
          <div className='container'>
          <div className='row-2'>
            <h4>Quick Links</h4>
            <div className='nav'>
             <Link to="/">Home</Link><br/>
              <Link to="Destination/">Destination</Link><br/>
               <Link to="Packages/">Packages</Link><br/>
                <Link to="Contact/">Contact</Link>
                </div>
            
          </div>

        </div>
        <div className='container'>
          <div className='row-3'>
            <h4>Popular Destinations</h4>
            <p>Taj Mahal</p>
            <p>Jaipur</p>
            <p>Golden Temple</p>
            <p>Goa</p>
             <p>Allapuzha</p>
             <p>Manali</p>
             <p>Mysore</p>
             <p>Ooty</p>

          </div>
        </div>
        <contact>
          <h4>Contact Us</h4>
          <p>📍Tamil Nadu,</p>
          <p>India</p>
          <p>☎️ +91 9364537263</p>
          <p>travelbloom@gmail.com</p>
          <h5>Follow Us</h5>
          <p>Instagram | Facebook |Youtube</p>
        </contact>
        <div className='address'>
          <h6>@2026 TravelBloom.<br/><span>All Rights Reserved.</span></h6>
        </div>
       </div>








    </div>
  )
}

export default Footer