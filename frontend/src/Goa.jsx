
import React from 'react';
import "./Goa.css";
import { Link } from 'react-router-dom';

function Goa() {
  return (
    <div>
    <div className='goa'>
        <div className='hero-goa'>
            <h1>Goa</h1>
            <h3>Beach Paradise of India</h3>
            <Link to ="/Destination"> 
            <button className='destination-goa'>Back to destination</button></Link>
        </div>
        <div className='about-goa'>
          <h2 className='goaicon'><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" class="bi bi-bank" viewBox="0 0 16 16">
  <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
</svg>About Goa</h2>
          <p>   
     Goa is India's smallest state, known for its beautiful beaches, vibrane nightlife and
     Portuguese heritage. It is a perfect blend of sea, sun and serenity.
</p>
        </div>
        <div className='info-goa'>
          <h5>Visiting Information</h5>
          <div className='info-sectiongoa'>
         <h4>  <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <h3>Goa,<br/> India</h3>
            </div>
           <div className='info-sectiongoa'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d= "M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
<h3>Nov-Feb</h3>
            </div>
        <div className='info-sectiongoa'>
         
    
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
<h3>9.00AM -<br/> 7.00PM</h3>
</div>
        <div className='info-sectiongoa'>
         
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg>Ticket </h4>
 <h3>Free ticket</h3>
  </div>

      
        </div>
         <div className='container-goa'>
          <h2>Top Attractions of Goa  </h2>
          <div className='goa-images'>
            <img src="https://tse2.mm.bing.net/th/id/OIP._5E4H5UsVYJru2nDrqK_gQHaHa?r=0&w=1064&h=1064&rs=1&pid=ImgDetMain&o=7&rm=3"alt="Baga beach"/>
            <h3>Baga Beach</h3>
          </div>

            <div className='goa-images'>
            <img src="https://media1.thrillophilia.com/filestore/b8iqw6n62s37df5vqj13dpxr17cg_shutterstock_1850377780.jpg?w=1440&dpr=2"alt="Calangute"/>
            <h3>Calangute Beach</h3>
      </div>
        
            <div className='goa-images'>
            <img src="https://tripinic.com/wp-content/uploads/2025/01/Fort-Aguada-Goa.jpg"alt="fort aguada"/>
            <h3>Fort Aguada</h3>
        </div>
          <div className='goa-images'>
            <img src="https://img.veenaworld.com/wp-content/uploads/2021/07/Dudhsagar-Waterfalls-Goa-How-to-Reach-Timings-Tickets.jpeg"alt="dudhsagar falls"/>
            <h3>Dudhsagar Falls</h3>
        </div>
        </div>
        <div className='container-goa2'>
         <div className='goa-images2'>
            <img src="https://resources.thomascook.in/images/holidays/sightSeeing/47615_Basilica_of_Bom_Jesus_Goa_India_960.jpg"alt="basilica"/>
            <h3>Basilica of Bom Jesus</h3>
        </div>
         <div className='goa-images2'>
            <img src="https://www.tourmyindia.com/socialimg/anjuna-beach-goa.jpg"alt="anjuna beach"/>
            <h3>Anjuna Beach</h3>
        </div>
        </div>
        <div className='highlights-goa'>
          <h2>Key Highlights</h2>
            <h4><span className='highlight-icon'>✔️</span>Baga Beach - Famous for water sports and nightlife.</h4>
            <h4><span className='highlight-icon'>✔️</span>Calangute Beach - Known as Queen of beach.</h4>
            <h4><span className='highlight-icon'>✔️</span>Dudhsagar Falls - A beautiful waterfall surrounded by greenery.</h4>
            <h4><span className='highlight-icon'>✔️</span>Fort Aguada - A historic Portuguese fort with seaviews. </h4>
            <h4><span className='highlight-icon'>✔️</span>Basilica of Bom Jesus - Famous UNESCO Heritage church.</h4>
        </div>
        
      <div className='hotel-cardsgoa'>
        <h4> Availability of Hotels and Rooms </h4>
           <div className='hotel-goa'>
                <img src='https://surestayheritagewalk.com/wp-content/uploads/2022/03/DSC_0309-1.jpg' alt='hotel1'/>
                <h5>Taj Exotica Resort & Spa</h5>
                <p>⭐⭐⭐⭐⭐4.7/5</p>
                <h6>₹22,000/night</h6>
                <h3>Luxury beachfront resort</h3>
                </div>

                  <div className='hotel-goa'>
                <img src='https://th.bing.com/th/id/R.fe0f92571a7c6ad10d360b5dcbc8d6cc?rik=FyJxYBo%2b71oVEg&riu=http%3a%2f%2fwww.hotelgoldenlagoon.com%2fimages%2frooms%2fjalianwala_bagh_luxury%2fjallianwala_bagh_luxury_3.jpeg&ehk=QDjfmHLs9AlyJaLEDLUFRagQRV11%2bJiVkky4Tn4Y4SA%3d&risl=&pid=ImgRaw&r=0' alt='hotel2'/>
                <h5>The Leela Goa</h5>
                <p>⭐⭐⭐⭐⭐4.6/5</p>
                <h6>₹19,000/night</h6>
                <h3>Premium resort surrounded by greenery.</h3>
                </div>

                  <div className='hotel-goa'>
                <img src='https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3328/x_282,y_0,w_4436,h_3328,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/lords-inn-amritsar-80-steps-to-golden-temple/executive-room-king-bed-wooden-floor-view' alt='hotel3'/>
                <h5>ITC Grand Goa Resort</h5>
                <p>⭐⭐⭐⭐⭐4.5/5</p>
                <h6>₹17,000/night</h6>
                <h3>Luxury resort featuring tropical gardens.</h3>
                </div>

                  <div className='hotel-goa'>
                <img src='https://cf.bstatic.com/xdata/images/hotel/max1024x768/428745006.jpg?k=204ba8e2db16c602cd08cdf5a1b3b51b002221c8344f2d4d3c42be21a8715352&o=' alt='hotel4'/>
                <h5>Novotel Goa Resort<br/> & spa.</h5>
                <p>⭐⭐⭐⭐⭐4.6</p>
                <h6>₹9,000/night</h6>
                <h3>Modern Botique Stay</h3>
                </div>
</div>

<div className='food-cardgoa'>
  <h3>Taste the rich food in Goa.</h3>
  <div className='food-detailsgoa'>
    <img src='https://punguskitchen.com/wp-content/uploads/2025/04/goan-fish-curry-recipe.jpg'img/>
    <h4>Goan Fish Curry</h4>
  </div>
  <div className='food-detailsgoa'>
    <img src='https://www.thetakeiteasychef.com/wp-content/uploads/2016/02/1.jpg'img/>
    <h4>Chicken Xacuti</h4>
  </div>
  <div className='food-detailsgoa'>
    <img src='https://img-global.cpcdn.com/recipes/73ab66b2d2f341ab/1200x630cq80/photo.jpg'img/>
    <h4>Prawn Balchao</h4>
  </div>
   <div className='food-detailsgoa'>
    <img src='https://debzexplore.com/wp-content/uploads/goan-bebinca-bibik-recipe.jpg'img/>
    <h4>Bebinca Dessert</h4>
  </div>
    <div className='food-detailsgoa'>
    <img src='https://assets.bonappetit.com/photos/63db12e67c45c38a08c3875a/1:1/w_3997,h_3997,c_limit/pork-vindaloo.jpg'img/>
    <h4>Pork Vindaloo</h4>
  </div>

</div>
<div className='book-nowgoa'>
  <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
   <Link to ="/Packages">
  <button className='Book-nowgoa'>Book Now</button>
 </Link>
</div>
</div>
</div>
  )
}

export default Goa