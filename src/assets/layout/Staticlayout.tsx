import React from 'react'
import Header from '../Static/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../Static/Footer'

const Staticlayout:React.FC = () => {
  return (
    <>
      <Header/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default Staticlayout
