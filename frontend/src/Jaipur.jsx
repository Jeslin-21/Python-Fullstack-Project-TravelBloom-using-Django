import React from 'react';
import "./Jaipur.css";
import { Link } from 'react-router-dom';

function Jaipur() {
  return (
    <div>
    <div className='jaipur'>
        <div className='hero-jaipur'>
            <h1>Jaipur</h1>
            <h3>Pink City of India</h3>
            <Link to ="/Destination"> 
            <button className='destination'>Back to Destination</button>
            </Link>
        </div>
        <div className='about-jaipur'>
          <h2 className='jaipuricon'><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" class="bi bi-bank" viewBox="0 0 16 16">
  <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
</svg>About Jaipur</h2>
          <p>   
<b>Jaipur</b> is known as Pink City due to the terracotta pink buildings that were painted to welcome the Prince of Wales in 1876. This city, founded by Sawai Jai Singh II, is a blend of history, culture, and modernity, making it a popular tourist destination. 
</p>
        </div>
        <div className='info-jaipur'>
          <h5>Visiting Information</h5>
          <div className='info-sectionjaipur'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <p>Jaipur, Rajasthan</p>
            </div>
           <div className='info-sectionjaipur'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
<p>Oct-Mar</p>
            </div>
        <div className='info-sectionjaipur'>
         
    
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
<p>9.00AM-10.00PM</p>
</div>
        <div className='info-sectionjaipur'>
         
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg>Ticket Fee</h4>
  <p>₹50(INR)</p>
  </div>

      
        </div>
         <div className='container-jaipur'>
          <h2>Top Attractions of Jaipur</h2>
          <div className='jaipur-images'>
            <img src="https://wallpaperaccess.com/full/8548945.jpg"alt="Amber Fort"/>
            <h3>Amber Fort</h3>
          </div>

            <div className='jaipur-images'>
            <img src="https://somanytraveltales.com/wp-content/uploads/2023/11/Hawa-Mahal-1-scaled.jpg"alt="Hawa Mahal"/>
            <h3>Hawa Mahal</h3>
      </div>
        
            <div className='jaipur-images'>
            <img src="https://www.tourmyindia.com/blog/wp-content/uploads/2018/04/City-Palace-Jaipur.jpg"alt="city palace"/>
            <h3>City Palace</h3>
        </div>
          <div className='jaipur-images'>
            <img src="https://www.robinage.com/wp-content/uploads/2022/04/jantar-mantar-487736282-scaled.jpg"alt="Jantar Mantar"/>
            <h3>Jantar Mantar</h3>
        </div>
        </div>
        <div className='container-jaipur2'>
         <div className='jaipur-images2'>
            <img src="https://www.rajasthanplaces.com/wp-content/uploads/2024/07/Amer-Fort-Jaipur.webp"alt="Jaigorh"/>
            <h3>Jaigorh Fort</h3>
        </div>
         <div className='jaipur-images2'>
            <img src="https://img.veenaworld.com/wp-content/uploads/2021/07/Albert-Hall-Museum-Jaipur-Ticket-Price-History-and-Timings-scaled.jpg"alt="Albert museum"/>
            <h3>Albert Hallmuseum</h3>
        </div>
        </div>
        <div className='highlights-jaipur'>
          <h2>Key Highlights</h2>
            <h4><span className='highlight-icon'>✔️</span>Amber Fort-Historic fort with beautiful architecture.</h4>
            <h4><span className='highlight-icon'>✔️</span>Jantar Mahar-Ancient astronomical instruments and observatories</h4>
            <h4><span className='highlight-icon'>✔️</span>Hawa Mahal-Iconic Palace with honeycomb windows.</h4>
            <h4><span className='highlight-icon'>✔️</span>City Palace-Royal residence showcasing Jaipur's heritage.</h4>
            <h4><span className='highlight-icon'>✔️</span>Jaigarh Fort-Hilltop fortress housing Jaivana cannon.</h4>
        </div>
        
      <div className='hotel-cardsjaipur'>
        <h4> Availability of Hotels and Rooms </h4>
           <div className='hotel-jaipur'>
                <img src='https://pix10.agoda.net/hotelImages/918/91832/91832_15072415310032978600.jpg?s=1024x768' alt='hotel1'/>
                <h5>Royal Orchid Jaipur</h5>
                <p>⭐⭐⭐⭐⭐4.8</p>
                <h6>₹6,000/night</h6>
                <h3>Luxury stay in the Pink City.</h3>
                </div>

                  <div className='hotel-jaipur'>
                <img src='https://www.rajasthantourplanner.com/images/Trident-Hotel-Jaipur5.jpg' alt='hotel2'/>
                <h5>Trident Jaipur</h5>
                <p>⭐⭐⭐⭐⭐4.7</p>
                <h6>₹7,500/night</h6>
                <h3>Elegant Rooms & Suites</h3>
                </div>

                  <div className='hotel-jaipur'>
                <img src='https://incredibleindiaexplore.com/wp-content/uploads/2022/11/ITC-Rajputana-Jaipur-min.webp' alt='hotel3'/>
                <h5>ITC Rajputana</h5>
                <p>⭐⭐⭐⭐⭐4.8</p>
                <h6>₹8,000/night</h6>
                <h3>Premium stay Experience.</h3>
                </div>

                  <div className='hotel-jaipur'>
                <img src='https://i.ytimg.com/vi/GidN2x1zAyc/maxresdefault.jpg' alt='hotel4'/>
                <h5>Fairmont Jaipur</h5>
                <p>⭐⭐⭐⭐⭐4.6</p>
                <h6>₹7,000/night</h6>
                <h3>Comfortable & Modern</h3>
                </div>
</div>

<div className='food-cardjaipur'>
  <h3>Taste the authentic Rajasthani flavours in Jaipur.</h3>
  <div className='food-detailsjaipur'>
    <img src='https://ebnw.net/wp-content/uploads/2024/01/A-92.png'img/>
    <h4>Dal Baati Churma</h4>
  </div>
  <div className='food-detailsjaipur'>
    <img src='https://img.freepik.com/premium-photo/besan-gatte-ki-sabzi-gatta-curry-recipe-popular-rajasthani-menu-lunch-dinner_466689-70703.jpg?w=2000'img/>
    <h4>Gatte Ki Sabzi</h4>
  </div>
  <div className='food-detailsjaipur'>
    <img src='https://images.lifestyleasia.com/wp-content/uploads/sites/7/2025/08/18182221/pyaaz-kachori-1600x900.jpg'img/>
    <h4>Pyaaz Ki Kachori</h4>
  </div>
   <div className='food-detailsjaipur'>
    <img src='https://www.india.com/wp-content/uploads/2024/09/Ker-Sangri-3.jpg'img/>
    <h4>Ker Sangri</h4>
  </div>
    <div className='food-detailsjaipur'>
    <img src='https://image.freepik.com/free-photo/popular-traditional-indian-rajasthani-sweet-item-dessert-called-ghevar-ghewar_57665-8376.jpg'img/>
    <h4>Ghewar</h4>
  </div>

</div>
<div className='book-nowjaipur'>
  <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
   <Link to ="/Packages">
  <button className='Book-nowjaipur'>Book Now</button>
 </Link>
</div>
</div>
</div>
  )
}

export default Jaipur