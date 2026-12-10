import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className='header'>
      
       <h1>Explore Incredible India</h1>
            <h2>Discover Beautiful Destinations and<br/> Plan your perfect journey</h2>
            <Link to ="/Destination">
             <button id="btn1" >Explore Now</button> 
             </Link>

</div>
  )
}

export default Home