
import React from 'react';
import "./Golden.css";
import { Link } from 'react-router-dom';

function Golden() {
  return (
    <div>
      <div className='golden'>

        {/* Hero Section */}
        <div className='hero-golden'>
          <h1>Golden Temple</h1>
          <h2>Spiritual Heart of Sikhism</h2>

          <Link to="/Destination">
            <button className='destination-golden'>
              Back to destination
            </button>
          </Link>
        </div>

        {/* About Section */}
        <div className='about-golden'>
          <h3 className='goldenicon'>
            <svg xmlns="http://www.w3.org/2000/svg"
              width="28" height="28" fill="currentColor"
              className="bi bi-bank" viewBox="0 0 16 16">
              <path d="m8 0 6.61 3h.89a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H15v7a.5.5 0 0 1 .485.38l.5 2a.498.498 0 0 1-.485.62H.5a.498.498 0 0 1-.485-.62l.5-2A.5.5 0 0 1 1 13V6H.5a.5.5 0 0 1-.5-.5v-2A.5.5 0 0 1 .5 3h.89zM3.777 3h8.447L8 1zM2 6v7h1V6zm2 0v7h2.5V6zm3.5 0v7h1V6zm2 0v7H12V6zM13 6v7h1V6zm2-1V4H1v1zm-.39 9H1.39l-.25 1h13.72z"/>
            </svg>
            About Golden Temple
          </h3>

          <p>
            The Golden Temple, also known as Sri Harmandir Sahib,
            is located in Amritsar, Punjab. It is the holiest shrine
            of Sikhism and a symbol of peace, equality and humanity.
            Surrounded by the sacred Amrit Sarovar, the temple is
            famous for its beautiful golden architecture and
            community kitchen (Langar), which serves free meals
            to visitors regardless of religion or background.
          </p>
        </div>

        {/* Visiting Information */}
        <div className='info-golden'>
          <h5>Visiting Information</h5>

          <div className='info-sectiongolden'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg"
                width="45" height="45" fill="currentColor"
                className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
              </svg>
              Location
            </h4>
            <h3>Amritsar,<br />Punjab, India</h3>
          </div>

          <div className='info-sectiongolden'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg"
                width="45" height="45" fill="currentColor"
                className="bi bi-calendar2-date" viewBox="0 0 16 16">
                <path d="M6.445 12.688V7.354h-.633A13 13 0 0 0 4.5 8.16v.695c.375-.257.969-.62 1.258-.777h.012v4.61zm1.188-1.305c.047.64.594 1.406 1.703 1.406 1.258 0 2-1.066 2-2.871 0-1.934-.781-2.668-1.953-2.668-.926 0-1.797.672-1.797 1.809 0 1.16.824 1.77 1.676 1.77.746 0 1.23-.376 1.383-.79h.027c-.004 1.316-.461 2.164-1.305 2.164-.664 0-1.008-.45-1.05-.82zm2.953-2.317c0 .696-.559 1.18-1.184 1.18-.601 0-1.144-.383-1.144-1.2 0-.823.582-1.21 1.168-1.21.633 0 1.16.398 1.16 1.23"/>
                <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M2 2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/>
                <path d="M2.5 4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z"/>
              </svg>
              Best Time
            </h4>
            <h3>October -<br /> March</h3>
          </div>

          <div className='info-sectiongolden'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg"
                width="45" height="45" fill="currentColor"
                className="bi bi-clock" viewBox="0 0 16 16">
                <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
              </svg>
              Timings
            </h4>
            <h3>Open 24<br />Hours</h3>
          </div>

          <div className='info-sectiongolden'>
            <h4>
              <svg xmlns="http://www.w3.org/2000/svg"
                width="45" height="45" fill="currentColor"
                className="bi bi-ticket-detailed" viewBox="0 0 16 16">
                <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
                <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6z"/>
              </svg>
              Entry Fee
            </h4>
            <h3>Free Entry</h3>
          </div>
        </div>

        {/* Top Attractions */}
        <div className='container-golden'>
          <h4>Top Attractions of Golden Temple</h4>

          <div className='golden-images'>
            <img src="https://ts4.mm.bing.net/th?id=OIP.NmteMDyE7hXtyWKTylaHgwHaE8&pid=15.1" alt="Golden Temple" />
            <h3>Golden Temple</h3>
          </div>

          <div className='golden-images'>
            <img src="https://www.discoversikhism.com/images/gurdwara/sri_akal_takht/sri_akal_takht2.jpg" alt="Akal Takht" />
            <h3>Akal Takht</h3>
          </div>

          <div className='golden-images'>
            <img src="https://tse2.mm.bing.net/th/id/OIP.FRW5ndYhn9cvVOCtEZt1NQHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Jallianwala Bagh" />
            <h3>Jallianwala Bagh</h3>
          </div>

          <div className='golden-images'>
            <img src="https://i.pinimg.com/originals/8d/21/13/8d21131bce7f2622ae5237be037f3a95.jpg" alt="Gobindgarh Fort" />
            <h3>Gobindgarh Fort</h3>
          </div>
        </div>

        <div className='container-golden2'>
          <div className='golden-images2'>
            <img src="https://c1.staticflickr.com/1/68/195495486_0f30ee72fc_b.jpg" alt="Durgiana Temple" />
            <h3>Durgiana Temple</h3>
          </div>

          <div className='golden-images2'>
            <img src="https://tse2.mm.bing.net/th/id/OIP.LHQ75loUC-jc9utnB64hgwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Partition Museum" />
            <h3>Partition Museum</h3>
          </div>
        </div>

        {/* Highlights */}
        <div className='highlights-golden'>
          <h5>Key Highlights</h5>

          <h4><span className='highlight-icon-golden'>✔️</span>
            Golden Temple - The holiest shrine of Sikhism.</h4>

          <h4><span className='highlight-icon-golden'>✔️</span>
            Amrit Sarovar - The sacred pool surrounding the temple.</h4>

          <h4><span className='highlight-icon-golden'>✔️</span>
            Akal Takht - An important seat of Sikh authority.</h4>

          <h4><span className='highlight-icon-golden'>✔️</span>
            Jallianwala Bagh - A historic site of India's freedom struggle.</h4>

          <h4><span className='highlight-icon-golden'>✔️</span>
            Langar - A community kitchen serving free meals to visitors.</h4>
        </div>

        {/* Hotels */}
        <div className='hotel-cardsgolden'>
          <h4>Availability of Hotels and Rooms</h4>

          <div className='hotel-golden'>
            <img src="https://th.bing.com/th/id/OIP.vQ2qOrMqpmiBkP-8OBb2DgHaEK?w=298&h=180&c=7&r=0&o=7&pid=1.7&rm=3" alt="Taj Swarna" />
            <h5>Taj Swarna</h5>
            <p>⭐⭐⭐⭐⭐ 4.7/5</p>
            <h6>₹10,000/night</h6>
            <h3>Luxury hotel offering elegant rooms and modern facilities.</h3>
          </div>

          <div className='hotel-golden'>
            <img src="https://th.bing.com/th/id/OIP.z_9JTm6IiSUabW-wfbzKjwHaEK?w=298&h=180&c=7&r=0&o=7&pid=1.7&rm=3" alt="Ramada Plaza" />
            <h5>Ramada by Wyndham Amritsar</h5>
            <p>⭐⭐⭐⭐⭐ 4.5/5</p>
            <h6>₹6,000/night</h6>
            <h3>Comfortable stay close to major attractions.</h3>
          </div>

          <div className='hotel-golden'>
            <img src="https://th.bing.com/th/id/OIP.kNhZ-I4JGD8Zc5BvgR0CxwHaHa?w=184&h=180&c=7&r=0&o=7&pid=1.7&rm=3" alt="Hyatt Regency" />
            <h5>Hyatt Regency Amritsar</h5>
            <p>⭐⭐⭐⭐⭐ 4.6/5</p>
            <h6>₹8,000/night</h6>
            <h3>Modern hotel with premium accommodation.</h3>
          </div>

          <div className='hotel-golden'>
            <img src="https://th.bing.com/th/id/OIP.OeEpfXPO-kzahiAYcbouEQHaEK?w=322&h=181&c=7&r=0&o=7&pid=1.7&rm=3" alt="Fairfield by Marriott" />
            <h5>Fairfield by Marriott</h5>
            <p>⭐⭐⭐⭐⭐ 4.5/5</p>
            <h6>₹5,500/night</h6>
            <h3>Contemporary rooms and convenient facilities.</h3>
          </div>
        </div>

        {/* Food */}
        <div className='food-cardgolden'>
          <h3>Taste the rich food of Amritsar.</h3>

          <div className='food-detailsgolden'>
            <img src="https://www.bing.com/th/id/OIP.BerTonGL0oFusMQoj_-z2gHaHU?w=152&h=152&c=8&rs=1&qlt=90&o=6&pid=ImgAns&rm=2" alt="Amritsari Kulcha" />
            <h4>Amritsari Kulcha</h4>
          </div>

          <div className='food-detailsgolden'>
            <img src="https://th.bing.com/th/id/OIP.h8c2zenKf3zvdNtDQkdwewHaE8?w=260&h=180&c=7&r=0&o=7&pid=1.7&rm=3" alt="Chole Bhature" />
            <h4>Chole Bhature</h4>
          </div>

          <div className='food-detailsgolden'>
            <img src="https://th.bing.com/th/id/OIP.dNXkQewg9tZ7juWn41NzMgHaHa?w=204&h=204&c=7&r=0&o=7&pid=1.7&rm=3" alt="Dal Makhani" />
            <h4>Dal Makhani</h4>
          </div>

          <div className='food-detailsgolden'>
            <img src="https://resize.indiatvnews.com/en/resize/newbucket/1200_-/2026/04/lassi-1775806396.webp" alt="Punjabi Lassi" />
            <h4>Punjabi Lassi</h4>
          </div>

          <div className='food-detailsgolden'>
            <img src="https://vanitascorner.com/wp-content/uploads/2018/01/carrothalwa.jpg" alt="Gajar Halwa" />
            <h4>Gajar Ka Halwa</h4>
          </div>
        </div>

        {/* Booking */}
        <div className='book-nowgolden'>
          <h3>Plan Your Trip and <br />Book Now 🛩️</h3>

          <Link to="/Packages">
            <button className='Book-nowgolden'>
              Book Now
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Golden;
