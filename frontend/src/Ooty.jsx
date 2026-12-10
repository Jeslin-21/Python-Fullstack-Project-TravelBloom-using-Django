
import React from 'react';
import "./Ooty.css";
import { Link } from 'react-router-dom';

function Ooty() {
  return (
    <div>
      <div className='ooty'>
        <div className='hero-ooty'>
          <h1>Ooty</h1>
          <h3>Queen of Hill Stations</h3>
          <Link to="/Destination">
            <button className='destination-ooty'>Back to destination</button>
          </Link>
        </div>

        <div className='about-ooty'>
          <h2 className='ootyicon'>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
              <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
            </svg>
            About Ooty
          </h2>
          <p>
          <b>Ooty</b>,officially known as Udhagamandalam, is a beautiful hill station in the Nilgiri Hills of Tamil Nadu. It is famous for its tea plantations, pleasant climate, mountains, botanical gardens and lakes. It is one of the most popular tourist destination.
          </p>
        </div>

        <div className='info-ooty'>
          <h5>Visiting Information</h5>

          <div className='info-sectionooty'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
              </svg>
              Location
            </h4>
            <h3>Ooty,<br/>Tamil Nadu</h3>
          </div>

          <div className='info-sectionooty'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
                <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
                <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
                <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
              </svg>
              Best Time
            </h4>
            <h3>October -<br/>June</h3>
          </div>

          <div className='info-sectionooty'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
                <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
              </svg>
              Timings
            </h4>
            <h3>6:00AM - 8:00PM</h3>
          </div>

          <div className='info-sectionooty'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
                <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
                <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
              </svg>
              Ticket
            </h4>
            <h3>Varies by attraction</h3>
          </div>
        </div>

        <div className='container-ooty'>
          <h2>Top Attractions of Ooty</h2>

          <div className='ooty-images'>
            <img src="https://static.thehosteller.com/blogimage/Emerald-Lake-Thrillophilia-1678344227526.jpg" alt="Ooty Lake"/>
            <h3>Ooty Lake</h3>
          </div>

          <div className='ooty-images'>
            <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/3d/3d/ce/doddabetta-peak.jpg?w=1200&h=1200&s=1" alt="Doddabetta Peak"/>
            <h3>Doddabetta Peak</h3>
          </div>

          <div className='ooty-images'>
            <img src="https://d36tnp772eyphs.cloudfront.net/blogs/1/2019/04/Kew-Royal-Botanic-Gardens.jpg" alt="Botanical Garden"/>
            <h3>Botanical Garden</h3>
          </div>

          <div className='ooty-images'>
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1000" alt="Pykara Lake"/>
            <h3>Pykara Lake</h3>
          </div>
        </div>

        <div className='container-ooty2'>
          <div className='ooty-images2'>
            <img src="https://indiaongo.in/wp-content/uploads/2023/02/goverment-rose-garden-ooty-tamil-nadu.jpg" alt="Ooty Rose Garden"/>
            <h3>Rose Garden</h3>
          </div>

          <div className='ooty-images2'>
            <img src="https://pankajsinghphotographie.com/wp-content/uploads/2023/04/TeaGarden.jpg" alt="Tea Gardens"/>
            <h3>Tea Gardens</h3>
          </div>
        </div>

        <div className='highlights-ooty'>
          <h2>Key Highlights</h2>
          <h4><span className='highlight-icon-ooty'>✔️</span>Ooty Lake - Famous for boating and scenic surroundings.</h4>
          <h4><span className='highlight-icon-ooty'>✔️</span>Doddabetta Peak - Offers beautiful views of the Nilgiri Hills.</h4>
          <h4><span className='highlight-icon-ooty'>✔️</span>Botanical Garden - Known for its rare plants and flowers.</h4>
          <h4><span className='highlight-icon-ooty'>✔️</span>Pykara Lake - Famous for its peaceful lake and waterfalls.</h4>
          <h4><span className='highlight-icon-ooty'>✔️</span>Rose Garden - Home to many varieties of roses.</h4>
        </div>

        <div className='hotel-cardsooty'>
          <h4>Availability of Hotels and Rooms</h4>

          <div className='hotel-ooty'>
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000" alt="Taj Savoy Hotel"/>
            <h5>Taj Savoy Hotel</h5>
            <p>⭐⭐⭐⭐⭐ 4.7/5</p>
            <h6>₹9,000/night</h6>
            <h3>Heritage hotel surrounded by beautiful gardens.</h3>
          </div>

          <div className='hotel-ooty'>
            <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000" alt="Sterling Ooty"/>
            <h5>Sterling Ooty Elk Hill</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹6,000/night</h6>
            <h3>Comfortable stay with beautiful hill views.</h3>
          </div>

          <div className='hotel-ooty'>
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000" alt="Gem Park Ooty"/>
            <h5>Gem Park Ooty</h5>
            <p>⭐⭐⭐⭐⭐ 4.5/5</p>
            <h6>₹5,500/night</h6>
            <h3>Elegant accommodation with mountain views.</h3>
          </div>

          <div className='hotel-ooty'>
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000" alt="Fortune Resort Sullivan Court"/>
            <h5>Fortune Resort Sullivan<br/> Court</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹6,500/night</h6>
            <h3>Relaxing stay with modern facilities.</h3>
          </div>
        </div>

        <div className='food-cardooty'>
          <h3>Taste the delicious food of Ooty.</h3>

          <div className='food-detailsooty'>
            <img src="https://nativespecial.com/wp-content/uploads/2019/11/Ooty-Varkey-GP-1.jpg" alt="Ooty Varkey"/>
            <h4>Ooty Varkey</h4>
          </div>

          <div className='food-detailsooty'>
            <img src="https://kairalisweets.in/wp-content/uploads/2026/01/ChatGPT-Image-Jan-20-2026-06_27_17-PM-800x800.png" alt="Homemade Chocolates"/>
            <h4>Homemade Chocolates</h4>
          </div>

          <div className='food-detailsooty'>
            <img src="https://4.imimg.com/data4/YT/SF/MY-29646221/nilgiri-tea-500x500.jpg" alt="Nilgiri Tea"/>
            <h4>Nilgiri Tea</h4>
          </div>

          <div className='food-detailsooty'>
            <img src="https://static.vecteezy.com/system/resources/previews/072/888/722/non_2x/dosa-south-indian-crepe-with-sambar-and-chutney-foodgraphy-photo.jpg" alt="South Indian Dosa"/>
            <h4>South Indian Dosa</h4>
          </div>

          <div className='food-detailsooty'>
            <img src="https://as1.ftcdn.net/v2/jpg/11/07/77/78/1000_F_1107777813_87Pbj1gy2KXr3EJ79phOInVplCNbXFig.jpg" alt="South Indian Meals"/>
            <h4>South Indian Meals</h4>
          </div>
        </div>

        <div className='book-nowooty'>
          <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
          <Link to="/Packages">
            <button className='Book-nowooty'>Book Now</button>
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Ooty;
