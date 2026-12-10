
import React from 'react';
import "./Golden.css";
import { Link } from 'react-router-dom';

function Golden() {
  return (
    <div>
    <div className='golden'>
        <div className='hero-golden'>
            <h1>Golden-Temple</h1>
            <h3>A sacred place of peace</h3>
            <Link to ="/Destination"> 
            <button className='destination-golden'>Back to destination</button></Link>
        </div>
        <div className='about-golden'>
          <h2 className='goldenicon'><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" class="bi bi-bank" viewBox="0 0 16 16">
  <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
</svg>About Golden Temple</h2>
          <p>   
 Amristar the holy city of Punjab, is famous for the <b>Golden Temple</b>,a symbol of peace,equality
 and brotherhood.It attracts millions of devotees and tourist from around the world
</p>
        </div>
        <div className='info-golden'>
          <h5>Visiting Information</h5>
          <div className='info-sectiongolden'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <h3>Amristar,<br/> Punjab</h3>
            </div>
           <div className='info-sectiongolden'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
<h3>Oct-Mar</h3>
            </div>
        <div className='info-sectiongolden'>
         
    
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
<h3>24 hours Open</h3>
</div>
        <div className='info-sectiongolden'>
         
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg>Ticket </h4>
 <h3>Free ticket</h3>
  </div>

      
        </div>
         <div className='container-golden'>
          <h2>Top Attractions of Amristar</h2>
          <div className='golden-images'>
            <img src="https://imgcld.yatra.com/ytimages/image/upload/v1434452465/Jallianwala_Bagh.jpg"alt="Amber Fort"/>
            <h3>Jallianwala Bagh</h3>
          </div>

            <div className='golden-images'>
            <img src="https://tse4.mm.bing.net/th/id/OIP.NmteMDyE7hXtyWKTylaHgwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"alt="Hawa Mahal"/>
            <h3>Durgiana Temple</h3>
      </div>
        
            <div className='golden-images'>
            <img src="https://www.partitionmuseum.org/wp-content/uploads/2019/11/TownHall-scaled.jpg"alt="city palace"/>
            <h3>Partitiom Museum</h3>
        </div>
          <div className='golden-images'>
            <img src="https://www.platefullofdelight.com/safex/wp-content/uploads/2022/05/gobindgarh-fort.jpg"alt="Jantar Mantar"/>
            <h3>Gobindgarh Fort</h3>
        </div>
        </div>
        <div className='container-golden2'>
         <div className='golden-images2'>
            <img src="https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2023/01/13140345/Wagah-border-1.jpg"alt="Jaigorh"/>
            <h3>Wagah Border</h3>
        </div>
         <div className='golden-images2'>
            <img src="https://static.tripzilla.in/media/123450/conversions/d52c6277-41cd-48bb-b071-f87f501b5c67-w768.webp"alt="Albert museum"/>
            <h3>Maharaja Museum</h3>
        </div>
        </div>
        <div className='highlights-golden'>
          <h2>Key Highlights</h2>
            <h4><span className='highlight-icon'>✔️</span>Jallianwala Bagh - Historical memorial.</h4>
            <h4><span className='highlight-icon'>✔️</span>Durgiana Temple - Beautiful Hindu Temple.</h4>
            <h4><span className='highlight-icon'>✔️</span>Partition Museum - India's Partition History.</h4>
            <h4><span className='highlight-icon'>✔️</span>Gobindgarh Fort - Historic Fort</h4>
            <h4><span className='highlight-icon'>✔️</span>Wagah Border - Famous flag-lowering ceremony.</h4>
        </div>
        
      <div className='hotel-cardsgolden'>
        <h4> Availability of Hotels and Rooms </h4>
           <div className='hotel-golden'>
                <img src='https://surestayheritagewalk.com/wp-content/uploads/2022/03/DSC_0309-1.jpg' alt='hotel1'/>
                <h5>Surestay Heritage Walk </h5>
                <p>⭐⭐⭐⭐⭐4.9/5</p>
                <h6>₹7,000/night</h6>
                <h3>Premium Heritage Stay</h3>
                </div>

                  <div className='hotel-golden'>
                <img src='https://th.bing.com/th/id/R.fe0f92571a7c6ad10d360b5dcbc8d6cc?rik=FyJxYBo%2b71oVEg&riu=http%3a%2f%2fwww.hotelgoldenlagoon.com%2fimages%2frooms%2fjalianwala_bagh_luxury%2fjallianwala_bagh_luxury_3.jpeg&ehk=QDjfmHLs9AlyJaLEDLUFRagQRV11%2bJiVkky4Tn4Y4SA%3d&risl=&pid=ImgRaw&r=0' alt='hotel2'/>
                <h5>Hotel Golden Lagoon</h5>
                <p>⭐⭐⭐⭐⭐4.6/5</p>
                <h6>₹5000/night</h6>
                <h3>Elegant Botique Stay</h3>
                </div>

                  <div className='hotel-golden'>
                <img src='https://assets.simplotel.com/simplotel/image/upload/w_5000,h_3328/x_282,y_0,w_4436,h_3328,r_0,c_crop/q_80,w_1600,dpr_1,f_auto,fl_progressive,c_limit/lords-inn-amritsar-80-steps-to-golden-temple/executive-room-king-bed-wooden-floor-view' alt='hotel3'/>
                <h5>Lord Inn Amritsar</h5>
                <p>⭐⭐⭐⭐⭐4.5/5</p>
                <h6>₹3,5000/night</h6>
                <h3>Comfortable Luxury Stay.</h3>
                </div>

                  <div className='hotel-golden'>
                <img src='https://cf.bstatic.com/xdata/images/hotel/max1024x768/428745006.jpg?k=204ba8e2db16c602cd08cdf5a1b3b51b002221c8344f2d4d3c42be21a8715352&o=' alt='hotel4'/>
                <h5>Amritara Kirpa</h5>
                <p>⭐⭐⭐⭐⭐4.6</p>
                <h6>₹4,000/night</h6>
                <h3>Modern Botique Stay</h3>
                </div>
</div>

<div className='food-cardgolden'>
<h3>Taste the authentic Rajasthani flavours in Amritsar.</h3>
  <div className='food-detailsgolden'>
    <img src='https://tse1.explicit.bing.net/th/id/OIP.BerTonGL0oFusMQoj_-z2gHaHU?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'img/>
    <h4>Amritsari Kulcha</h4>
  </div>
  <div className='food-detailsgolden'>
    <img src='https://bakaasur.com/wp-content/uploads/2022/12/chole-bhature-1024x576.jpg'img/>
    <h4>Chole Bhature</h4>
  </div>
  <div className='food-detailsgolden'>
    <img src='https://tse1.mm.bing.net/th/id/OIP.EZnVbZrh6vvCG2nmkkttPQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'img/>
    <h4>Sarson da Saag</h4>
  </div>
   <div className='food-detailsgolden'>
    <img src='https://media.istockphoto.com/id/1077216328/photo/makki-di-roti-with-sarson-ka-saag-popular-punjabi-main-course-recipe-in-winters-made-using.jpg?s=612x612&w=0&k=20&c=_qZuXqafPD1CVIsORjHW9UkiRS46QDysJiJpDEsOTUk='img/>
    <h4>Makki di Roti</h4>
  </div>
    <div className='food-detailsgolden'>
    <img src='https://www.theloveofspice.com/wp-content/uploads/2020/04/mango-lassi-recipe.jpg'img/>
    <h4>Lassi</h4>
  </div>

</div>
<div className='book-nowgolden'>
  <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
   <Link to ="/Packages">
  <button className='Book-nowgolden'>Book Now</button>
 </Link>
</div>
</div>
</div>
  )
}

export default Golden;