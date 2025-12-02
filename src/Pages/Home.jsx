
import Carousel from 'react-bootstrap/Carousel';
import img1 from "../Images/mob1.jpg"
import img2 from "../Images/mob2.jpg"
import img3 from "../Images/lap1.jpg"
import ProductCard from './ProductCard';

import BASE_URL from '../config';

import { useContext, useEffect, useState } from 'react';

import { myLoginContext } from '../Context/LoginContext';
import axios from 'axios';
const Home=()=>{
     
  const {setIsLogedIn}=useContext(myLoginContext);


  const getProfile=async()=>{
          const token=localStorage.getItem("token");
          try {
            let api=`${BASE_URL}/user/userprofile`;
            const response=await axios.post(api, null, {headers: { "Authorization": token } });
            localStorage.setItem("userid", response.data._id)
            localStorage.setItem("username", response.data.name);
            localStorage.setItem("useremail", response.data.email);
            setIsLogedIn(true); 
          } catch (error) {
            console.log(error)
          }
  }

useEffect(()=>{
  if(localStorage.getItem("token"))
  {
    getProfile()
  }
},[])

    return(
        <>
        
{/* =====product card Here */}
    <ProductCard/>

        </>
    )
}
export default Home