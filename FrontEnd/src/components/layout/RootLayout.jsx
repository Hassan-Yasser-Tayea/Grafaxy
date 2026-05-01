import React from 'react'
import Navbar from './../Navbar/Navbar';
import { Outlet } from 'react-router-dom';
const RootLayout = () => {
  return (
    <div className=''>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default RootLayout
