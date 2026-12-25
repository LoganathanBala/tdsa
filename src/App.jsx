import React from "react";
import Home from "./assets/pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./assets/inc/Header";
import Contact from "./assets/pages/Contact";
import About from "./assets/pages/About";
import BoardMembers from "./assets/pages/BoardMembers";
import Members from "./assets/pages/Members";
import Gallery from "./assets/pages/Gallery";
import Press from "./assets/pages/Press";
import Results from "./assets/pages/Results";
import Team from "./assets/pages/Team";
import Blogs from "./assets/pages/Blogs";
import Referee from "./assets/pages/Referee";
import ScrollToTop from "./assets/pages/ScrollToTop";
import BlogInnerPage from "./assets/pages/BlogsPAge"

function App() {
  return (
    <>
             
        <Router>
          <ScrollToTop />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/boardmembers" element={<BoardMembers />} />
            <Route path="/members" element={<Members />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/press" element={<Press />} />
            <Route path="/results" element={<Results />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/members/:clubname" element={<Team />} />
            <Route path="/referee" element={<Referee />} />
            <Route path="/blogspage" element={<BlogInnerPage  />} />
          </Routes>
        </Router>
        
    </>
  );
}

export default App;