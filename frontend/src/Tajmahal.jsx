import React from 'react';
import "./Tajmahal.css";
import { Link } from 'react-router-dom';

function Tajmahal() {
  return (
    <div>
    <div className='taj'>
        <div className='hero'>
            <h1>Taj Mahal</h1>
            <h3>Discover the Beauty of Agra</h3>
            <Link to ="/Destination"> 
           <button className='destination-taj'>Back to Destination</button>
                        </Link>
        </div>
        <div className='about'>
          <h2 className='tajicon'><svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" class="bi bi-bank" viewBox="0 0 16 16">
  <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
</svg>About Taj Mahal</h2>
          <p>   The Taj Mahal is a magnificient white marble museum built by Emperor
             Shah Jahan in memory of his  beloved wife Mumtaz Mahal.It
              is a UNESCO World Heritage Site.</p>
        </div>
        <div className='info'>
          <h5>Visiting Information</h5>
          <div className='info-section'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
</svg>Location</h4>
            <p>Agra,Uttar Pradesh</p>
            </div>
           <div className='info-section'>
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-calendar2-date" viewBox="0 0 16 16">
  <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
  <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
  <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
</svg>Best Time</h4>
<p>Oct-Mar</p>
            </div>
        <div className='info-section'>
         
    
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
  <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
  <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
</svg> Timings</h4>
<p>6 AM-6 PM</p>
</div>
        <div className='info-section'>
         
            <h4><svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
  <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
  <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
  </svg>Entry Fee</h4>
  <p>₹50(INR)</p>
  </div>

      
        </div>
         <div className='container-taj'>
          <h2>Top Attractions of Agra</h2>
          <div className='taj-images'>
            <img src="https://thumbs.dreamstime.com/b/taj-mahal-white-marble-monument-reflecting-pool-gardens-agra-india-416484032.jpg?w=768"alt="taj mahal"/>
            <h3>Taj Mahal</h3>
          </div>

            <div className='taj-images'>
            <img src="https://tse1.mm.bing.net/th/id/OIP.E96HzL_vAiC8uS7ONUelngHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"alt="Agra Fort"/>
            <h3>Agra Fort</h3>
      </div>
        
            <div className='taj-images'>
            <img src="https://thumbs.dreamstime.com/b/tomb-itimad-ud-daulah-agra-india-aka-baby-taj-located-309058906.jpg?w=992"alt="Agra Fort"/>
            <h3>Itimad-ud-Daulah</h3>
        </div>
          <div className='taj-images'>
            <img src="https://pohcdn.com/sites/default/files/styles/paragraph__hero_banner__hb_image__1880bp/public/hero_banner/Tomb_of_Akbar_the_Great.jpg"alt="Agra Fort"/>
            <h3>Akbar's Tomb</h3>
        </div>
        </div> 
      <div className='hotel-cards'>
        <h4> Availability of Hotels and Rooms </h4>
           <div className='hotel'>
                <img src='https://www.hotelierindia.com/cloud/2022/05/26/The-Oberoi-Gurgaon-scaled.jpg' alt='hotel1'/>
                <h5>The Oberoi Amarvilas</h5>
                <p>⭐⭐⭐⭐⭐(2,000+ reviews)</p>
                <h6>₹18,000/night</h6>
                <h3>A luxurious hotel with stunning views of the Taj Mahal.</h3>
                </div>

                  <div className='hotel'>
                <img src='https://www.hoteldekho.com/assets/images/bg-4.jpg' alt='hotel2'/>
                <h5>ITC Mughal</h5>
                <p>⭐⭐⭐⭐⭐(2,500+ reviews)</p>
                <h6>₹14,000/night</h6>
                <h3>Experience royal hospitality in a Mughal setting.</h3>
                </div>

                  <div className='hotel'>
                <img src='https://tse2.mm.bing.net/th/id/OIP.IEXg2wmAsmF2bMMnmSv1NAHaGU?r=0&rs=1&pid=ImgDetMain&o=7&rm=3' alt='hotel3'/>
                <h5>Taj Hotel &<br/> Convention Center</h5>
                <p>⭐⭐⭐⭐⭐(2,000+ reviews)</p>
                <h6>₹12,000/night</h6>
                <h3>A blend of tradition and modern luxury.</h3>
                </div>

                  <div className='hotel'>
                <img src='https://safarplan.com/media/VkZtybKJJhx0yREUP1JQohV7gwgkIwav1b5HdbxbWUSzMg-HRfYNvmKY4IuNaI8LN4xnSu5x5NeI-Tz1r4p4zaB0azZ0UXpLaQYXbn6L0K1BvMY_PobcSoyj4au-7inB0LgdjN6lnBRet5OGOlVS1lJaCBKWBQ6wdZXEMUSALYI.webp?v=2' alt='hotel4'/>
                <h5>Hotel Clarks Shiraz</h5>
                <p>⭐⭐⭐⭐⭐(1,500+ reviews)</p>
                <h6>₹8,000/night</h6>
                <h3>A  comfortable stay in thee heart of Agra.</h3>
                </div>
</div>

<div className='food-card'>
  <h3>Taste the rich Mughalai Cuisine in Agra</h3>
  <div className='food-details'>
    <img src='https://www.kaufmann.wtf/countries/images/recipes/india-biryani.jpg'img/>
    <h4>Mughal Briyani</h4>
  </div>
  <div className='food-details'>
    <img src='https://kebabandpizza.pl/wp-content/uploads/mughal-kebab-1024x640.jpg'img/>
    <h4>Mughal Kebab</h4>
  </div>
  <div className='food-details'>
    <img src='https://cards.algoreducation.com/_next/image?url=https:%2F%2Ffiles.algoreducation.com%2Fproduction-ts%2F__S3__c18345c5-66ad-4339-8587-e3cece9240ec&w=3840&q=75'img/>
    <h4>Curries & Stews</h4>
  </div>
   <div className='food-details'>
    <img src='https://resize.indiatvnews.com/en/resize/gallery/1200_-/2025/07/befunky-collage-4-1752230962.jpg'img/>
    <h4>Mughal Breads</h4>
  </div>
   <div className='food-details'>
    <img src='https://www.awesomecuisine.com/wp-content/uploads/2023/04/Sweet-Indian-confection-made-with-milk-sugar-and-nuts.png'/>
    
    <h4>Taj Sweets</h4>
  </div>
    <div className='food-details'>
    <img src='https://www.awesomecuisine.com/wp-content/uploads/2023/04/Dense-frozen-Indian-ice-cream-made-with-milk-sugar-and-nuts-500x500.png'img/>
    <h4>Culinary Delights</h4>
  </div>

</div>
<div className='book-now'>
  <h3>Plan Your Trip and <br/>Book Now🛩️</h3>
   <Link to ="/Packages">
  <button className='Book-now'>Book Now</button>
 </Link>
</div>
</div>
</div>
  )
}

export default Tajmahal