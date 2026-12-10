
import React from 'react';
import "./Manali.css";
import { Link } from 'react-router-dom';

function Manali() {
  return (
    <div>
      <div className='manali'>
        <div className='hero-manali'>
          <h1>Manali</h1>
          <h3>Valley of Gods</h3>
          <Link to="/Destination">
            <button className='destination-manali'>Back to destination</button>
          </Link>
        </div>

        <div className='about-manali'>
          <h2 className='manaliicon'>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
            </svg>
            About Manali
          </h2>
          <p>
            Manali is a beautiful hill station in Himachal Pradesh, famous for its snow-covered mountains, scenic valleys, adventure activities and beautiful landscapes. It is a popular destination for nature lovers and tourists.
          </p>
        </div>

        <div className='info-manali'>
          <h5>Visiting Information</h5>

          <div className='info-sectionmanali'>
            <h4> <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <h3>Manali,<br/>Himachal Pradesh</h3>
          </div>

          <div className='info-sectionmanali'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
            <h3>October -<br/>June</h3>
          </div>

          <div className='info-sectionmanali'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
            <h3>Open throughout<br/>the day</h3>
          </div>

          <div className='info-sectionmanali'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg>Ticket</h4>
            <h3>Varies by attraction</h3>
          </div>
        </div>

        <div className='container-manali'>
          <h2>Top Attractions of Manali</h2>

          <div className='manali-images'>
            <img src="https://www.clubmahindra.com/blog/images/Solang-Valley-in-winter-resized.jpg" alt="Solang Valley"/>
            <h3>Solang Valley</h3>
          </div>

          <div className='manali-images'>
            <img src="https://discoverkullumanali.in/wp-content/uploads/2019/10/Tourists-enjoy-snow-at-Rohtang-pass-6-960x530.jpg" alt="Rohtang Pass"/>
            <h3>Rohtang Pass</h3>
          </div>

          <div className='manali-images'>
            <img src="https://img.veenaworld.com/wp-content/uploads/2018/06/Hadimba_Devi_Mandir.jpg?imwidth=1080" alt="Hadimba Temple"/>
            <h3>Hadimba Temple</h3>
          </div>

          <div className='manali-images'>
            <img src="https://i.pinimg.com/originals/82/7a/53/827a532305035619f94f68c80f1aa8b1.jpg" alt="Old Manali"/>
            <h3>Old Manali</h3>
          </div>
        </div>

        <div className='container-manali2'>
          <div className='manali-images2'>
            <img src="https://www.indiatourismpackage.com/assets/images/sharing-images/manu-temple.webp" alt="Manu Temple"/>
            <h3>Manu Temple</h3>
          </div>

          <div className='manali-images2'>
            <img src="https://media.istockphoto.com/id/1372956456/photo/landscape-view-of-river-beas-in-manali-1-himachal-pradesh-india.jpg?s=612x612&w=0&k=20&c=97Fg84bdZYXNMcD_0c3ek5eVrlicuJ33UnZC7l7CL3o=" alt="Beas River"/>
            <h3>Beas River</h3>
          </div>
        </div>

        <div className='highlights-manali'>
          <h2>Key Highlights</h2>
          <h4><span className='highlight-icon-manali'>✔️</span>Solang Valley - Famous for adventure activities and mountain views.</h4>
          <h4><span className='highlight-icon-manali'>✔️</span>Rohtang Pass - Known for its snow-covered landscapes.</h4>
          <h4><span className='highlight-icon-manali'>✔️</span>Hadimba Temple - Famous for its traditional wooden architecture.</h4>
          <h4><span className='highlight-icon-manali'>✔️</span>Old Manali - Popular for its beautiful surroundings and cafes.</h4>
          <h4><span className='highlight-icon-manali'>✔️</span>Manu Temple - A famous temple dedicated to Sage Manu.</h4>
        </div>

        <div className='hotel-cardsmanali'>
          <h4>Availability of Hotels and Rooms</h4>

          <div className='hotel-manali'>
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000" alt="Luxury hotel"/>
            <h5>The Himalayan</h5>
            <p>⭐⭐⭐⭐⭐ 4.7/5</p>
            <h6>₹12,000/night</h6>
            <h3>Luxury resort surrounded by beautiful mountains.</h3>
          </div>

          <div className='hotel-manali'>
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000" alt="Mountain resort"/>
            <h5>Manali Resort</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹8,000/night</h6>
            <h3>Comfortable stay with scenic mountain views.</h3>
          </div>

          <div className='hotel-manali'>
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000" alt="Mountain hotel"/>
            <h5>Snow Valley Resort</h5>
            <p>⭐⭐⭐⭐⭐ 4.5/5</p>
            <h6>₹6,000/night</h6>
            <h3>Beautiful resort surrounded by greenery.</h3>
          </div>

          <div className='hotel-manali'>
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000" alt="Hotel room"/>
            <h5>Apple Country Resort</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹7,000/night</h6>
            <h3>Peaceful stay with stunning valley views.</h3>
          </div>
        </div>

        <div className='food-cardmanali'>
          <h3>Taste the rich food of Manali.</h3>

          <div className='food-detailsmanali'>
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000" alt="Himachali Dham"/>
            <h4>Himachali Dham</h4>
          </div>

          <div className='food-detailsmanali'>
            <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=1000" alt="Siddu"/>
            <h4>Siddu</h4>
          </div>

          <div className='food-detailsmanali'>
            <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1000" alt="Chana Madra"/>
            <h4>Chana Madra</h4>
          </div>

          <div className='food-detailsmanali'>
            <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1000" alt="Dessert"/>
            <h4>Mittha</h4>
          </div>

          <div className='food-detailsmanali'>
            <img src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1000" alt="Thukpa"/>
            <h4>Thukpa</h4>
          </div>
        </div>

        <div className='book-nowmanali'>
          <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
          <Link to="/Packages">
            <button className='Book-nowmanali'>Book Now</button>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Manali;
