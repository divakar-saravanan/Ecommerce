import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Searchbar from './Searchbar'
import { FaShoppingCart } from "react-icons/fa";
import UserProduct from './UserProduct';
import { useNavigate } from 'react-router-dom';


const DashBoard = () => {

 const navi=useNavigate()

  return (
    <div>
      {/* nav-container */}
      <div>
        <Navbar/>
      </div>
      <div>
        {/* search-container */}
        <div style={{display:'flex',flexDirection:'row', justifyContent:'space-around',alignItems:'center',backgroundColor:'#007bff4f'}}>
          <div >
            <Searchbar/>
          </div>
          <div style={{    backgroundColor: '#007bff',
    padding: '10px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease',}}>
             < FaShoppingCart onClick={()=>navi('/Viewcarts')}/>
          </div>
        </div>
        {/* main content */}
        <div>
           <UserProduct/>
        </div>

      </div>
      {/* footer container */}
      <div >
        <Footer/>
      </div>
    </div>
  )
}

export default DashBoard