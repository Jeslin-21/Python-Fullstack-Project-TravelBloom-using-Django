import React from 'react'
import { BrowserRouter,Route,Routes} from 'react-router-dom';
import Navbar from './Navbar';
import Home from "./Home";
import Destination from "./Destination";
import Packages from "./Packages";
import Contact from "./Contact";
import Footer from "./Footer";
import Booking from "./Booking";
import Tajmahal from "./Tajmahal";
import Jaipur from "./Jaipur";
import Golden from "./Golden";
import Goa from "./Goa";
import Allapuzha from './Allapuzha';
import Manali from './Manali';
import Mysore from './Mysore';
import Ooty from './Ooty';
import "./App.css";

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path ="/Destination" element={<Destination/>}/>
        <Route path ="/Packages" element ={<Packages/>}/>
        <Route path ="/Contact"  element ={<Contact/>}/>
        <Route path ="/Booking" element ={<Booking/>}/>
        <Route path="/Tajmahal" element ={<Tajmahal/>}/>
         <Route path="/Jaipur" element ={<Jaipur/>}/>
         <Route path="/Golden" element ={<Golden/>}/>
         <Route path ="/Goa"   element ={<Goa/>}/>
         <Route path ="/Allapuzha"   element ={<Allapuzha/>}/>
          <Route path ="/Manali"   element ={<Manali/>}/>
         <Route path ="/Mysore"   element ={<Mysore/>}/>
         <Route path="/Ooty"      element ={<Ooty/>}/>
         
       

        
        </Routes>
         <Footer/>
       
        </BrowserRouter>
        
    </div>
  )
}


export default App