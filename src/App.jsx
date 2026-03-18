import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Practice from "./Practice";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

import Home from "./Component/Pages/Home";
import About from "./Component/Pages/About";
import Service from "./Component/Pages/Service";
import Contact from "./Component/Pages/Contact";
import Form from "./Component/Form";


function App() {
  return (
    <BrowserRouter> 
      {/* <Navbar /> */}

        <Routes>
          {/* Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />

          {/* Form */}
          <Route path="/form" element={<Form />} />

        </Routes>

      {/* <Footer /> */}
   </BrowserRouter>
  );
}

export default App