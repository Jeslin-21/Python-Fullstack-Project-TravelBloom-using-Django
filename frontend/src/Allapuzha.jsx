

import React from 'react';
import "./Allapuzha.css";
import { Link } from 'react-router-dom';

function Allapuzha () {
  return (
    <div>
    <div className='allapuzha'>
        <div className='hero-allapuzha'>
            <h1>Allapuzha</h1>
            <h3>Venice of the East</h3>
            <Link to ="/Destination"> 
            <button className='destination-allapuzha'>Back to destination</button></Link>
        </div>

        <div className='about-allapuzha'>
          <h2 className='allapuzhaicon'>
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" class="bi bi-bank" viewBox="0 0 16 16">
          <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
          </svg>About Allapuzha</h2>
          <p>
          Allapuzha is a beautiful destination in Kerala, famous for its backwaters, houseboats, beaches and scenic canals. It is popularly known as the Venice of the East.
          </p>
        </div>

        <div className='info-allapuzha'>
          <h5>Visiting Information</h5>

          <div className='info-sectionallapuzha'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <h3>Allapuzha,<br/> Kerala, India</h3>
          </div>

          <div className='info-sectionallapuzha'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d= "M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
            <h3>October -<br/> March</h3>
          </div>

          <div className='info-sectionallapuzha'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
            <h3>9.00AM -<br/> 7.00PM</h3>
          </div>

          <div className='info-sectionallapuzha'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg> Ticket</h4>
            <h3>Varies by attraction</h3>
          </div>
        </div>

        <div className='container-allapuzha'>
          <h2>Top Attractions of Allapuzha</h2>

          <div className='allapuzha-images'>
            <img src="https://img.freepik.com/premium-photo/houseboat-alappuzha-backwaters-kerala_78361-13401.jpg?w=2000" alt="Alappuzha Backwaters"/>
            <h3>Alappuzha Backwaters</h3>
          </div>

          <div className='allapuzha-images'>
            <img src="https://media-cdn.tripadvisor.com/media/photo-c/1280x250/0c/8f/f1/2f/the-paradise-of-east.jpg" alt="Alappuzha Beach"/>
            <h3>Alappuzha Beach</h3>
          </div>

          <div className='allapuzha-images'>
            <img src="https://akoyabeachvilla.com/wp-content/uploads/2025/07/image_0-5.webp" alt="Krishnapuram Palace"/>
            <h3>Krishnapuram Palace</h3>
          </div>

          <div className='allapuzha-images'>
            <img src="https://www.explorebees.com/uploads/Pathiramanal%20island%20(12).jpg" alt="Pathiramanal Island"/>
            <h3>Pathiramanal Island</h3>
          </div>
        </div>

        <div className='container-allapuzha2'>
          <div className='allapuzha-images2'>
            <img src="https://www.astroved.com/astropedia/assets/images/temples/Ambalappuzha-Sree-Krishna-Temple.jpg" alt="Ambalappuzha Temple"/>
            <h3>Sri Krishna Temple</h3>
          </div>

          <div className='allapuzha-images2'>
            <img src="https://www.tourmyindia.com/socialimg/anjuna-beach-goa.jpg" alt="Marari Beach"/>
            <h3>Marari Beach</h3>
          </div>
        </div>

        <div className='highlights-allapuzha'>
          <h2>Key Highlights</h2>
          <h4><span className='highlight-icon-allapuzha'>✔️</span>Alappuzha Backwaters - Famous for houseboat cruises.</h4>
          <h4><span className='highlight-icon-allapuzha'>✔️</span>Alappuzha Beach - Known for its scenic beauty and historic pier.</h4>
          <h4><span className='highlight-icon-allapuzha'>✔️</span>Krishnapuram Palace - Famous for its traditional Kerala architecture.</h4>
          <h4><span className='highlight-icon-allapuzha'>✔️</span>Pathiramanal Island - A beautiful island surrounded by backwaters.</h4>
          <h4><span className='highlight-icon-allapuzha'>✔️</span>Ambalappuzha Temple - Famous for its Palpayasam.</h4>
        </div>

        <div className='hotel-cardsallapuzha'>
          <h4>Availability of Hotels and Rooms</h4>

          <div className='hotel-allapuzha'>
            <img src='https://www.mohittours.com/uploads/hotel/1517305173_lakepalace3.jpg' alt='hotel1'/>
            <h5>Lake Palace Resort</h5>
            <p>⭐⭐⭐⭐⭐4.7/5</p>
            <h6>₹8,000/night</h6>
            <h3>Luxury resort overlooking the backwaters.</h3>
          </div>

          <div className='hotel-allapuzha'>
            <img src='https://gmtoursandtravels.com/wp-content/uploads/2023/06/403030027.jpg' alt='hotel2'/>
            <h5>Marari Beach Resort</h5>
            <p>⭐⭐⭐⭐⭐4.6/5</p>
            <h6>₹12,000/night</h6>
            <h3>Premium beach resort surrounded by greenery.</h3>
          </div>

          <div className='hotel-allapuzha'>
            <img src='https://visitkumarakom.com/wp-content/uploads/2025/10/Cocobay-Resort-Kumarakom-1.jpg' alt='hotel3'/>
            <h5>Cocobay Resort</h5>
            <p>⭐⭐⭐⭐⭐4.5/5</p>
            <h6>₹7,000/night</h6>
            <h3>Beautiful lakeside resort.</h3>
          </div>

          <div className='hotel-allapuzha'>
            <img src='https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/201311091928411783-ad308c42e87711ecb78d0a58a9feac02.jpg' alt='hotel4'/>
            <h5>Ramada by Wyndham<br/> Alleppey</h5>
            <p>⭐⭐⭐⭐⭐4.6</p>
            <h6>₹6,000/night</h6>
            <h3>Modern stay with backwater views.</h3>
          </div>
        </div>

        <div className='food-cardallapuzha'>
          <h3>Taste the rich food in Allapuzha.</h3>

          <div className='food-detailsallapuzha'>
            <img src='https://th.bing.com/th?id=OIF.lzF8kcxDHd%2bspJEEyzTltw&r=0&rs=1&pid=ImgDetMain&o=7&rm=3' alt='Kerala Fish Curry'/>
            <h4>Kerala Fish Curry</h4>
          </div>

          <div className='food-detailsallapuzha'>
            <img src='https://1.bp.blogspot.com/-xs2tHhuB6Hs/YIHQoPI3LsI/AAAAAAAAZwc/q7jEl7b75-c4B9iWW7DJnujgJUNCj5UfwCLcBGAsYHQ/s2048/Kerala%2Bchicken%2Broast%2B16.JPG' alt='Kerala Chicken Roast'/>
            <h4>Kerala Chicken Roast</h4>
          </div>

          <div className='food-detailsallapuzha'>
            <img src='https://media.assettype.com/gulfnews/import/2023/05/09/Prawns-mango-curry_188004edec8_medium.jpg?w=1200&ar=40:21&auto=format,compress&ogImage=true&mode=crop&enlarge=true&overlay=false&overlay_position=bottom&overlay_width=100' alt='Prawn Curry'/>
            <h4>Kerala Prawn Curry</h4>
          </div>

          <div className='food-detailsallapuzha'>
            <img src='https://www.keralatourism.org/_next/image/?url=http:%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Flarge-desktop%2Fada-pradhaman-1721976951_a888ed05107995c725d4.webp&w=3840&q=75' alt='Ada Pradhaman'/>
            <h4>Ada Pradhaman</h4>
          </div>

          <div className='food-detailsallapuzha'>
            <img src='https://www.keralatourism.org/_next/image/?url=http:%2F%2F127.0.0.1%2Fktadmin%2Fimg%2Fpages%2Flarge-desktop%2Fputtu-and-kadala-curry-1722180045_a885f1764a01acfb76d1.webp&w=3840&q=75' alt='Puttu'/>
            <h4>Kerala Puttu</h4>
          </div>
        </div>

        <div className='book-nowallapuzha'>
          <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
          <Link to ="/Packages">
            <button className='Book-nowallapuzha'>Book Now</button>
          </Link>
        </div>

    </div>
    </div>
  )
}

export default Allapuzha;
