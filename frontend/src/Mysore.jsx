
import React from 'react';
import "./Mysore.css";
import { Link } from 'react-router-dom';

function Mysore() {
  return (
    <div>
      <div className='mysore'>
        <div className='hero-mysore'>
          <h1>Mysore</h1>
          <h3>City of Palaces</h3>
          <Link to="/Destination">
            <button className='destination-mysore'>Back to destination</button>
          </Link>
        </div>

        <div className='about-mysore'>
          <h2 className='mysoreicon'>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
            </svg>
            About Mysore
          </h2>
          <p>
            Mysore is a beautiful city in Karnataka, famous for its magnificent palaces, rich cultural heritage, traditional silk, sandalwood products and Dasara celebrations. It is a popular destination for history lovers and tourists.
          </p>
        </div>

        <div className='info-mysore'>
          <h5>Visiting Information</h5>

          <div className='info-sectionmysore'>
            <h4> <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <h3>Mysore,<br/>Karnataka</h3>
          </div>

          <div className='info-sectionmysore'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
            <h3>October -<br/>March</h3>
          </div>

          <div className='info-sectionmysore'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
            <h3>6:00AM -9:00PM</h3>
          </div>

          <div className='info-sectionmysore'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg>Ticket</h4>
            <h3>Varies by attraction</h3>
          </div>
        </div>

        <div className='container-mysore'>
          <h2>Top Attractions of Mysore</h2>

          <div className='mysore-images'>
            <img src="https://images.unsplash.com/photo-1600112356915-089abb8fc71a?w=1000" alt="Mysore Palace"/>
            <h3>Mysore Palace</h3>
          </div>

          <div className='mysore-images'>
            <img src="https://tse4.mm.bing.net/th/id/OIP.zhOnT7Cz9MBbwgSEvWdfoQHaE1?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Chamundi Hills"/>
            <h3>Chamundi Hills</h3>
          </div>

          <div className='mysore-images'>
            <img src="https://www.transindiatravels.com/wp-content/uploads/brindavan-gardens-1.jpg" alt="Brindavan Gardens"/>
            <h3>Brindavan Gardens</h3>
          </div>

          <div className='mysore-images'>
            <img src="https://indiano.travel/wp-content/uploads/2022/04/St.-Philomena-Cathedral-is-a-catholic-church-located-in-Mysore-city-in-India.jpg" alt="St Philomena Church"/>
            <h3>St. Philomena's Church</h3>
          </div>
        </div>

        <div className='container-mysore2'>
          <div className='mysore-images2'>
            <img src="https://www.itslife.in/wp-content/gallery/travel/travel-mysore-palaces-jaganmohan-palace-3.jpg" alt="Jaganmohan Palace"/>
            <h3>Jaganmohan Palace</h3>
          </div>

          <div className='mysore-images2'>
            <img src="https://cdn1.tripoto.com/media/filter/nl/img/2380291/Image/1707395561_karanji_lake.png" alt="Karanji Lake"/>
            <h3>Karanji Lake</h3>
          </div>
        </div>

        <div className='highlights-mysore'>
          <h2>Key Highlights</h2>
          <h4><span className='highlight-icon-mysore'>✔️</span>Mysore Palace - Famous for its royal architecture and heritage.</h4>
          <h4><span className='highlight-icon-mysore'>✔️</span>Chamundi Hills - Known for Chamundeshwari Temple and city views.</h4>
          <h4><span className='highlight-icon-mysore'>✔️</span>Brindavan Gardens - Famous for its musical fountain.</h4>
          <h4><span className='highlight-icon-mysore'>✔️</span>St. Philomena's Church - Known for its Gothic architecture.</h4>
          <h4><span className='highlight-icon-mysore'>✔️</span>Jaganmohan Palace - Famous for its art gallery.</h4>
        </div>

        <div className='hotel-cardsmysore'>
          <h4>Availability of Hotels and Rooms</h4>

          <div className='hotel-mysore'>
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000" alt="Luxury hotel"/>
            <h5>Radisson Blu Plaza Hotel</h5>
            <p>⭐⭐⭐⭐⭐ 4.7/5</p>
            <h6>₹8,000/night</h6>
            <h3>Luxury accommodation with excellent city views.</h3>
          </div>

          <div className='hotel-mysore'>
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000" alt="Hotel"/>
            <h5>Grand Mercure Mysore</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹7,000/night</h6>
            <h3>Comfortable stay with modern facilities.</h3>
          </div>

          <div className='hotel-mysore'>
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000" alt="Hotel"/>
            <h5>Southern Star Mysore</h5>
            <p>⭐⭐⭐⭐⭐ 4.5/5</p>
            <h6>₹5,000/night</h6>
            <h3>Elegant hotel near popular attractions.</h3>
          </div>

          <div className='hotel-mysore'>
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000" alt="Hotel room"/>
            <h5>Hotel Pai Vista</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹4,000/night</h6>
            <h3>Peaceful stay with convenient city access.</h3>
          </div>
        </div>

        <div className='food-cardmysore'>
          <h3>Taste the rich food of Mysore.</h3>

          <div className='food-detailsmysore'>
            <img src="https://tse1.explicit.bing.net/th/id/OIP.Df0V1RgHsnhrxZ1ZrDZQfwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Mysore Masala Dosa"/>
            <h4>Mysore Masala Dosa</h4>
          </div>

          <div className='food-detailsmysore'>
            <img src="https://sangamsweets.in/cdn/shop/files/MysorePak.webp?v=1745228001&width=1445" alt="Mysore Pak"/>
            <h4>Mysore Pak</h4>
          </div>

          <div className='food-detailsmysore'>
            <img src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000" alt="Idli"/>
            <h4>Idli</h4>
          </div>

          <div className='food-detailsmysore'>
            <img src="https://www.indianhealthyrecipes.com/wp-content/uploads/2018/08/kesari-recipe.jpg" alt="Kesari Bath"/>
            <h4>Kesari Bath</h4>
          </div>

          <div className='food-detailsmysore'>
            <img src="https://paattiskitchen.com/_astro/bisi-bele-bath-hero.Bza4PGOB_ZEHfiv.webp" alt="Bisi Bele Bath"/>
            <h4>Bisi Bele Bath</h4>
          </div>
        </div>

        <div className='book-nowmysore'>
          <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
          <Link to="/Packages">
            <button className='Book-nowmysore'>Book Now</button>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Mysore;
