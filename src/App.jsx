
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Home from './Home'
import Career from './Pages/Career';
import ServicesPage from './Pages/ServicesPage';
import ProductsPage from './Pages/ProductsPage';
import AboutPage from './Pages/AboutPage';
import ContactPage from './Pages/ContactPage';

function App() {

  return (
    <>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<Career />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        
      </Routes>
      <Footer />
    </Router>
    </>
  )
}

export default App
