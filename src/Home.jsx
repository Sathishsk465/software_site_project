import React from 'react'
import Hero from './Components/Hero'
import About from './Components/About'
import Services from './Components/Services'
import Products from './Components/Products'
import Technologies from './Components/Technologies'
import Portfolio from './Components/Portfolio'
import Testimonials from './Components/Testimonials'
import CTA from './Components/CTA'
import Contact from './Components/Contact'

const Home = () => {
  return (
    <>
    <Hero/>
    <About/>
    <Services/>
    <Products/>
    <Technologies/>
    <Portfolio/>
    <Testimonials/>
    <CTA/>
    <Contact/>
    </>
  )
}

export default Home